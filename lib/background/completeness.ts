/**
 * 城市卡的景點有沒有讀齊（功能規格規則 8.27、8.28，2027-01-01）。
 *
 * 為什麼要這支：盧比安納試跑，官網寫「30+ Attractions」、實際 35 項，AI 只交 6 項，原本的檢查卻全過。
 * 因為 checkUnits 只看「寫出來的對不對」，漏掉的東西不在答案裡，永遠檢查不到；要拿官網自己寫的數量來對。
 * 這個檔案不引用其他東西：驗收腳本要能直接載入
 */

/**
 * 「看更多」按鈕上的字（整個按鈕的字都要符合，不是包含）：
 * 「更多資訊」「Show more about us」這類通常是跳到別頁的連結，按下去會離開條款頁
 */
const LOAD_MORE = /^(?:(?:load|show|view|see|display) (?:more|all)(?: (?:attractions|results|items|benefits|sights|museums))?|mehr (?:laden|anzeigen)|weitere (?:laden|anzeigen)|alle anzeigen|(?:afficher|voir|charger) (?:plus|tout)|(?:mostra|carica|vedi) (?:altro|altri|tutti)|(?:ver|cargar|mostrar) más|もっと(?:見る|みる)|さらに(?:表示|見る)|すべて表示|(?:載入|顯示|查看|看)更多|더 ?보기)$/i;

/** 按鈕的字是不是「看更多」（去掉多餘空白和前後的箭頭、加號） */
export function isLoadMore(label: string): boolean {
  return LOAD_MORE.test(label.replace(/[\s\u00a0]+/g, " ").replace(/^[\s+›»▼↓…]+|[\s+›»▼↓….]+$/g, ""));
}

