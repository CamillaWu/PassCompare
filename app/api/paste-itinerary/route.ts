import { NextResponse, after } from "next/server";
import { recordFailure, type FailureReason } from "@/lib/failure-log";
import { cookies } from "next/headers";
import { z } from "zod";
import { MAX_CHARS, GeminiError, promptVersion, readItinerary, usd } from "@/lib/paste/read";
import { redact, redactText } from "@/lib/paste/redact";
import { DOC_MAX_CHARS, MAX_FILES, MAX_FILE_BYTES, base64Bytes, looksLike } from "@/lib/paste/files";
import { googleSearcher, toItinerary } from "@/lib/paste/place";
import { regionData } from "@/lib/region-source";
import { findRegion } from "@/lib/regions";
import { isLinkOnly } from "@/lib/paste/link";
import { ADMIN_COOKIE, gsearchTake, isAdmin, pasteRemaining, personKey, refundPaste, reservePaste, takePasteTry } from "@/lib/limits";
import { charBucket, recordPasteRun, type PasteRun, type PasteSource } from "@/lib/paste-monitor";
import type { PasteResult } from "@/lib/paste/place";

/**
 * 貼上行程（UJM 入口二，看板 MVP 第 2 張）。網站上唯一呼叫 AI 的地方（PRD 2.3）。
 *
 * 流程：長度、檔案檢查 → 嘗試次數（規則 1.26）→ 次數檢查 → Gemini 只讀（文字、截圖、PDF 同一次送，算一次） → 記次數 → 程式搜 Google 對地點 → 回傳行程。
 * 行程內容不記在伺服器（資安第 7 條）：log 只記字數、token 用量、費用、結果類型
 */

// Gemini 約 10～30 秒＋地點搜尋，Vercel 預設的時間不夠
export const maxDuration = 60;

// files：截圖、照片（瀏覽器已轉 JPEG）、PDF，2026-12-09 Camilla 選甲。舊版畫面不送 files，當作沒有
const BodySchema = z.object({
  text: z.string(),
  files: z.array(z.object({ mime: z.enum(["image/jpeg", "application/pdf"]), data: z.string().min(1) })).max(MAX_FILES).optional(),
  // 有文字的 PDF 在瀏覽器取出的文字（12-09 Camilla 選甲：大 PDF 先取文字）
  docs: z.array(z.object({ name: z.string().max(200), text: z.string().min(1) })).max(10).optional(),
});

/** 每次呼叫記用量與費用（CLAUDE.md、pass-compare skill：網站每次呼叫在伺服器記 token 用量）。不記行程內容 */
function logUsage(fields: Record<string, unknown>) {
  console.log(JSON.stringify({ event: "paste_itinerary", at: new Date().toISOString(), ...fields }));
}

/** 頁面顯示「今天還能讀 N 次」 */
export async function GET(request: Request) {
  const admin = isAdmin((await cookies()).get(ADMIN_COOKIE)?.value);
  const remaining = await pasteRemaining(personKey(request.headers), admin).catch(() => null);
  return NextResponse.json({ remaining, admin, maxChars: MAX_CHARS });
}

