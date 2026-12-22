import { getStore } from "../limits";
import { isNoiseLine, isTicketNews, lineHash, urlKey } from "./fingerprint";
import { latestMonitorReport, type MonitorReport, type PageResult, type NewsResult } from "./run";

/**
 * 量誤報率用的「真的有變／誤報」判斷（2026-12-16 Camilla 選甲：先只通知、量誤報率；/admin 樣子待她選，先照建議的甲做）。
 * 每一則通知一個編號，管理者在 /admin 按一下就記下來，累計算誤報率，兩三週後拿這個數字決定要不要升級乙或丙。
 *
 * 編號怎麼取：
 *  - 官方頁有變：日期＋網址。同一頁隔天又變算另一則（可能是另一次改動）
 *  - 新聞新標題：新聞連結本身。同一則新聞不會出現兩次（看過的連結會記住）
 */
export const VERDICT_KEY = "monitor:verdict";
export type Verdict = "real" | "false";

export const pageAlertId = (date: string, p: PageResult) => `p:${date}:${urlKey(p.url)}`;
export const newsAlertId = (url: string) => `n:${lineHash(url)}`;

export type AdminPage = PageResult & { id?: string };
export type AdminNews = Omit<NewsResult, "items"> & { items?: (NonNullable<NewsResult["items"]>[number] & { id: string })[] };
export interface AdminMonitor {
  report: (Omit<MonitorReport, "pages" | "news"> & { pages: AdminPage[]; news: AdminNews[] }) | null;
  verdicts: Record<string, Verdict>;
  /** 到目前為止判過的：真的有變、誤報 */
  tally: { real: number; false: number };
}

export async function adminMonitor(): Promise<AdminMonitor | null> {
  const store = getStore();
  if (!store) return null;
  const [report, raw] = await Promise.all([latestMonitorReport(store), store.hgetallText(VERDICT_KEY)]);
  const verdicts = raw as Record<string, Verdict>;
  const tally = { real: 0, false: 0 };
  for (const v of Object.values(verdicts)) if (v === "real" || v === "false") tally[v]++;
  if (!report) return { report: null, verdicts, tally };
  return {
    report: {
      ...report,
      pages: report.pages.map(p => (p.status !== "changed" ? p : onlyNoise(p)
        ? { ...p, status: "same" as const, detail: "只差 IP、UUID、網址、評價數這類跟票無關的字，自動略過（規則 8.3.1）" }
        : { ...p, id: pageAlertId(report.date, p) })),
      // 規則 8.3.3 上線前存好的報告也先濾掉跟票無關的新聞，算進「另有幾則沒關鍵字」
      news: report.news.map(n => {
        const keep = n.items?.filter(i => isTicketNews(i.title));
        return { ...n, otherNew: (n.otherNew ?? 0) + ((n.items?.length ?? 0) - (keep?.length ?? 0)), items: keep?.map(i => ({ ...i, id: newsAlertId(i.url) })) };
      }),
    },
    verdicts, tally,
  };
}

/**
 * 規則 8.3.1 上線前就存好的報告：新句子全是雜訊、而且少掉的句子不比新增的多（就是雜訊換了一組），當成沒變。
 * 少掉的句子只存雜湊、看不到原文，所以少掉的比新增的多時照樣通知，寧可多問一次
 */
function onlyNoise(p: PageResult): boolean {
  const added = p.added ?? [];
  return !p.gone && !p.ended && p.mode !== "pdf" && added.length > 0 && (p.addedCount ?? 0) <= added.length
    && (p.removedCount ?? 0) <= (p.addedCount ?? 0) && added.every(isNoiseLine);
}

export async function setVerdict(id: string, v: Verdict): Promise<boolean> {
  const store = getStore();
  if (!store || !/^(p:\d{4}-\d{2}-\d{2}:|n:)[0-9a-f]{16}$/.test(id)) return false;
  await store.hsetMany(VERDICT_KEY, { [id]: v });
  return true;
}
