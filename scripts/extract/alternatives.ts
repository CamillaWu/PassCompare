/**
 * 確認票還在不在賣時，官網擋住程式就改找別的官方頁（功能規格規則 8.37，決定 165，2027-01-01 Camilla 選甲）。
 *
 * 為什麼：考 16 張沒看過的票，I amsterdam City Card 和新版 JR EAST PASS 都還在賣，官網卻擋住程式，只能標「無法確認」。
 * 擋住就是網站不想被程式讀，不換方法硬闖（決定 151），改看觀光局、合作業者這些准許程式讀的頁面。
 * 為什麼不收代理商：停售的票代理商常常沒撤下，JTB 美國還列著停售的舊版 JR EAST PASS。
 *
 * 這裡只放問法和判斷，不上網，驗收題才能直接考；打開網頁在 region-pages.ts
 */
import { hostOf, onAllowedHost } from "../../lib/background/official-domain";
import { NO_AUTOMATED } from "../../lib/monitor/targets";

/** 一張票最多打開幾個替代頁 */
export const MAX_ALTERNATIVES = 3;

/**
 * 代理商、售票平台、部落格、百科：AI 說它是官方單位也不收。比對的是網域裡的一節（klook.com、tw.klook.com、klook.co.jp 都算）。
 * 名單一定列不完，所以還要 AI 先說這是哪一種單位；兩關都過才打開
 */
const SELLERS = new Set(["klook", "kkday", "getyourguide", "viator", "tiqets", "headout", "musement", "civitatis", "trip", "expedia", "tripadvisor", "booking", "agoda", "pelago", "hellotickets",
  "attractiontickets", "tripster", "gocity", "raileurope", "jrpass", "japan-rail-pass", "jtbusa", "jtb", "his-usa", "his-j", "veltra", "rakuten", "activityjapan", "asoview", "jorudan", "gltjp", "feverup", "isango", "ticketmaster",
  // 2027-01-01 考試時讓票過關的旅遊網站和代理商（規則 8.38）
  "amsterdamtips", "nol", "interpark", "trazy", "rome2rio", "timeout", "lonelyplanet", "japan-guide", "matcha-jp", "livejapan",
  "blogspot", "medium", "pixnet", "ameblo", "note", "hatenablog", "wordpress", "wikipedia", "wikivoyage", "reddit", "facebook", "instagram", "youtube"]);
export const isSeller = (url: string) => hostOf(url).split(".").some(part => SELLERS.has(part));

/**
 * 條款查過、不准程式讀取或存下內容的網站（程式讀不懂條款，只能由人查過再加）。
 * 前兩個 2026-12 查每天比對的替代頁時發現（規則 8.3.8），japan.travel 2027-01-01 查：內容不得複製或存下
 */
const TERMS_FORBID = ["turismoroma.it", "visitkorea.or.kr", "japan.travel", ...Object.keys(NO_AUTOMATED).map(h => h.replace(/^www\./, ""))];

/** 哪幾種單位算官方。AI 要從這裡面選，其他答案（代理商、媒體、空白）一律不收 */
export const OFFICIAL_ROLES: Record<string, string> = { tourism_board: "觀光局", government: "政府", transport: "交通業者或交通聯盟", partner: "共同發行或合作的單位" };

type Seen = { url: string; finalUrl?: string; kind: string; status: string; usable: boolean };

/** 被擋的網站（售票平台被擋不算：那本來就不是要找的官網） */
export function blockedSites(checks: Seen[]): string[] {
  return [...new Set(checks.filter(c => c.status.startsWith("擋") && c.kind === "其他網站" && !isSeller(c.finalUrl ?? c.url)).flatMap(c => [c.url, c.finalUrl ?? ""]).map(hostOf).filter(Boolean))];
}

/** 要不要找替代頁：還沒有能買的頁面，而且官網擋住程式。網址錯了（404）不是擋，不在這條規則裡 */
export const needsAlternative = (checks: Seen[]) => !checks.some(c => c.usable) && blockedSites(checks).length > 0;

export const alternativePrompt = (name: string, issuer: string, region: string, blocked: string[]) => `請上網查「${name}」（發行單位：${issuer || "不明"}，地區：${region}）這張票，還有哪些官方單位的網頁寫著這張票和它的價格。
發行單位的網站打不開，所以要找別的官方單位，例如：當地或國家的觀光局、市政府、交通聯盟、共同發行或合作的交通業者、票裡包含的博物館。
用當地語言和英文都搜尋看看。

不要列這些：
- 打不開的網站：${blocked.join("、")}
- 售票平台、代理商、旅行社、部落格、新聞、百科
- 只有寫到票名、沒有寫價格的頁面
- 已經改名或停售的舊版票

只輸出 JSON：
{"pages": [{"url": "網址", "who": "這個網站是哪個單位的", "role": "tourism_board（觀光局）| government（政府）| transport（交通業者或交通聯盟）| partner（共同發行或合作的單位）| other（其他）"}]}
pages 最多 ${MAX_ALTERNATIVES} 筆，只列你在搜尋結果裡實際看到的網址，不要自己拼；找不到就給空陣列。`;

export interface Alternative { url: string; who: string; role: string }

/** AI 找到的頁面，哪些可以打開。不收的寫出原因，報告看得到。allowIssuer：官網沒被擋、只是沒找到時，發行單位自己的頁也收（規則 8.38） */
export function pickAlternatives(answer: unknown, blocked: string[], tried: string[], allowIssuer = false): { open: Alternative[]; dropped: { url: string; why: string }[] } {
  const open: Alternative[] = [], dropped: { url: string; why: string }[] = [];
  const list = (answer as { pages?: unknown } | null)?.pages;
  for (const p of Array.isArray(list) ? list : []) {
    const url = String(p?.url ?? ""), role = String(p?.role ?? "").match(/^[a-z_]+/)?.[0] ?? "";
    const why = refuse(url, blocked) || (!OFFICIAL_ROLES[role] && !(allowIssuer && role === "issuer") ? "不是官方單位" : tried.includes(url) || open.some(o => o.url === url) ? "已經開過" : open.length >= MAX_ALTERNATIVES ? "超過上限" : "");
    if (why) dropped.push({ url, why }); else open.push({ url, who: String(p?.who ?? "").slice(0, 60) || hostOf(url), role: OFFICIAL_ROLES[role] ?? "發行單位" });
  }
  return { open, dropped };
}

/** 這個網址為什麼不能當替代頁；可以就回空字串。轉址後的落點也要用這個再查一次 */
export function refuse(url: string, blocked: string[]): string {
  if (!url.startsWith("https://") || !hostOf(url)) return "不是 https 網址";
  if (onAllowedHost(url, blocked)) return "擋住程式的網站，不再打開";
  if (onAllowedHost(url, TERMS_FORBID)) return "網站條款不准程式讀取";
  if (isSeller(url)) return "售票平台、代理商或部落格";
  return "";
}

/** 打開之後能不能當證據：原本的檢查全過，而且一定要看得到價格（只有票名可能是舊介紹），轉址也沒落到不能用的網站 */
export const alternativeOk = (c: { usable: boolean; price: boolean; url: string; finalUrl?: string }, blocked: string[]) =>
  c.usable && c.price && !refuse(c.finalUrl ?? c.url, blocked);
