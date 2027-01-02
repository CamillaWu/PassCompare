import { getMockData } from "../mock/data";
import { REGIONS } from "../regions";

/**
 * 要盯哪些網址：網站上每個地區、每張通票的官方來源（sources 裡 tier 是 terms 或 official_other 的）。
 * 為什麼直接用 sources：讀條款時就存下來了，不用另外找、不用搜尋（Google 搜尋配額絕對不能超過，這裡完全不用）。
 * 非官方來源（Klook 這類售票平台）不盯：價格常有促銷、每天變，盯了只會誤報；通票價一律照官方原價（12-11 決定）。
 */
/** regionName 是畫面用的中文地區名（/admin 不載入整份地區資料，所以在這裡就帶上） */
/** prices：我們存的票價（含分季價，票面貨幣），規則 8.3.5 拿來對官方頁看不看得到 */
export interface WatchedPass { region: string; regionName?: string; passId: string; name: string; groupName?: string; prices?: number[] }
export interface Target { url: string; host: string; passes: WatchedPass[]; alt?: boolean }

/**
 * 規則 8.3.8：官網擋機器人的票，改盯准許程式讀的其他官方頁（2027-01-01 Camilla 同意，決定 151：不繞過，換一頁看）。
 * 放在這裡、不放進通票的 sources：sources 是讀條款的出處，這幾頁只拿來看票價有沒有變。
 * 加新的一頁之前要查三件事：robots.txt 准許、網站條款沒禁止程式讀取或存下內容、票價跟我們存的一樣。
 * 查過不能用的：turismoroma.it（條款不准把內容存到任何媒介）、visitkorea.or.kr（使用內容要先取得同意）
 */
export const ALT_PAGES: { url: string; why: string; passIds: string[] }[] = [
  {
    url: "https://www.gotokyo.org/en/plan/getting-around/ic-card/index.html", why: "東京觀光局；東京 Metro、JR 東日本官網擋機器人",
    passIds: ["pass_TRN_TYO_METRO24", "pass_TRN_TYO_COMMON1D", "pass_TRN_TYO_SUB24", "pass_TRN_TYO_SUB48", "pass_TRN_TYO_SUB72", "pass_RAIL_TYO_TOKUNAI", "pass_TRN_TYO_TOKYOFREE"],
  },
  { url: "https://www.jrhokkaido.co.jp/global/english/ticket/regular/index.html", why: "JR 北海道（合賣的公司）；JR 東日本官網擋機器人", passIds: ["pass_RAIL_JRE_SHKD", "pass_RAIL_JRT_SHKD"] },
  { url: "https://www.visitparisregion.com/fr/paris-museum-pass", why: "巴黎大區觀光局；博物館通票官網擋機器人", passIds: ["pass_ATT_PAR_PMP2", "pass_ATT_PAR_PMP4", "pass_ATT_PAR_PMP6"] },
  { url: "https://www.connexxion.nl/en/shop/tickets/amsterdam-region-travel-ticket", why: "共同發行的客運公司；GVB 官網擋機器人", passIds: ["pass_TRN_AMS_ART1", "pass_TRN_AMS_ART2", "pass_TRN_AMS_ART3"] },
];
const ALT_URLS = new Set(ALT_PAGES.map(a => a.url));
export const isAltPage = (url: string) => ALT_URLS.has(url);

/**
 * 規則 8.3.9：票頁下方「推薦別張票」的區塊標題，標題下面不拿來比（2027-01-02，決定 180）。
 * 為什麼用標題切，不是只數我們的票價：推薦區常有 500 円的票，剛好跟石川鐵道一日票同價，會數錯；使用條件改了也要知道。
 * 加新網站之前，先打開它全部的票頁，確認標題都在、我們的票價都在標題上面
 */
const AD_SECTIONS: { prefix: string; heading: string }[] = [
  { prefix: "https://app.tabi-wester.westjr.co.jp/eticketDetails", heading: "この商品に関連するおすすめコンテンツ" },
];
export const adHeading = (url: string) => AD_SECTIONS.find(a => url.startsWith(a.prefix))?.heading;

