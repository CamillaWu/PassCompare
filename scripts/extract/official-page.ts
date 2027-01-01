/**
 * 確認票還在不在賣時，先找到官網，而且只認官方頁（功能規格規則 8.38，決定 166，2027-01-01）。
 *
 * 為什麼：考 20 張時，3 張靠旅遊網站或代理商的頁面就變成「可用」。停售的票代理商常常沒撤下，會從這裡混進來。
 * 另外 3 張是 AI 沒找到官網：問法只說「優先找官方頁」，沒有先問官網是哪一個。
 *
 * 誰是官方：AI 說這是哪一種單位，程式再擋掉已知的售票平台和部落格，兩關都過才算。
 * 為什麼不用固定的官方網域清單：那是每個地區都要人先設定的東西，跟全自動找票的目標衝突（12-01 Camilla 選乙）。
 *
 * 這裡只放問法和判斷，不上網，驗收題才能直接考；打開網頁在 region-pages.ts
 */
import { hostOf } from "../../lib/background/official-domain";
import { isSeller, OFFICIAL_ROLES, refuse } from "./alternatives";

/** 從官網首頁往下找，一張票最多開幾頁（首頁、首頁上的連結、再下一層） */
export const WALK = { homes: 1, first: 3, second: 2 };

/**
 * 會自己發行票的平台：發行單位寫的是它，它的網站才算官方（例：Klook Pass）。
 * 只列真的有自家票的，不從網域名稱猜：japan-rail-pass.com 是代理商，名字卻跟票名一樣
 */
const SELF_ISSUERS: [RegExp, RegExp][] = [
  [/klook|客路/i, /(^|\.)klook\./], [/kkday/i, /(^|\.)kkday\./], [/go ?city/i, /(^|\.)gocity\./], [/\bJTB\b/i, /(^|\.)jtb\./], [/\bH\.?I\.?S\.?\b/, /(^|\.)his-(j|usa)\./],
  [/rakuten|楽天|樂天/i, /(^|\.)rakuten\./], [/tiqets/i, /(^|\.)tiqets\./], [/headout/i, /(^|\.)headout\./], [/veltra/i, /(^|\.)veltra\./], [/trip\.com/i, /(^|\.)trip\.com$/],
];

/** ② 找頁面的回答：官網首頁，和每個網址是哪一種單位的 */
export interface Listed { site: string; pages: { url: string; who: string; role: string }[] }
export type Official = "issuer" | keyof typeof OFFICIAL_ROLES | "";

const str = (v: unknown) => typeof v === "string" ? v.trim() : "";
export function readListed(answer: unknown): Listed {
  const a = (answer ?? {}) as { official_site?: unknown; pages?: unknown };
  const pages = (Array.isArray(a.pages) ? a.pages : []).map(p => ({ url: str(p?.url), who: str(p?.who).slice(0, 60), role: str(p?.role).match(/^[a-z_]+/)?.[0] ?? "" })).filter(p => hostOf(p.url));
  return { site: hostOf(str(a.official_site)) ? str(a.official_site) : "", pages };
}

/** 同一個網站：主機一樣，或一個是另一個的子網域（票券頁常放在 tickets. 開頭的子網域） */
export const sameSite = (a: string, b: string) => !!a && !!b && (a === b || a.endsWith(`.${b}`) || b.endsWith(`.${a}`));

/**
 * 這個網址是哪一種官方單位的，不是官方回空字串。
 * 找票那步給的網址沒有附單位，所以看網站：跟 AI 說是官方的那一頁同一個網站才算。
 * 轉址：官方網址被它自己的伺服器轉走的照樣算，落到售票平台就不算
 */
