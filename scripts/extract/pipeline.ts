/**
 * 讀條款成合約：上線流程（PRD 4.2，2026-11-25）
 *
 *   讀條款 → 格式檢查（不合格把錯誤丟回重寫，最多 2 次）→ 讀兩次比對 → 人工確認 → 存進資料
 *
 * 人工確認只分兩級：
 *   - 影響金額的（售價、效期、起算、涵蓋設施、交通規則、排除）：兩次不一致的要確認；排除不管一不一致都要確認。
 *     沒確認完不會上線
 *   - 只顯示的（折扣與優惠、購買須知、頁面日期）：全部列出，可以晚點確認。沒確認前先上線，畫面標「AI 讀取，未經人工確認」
 *
 * 執行：
 *   npm run extract:pipeline -- read hakodate      讀兩次，產生確認清單（vault 的 03 驗證/確認清單/）
 *   npm run extract:pipeline -- sheet hakodate     用最近一次讀取重產確認清單（不花錢）
 *   npm run extract:pipeline -- approve hakodate   讀確認清單的勾選，組成通票，寫進 lib/mock/extracted/
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "fs";
import { join, resolve } from "path";
import { ROOT, DOCS, MODEL, TICKETS, readTicket, requireEnv, toPass, checkChannelUrls } from "./lib";
import { guardPriceChange, guardTwoReads, type GuardIssue } from "../../lib/algorithm/data-guard";

/** 確認清單放在 vault（F8_DOCS_DIR 是 vault 的 3 Resources/PDFs） */
const REVIEW_DIR = resolve(DOCS, "../../1 Projects/票券通卡比價王/03 驗證/確認清單");
const runsDir = join(ROOT, ".extract-runs");

/** 上線用的設定：輸出檔、id、適用城市。只有寫在這裡的票能 approve */
const OUTPUT: Record<string, { file: string; exportName: string; id: string; cities: string[]; summary: string }> = {
  hakodate: {
    file: "hakodate-1day.ts", exportName: "HAKODATE_1DAY", id: "pass_TRN_HKD_1DAY", cities: ["函館"],
    summary: "市電全線＋函館巴士指定區間，當天到末班車。",
  },
};

// ───────── 欄位：怎麼比、怎麼顯示 ─────────

const norm = (s: unknown) => String(s ?? "").normalize("NFKC").replace(/[\s\p{P}\p{S}]/gu, "").toLowerCase();
const sorted = (xs: string[]) => [...xs].sort();

type Item = {
  key: string;
  label: string;
  money: boolean;
  /** 不管兩次一不一致都要給人看 */
  alwaysReview: boolean;
  get: (raw: any) => any;
  set: (raw: any, value: any) => void;
  /** 比對用：只留有意義的部分（說明文字每次措辭不同，不比） */
  canon: (v: any) => string;
  show: (v: any) => string[];
  /** 給確認的人看：這欄是什麼、要確認什麼 */
  hint: string;
};

const MODE = { subway: "地鐵", rail: "鐵路", bus: "巴士", tram: "路面電車", monorail: "單軌", ferry: "渡輪", ropeway: "纜車" } as Record<string, string>;
const scopeText = (s: any) =>
  s?.kind === "all_lines" ? "全線"
  : s?.kind === "listed_lines" ? `只有這些路線：${(s.lines ?? []).map((l: any) => l.nameInTerms).join("、")}`
  : s?.kind === "listed_stations" ? `車站清單 ${(s.stations ?? []).length} 站${s.incomplete ? "（不完整）" : "（完整）"}：${(s.stations ?? []).map((x: any) => x.nameInTerms).join("、")}`
  : s?.kind === "map_area" ? `依範圍判斷（${s.note ?? ""}）`
  : JSON.stringify(s);
const CERTAINTY = { stated: "寫清楚", unclear: "沒寫清楚", conflicting: "來源衝突" } as Record<string, string>;
const offerText = (o: any) =>
  o?.kind === "percent" ? `折 ${o.value}%` : o?.kind === "amount" ? `折抵 ${o.value}` : o?.kind === "gift" ? `贈品：${o.text}` : `其他：${o?.text ?? ""}`;