export async function POST(request: Request) {
  // 失敗記帳（lib/failure-log.ts，2026-12-07 Camilla 選乙）：回應送出後才記。讀不懂、到上限是使用者那邊的事，不算服務失敗
  const fail = (reason: FailureReason) => after(() => recordFailure("paste", reason));
  const started = Date.now();
  const parsed = BodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ status: "error", message: "格式不對" }, { status: 400 });
  const raw = parsed.data.text.trim();
  const files = parsed.data.files ?? [];
  const docs = parsed.data.docs ?? [];
  if (docs.reduce((n, d) => n + [...d.text].length, 0) > DOC_MAX_CHARS) return NextResponse.json({ status: "error", message: "PDF 的文字加起來太多了，請刪掉不需要的頁" }, { status: 400 });
  if (!raw && !files.length && !docs.length) return NextResponse.json({ status: "error", message: "還沒有貼上行程或上傳檔案" }, { status: 400 });
  // 只有網址：不抓、不送 AI、不扣次數（規則 1.11）。畫面已經擋過，這裡防還開著舊畫面或直接打 API 的。
  // 有附檔時不擋：截圖＋一句說明的情況，說明裡剛好有網址也照文字讀
  if (!files.length && !docs.length && isLinkOnly(raw)) return NextResponse.json({ status: "error", message: "我們不讀網址，這次不算次數。請複製行程文字貼上，或上傳截圖、PDF" });
  // 伺服器再遮一次個資（畫面已經遮過，這裡防繞過畫面直接打 API），遮完才交給 Gemini
  const pasted = redact(raw).text;
  const admin = isAdmin((await cookies()).get(ADMIN_COOKIE)?.value);
  // 上線監控（2026-12-11 Camilla 選乙）：每次讀行程記一筆只有數字與種類的紀錄，回應送出後才記。
  // 次數用完（limit）不記：那是使用者那邊的事，跟讀得準不準無關
  const runId = crypto.randomUUID();
  const images = files.filter(f => f.mime === "image/jpeg").length;
  const pdfs = files.filter(f => f.mime === "application/pdf").length;
  const monitor = (status: string, chars: number, extra: Partial<PasteRun> = {}) => {
    const run: PasteRun = {
      id: runId, at: hourNow(), source: sourceOf(raw, images, pdfs, docs.length), chars: charBucket(chars),
      images, pdfs, docs: docs.length, status, admin, sec: Math.round((Date.now() - started) / 1000), ...extra,
    };
    after(() => recordPasteRun(run));
  };
  if ([...pasted].length > MAX_CHARS) {
    monitor("too_long", [...pasted].length);
    return NextResponse.json({ status: "too_long", length: [...pasted].length, max: MAX_CHARS });
  }
  // 檔案大小、檔頭在花次數、花 AI 之前先擋（畫面也擋過，這裡防繞過畫面直接打 API）
  const fileBytes = files.reduce((n, f) => n + base64Bytes(f.data), 0);
  if (fileBytes > MAX_FILE_BYTES) return NextResponse.json({ status: "error", message: "檔案加起來太大了，請少傳幾張或把 PDF 刪掉不需要的頁" }, { status: 400 });
  if (files.some(f => !looksLike(f.mime, f.data))) return NextResponse.json({ status: "error", message: "有檔案讀不出來，請改傳截圖、JPG 或 PDF" }, { status: 400 });
  // log 只記檔案數量與大小，不記內容（資安第 7 條）
  const fileLog = files.length || docs.length ? { docs: docs.length, docChars: docs.reduce((n, d) => n + [...d.text].length, 0), images: files.filter(f => f.mime === "image/jpeg").length, pdfs: files.filter(f => f.mime === "application/pdf").length, fileBytes } : {};

  const person = personKey(request.headers);
  let limit;
  // 先佔一次再讀（同時送很多份也不會超過上限）；AI 出錯或後面失敗再退回
  try {
    // 規則 1.26：先記一次「嘗試」（失敗、退次數的也算，不退），試太多次就不交給 AI；畫面跟次數用完一樣
    const tried = await takePasteTry(person, admin);
    if (tried !== "ok") {
      logUsage({ status: `limit_tries_${tried}`, chars: [...pasted].length, ...fileLog });
      return NextResponse.json({ status: "limit", which: tried });
    }
    limit = await reservePaste(person, admin);
  } catch { fail("store_unavailable"); return NextResponse.json({ status: "error", message: "暫時不能讀行程，請稍後再試" }); }
  if (!limit.ok) {
    logUsage({ status: `limit_${limit.which}`, chars: [...pasted].length, ...fileLog });
    return NextResponse.json({ status: "limit", which: limit.which });
  }

  let text = pasted;
  // 字數照使用者看到的算（中文一個字算一個）
  const length = [...text].length;
  // 超過不截斷，告訴使用者字數（資安第 6 條：截斷會默默少掉後面幾天）
  if (length > MAX_CHARS) {
    await refundPaste(person, limit.day).catch(() => undefined);
    monitor("too_long", length);
    return NextResponse.json({ status: "too_long", length, max: MAX_CHARS });
  }
  // PDF 取出的文字接在後面一起讀（上限另算，DOC_MAX_CHARS）。伺服器再遮一次個資；標出檔名，AI 分得出哪段來自哪份
  if (docs.length) text = [text, ...docs.map(d => `（檔案：${d.name}）\n${redact(d.text).text}`)].filter(Boolean).join("\n\n");

  let read;
  try {
    read = await readItinerary(text, files);
  } catch (e) {
    // Gemini 出錯不算次數：把讀之前先佔的那次退回去
    await refundPaste(person, limit.day).catch(() => undefined);
    fail("gemini_error");
    logUsage({ status: "gemini_error", chars: length, ...fileLog, error: e instanceof GeminiError ? e.message : "unknown" });
    monitor("gemini_error", length, { keyTier: keyTier(), prompt: promptVersion(files.length > 0) });
    return NextResponse.json({ status: "error", message: "讀行程的服務暫時沒有回應，這次不算次數，請稍後再試" });
  }
  // 次數在讀之前就佔好了（reservePaste），這裡只記是哪一天佔的，後面失敗照這天退
  const recordedDay: string | undefined = limit.day;
  const remaining = Math.max(0, limit.remaining - 1);
  /** Gemini 讀完、後面失敗時退回這次（2026-12-07 Camilla 選甲）。回傳退回後的剩餘次數給畫面 */
  const refund = async () => {
    if (!recordedDay) return remaining;
    await refundPaste(person, recordedDay).catch(() => undefined);
    return limit.remaining;
  };
  const cost = { promptTokens: read.usage.promptTokens, outputTokens: read.usage.outputTokens, model: read.usage.model, usd: Number(usd(read.usage).toFixed(5)) };
  // Claude 讀的記 claude；退回 Gemini 的記下原因（額度用完會一直出現 → 該把 Vercel 的 ANTHROPIC_API_KEY 拿掉）
  // 規則 1.20：記下這次用的提示詞版本（有附截圖或 PDF 檔多一段說明，指紋不同；PDF 取出的文字算文字）
  const ai = { ...cost, prompt: promptVersion(files.length > 0), keyTier: read.usage.model.startsWith("claude-") ? "claude" : keyTier(), ...(read.fellBack ? { fellBack: read.fellBack } : {}) };

  // AI 讀完再過濾一次（2026-12-09 Camilla 選甲）：截圖、PDF 裡的電話、代號如果被抄進項目文字，遮掉才回給使用者存
  const out = read.output && {
    ...read.output,
    days: read.output.days.map(d => ({
      ...d,
      stay: d.stay && redactText(d.stay),
      items: d.items.map(it => ({ ...it, text: redactText(it.text), searchName: it.searchName && redactText(it.searchName) })),
    })),
  };
  const itemCount = out?.days.reduce((n, d) => n + d.items.length, 0) ?? 0;
  // 情況 ④ 完全不像行程：沒讀到任何項目。原文留在輸入框，每一行列成草稿卡片（畫面做）
  if (!out || itemCount === 0) {
    logUsage({ status: "unreadable", chars: length, ...fileLog, admin, ...cost });
    monitor("unreadable", length, ai);
    return NextResponse.json({ status: "unreadable", reason: out ? "沒找到地點或行程項目" : "讀出來的格式不對", remaining });
  }

  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) {
    fail("no_maps_key");
    logUsage({ status: "no_maps_key", chars: length, ...fileLog, ...cost, refunded: true });
    monitor("no_maps_key", length, ai);
    return NextResponse.json({ status: "error", message: "伺服器沒有設定地圖金鑰，這次不算次數", remaining: await refund() });
  }
  // 對地點要在 Vercel 中斷之前結束，才來得及退次數、回訊息。被 Vercel 直接中斷的話，使用者只看到「連線失敗」、次數也退不回來
  const msLeft = PLACE_DEADLINE_MS - (Date.now() - started);
  let stopped = false;
  // 時間到之後還在跑的搜尋不要再打 Google（take 回 false），不白花額度
  const searcher = googleSearcher(key, async () => !stopped && gsearchTake("paste"));
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new PlaceTimeout()), Math.max(0, msLeft)); });
  try {
    // 地點依座標對到所在地區的資料（2026-12-16 起不再只限北海道，見 lib/paste/place.ts）。
    // 不在熱門地區的回 null：不對門票，歸到冷門地區（coldRegions，UJM B 站「地區判斷」）
    const result = await Promise.race([toItinerary(out, at => { const r = findRegion(at); return r ? regionData(r.key) : null; }, searcher), timeout]);
    logUsage({ status: "ok", chars: length, ...fileLog, admin, days: out.days.length, items: itemCount, googleCalls: result.googleCalls, unsearched: result.summary.unsearched, ...cost });
    const region = mainRegion(result);
    // 地區代號（規則 1.19，2026-12-21）：看貼進來的行程地區有沒有變（資料飄移）。只記熱門地區的代號，
    // 整份在冷門地區記 other，不記城市與地點：比「讀到幾個地點」多不了多少可認出一個人的資訊
    monitor("ok", length, { ...ai, ...readCounts(result), region: region.matched ? region.key : "other" });
    // runId 給規劃頁：使用者之後確認黃色、刪地點、復原時，加回這一筆（只綁這次讀行程，跟人無關）
    return NextResponse.json({ status: "ok", region: region.key, regionName: region.name, undated: !!out.undated, ...result, remaining, runId });
  } catch (e) {
    stopped = true;
    const slow = e instanceof PlaceTimeout;
    fail(slow ? "place_timeout" : "place_error");
    logUsage({ status: slow ? "place_timeout" : "place_error", chars: length, ...fileLog, ...cost, googleCalls: searcher.calls, ms: Date.now() - started, refunded: true, ...(slow ? {} : { error: String(e).slice(0, 100) }) });
    monitor(slow ? "place_timeout" : "place_error", length, { ...ai, googleCalls: searcher.calls });
    const message = slow
      // 不建議「分成兩段貼」：每貼一次都開一份新的行程，不會接在一起（2026-12-07 Camilla 指出）
      ? "這份行程的地點比較多，對地點花太久了，這次不算次數。請稍後再試，或用搜尋框一個一個加地點"
      : "對地點時出錯了，這次不算次數，請稍後再試";
    return NextResponse.json({ status: "error", message, remaining: await refund() });
  } finally {
    clearTimeout(timer);
  }
}