export function officialOf(url: string, finalUrl: string | undefined, listed: Listed, issuer: string): Official {
  const host = hostOf(url), last = hostOf(finalUrl ?? url);
  const roles = listed.pages.filter(p => sameSite(hostOf(p.url), host)).map(p => p.role);
  const role: Official = roles.includes("issuer") || sameSite(hostOf(listed.site), host) ? "issuer" : (roles.find(r => OFFICIAL_ROLES[r]) ?? "");
  // 同一個網站，AI 一下說官方、一下說代理商：不採信
  if (!role || roles.some(r => r === "seller" || r === "other")) return "";
  if ([url, finalUrl ?? url].some(isSeller)) {
    const own = SELF_ISSUERS.some(([name, site]) => name.test(issuer) && site.test(host) && site.test(last));
    return own && role === "issuer" ? "issuer" : "";
  }
  return role;
}

/**
 * 通過原本檢查的頁面，能不能讓票變成「可用」。其他單位的可能是舊介紹，一定要有價格。
 * 發行單位自己的頁，價格或「販售中」要有一個（決定 171，2027-01-01 Camilla 選甲）：停售的 KANSAI THRU PASS 還留在發行單位的票券頁上，
 * 沒有價格、也看不出還在不在賣，以前這樣就過關。有些官網沒把價格寫成文字，所以寫明販售中也算
 */
export const officialOk = (c: { usable: boolean; price: boolean; url: string; finalUrl?: string; ai?: { status: string; verified: { status: boolean } } }, role: Official) =>
  c.usable && ((role === "issuer" && (c.price || (c.ai?.status === "on_sale" && c.ai.verified.status))) || (!!role && role !== "issuer" && c.price && !refuse(c.finalUrl ?? c.url, [])));

/** 官網裡可能通往票券頁的連結文字。pass 要是完整的字，不然 password、passenger 都會中 */
const TICKET_WORD = /きっぷ|切符|乗車券|フリーパス|周遊券|一日券|1日券|チケット|票券|車票|票價|套票|優惠票|승차권|이용권|티켓|패스|요금|\b(tickets?|pass(es)?|fares?|tarif\w*|titres?|billets?|bigliett[oi]|biglietteria|bilhetes?|bilheteira|entradas?|abonos?|tarjetas?|fahrkarten?|fahrscheine?|tageskarten?|kaartjes|jízdenky|jegyek|bilety)\b/i;
const NOT_TICKET = /login|log-in|signin|password|account|privacy|cookie|career|採用|ログイン|プライバシー|\.(pdf|jpe?g|png|zip|docx?|xlsx?)(\?|$)/i;
export interface SiteLink { url: string; named: boolean }

/**
 * 一頁上值得往下點的連結，只收同一個網站：連結文字有票名的排最前面，再來是「票券、きっぷ、tickets」這類。
 * score 是 region-pages.ts 比票名的函式，傳進來才不會兩個檔互相引用
 */