const REFUND: Record<string, string> = { refundable: "可以退", not_after_activation: "開通後不能退", non_refundable: "不能退" };
const CHANNEL: Record<string, string> = { official_site: "官網", official_app: "官方 App", counter: "窗口", ticket_machine: "售票機", authorized_agent: "代理商", official_info: "官方說明頁" };
const OBTAIN: Record<string, string> = { digital: "手機 QR 碼直接用", exchange_required: "要到窗口換票", physical: "當場拿到實體票", card_then_charge: "要先買實體卡再儲值" };

const ITEMS: Item[] = [
  { key: "price", label: "售價", hint: "大人一張的票價。", money: true, alwaysReview: false,
    get: r => r.price, set: (r, v) => { r.price = v; }, canon: v => JSON.stringify(v), show: v => [String(v ?? "（沒填）")] },
  { key: "validity", label: "效期", hint: "票可以用多久。注意「當天到末班車」和「24 小時」不一樣。", money: true, alwaysReview: false,
    get: r => r.validity, set: (r, v) => { r.validity = v; }, canon: v => JSON.stringify(v),
    show: v => [v?.type === "continuous_hours" ? `啟用後 ${v.hours} 小時` : v?.type === "calendar_days" ? `${v.days} 個日曆日` : v?.type === "consecutive_days" ? `連續 ${v.days} 天` : JSON.stringify(v)] },
  { key: "startTrigger", label: "起算方式", hint: "從哪一天開始算效期。", money: true, alwaysReview: false,
    get: r => r.startTrigger, set: (r, v) => { r.startTrigger = v; }, canon: v => String(v),
    show: v => [({ first_use: "開始使用那天", specified_date: "買的時候指定日期", purchase: "購買或儲值那天" } as Record<string, string>)[v] ?? "（沒填）"] },
  { key: "coverage", label: "涵蓋設施（票價已包含）", hint: "買了票就能免費進去的設施。只是出示票券打折、送東西的不算，那些在第二段的「折扣與優惠」。", money: true, alwaysReview: false,
    get: r => r.coverage ?? [], set: (r, v) => { r.coverage = v; },
    canon: v => JSON.stringify(sorted((v ?? []).map((c: any) => `${c.mode}|${c.quota ?? ""}|${norm(c.nameInTerms)}`))),
    show: v => (v ?? []).length ? v.map((c: any) => `${c.nameInTerms}｜${c.mode === "quota" ? `任選 ${c.quota}` : "免費"}${(c.conditions ?? []).length ? `｜${c.conditions.map((k: any) => k.text ?? k.kind).join("、")}` : ""}`) : ["沒有"] },
  { key: "rules", label: "交通規則", hint: "這張票可以搭哪些交通工具、哪些範圍。", money: true, alwaysReview: false,
    get: r => r.transportCoverage?.rules ?? [], set: (r, v) => { r.transportCoverage = { ...(r.transportCoverage ?? {}), rules: v }; },
    canon: v => JSON.stringify(sorted((v ?? []).map((x: any) => JSON.stringify({
      ops: sorted((x.operators ?? []).map((o: any) => norm(o.nameInTerms))), modes: sorted(x.modes ?? []),
      scope: x.scope?.kind, label: x.scope?.label ?? null, incomplete: !!x.scope?.incomplete,
      list: sorted([...(x.scope?.lines ?? []), ...(x.scope?.stations ?? [])].map((l: any) => norm(l.nameInTerms))),
      certainty: x.certainty ?? "stated",
    })))),
    show: v => (v ?? []).length ? v.map((x: any) =>
      `業者：${(x.operators ?? []).map((o: any) => o.nameInTerms).join("、") || "（不限）"}｜${(x.modes ?? []).map((m: string) => MODE[m] ?? m).join("、")}｜${scopeText(x.scope)}｜${CERTAINTY[x.certainty ?? "stated"]}${x.certaintyNote ? `：${x.certaintyNote}` : ""}`) : ["不含交通"] },
  { key: "exclusions", label: "交通排除", hint: "條款寫明「不能搭」或「要補錢」的路線（例如氣候同行卡排除新盆唐線）。要確認：條款裡有沒有這種路線、AI 有沒有漏。漏掉的話，網站會把要付錢的路段算成免費。", money: true, alwaysReview: true,
    get: r => r.transportCoverage?.exclusions ?? [], set: (r, v) => { r.transportCoverage = { ...(r.transportCoverage ?? {}), exclusions: v }; },
    canon: v => JSON.stringify(sorted((v ?? []).map((e: any) => `${e.kind}|${norm(e.nameInTerms)}`))),
    show: v => (v ?? []).length ? v.map((e: any) => `${e.nameInTerms}${e.kind === "surcharge" ? "（要補費）" : ""}${e.note ? `｜${e.note}` : ""}`) : ["沒有"] },
  { key: "perks", label: "折扣與優惠", hint: "出示票券才有的折扣或贈品，不算進比價，只顯示給使用者看。要確認：店家有沒有漏、折扣或贈品對不對。", money: false, alwaysReview: true,
    get: r => r.perks ?? [], set: (r, v) => { r.perks = v; },
    canon: v => JSON.stringify(sorted((v ?? []).map((k: any) => `${norm(k.nameInTerms)}|${k.offer?.kind}|${k.offer?.value ?? ""}`))),
    show: v => (v ?? []).length ? v.map((k: any) => `${k.nameInTerms}｜${offerText(k.offer)}${k.note ? `｜${k.note}` : ""}`) : ["沒有"] },
  { key: "purchaseNotes", label: "購買須知", hint: "誰可以買、怎麼付錢、買了多久內要開始用。要確認：有沒有漏掉重要限制。沒填代表條款沒寫。", money: false, alwaysReview: true,
    get: r => r.purchaseNotes, set: (r, v) => { if (v === undefined) delete r.purchaseNotes; else r.purchaseNotes = v; },
    canon: v => JSON.stringify({ e: v?.eligibility ?? null, p: sorted(v?.paymentMethods ?? []), d: v?.activationDeadline ?? null,
      c: v?.cardRestriction ? (v.cardRestriction.certainty ?? "stated") : null, r: v?.refund?.kind ?? null }),
    show: v => v ? [
      `購買資格：${v.eligibility === undefined ? "（沒填）" : JSON.stringify(v.eligibility)}`,
      `付款方式：${(v.paymentMethods ?? []).join("、") || "（沒填）"}`,
      `只收當地發行的卡：${v.cardRestriction ? `是（${CERTAINTY[v.cardRestriction.certainty ?? "stated"]}）${v.cardRestriction.note ? `｜${v.cardRestriction.note}` : ""}` : "（沒填）"}`,
      `退票：${v.refund ? `${REFUND[v.refund.kind] ?? v.refund.kind}${v.refund.note ? `｜${v.refund.note}` : ""}` : "（沒填）"}`,
      `啟用期限：${v.activationDeadline ? JSON.stringify(v.activationDeadline) : "（沒填）"}`,
      `附註：${v.note ?? "（沒有）"}`,
    ] : ["（沒填）"] },
  { key: "purchaseChannels", label: "購買管道", hint: "在哪裡買、買到的是什麼（手機 QR 碼、要換票、要先買實體卡）。要確認：管道有沒有漏、取得方式對不對。連結不在官方網域、官方檔案裡也沒出現的，會自動拿掉（決定 37）。", money: false, alwaysReview: true,
    get: r => r.purchaseChannels ?? [], set: (r, v) => { r.purchaseChannels = v; },
    canon: v => JSON.stringify(sorted((v ?? []).map((c: any) => `${c.kind}|${norm(c.name)}|${c.obtain ?? ""}|${c.deviceRestriction ? 1 : 0}`))),
    show: v => (v ?? []).length ? v.map((c: any) =>
      `${CHANNEL[c.kind] ?? c.kind}：${c.name}｜${c.obtain ? OBTAIN[c.obtain] ?? c.obtain : "取得方式沒寫"}${c.deviceRestriction ? `｜裝置限制：${c.deviceRestriction}` : ""}${c.url ? `｜${c.url}` : ""}${c.note ? `｜${c.note}` : ""}`) : ["（沒寫）"] },
  { key: "sources", label: "頁面更新日期", hint: "條款頁面自己標示的資料日期，讓使用者知道資料多舊。要確認：日期對不對。", money: false, alwaysReview: true,
    get: r => r.sources ?? [], set: (r, v) => { r.sources = v; },
    canon: v => JSON.stringify(sorted((v ?? []).filter((s: any) => s.source_updated_at).map((s: any) => `${s.id}|${s.source_updated_at}`))),
    show: v => { const d = (v ?? []).filter((s: any) => s.source_updated_at); return d.length ? d.map((s: any) => `${s.id}：${s.source_updated_at}`) : ["都沒有標"]; } },
];

