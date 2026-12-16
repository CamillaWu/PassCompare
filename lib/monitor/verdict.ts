import { getStore } from "../limits";
import { lineHash, urlKey } from "./fingerprint";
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
      pages: report.pages.map(p => (p.status === "changed" ? { ...p, id: pageAlertId(report.date, p) } : p)),
      news: report.news.map(n => ({ ...n, items: n.items?.map(i => ({ ...i, id: newsAlertId(i.url) })) })),
    },
    verdicts, tally,
  };
}

export async function setVerdict(id: string, v: Verdict): Promise<boolean> {
  const store = getStore();
  if (!store || !/^(p:\d{4}-\d{2}-\d{2}:|n:)[0-9a-f]{16}$/.test(id)) return false;
  await store.hsetMany(VERDICT_KEY, { [id]: v });
  return true;
}
