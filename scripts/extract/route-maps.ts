/**
 * 路線圖讀取：AI 只讀「哪幾條線、每條線從哪站到哪站」（PRD 決定 70，2026-12-11 Camilla 同意）
 *
 * 為什麼不讓 AI 逐站抄：圖上常只畫主要站（京阪就是這樣漏過小站），逐站抄容易漏；
 * 讀「線＋區間兩端」又短又準，中間站之後用車站資料照順序展開（那一步不用 AI）。
 *
 * 這支只做「讀圖、存結果」，不改任何通票資料：結果存在本機 scripts/private/route-maps/（不進 git），
 * 人看過、展開成車站清單後才會進通票規則。
 *
 * 每張圖讀 2 次（--runs=1 可改）：兩次各自獨立，之後比對不一致的地方才給人看（讀條款資料品管第 2 件）。
 * 讀過的不重讀（結果檔已存在就跳過），中途停掉可以原指令重跑。
 *
 * 用法（付費，Camilla 自己貼）：npm run extract:route-maps -- --provider=claude --max-usd=5
 *   --only=key1,key2  只讀其中幾張；--dry 只列出要讀哪些、不下載不花錢
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, appendFileSync } from "fs";
import { join, extname } from "path";
import { ROOT, DOCS, MODEL, callAI, requireEnv, spent, type Part } from "./lib";

interface MapEntry { key: string; passes: string[]; label: string; url?: string; file?: string }

const arg = (k: string) => process.argv.find(a => a.startsWith(`--${k}=`))?.split("=").slice(1).join("=");
const DRY = process.argv.includes("--dry");
const RUNS = Number(arg("runs") ?? 2);
const ONLY = arg("only")?.split(",");
/** 結果放在原文資料夾旁邊：worktree 裡跑也會寫回主資料夾的 scripts/private，不會散在各 worktree */
const OUT = join(DOCS, "..", "route-maps");

const MIME: Record<string, string> = { ".pdf": "application/pdf", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" };
/** Claude 單張圖片上限約 5 MB；PDF 整個請求上限 32 MB。超過就跳過並說清楚，不硬送（會拿到難懂的 400） */
const MAX_BYTES: Record<string, number> = { "application/pdf": 24e6, default: 4.5e6 };

export const ROUTE_MAP_PROMPT = `你會看到一張交通通票的官方「可搭乘範圍」圖或手冊（附在後面）。請只根據圖上看得到的內容，列出這張票可以搭的每一條路線，以及每條路線可搭的區間「從哪一站到哪一站」。

規則：
1. 不要逐站抄。每條路線只寫可搭區間的兩個端點站（圖上畫出、標成有效範圍的最遠兩站）。同一條線有兩段分開的有效區間就寫兩筆。
2. 站名、路線名、業者名照圖上的原文寫（圖上是英文就寫英文、日文就寫日文），不要翻譯、不要自己補圖上沒有的名字。
3. 圖上明確標成「不能搭」「範圍外」「要另外付費」的路線或區間，寫進 excluded，一樣寫兩個端點。
4. 看不清楚、被圖例擋住、或圖上沒寫端點站名的，不要猜：寫進 unclear，說明是哪一條線、哪裡看不清楚。
5. 巴士、渡輪、纜車也照同樣方式寫；圖上只畫一塊區域、沒有路線的，寫進 areas（照圖上的區域名稱）。
6. 你平常知道的路線知識只能用來辨認圖上的字，不能拿來補圖上沒有的區間。

只輸出一個 JSON 物件，格式：
{
  "sections": [{ "operator": "業者名（圖上有才寫，沒有就空字串）", "line": "路線名", "mode": "rail|subway|tram|bus|ferry|ropeway|other", "from": "端點站", "to": "端點站", "note": "圖上對這段的附註，例如只限普通車；沒有就空字串" }],
  "excluded": [{ "line": "路線名", "from": "", "to": "", "note": "圖上怎麼寫的" }],
  "areas": [{ "name": "區域名", "mode": "bus", "note": "" }],
  "unclear": ["哪一條線、哪裡看不清楚"],
  "mapNote": "整張圖的重要附註（例如圖的日期、圖例說明），沒有就空字串"
}`;

/**
 * 看檔案開頭的位元組判斷真正的類型。2026-12-16 第一次跑就遇到：JR 東日本那張圖網址是 .png、內容其實是 JPEG，
 * 照副檔名送出去 API 會拒收。認不出來才退回副檔名
 */
function sniff(data: Buffer, fallback: string): string {
  if (data.subarray(0, 4).toString("latin1") === "%PDF") return "application/pdf";
  if (data[0] === 0xff && data[1] === 0xd8) return "image/jpeg";
  if (data.subarray(1, 4).toString("latin1") === "PNG") return "image/png";
  if (data.subarray(0, 4).toString("latin1") === "RIFF" && data.subarray(8, 12).toString("latin1") === "WEBP") return "image/webp";
  return fallback;
}

async function load(m: MapEntry): Promise<{ mime: string; data: Buffer; from: string }> {
  if (m.file) {
    const p = join(DOCS, m.file);
    if (!existsSync(p)) throw new Error(`找不到檔案：${m.file}`);
    return { mime: MIME[extname(m.file).toLowerCase()] ?? "", data: readFileSync(p), from: m.file };
  }
  const url = m.url!;
  const ext = extname(new URL(url).pathname).toLowerCase();
  // 下載過就用存下的那份：官方圖會換，兩次讀要讀同一張
  const saved = join(DOCS, `【路線圖】${m.key}${ext}`);
  if (existsSync(saved)) return { mime: MIME[ext] ?? "", data: readFileSync(saved), from: saved };
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) throw new Error(`下載失敗 HTTP ${res.status}：${url}`);
  const data = Buffer.from(await res.arrayBuffer());
  // 專案規則：超過 5 MB 的原文不存，只記網址（這裡網址就在 route-maps.json）
  if (data.length <= 5e6) writeFileSync(saved, data);
  return { mime: MIME[ext] ?? res.headers.get("content-type")?.split(";")[0] ?? "", data, from: url };
}