/** 這個欄位的引文（最多 3 句，給人對照原文） */
function quotes(item: Item, raw: any): string[] {
  const v = item.get(raw);
  const ev: any[] = Array.isArray(v) ? v.flatMap((x: any) => x?.evidence ?? []) : v?.evidence ?? raw.fieldEvidence?.[item.key] ?? [];
  return ev.slice(0, 3).map(e => `${e.sourceId}「${String(e.quote).replace(/\n/g, " ")}」`);
}

// ───────── read：讀兩次、產生確認清單 ─────────

async function read(key: string) {
  requireEnv();
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const dir = join(runsDir, `pipeline-${key}-${stamp}`);
  mkdirSync(dir, { recursive: true });
  const reads = [];
  for (const tag of ["1", "2"]) {
    console.log(`第 ${tag} 次讀取…`);
    const r = await readTicket(key, 2);
    writeFileSync(join(dir, `read-${tag}.json`), JSON.stringify({ ...r, model: MODEL }, null, 2));
    console.log(r.error ? `  重寫 ${r.attempts.length - 1} 次後仍不合格：${r.error}` : `  完成${r.attempts.length > 1 ? `（重寫 ${r.attempts.length - 1} 次後合格）` : ""}`);
    reads.push(r);
  }
  writeSheet(key, dir);
}

