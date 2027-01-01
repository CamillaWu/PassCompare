/**
 * 背景讀取的官網白名單（功能規格規則 8.7「背景讀取每張票鎖在自己的官網網域」，資安清單第 3、5 條，2026-12-22）。
 *
 * 為什麼是「每張票自己的網域」，不是一份固定的官方網域清單：冷門地區事先不知道發行單位是誰，
 * 固定清單每個新城市都要人先加，跟「全自動、不靠 Camilla 逐區勾」的目標衝突（2026-12-16 她說的）。
 * 所以找票那一步列出的官方網址（已排除售票平台、部落格）決定這張票的網域，之後的每一步都只能在這些網域裡：
 *  - 往下抓的條款頁、轉址後的落點
 *  - 購買連結（資安第 5 條：購買連結要在那張票的官方網域上）
 * 擋的是「網頁裡藏一段話把 AI 帶去別的網站」這種間接提示詞注入（OWASP LLM01）：就算 AI 被騙寫了別的網址，程式也不收。
 * 還擋不到的：找票那一步本身是 AI 搜尋，第一個網址選錯就整張錯；所以資料包上線前仍要人看（規則 8 背景讀取那條）。
 *
 * 比對用「同一個主機名稱或它的子網域」，不用「同一個註冊網域」：後者要一份公共字尾清單（co.jp、com.au…），
 * 沒有的話 a.co.jp 跟 b.co.jp 會被當成同一家。寧可嚴一點，同一家的別的網域就當不同（保守，CLAUDE.md 規則 3）。
 * 這個檔案不引用其他東西：驗收腳本要能直接載入
 */

/** 主機名稱，去掉 www.、轉小寫；網址格式錯回空字串 */
export function hostOf(url: string): string {
  try { return new URL(url).hostname.toLowerCase().replace(/^www\./, ""); } catch { return ""; }
}

/** 一張票的白名單：它的官方網址的主機名稱（只收 https） */
export function allowedHosts(urls: string[]): string[] {
  return [...new Set(urls.filter(u => u.startsWith("https://")).map(hostOf).filter(Boolean))];
}

/** 網址在不在白名單裡：https，而且主機是白名單裡的某一個，或它的子網域（tickets.example.jp 算 example.jp 的） */
export function onAllowedHost(url: string, allowed: string[]): boolean {
  if (!url.startsWith("https://")) return false;
  const h = hostOf(url);
  return !!h && allowed.some(a => h === a || h.endsWith(`.${a}`));
}

/**
 * 找票那步給的官方網址，被轉到白名單外的新網域：收不收（規則 8.7，2027-01-01 決定 159）。
 * 收的話回新網域的主機名稱，不收回 null。
 * 為什麼收：布拉提斯拉瓦的城市卡換了官網，舊網址由官網伺服器自己轉過去，不收就整張讀不到。
 * 為什麼不是漏洞：伺服器轉址要能控制那個官方網域才做得到，跟「網頁內文藏一個連結」不同；內文的連結照舊不收。
 * 剩下的風險是舊網域被別人買走，所以呼叫端要寫進報告給人看
 */
export function movedHost(finalUrl: string, isOfficial: (url: string) => boolean): string | null {
  return finalUrl.startsWith("https://") && isOfficial(finalUrl) ? hostOf(finalUrl) || null : null;
}

/**
 * 官網讀不到時，AI 另外找到的官方來源哪些可以試（規則 8.30）：要是官方網址、不重複，
 * 而且不在打不開的網站上。擋機器人就是不想被程式讀，不換方法硬闖
 */
export function otherSources(urls: string[], failed: string[], isOfficial: (url: string) => boolean): string[] {
  return [...new Set(urls)].filter(u => u.startsWith("https://") && isOfficial(u) && !onAllowedHost(u, failed));
}

/**
 * 給的網址失效時，可以回去找的官網首頁（規則 8.30）：擋機器人的網站不試，已經試過的首頁不再試。
 * 奧斯陸的交通公司換了網址，AI 給的是 404，首頁卻打得開
 */
export function homePages(failedUrls: string[], blockedHosts: string[], max = 2): string[] {
  return [...new Set(failedUrls.map(u => `${new URL(u).origin}/`))].filter(h => !onAllowedHost(h, blockedHosts) && !failedUrls.includes(h)).slice(0, max);
}

/**
 * 購買管道的連結不在白名單：只拿掉連結，管道名稱留著（使用者還看得到「可以在哪裡買」，只是不給點）。
 * 回傳處理後的管道與拿掉了幾個連結
 */
export function dropOffDomainLinks<T extends { url?: string }>(channels: T[] | undefined, allowed: string[]): { channels: T[] | undefined; dropped: number } {
  if (!channels) return { channels, dropped: 0 };
  let dropped = 0;
  const out = channels.map(c => {
    if (!c.url || onAllowedHost(c.url, allowed)) return c;
    dropped++;
    const { url: _u, ...rest } = c;
    void _u;
    return rest as T;
  });
  return { channels: out, dropped };
}