async function main() {
  const maps = (JSON.parse(readFileSync(join(ROOT, "scripts/extract/route-maps.json"), "utf8")).maps as MapEntry[]).filter(m => !ONLY || ONLY.includes(m.key));
  if (DRY) { for (const m of maps) console.log(`${m.key}\t${m.passes.join(",")}\t${m.url ?? m.file}`); console.log(`共 ${maps.length} 張圖，各讀 ${RUNS} 次`); return; }
  requireEnv();
  mkdirSync(OUT, { recursive: true });
  const failed: string[] = [];
  for (const m of maps) {
    for (let run = 1; run <= RUNS; run++) {
      const out = join(OUT, `${m.key}.run${run}.json`);
      if (existsSync(out)) { console.log(`跳過（已讀過）：${m.key} 第 ${run} 次`); continue; }
      try {
        const f = await load(m);
        f.mime = sniff(f.data, f.mime);
        if (!Object.values(MIME).includes(f.mime)) throw new Error(`不支援的檔案類型：${f.mime || "未知"}`);
        const limit = MAX_BYTES[f.mime] ?? MAX_BYTES.default;
        if (f.data.length > limit) throw new Error(`檔案太大（${(f.data.length / 1e6).toFixed(1)} MB），跳過`);
        const parts: Part[] = [
          { inline_data: { mime_type: f.mime, data: f.data.toString("base64") } },
          { text: `${ROUTE_MAP_PROMPT}\n\n這張圖是：${m.label}` },
        ];
        const r = await callAI([{ role: "user", parts }], { json: true });
        let parsed: unknown = null, parseError: string | null = null;
        try { parsed = JSON.parse(r.text); } catch (e) { parseError = e instanceof Error ? e.message : String(e); }
        writeFileSync(out, JSON.stringify({ key: m.key, passes: m.passes, label: m.label, source: m.url ?? m.file, run, model: r.modelVersion ?? MODEL, readAt: new Date().toISOString(), usage: r.usage, parseError, result: parsed, raw: parsed ? undefined : r.text }, null, 2));
        const n = (parsed as { sections?: unknown[] } | null)?.sections?.length;
        console.log(`讀完：${m.key} 第 ${run} 次${parseError ? "（輸出不是合法 JSON，原文已存）" : `，${n ?? 0} 段`}　累計約 US$${spent().toFixed(3)}`);
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        console.log(`失敗：${m.key} 第 ${run} 次：${msg}`);
        failed.push(`${m.key}#${run}`);
        // 失敗原因也寫進結果資料夾：付費指令是 Camilla 在她的終端機貼的，事後查原因的人看不到畫面
        appendFileSync(join(OUT, "_失敗紀錄.log"), `${new Date().toISOString()}\t${m.key}#${run}\t${msg}\n`);
        // 花費上限到了就整個停，不要每張都撞一次
        if (/花費上限/.test(msg)) { console.log("已達花費上限，停止。已讀完的都存好了。"); summary(failed); return; }
      }
    }
  }
  summary(failed);
}

function summary(failed: string[]) {
  console.log(`\n結果在：${OUT}`);
  console.log(`這次估計花了 US$${spent().toFixed(3)}`);
  if (failed.length) console.log(`沒讀成的：${failed.join("、")}（原指令重跑只會補這些）`);
}

if (require.main === module) main().catch(e => { console.error(e.message ?? e); process.exit(1); });