/** 從存好的兩次讀取產生確認清單（改清單格式時可以重產，不用重讀、不花錢） */
function writeSheet(key: string, dir: string) {
  const ok = ["1", "2"].map(t => JSON.parse(readFileSync(join(dir, `read-${t}.json`), "utf8"))).filter(r => !r.error);
  if (!ok.length) {
    console.log("\n兩次都不合格，這張票要人工處理。原始輸出在", dir);
    return;
  }
  // 連結檢查先做（決定 37），清單上看到的就是會上線的
  const checked = ok.map(r => checkChannelUrls(key, r.parsed));
  const [a, b] = [checked[0].raw, checked[1]?.raw];
  const single = !b;
  const removed = [...new Set(checked.flatMap(c => c.removed))];

  const out: string[] = [
    `# 確認清單：${TICKETS[key].name}`, ``,
    `批次：\`${dir.replace(ROOT + "/", "")}\`　模型：${MODEL}`, ``,
    ...(single ? [`⚠️ 只有一次讀取合格，沒辦法比對，所有欄位都列出來。`, ``] : []),
    `AI 把這張票的官方條款讀了兩次。這份清單只列出要你看的地方：每一項有「這是什麼」、AI 讀到的內容、原文，請對照原文勾一個。`,
    `**第一段勾完才能上線**；第二段可以之後再勾，沒勾之前網站會標「AI 讀取，未經人工確認」。`,
    `勾完跟 Claude 說，或執行 \`npm run extract:pipeline -- approve ${key}\`。`, ``,
    ...(() => {
      const issues = guardRead(key, a?.price, b?.price);
      if (!issues.length) return [];
      const changed = issues.some(i => i.reason.includes("改正公告"));
      return [`🛑 **資料守門擋下**（會讓錢算錯，處理好才能上線）：`, ...issues.map(i => `- ${i.reason}`), ``,
        ...(changed ? [`價格變動大：請到官網找改正公告，找到就勾下面並貼網址；找不到就不能照新價格上線。`, ``, `- [ ] ${ANNOUNCEMENT}`, `公告網址：`, ``] : [])];
    })(),
    ...(removed.length ? [`⚠️ **拿掉的購買連結**（不是 https，或不在官方網域、官方檔案裡也沒出現；管道名稱保留）：`, ...removed.map(r => `- ${r}`), ``] : []),
  ];
  const auto: string[] = [];
  for (const money of [true, false]) {
    out.push(money ? `## 一、影響金額（上線前必須確認）` : `## 二、只顯示（可以之後再確認）`, ``);
    for (const item of ITEMS.filter(i => i.money === money)) {
      const same = !single && item.canon(item.get(a)) === item.canon(item.get(b));
      if (same && !item.alwaysReview) { auto.push(`- **${item.label}**：${item.show(item.get(a)).join("；")}`); continue; }
      out.push(`### ${item.label}`, ``, `**這是什麼**：${item.hint}`, ``);
      if (single || same) {
        out.push(single ? `只有一次：` : `兩次一致：`, ...item.show(item.get(a)).map(l => `- ${l}`), ``);
        const q = quotes(item, a);
        if (q.length) out.push(`原文：`, ...q.map(x => `> ${x}`), ``);
        out.push(`- [ ] 正確`, `- [ ] 不對`, ``);
      } else {
        for (const [n, r] of [[1, a], [2, b]] as const) {
          out.push(`第 ${n} 次：`, ...item.show(item.get(r)).map(l => `- ${l}`), ``);
          const q = quotes(item, r);
          if (q.length) out.push(`原文：`, ...q.map(x => `> ${x}`), ``);
        }
        out.push(`- [ ] 用第 1 次`, `- [ ] 用第 2 次`, `- [ ] 兩次都不對`, ``);
      }
    }
    if (money && auto.length) out.push(`**不用確認**（兩次讀到的一樣，自動通過；列出來讓你知道 AI 讀到什麼）：`, ``, ...auto, ``);
  }
  mkdirSync(REVIEW_DIR, { recursive: true });
  const sheet = join(REVIEW_DIR, `【確認】${TICKETS[key].name}.md`);
  writeFileSync(sheet, out.join("\n"));
  writeFileSync(join(dir, "確認清單.md"), out.join("\n"));
  console.log(`\n確認清單：${sheet}`);
}