export function siteLinks(html: string, base: string, name: string, score: (name: string, text: string) => number, max = 12): SiteLink[] {
  const clean = (u: string) => u.replace(/#.*$/, "").replace(/\/$/, "");
  const found = new Map<string, { url: string; named: boolean; rank: number }>();
  for (const m of html.matchAll(/<a\b[^>]*?href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    let u: URL;
    try { u = new URL(m[1].replace(/&amp;/g, "&"), base); } catch { continue; }
    if (!/^https?:$/.test(u.protocol) || !sameSite(hostOf(u.href), hostOf(base)) || clean(u.href) === clean(base)) continue;
    let path = u.pathname;
    try { path = decodeURIComponent(path); } catch { /* 網址編碼壞掉就看原樣 */ }
    // 連結是圖片時，文字寫在 alt
    const label = `${m[2].replace(/<[^>]+>/g, " ")} ${[...m[2].matchAll(/alt=["']([^"']+)["']/gi)].map(a => a[1]).join(" ")}`.replace(/\s+/g, " ").trim();
    if (NOT_TICKET.test(u.href) || NOT_TICKET.test(label)) continue;
    const s = score(name, label), named = s >= 0.6;
    const rank = named ? 2 + s : TICKET_WORD.test(label) ? 1 : TICKET_WORD.test(path.replace(/[-_/.]/g, " ")) ? 0.5 : 0;
    const key = clean(u.href), old = found.get(key);
    if (rank > (old?.rank ?? 0)) found.set(key, { url: u.href.replace(/#.*$/, ""), named, rank });
  }
  return [...found.values()].sort((a, b) => b.rank - a.rank).slice(0, max).map(({ url, named }) => ({ url, named }));
}

/** 從哪個首頁開始找：AI 給的官網，沒有就用官方網址的首頁。擋住程式的網站、售票平台不找（平台太大，也不是官網） */
export function homesToWalk(listed: Listed, blocked: string[]): string[] {
  const urls = [listed.site, ...listed.pages.filter(p => p.role === "issuer").map(p => p.url)].filter(Boolean);
  return [...new Set(urls.filter(u => !isSeller(u) && !blocked.some(b => sameSite(hostOf(u), b))).map(u => u === listed.site ? u : `${new URL(u).origin}/`))].slice(0, WALK.homes);
}

/** 第一次搜尋（規則 8.38 第 1 步）：先問官網是哪一個，再找票的頁面 */
export const findPrompt = (name: string, issuer: string, region: string) => `請上網找「${name}」（發行單位：${issuer || "不明"}，地區：${region}）這張票的官方頁面。分兩步：
1. 先找發行單位自己的官方網站，記下首頁網址。發行單位寫了好幾家時，找主要的那一家；沒寫清楚就先查是誰發行的。
2. 再找官網裡這張票的頁面。用當地語言和英文搜尋；搜不到就把票名縮短成最核心的字，或改搜「業者名稱＋票種」（例：一日乘車券、day ticket）。沒有單獨一頁時，列出寫著這張票的票價或票券總覽頁。
官網以外，觀光局、政府、交通聯盟、共同發行或合作的單位寫著這張票和價格的頁面也可以列。官方有繁體中文版的頁面也要列（例：JR 東日本的 /zh-CHT/ 頁）。

不要列售票平台、代理商、旅行社、旅遊資訊網站、部落格、新聞、百科。只有一種例外：這張票就是那個平台自己發行的。
不用判斷這張票現在還有沒有在賣。

只輸出 JSON，不要其他文字：
{"official_site": "發行單位官網的首頁網址；找不到就留空字串",
 "pages": [{"url": "網址", "who": "這個網站是哪個單位的", "role": "issuer（發行單位自己）| tourism_board（觀光局）| government（政府）| transport（交通業者或交通聯盟）| partner（共同發行或合作的單位）| seller（售票平台、代理商、旅行社）| other（其他，包含旅遊資訊網站）"}]}
pages 最多 4 筆，只列你在搜尋結果裡實際看到的網址，不要自己拼。看不出是哪個單位就寫 other，不要猜。`;

/** 再搜一次（規則 8.38 第 3 步）：沒有被擋，只是沒找到。被擋的走規則 8.37 的問法 */
export const againPrompt = (name: string, issuer: string, region: string, tried: string[]) => `「${name}」（發行單位：${issuer || "不明"}，地區：${region}）這張票，已經找過一次，還沒找到能確認的官方頁面。請換別的說法再找一次。
- 票名可能寫得跟官網不同：去掉括號和公司名，只留核心的字；試當地語言、英文和舊的寫法
- 用「業者名稱＋票種」「地區＋票種」搜尋，也找寫著很多種票的總覽頁
- 發行單位的官網沒有時，找當地或國家的觀光局、市政府、交通聯盟、共同發行或合作的交通業者
${tried.length ? `- 這些已經試過，不要再列：${tried.join("、")}\n` : ""}
不要列售票平台、代理商、旅行社、旅遊資訊網站、部落格、新聞、百科，也不要列已經改名或停售的舊版票。

只輸出 JSON：
{"pages": [{"url": "網址", "who": "這個網站是哪個單位的", "role": "issuer（發行單位自己）| tourism_board（觀光局）| government（政府）| transport（交通業者或交通聯盟）| partner（共同發行或合作的單位）| other（其他）"}]}
pages 最多 3 筆，只列你在搜尋結果裡實際看到的網址，不要自己拼；找不到就給空陣列。`;