const clean = (u: string) => { try { const x = new URL(u); x.hash = ""; return x.toString(); } catch { return null; } };

export function monitorTargets(): Target[] {
  const byUrl = new Map<string, Target>();
  for (const r of REGIONS) {
    for (const p of getMockData(r.key).passes) {
      for (const s of p.sources ?? []) {
        if (s.tier === "unofficial") continue;
        const url = clean(s.url);
        if (!url) continue;
        const t = byUrl.get(url) ?? { url, host: new URL(url).hostname, passes: [] };
        // 同一張票可能在兩個地區都出現（大範圍通票），同一張只記一次
        if (!t.passes.some(x => x.passId === p.id)) t.passes.push({ region: r.key, regionName: r.name, passId: p.id, name: p.name, groupName: p.groupName, prices: [...new Set([p.price, ...(p.priceByDate ?? []).map(x => x.price)])].filter((x): x is number => !!x) });
        byUrl.set(url, t);
      }
    }
  }
  const all = new Map([...byUrl.values()].flatMap(t => t.passes).map(p => [p.passId, p]));
  for (const a of ALT_PAGES) {
    // 已經是某張票正式來源的網址，照原本的方式比整頁，不改成只看票價
    if (byUrl.has(a.url)) continue;
    byUrl.set(a.url, { url: a.url, host: new URL(a.url).hostname, passes: a.passIds.flatMap(id => all.get(id) ?? []), alt: true });
  }
  return [...byUrl.values()].sort((a, b) => a.host.localeCompare(b.host) || a.url.localeCompare(b.url));
}

/** 每個網站一個首頁（找新聞頁用） */
export function monitorHosts(targets = monitorTargets()): { host: string; home: string; passes: WatchedPass[] }[] {
  const m = new Map<string, { host: string; home: string; passes: WatchedPass[] }>();
  for (const t of targets) {
    const h = m.get(t.host) ?? { host: t.host, home: `${new URL(t.url).origin}/`, passes: [] };
    for (const p of t.passes) if (!h.passes.some(x => x.passId === p.passId)) h.passes.push(p);
    m.set(t.host, h);
  }
  return [...m.values()];
}

/**
 * 網站條款不允許自動抓取或用電子系統處理內容的，伺服器與 Mac 都不抓，報告列「條款不允許」（2026-12-16，專案協調者提醒：
 * 用 Mac 的 Chrome 補抓前要確認條款）。依據寫在值裡，換條款時回來改。
 * 只查了伺服器抓不到、要用 Chrome 補抓的網站；其他網站的條款還沒逐一查（見 vault 資安清單第 4 條）
 */
export const NO_AUTOMATED: Record<string, string> = {
  "www.wienerlinien.at": "法律聲明（rechtliche-hinweise）寫內容只限私人非商業使用，不得以電子系統儲存、處理",
};

/**
 * 被防機器人系統擋（403／429）的網站，Mac 也不用 Chrome 補抓：網站明確表示不要機器來抓，用真瀏覽器過關就是繞過
 * （專案規矩「防機器人擋頁不改 UA 繞過」）。Mac 只補兩種：要跑 JavaScript 才有內容的、從美國連不上或逾時的
 */
export const MAC_RETRY = (status: string, detail = "") =>
  (status === "unwatchable" && (detail.startsWith("內容太少") || detail.startsWith("伺服器回 404"))) ||
  (status === "error" && /^(逾時|連不上)/.test(detail)) ||
  // 404／410 也讓 Chrome 再開一次（12-16 協調者查到）：單頁 App 對沒跑 JavaScript 的請求一律回 404，
  // 用瀏覽器開內容正常。真的不見的頁，Chrome 開也是「找不到」，looksNotFound 會認出來、維持原通知。404 不是擋機器人，不算繞過
  ((status === "error" || status === "changed") && detail.startsWith("頁面不見了"));