// ---------- 上線監控的小工具 ----------

/** 台灣時間到小時，例 2026-12-11T21。不留分秒：夠排序、分天就好 */
const hourNow = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).format(new Date()).replace(" ", "T");

/**
 * 免費或付費金鑰。金鑰本身看不出是哪一種，要在 Vercel 跟 GEMINI_API_KEY 一起設 GEMINI_KEY_TIER（free／paid）。
 * 起因：12-09 起正式站免費、付費金鑰輪流換，免費方案常被卡、條款也不同，要分得出哪種讀得差（2026-12-11）
 */
const keyTier = () => (process.env.GEMINI_KEY_TIER === "free" || process.env.GEMINI_KEY_TIER === "paid" ? process.env.GEMINI_KEY_TIER : "unknown");

/**
 * 這次讀的是哪一種來源。截圖配一句短說明（200 字內）還是算截圖：要分得出「讀圖」準不準。
 * 有字 PDF 只送取出的文字（docs），掃描 PDF 才送原檔（pdfs）
 */
function sourceOf(raw: string, images: number, pdfs: number, docs: number): PasteSource {
  const kinds: PasteSource[] = [];
  if (images) kinds.push("image");
  if (pdfs) kinds.push("pdf_scan");
  if (docs) kinds.push("pdf_text");
  if (raw && (!kinds.length || [...raw].length > 200)) kinds.push("text");
  return kinds.length === 1 ? kinds[0] : kinds.length === 0 ? "text" : "mixed";
}