// ───────── 資料守門（PRD 4.2，2026-11-26）：跟比價引擎同一套規則 ─────────

/** 上次上線的價格（從已經產生的 lib/mock/extracted 檔案讀）。沒上線過就沒有 */
function previousPrice(key: string): number | undefined {
  const cfg = OUTPUT[key];
  const path = cfg && join(ROOT, "lib/mock/extracted", cfg.file);
  if (!path || !existsSync(path)) return undefined;
  const m = readFileSync(path, "utf8").match(/"price":\s*(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : undefined;
}

/** 讀取結果要擋下的地方。兩次讀取價格不同由確認清單的「用第 1／2 次」處理，所以 approve 時不再算 */
function guardRead(key: string, price: number | undefined, other?: number): GuardIssue[] {
  const issues: GuardIssue[] = [];
  if (price === undefined || !(price > 0)) issues.push({ level: "block", reason: `價格是 ${price}，不可能是真的` });
  const two = other === undefined ? null : guardTwoReads(price, other);
  if (two) issues.push(two);
  const change = price ? guardPriceChange(previousPrice(key), price) : null;
  if (change) issues.push(change);
  return issues;
}

const ANNOUNCEMENT = "已找到官方改正公告";

// ───────── approve：讀勾選、組成通票 ─────────

function approve(key: string) {
  const cfg = OUTPUT[key];
  if (!cfg) { console.error(`「${key}」還沒有上線設定（pipeline.ts 的 OUTPUT）`); process.exit(1); }
  const sheet = readFileSync(join(REVIEW_DIR, `【確認】${TICKETS[key].name}.md`), "utf8");
  const dirName = sheet.match(/批次：`([^`]+)`/)?.[1];
  if (!dirName) throw new Error("確認清單裡找不到批次");
  const dir = join(ROOT, dirName);
  const reads = ["1", "2"].map(t => JSON.parse(readFileSync(join(dir, `read-${t}.json`), "utf8"))).filter(r => !r.error);
  const [a, b] = [reads[0].parsed, reads[1]?.parsed];

  // 每個 ### 區塊裡勾了哪一個
  const ticked = new Map<string, string>();
  for (const block of sheet.split(/^### /m).slice(1)) {
    const label = block.split("\n")[0].trim();
    const marks = [...block.matchAll(/^- \[[xX]\] (.+?)(?:\s+✅.*)?$/gm)].map(m => m[1].trim());
    if (marks.length > 1) throw new Error(`「${label}」勾了不只一個`);
    if (marks.length) ticked.set(label, marks[0]);
  }

  const result = JSON.parse(JSON.stringify(a));
  const problems: string[] = [];
  let displayConfirmed = true;
  for (const item of ITEMS) {
    const listed = sheet.includes(`### ${item.label}\n`);
    if (!listed) continue; // 自動通過：用第 1 次（跟第 2 次一樣）
    const t = ticked.get(item.label);
    const fine = t === "正確" || t === "用第 1 次" || t === "用第 2 次";
    if (t === "用第 2 次") item.set(result, item.get(b));
    if (item.money) {
      if (!t) problems.push(`「${item.label}」還沒勾`);
      else if (!fine) problems.push(`「${item.label}」勾了「${t}」，要先修好才能上線`);
    } else if (!fine) {
      displayConfirmed = false;
      if (t) item.set(result, item.key === "perks" || item.key === "sources" ? [] : undefined); // 兩次都不對：先不顯示
    }
  }
  // 資料守門：用確認後的價格再檢查一次
  let announcement: string | undefined;
  for (const issue of guardRead(key, result.price)) {
    if (issue.reason.includes("改正公告")) {
      const ok = new RegExp(`^- \\[[xX]\\] ${ANNOUNCEMENT}`, "m").test(sheet);
      announcement = sheet.match(/^公告網址：\s*(https:\/\/\S+)/m)?.[1];
      if (!ok || !announcement) problems.push(`${issue.reason}（勾「${ANNOUNCEMENT}」並貼 https 網址）`);
    } else problems.push(issue.reason);
  }
  if (problems.length) {
    console.log("還不能上線：\n" + problems.map(p => `- ${p}`).join("\n"));
    process.exit(1);
  }
  const { pass, error } = toPass(key, result);
  if (!pass) throw new Error(`組出來的通票格式不合格：${error}`);

  const final = {
    ...pass,
    id: cfg.id,
    applicableArea: { cities: cfg.cities },
    rawTerms: `由 AI 讀官方條款產生（${MODEL}），影響金額的欄位已人工確認。${cfg.summary}`,
    provenance: { ...pass.provenance, source_name: TICKETS[key].files[0].name },
    // 價格變動大時，人工找到的官方改正公告當依據（PRD 4.2）
    ...(announcement ? { sources: [...(pass.sources ?? []), { id: "price_announcement", tier: "official_other" as const, name: "官方改正公告（人工確認）", url: announcement, fetched_at: new Date().toISOString() }] } : {}),
    // v3.7（決定 41）：記檢查方式。這條舊流程是人工勾確認清單；新流程（程式檢查＋AI 核對）寫 method: "autocheck+ai_verify"
    review: { model: reads[0].modelVersion ?? MODEL, checkedAt: new Date().toISOString(), method: "manual" as const },
  };
  const body = `import { PassSchema, type Pass } from "../../types/schema";

/**
 * ${TICKETS[key].name}：AI 讀官方條款產生、經人工確認的合約資料
 *
 * 由 npm run extract:pipeline 產生，不要手改：要更新就重跑 read、勾確認清單、再 approve。
 * 批次 ${dirName}；確認清單在 vault 的 03 驗證/確認清單/。
 * 影響金額的欄位已確認；只顯示的欄位${displayConfirmed ? "也已確認" : "還沒全部確認，畫面會標「AI 讀取，未經人工確認」"}。
 */
export const ${cfg.exportName}: Pass = PassSchema.parse(${JSON.stringify(final, null, 2)});
`;
  writeFileSync(join(ROOT, "lib/mock/extracted", cfg.file), body);
  console.log(`已寫入 lib/mock/extracted/${cfg.file}（只顯示的欄位${displayConfirmed ? "已確認" : "未全部確認"}）`);
}

// ───────── 主程式 ─────────

async function main() {
  const [cmd, key] = process.argv.slice(2);
  if (!key || !TICKETS[key] || !["read", "sheet", "approve"].includes(cmd)) {
    console.error(`用法：npm run extract:pipeline -- read|sheet|approve <票>，可選：${Object.keys(TICKETS).join("、")}`);
    process.exit(1);
  }
  if (cmd === "read") await read(key);
  else if (cmd === "sheet") {
    const latest = readdirSync(runsDir).filter(d => d.startsWith(`pipeline-${key}-`)).sort().at(-1);
    if (!latest) throw new Error("還沒有讀過這張票");
    writeSheet(key, join(runsDir, latest));
  } else approve(key);
}

main().catch(e => { console.error(e.message ?? e); process.exit(1); });