/** 靜態網頁裡有沒有「看更多」按鈕。只認 <button> 和 role="button"：一般連結多半是跳頁 */
export function hasLoadMore(html: string): boolean {
  const clean = html.replace(/<(script|style|template)[\s\S]*?<\/\1>/gi, "");
  for (const m of clean.matchAll(/<(button|a|div|span)\b([^>]*)>([\s\S]*?)<\/\1>/gi)) {
    if (m[1].toLowerCase() !== "button" && !/role\s*=\s*["']?button/i.test(m[2])) continue;
    if (isLoadMore(m[3].replace(/<[^>]+>/g, " "))) return true;
  }
  return /<input\b[^>]*type=["']?(?:submit|button)[^>]*>/i.test(clean)
    && [...clean.matchAll(/<input\b[^>]*value=["']([^"']+)["'][^>]*>/gi)].some(m => isLoadMore(m[1]));
}

/** 「景點」在各語言的寫法。不收 discounts、benefits：折扣店家的數量跟景點數不能比 */
const PLACE = "(?:attractions?|museums?|sights?|sehenswürdigkeiten|attraktionen|museen|musées|sites|attrazioni|musei|atracciones|museos|施設|か所|ヶ所|カ所|個景點|處景點|個景点|景點)";

/** 官網自己寫的景點數（例：30+ Attractions、over 60 museums）。好幾個數字取最大的；沒寫回 null */
export function declaredCount(text: string): number | null {
  // 數字和「景點」之間最多隔兩個字（30 top attractions、60 museums and…），再遠多半是在講別的事
  const re = new RegExp(`(?<![\\d.,€$£¥])(\\d{1,3})(?![\\d.,%€$£])\\s*(?:\\+|多|以上の?)?\\s*(?:\\p{L}+\\s+){0,2}?${PLACE}(?!\\p{Script=Latin})`, "giu");
  const ns = [...text.matchAll(re)].map(m => Number(m[1])).filter(n => n >= 5);
  return ns.length ? Math.max(...ns) : null;
}

/** 讀到的要有官網寫的幾成才算齊。不設 100%：官網的數字常是約數，公車、導覽算不算景點也不一定 */
export const COMPLETE_RATIO = 0.8;

/** 沒讀齊的原因；齊了（或官網沒得比）回空陣列 */
export function incompleteReasons(x: { read: number; declared: number | null; moreLeft: boolean }): string[] {
  const out: string[] = [];
  if (x.moreLeft) out.push("「看更多」沒按到底");
  if (x.declared !== null && x.read < x.declared * COMPLETE_RATIO) out.push(`官網寫 ${x.declared} 個景點，只讀到 ${x.read} 個`);
  return out;
}

/**
 * 讀取名額輪流分給每個系列，一次一張（規則 8.31）。
 * 為什麼不照順序：城市卡常有 6 種版本，照順序會把名額用完，交通票一張都讀不到
 */
export function takeTurns<T>(groups: T[][], max: number): T[] {
  const out: T[] = [];
  for (let i = 0; groups.some(g => i < g.length); i++) for (const g of groups) if (i < g.length && out.length < max) out.push(g[i]);
  return out;
}

/** 分批問門票價：一題問太多，搜尋次數不夠分，後面的會草草帶過（規則 8.28） */
export function inBatches<T>(items: T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(items.length / size) }, (_, i) => items.slice(i * size, (i + 1) * size));
}

export type FamilyResult = { kind: "city_card" | "transit_pass"; name: string; urls: string[]; priced: boolean; passed: number };
export type Pending = { name: string; urls: string[]; why: string };

/**
 * 分工：城市卡要全自動，交通票讀不到就列進待補讀，由 Claude 在對話裡補讀（規則 8.33，決定 162）。
 * 城市卡沒讀成，整區算沒讀成：這條只放寬交通票，不能拿來讓城市卡過關。
 * 這個城市根本沒有城市卡時，交通票至少要讀成一張，不然沒有東西可以給旅客
 */
export function settleRegion(families: FamilyResult[]): { ok: boolean; pending: Pending[] } {
  const cards = families.filter(f => f.kind === "city_card");
  const ok = (cards.length ? cards : families).some(f => f.passed > 0);
  const pending = families.filter(f => f.passed === 0)
    .map(f => ({ name: f.name, urls: f.urls, why: f.priced ? "讀到價格頁，但條款檢查沒過" : "官網讀不到價格" }));
  return { ok, pending };
}

/**
 * 「大部分博物館」這種總稱，不是館名（規則 8.40）。波茲南兩頁官網都只寫總稱，館名放在 PDF 和賣票站，
 * AI 照抄成一個「設施」，程式就以為讀到景點了。要同時有「大部分、全部、N 間」和複數的場館字才算，免得 All Saints Church 被誤判
 */
const MANY = /\b(?:most|all|many|various|numerous|selected|several|over|more than|up to|\d+\+?)\b|\b(?:meisten|alle|viele|über|zahlreiche|la plupart|tous|toutes|maggior parte|tutti|mayoría|todos|większość|większości|wszystkie|wybrane)(?!\p{L})|大部分|多數|所有|全部|ほとんど|多く/iu;
const PLACES = /\b(?:museums|attractions|sights|galleries|monuments|museen|sehenswürdigkeiten|attraktionen|musées|monuments|musei|attrazioni|museos|atracciones|muze(?:a|ów)|atrakcj[ei])(?!\p{L})|博物館|美術館|景點|施設|博物馆/iu;
export function isUmbrella(name: string): boolean {
  return MANY.test(name) && PLACES.test(name);
}

export type DraftGaps = { must: string[]; should: string[] };
/**
 * 自動讀出來的只是草稿，還缺什麼（規則 8.40，2027-01-02 決定：改成自動草稿＋Claude 在對話裡補完）。
 * must＝沒補不准上網站：少了會讓旅客選錯卡。should＝盡量補，真的查不到就留空（引擎當沒涵蓋或標不確定）。
 * 城市卡只有折扣是正常的（有些城市就是這樣），所以看的是「有總稱、沒館名」，不是「免費景點是 0」
 */
export function draftGaps(x: {
  hasCard: boolean; coverageNames: string[]; freeNames: string[]; umbrellas: string[]; pending: Pending[]; missedVersions: string[]; noPrice: string[]; fare: number;
}): DraftGaps {
  const must = x.pending.map(p => `${p.name}：${p.why}（${p.urls.join("、")}）`);
  const said = [...new Set(x.umbrellas)].join("、");
  if (said && !x.freeNames.length) must.unshift(`城市卡只讀到總稱「${said}」，沒有館名：找官方名單（常在 PDF 摺頁或同單位的賣票網站）`);
  else if (x.hasCard && !x.coverageNames.length) must.unshift("城市卡一個設施都沒讀到：找官方名單，免費和折扣分開寫");
  const should = [
    // 有館名又有總稱：名單可能只抄到一部分，提醒核對，不擋
    ...(said && x.freeNames.length ? [`官網還寫了總稱「${said}」：核對免費名單有沒有抄完整`] : []),
    ...x.missedVersions.map(v => `沒讀成的版本：${v}`),
    ...(x.noPrice.length ? [`沒有門票價：${x.noPrice.join("、")}`] : []),
    ...(x.fare ? [] : ["沒有單程車資（現在填 0，交通票會看起來比較不划算）"]),
  ];
  return { must, should };
}