/** 讀出多少、標黃幾筆（兩種原因分開）。只數數字 */
function readCounts(r: PasteResult): Partial<PasteRun> {
  const items = [...r.days.flatMap(d => d.items), ...r.unscheduled];
  const reason = (x: string) => items.filter(i => i.pending?.reason === x).length;
  return {
    days: r.summary.days, places: r.summary.places, custom: r.summary.custom, unscheduled: r.summary.unscheduled,
    unsearched: r.summary.unsearched, transportLines: r.summary.transportLines.length, googleCalls: r.googleCalls,
    pending: items.filter(i => i.pending).length, pendingName: reason("name_mismatch"), pendingFar: reason("far_from_day"),
  };
}

/**
 * 從收到請求算起，對地點最晚到第幾毫秒要結束。Vercel 上限 60 秒（maxDuration），
 * 留 5 秒給退次數（Upstash 最多等 5 秒）與回傳
 */
const PLACE_DEADLINE_MS = 55_000;
class PlaceTimeout extends Error {}

/**
 * 這份行程主要在哪個地區：搜到的地點裡最多的那個（2026-12-16）。
 * 以前寫死北海道，貼維也納的行程時，左邊熱門景點還是札幌、行程名稱叫「北海道」。
 * 都對不到網站的地區就照舊北海道（畫面需要一個地區才能顯示熱門景點）
 */
function mainRegion(r: PasteResult): { key: string; name: string; matched: boolean } {
  const count = new Map<string, { name: string; n: number }>();
  const add = (p: unknown) => {
    const q = p as { lat?: unknown; lng?: unknown } | null;
    if (!q || typeof q.lat !== "number" || typeof q.lng !== "number") return;
    const reg = findRegion({ lat: q.lat, lng: q.lng });
    if (!reg) return;
    const c = count.get(reg.key) ?? { name: reg.name, n: 0 };
    c.n++;
    count.set(reg.key, c);
  };
  for (const d of r.days) for (const it of d.items) add(it);
  for (const it of r.unscheduled) add(it);
  const best = [...count.entries()].sort((a, b) => b[1].n - a[1].n)[0];
  if (best) return { key: best[0], name: best[1].name, matched: true };
  // 整份都在冷門地區（2026-12-16 Camilla 選乙）：規劃頁還是要一個熱門地區的資料包才能打開，先借北海道的；
  // 名稱用冷門地區的，規劃頁再把北海道的分頁藏起來、預設看冷門地區。以前名稱也寫北海道，使用者以為讀錯了
  // 整份都看不出城市（規則 2.1）：不能叫「北海道」，旅客會以為網站猜了一個地方
  if (r.summary.noCity.length && !r.summary.places) return { key: "hokkaido", name: "我的行程", matched: false };
  return { key: "hokkaido", name: r.coldRegions.map(c => c.name).join("・") || regionData("hokkaido").locationInfo.cityName, matched: false };
}
