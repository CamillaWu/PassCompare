"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { InfoTip } from "@/components/ui/info-tip";
import { FAILURE_SERVICES, reasonLabel, type FailureRow } from "@/lib/failure-labels";
import { FEEDBACK_KINDS, type FeedbackEntry } from "@/lib/feedback-labels";
import { PASTE_EVENTS, PASTE_GROUPS, SOURCE_LABEL, pasteMetrics, statusLabel, type PasteMetric, type PasteRunRow } from "@/lib/paste-monitor-labels";
import { INPUT_SHIFT, QUALITY_DROP, WEEKS, driftAlerts, inputDrifts, qualityTrends, type DriftAlert, type QualityTrend } from "@/lib/paste-drift";
import { CALLS, DAY_BUCKETS, LINKS, PLACE_BUCKETS, STEPS, type TrackSummary } from "@/lib/track-labels";
import { OWN_PREFIX, OWN_SINCE } from "@/lib/track-own";
import { FEW_TABS, TABS_SINCE, columnSum, countColumns, dailyFunnel, durationLabel, funnel, inRange, type FunnelRow, taskRate, TASK_RATE_GOAL } from "@/lib/track-funnel";
// coverage 只有純計算、不碰 node，可以直接載入
import { passCoverage } from "@/lib/monitor/coverage";
// 只拿型別：lib/monitor 用到 node:crypto，不能真的載入到瀏覽器
import type { AdminMonitor, Verdict } from "@/lib/monitor/verdict";
import { wordDiff, type ChangePair, type Seg } from "@/lib/monitor/word-diff";
import type { WatchedPass } from "@/lib/monitor/targets";
import type { QueueEntry } from "@/lib/background/queue";

interface Failures { days: string[]; rows: FailureRow[] }

/** 管理者登入頁（資安清單，2026-11-25 決定乙）。不放在任何選單裡，Camilla 自己打網址進來 */
export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [admin, setAdmin] = useState(false);
  // undefined＝還沒讀；null＝讀不到（Upstash 連不上）
  const [failures, setFailures] = useState<Failures | null | undefined>(undefined);
  const [track, setTrack] = useState<TrackSummary | null | undefined>(undefined);
  const [feedback, setFeedback] = useState<FeedbackEntry[] | null | undefined>(undefined);
  const [pasteRuns, setPasteRuns] = useState<PasteRunRow[] | null | undefined>(undefined);
  const [regionNames, setRegionNames] = useState<Record<string, string>>({});
  const [monitor, setMonitor] = useState<AdminMonitor | null | undefined>(undefined);
  const [coldQueue, setColdQueue] = useState<QueueEntry[] | null | undefined>(undefined);

  const load = useCallback(() => fetch("/api/admin").then(r => r.json()).catch(() => ({ admin: false })).then(j => {
    setAdmin(!!j.admin);
    setFailures(j.admin ? j.failures : undefined);
    setTrack(j.admin ? j.track : undefined);
    setFeedback(j.admin ? j.feedback : undefined);
    setPasteRuns(j.admin ? j.pasteRuns : undefined);
    setRegionNames(j.regionNames ?? {});
    setMonitor(j.admin ? j.monitor : undefined);
    setColdQueue(j.admin ? j.coldQueue : undefined);
  }), []);
  // 寫成 fetch().then() 而不是 async/await：做的事一樣（等回應後才設狀態），
  // 但 lint 才看得出 setState 是在回應回來之後，不會誤判成「effect 裡同步 setState」
  useEffect(() => { load(); }, [load]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    setPassword("");
    setMsg(res.ok ? "已登入：這個瀏覽器不受每人每天的次數上限（全站上限一樣有效）。按下面的「回首頁」照常排行程就好，不用留在這一頁" : res.status === 429 ? "試太多次了，請一小時後再試" : "密碼不對");
    if (res.ok) load();
  };
  const logout = async () => {
    await fetch("/api/admin", { method: "DELETE" });
    setMsg("已登出");
    setAdmin(false);
    setFailures(undefined);
    setTrack(undefined);
    setFeedback(undefined);
    setPasteRuns(undefined);
    setMonitor(undefined);
    setColdQueue(undefined);
  };
  return (
    <main className={`mx-auto px-4 py-16 space-y-4 ${admin ? "max-w-5xl" : "max-w-sm"}`}>
      <h1 className="text-xl font-semibold text-slate-900">管理者</h1>
      {!admin && (
        <form onSubmit={submit} className="space-y-3">
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="管理者密碼" autoComplete="current-password"
            className="w-full rounded-lg border border-slate-300 px-3 py-2" />
          <button className="w-full rounded-lg bg-slate-900 px-3 py-2 text-white">登入</button>
        </form>
      )}
      {msg && <p className="text-sm text-slate-600">{msg}</p>}
      {admin && <AdminTabs feedback={feedback} pasteRuns={pasteRuns} regionNames={regionNames} monitor={monitor} track={track} failures={failures} coldQueue={coldQueue} reload={load} />}
      <div className="flex justify-between text-sm">
        <button onClick={logout} className="text-slate-500 hover:underline">登出</button>
        <Link href="/" className="text-primary hover:underline">回首頁</Link>
      </div>
    </main>
  );
}

/**
 * /admin 分頁（2026-12-16 Camilla 選甲：區塊全部疊在一頁太亂）。打開先看「要處理」：只放要動手的事，
 * 其他區塊原樣搬進各自的分頁，一次只看一個（跟她手機一次一個分頁的偏好一致）。
 */
const TABS = [
  { key: "todo", label: "要處理" },
  { key: "feedback", label: "回報" },
  { key: "paste", label: "貼上行程" },
  { key: "monitor", label: "通票比對" },
  { key: "cold", label: "冷門地區" },
  { key: "numbers", label: "使用數字" },
  { key: "failures", label: "失敗" },
] as const;
type TabKey = (typeof TABS)[number]["key"];

/**
 * 失敗「變多」的線（先由 Claude 定，Camilla 看過再調，2026-12-16）：今天至少 5 次，而且是前 7 天平均的 2 倍以上。
 * 為什麼要兩個條件：只看倍數，平常 0 次、今天 1 次就會跳；只看次數，平常就天天 10 次的會一直跳
 */
const FAIL_SPIKE = { min: 5, times: 2 };
function failureSpikes(f: Failures | null | undefined) {
  if (!f) return [];
  return f.rows.flatMap(r => {
    const today = r.counts[0] ?? 0;
    const past = r.counts.slice(1);
    const avg = past.length ? past.reduce((a, b) => a + b, 0) / past.length : 0;
    return today >= FAIL_SPIKE.min && today >= FAIL_SPIKE.times * avg ? [{ ...r, today, avg }] : [];
  });
}
/** 回報沒有「已處理」的狀態，所以「要處理」放最近 7 天的；更早的到「回報」分頁看 */
const recentFeedback = (fb: FeedbackEntry[] | null | undefined) => (fb ?? []).filter(f => Date.now() - Date.parse(f.at) < 7 * 864e5);

function AdminTabs({ feedback, pasteRuns, regionNames, monitor, track, failures, coldQueue, reload }: {
  feedback: FeedbackEntry[] | null | undefined; pasteRuns: PasteRunRow[] | null | undefined; regionNames: Record<string, string>; monitor: AdminMonitor | null | undefined;
  track: TrackSummary | null | undefined; failures: Failures | null | undefined; coldQueue: QueueEntry[] | null | undefined; reload: () => void;
}) {
  const [tab, setTab] = useState<TabKey>("todo");
  // 「真的有變／誤報」放在這一層：兩個分頁共用，按了另一邊馬上看得到，「要處理」的件數也跟著少
  const [marks, setMarks] = useState<Record<string, Verdict>>({});
  const mark = async (id: string, verdict: Verdict) => {
    setMarks(v => ({ ...v, [id]: verdict }));
    await fetch("/api/admin/monitor", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, verdict }) });
  };
  const mon = monitor ? { ...monitor, verdicts: { ...monitor.verdicts, ...marks } } : monitor;
  // 「要處理」的件數：通票還沒判的通知＋最近 7 天回報＋失敗變多＋貼上行程超過警戒線的指標
  const monitorTodo = monitorAlerts(mon).filter(a => !mon?.verdicts[a.id]).length;
  const pasteBad = pasteRuns ? pasteMetrics(pasteRuns.filter(r => !r.admin)).filter(m => m.bad) : [];
  // 飄移（規則 1.17～1.19）：模型不在考過試的清單、品質比前 4 週變差算「要處理」；輸入變了只在貼上行程分頁提醒
  const regionName = (k: string) => regionNames[k] ?? k;
  const drift = pasteRuns ? driftAlerts(pasteRuns, new Date(), regionName).filter(a => a.todo) : [];
  const spikes = failureSpikes(failures);
  const fb = recentFeedback(feedback);
  // 冷門地區：排隊中、還沒同意的（2026-12-16 Camilla：每區等她同意才讀）
  const coldWaiting = (coldQueue ?? []).filter(e => e.status === "queued" && !e.approvedAt);
  const todo = monitorTodo + fb.length + spikes.length + pasteBad.length + drift.length + (coldWaiting.length ? 1 : 0);
  const when = (iso: string) => new Intl.DateTimeFormat("zh-TW", { timeZone: "Asia/Taipei", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(iso));
  const go = (k: TabKey) => <button onClick={() => setTab(k)} className="text-xs text-primary hover:underline">看完整 →</button>;
  return (
    <div className="space-y-4">
      <nav className="flex gap-1 overflow-x-auto border-b border-slate-200">
        {TABS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`whitespace-nowrap px-3 py-2 text-sm ${tab === t.key ? "border-b-2 border-slate-900 font-semibold text-slate-900" : "text-slate-500"}`}>
            {t.label}
            {t.key === "todo" && todo > 0 && <span className="ml-1 rounded-full bg-amber-500 px-1.5 text-xs text-white">{todo}</span>}
          </button>
        ))}
      </nav>
      {tab === "todo" && (
        <div className="space-y-3">
          {todo === 0 && <p className="text-sm text-slate-600">沒有要處理的</p>}
          {monitorTodo > 0 && (
            <section className="space-y-2">
              <p className="flex justify-between text-sm font-semibold text-slate-900">通票官方頁有變（還沒判 {monitorTodo} 則）{go("monitor")}</p>
              <MonitorAlerts monitor={mon!} mark={mark} onlyUnjudged />
            </section>
          )}
          {fb.length > 0 && (
            <section className="space-y-1">
              <p className="flex justify-between text-sm font-semibold text-slate-900">使用者回報（最近 7 天 {fb.length} 筆）{go("feedback")}</p>
              {fb.map((f, i) => (
                <p key={`${f.at}-${i}`} className="truncate rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm">
                  <span className="text-xs text-slate-500">{when(f.at)}</span>　{FEEDBACK_KINDS[f.kind] ?? f.kind}：{f.text || "（沒寫說明）"}
                </p>
              ))}
            </section>
          )}
          {spikes.length > 0 && (
            <section className="space-y-1">
              <p className="flex justify-between text-sm font-semibold text-slate-900">外部服務失敗變多{go("failures")}</p>
              {spikes.map(r => (
                <p key={`${r.service}:${r.reason}`} className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm">
                  {FAILURE_SERVICES[r.service as keyof typeof FAILURE_SERVICES] ?? r.service}（{reasonLabel(r.reason)}）今天 {r.today} 次，前 7 天平均 {r.avg.toFixed(1)} 次
                </p>
              ))}
            </section>
          )}
          {pasteBad.length > 0 && (
            <section className="space-y-1">
              <p className="flex justify-between text-sm font-semibold text-slate-900">貼上行程超過警戒線{go("paste")}</p>
              {pasteBad.map(m => <p key={m.label} className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm">{m.label}：{m.big}（{m.text}）<span className="ml-2 text-xs text-slate-500">{m.note}{m.few ? "。次數太少，先別下結論" : ""}</span></p>)}
            </section>
          )}
          {drift.length > 0 && (
            <section className="space-y-1">
              <p className="flex justify-between text-sm font-semibold text-slate-900">貼上行程跟前 4 週不一樣{go("paste")}</p>
              {drift.map(a => <p key={a.text} className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm">{a.text}</p>)}
            </section>
          )}
          {coldWaiting.length > 0 && (
            <section className="space-y-1">
              <p className="flex justify-between text-sm font-semibold text-slate-900">冷門地區排隊等你同意（{coldWaiting.length} 區）{go("cold")}</p>
              <p className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm">{coldWaiting.slice(0, 5).map(e => `${e.name}（${e.count} 人）`).join("、")}{coldWaiting.length > 5 ? "…" : ""}</p>
            </section>
          )}
          <p className="text-xs text-slate-500">失敗「變多」＝今天至少 {FAIL_SPIKE.min} 次，而且是前 7 天平均的 {FAIL_SPIKE.times} 倍以上</p>
        </div>
      )}
      {tab === "feedback" && <FeedbackList feedback={feedback} />}
      {tab === "paste" && <PasteMonitor runs={pasteRuns} regionName={regionName} />}
      {tab === "monitor" && <PassPageMonitor monitor={mon} mark={mark} reload={reload} />}
      {tab === "cold" && <ColdQueue queue={coldQueue} reload={reload} />}
      {tab === "numbers" && <TrackTables track={track} />}
      {tab === "failures" && <FailureTable failures={failures} />}
    </div>
  );
}

const COLD_STATUS: Record<QueueEntry["status"], string> = { queued: "排隊中", reading: "讀取中", done: "讀好了", failed: "沒讀成" };

/**
 * 冷門地區排隊（UJM B 站背景讀取，2026-12-16 Camilla：先不自動，每區等她同意才讀）。
 * 按「同意讀」只是排到最前面、標已同意；真的讀要她叫對話中的 Claude 讀（用訂閱額度，不花 API）。
 * 順序跟讀取程式一樣：已同意 → 插隊 → 出發日近 → 要的人多
 */
function ColdQueue({ queue, reload }: { queue: QueueEntry[] | null | undefined; reload: () => void }) {
  const [busy, setBusy] = useState("");
  if (queue === undefined) return <p className="text-sm text-slate-500">讀取中…</p>;
  if (queue === null) return <p className="text-sm text-slate-500">讀不到排隊名單（Upstash 連不上）</p>;
  if (!queue.length) return <p className="text-sm text-slate-600">還沒有人查過冷門地區</p>;
  const act = async (name: string, action: string) => {
    setBusy(name);
    await fetch("/api/admin/background", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, action }) }).catch(() => {});
    setBusy("");
    reload();
  };
  const btn = (name: string, action: string, label: string, primary = false) => (
    <button disabled={busy === name} onClick={() => act(name, action)}
      className={`rounded px-2 py-0.5 text-xs ${primary ? "bg-slate-900 text-white" : "border border-slate-300 text-slate-700"} disabled:opacity-50`}>{label}</button>
  );
  const day = (iso?: string) => iso ? iso.slice(5, 10).replace("-", "/") : "";
  return (
    <div className="space-y-2">
      <p className="text-xs text-slate-500">按「同意讀」之後，跟 Claude 說「讀排隊裡已同意的冷門地區」。每區對話讀約用掉一串對話的額度，不花 API</p>
      <table className="w-full text-sm">
        <thead><tr className="border-b border-slate-200 text-left text-xs text-slate-500"><th className="py-1">地區</th><th>人數</th><th>出發</th><th>狀態</th><th></th></tr></thead>
        <tbody>
          {queue.map(e => (
            <tr key={e.name} className="border-b border-slate-100 align-top">
              <td className="py-1.5 pr-2 text-slate-900">{e.name}{e.boost && <span className="ml-1 text-xs text-amber-700">插隊</span>}</td>
              <td className="tabular-nums">{e.count}</td>
              <td className="tabular-nums text-slate-600">{day(e.startDate)}</td>
              <td className="text-slate-700">
                {e.status === "queued" && e.approvedAt ? "已同意，等讀" : COLD_STATUS[e.status]}
                {e.status === "done" && e.passCount !== undefined && <span className="text-xs text-slate-500">（{e.passCount} 張，{day(e.doneAt)}）</span>}
                {e.status === "failed" && e.failReason && <span className="block text-xs text-slate-500">{e.failReason}</span>}
              </td>
              <td className="space-x-1 whitespace-nowrap py-1 text-right">
                {e.status === "queued" && (e.approvedAt ? btn(e.name, "unapprove", "收回同意") : btn(e.name, "approve", "同意讀", true))}
                {e.status === "queued" && !e.approvedAt && (e.boost ? btn(e.name, "unboost", "取消插隊") : btn(e.name, "boost", "插隊"))}
                {(e.status === "failed" || e.status === "done") && btn(e.name, "requeue", e.status === "done" ? "重讀" : "重新排隊")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * 最近 7 天外部服務失敗幾次（2026-12-07 Camilla 選乙）。Vercel 免費方案的紀錄只留 1 小時，
 * 朋友隔天才說壞了，要看這張表。怎麼查原因見 vault《上線檢查清單》第六節
 */
function FailureTable({ failures }: { failures: Failures | null | undefined }) {
  if (failures === undefined) return <p className="text-sm text-slate-500">讀取中…</p>;
  if (failures === null) return <p className="text-sm text-amber-800">讀不到失敗紀錄：記帳的 Upstash 可能連不上</p>;
  const day = (d: string) => d.slice(5).replace("-", "/");
  return (
    <section className="space-y-2">
      <h2 className="text-base font-semibold text-slate-900">最近 7 天外部服務失敗次數</h2>
      {failures.rows.length === 0 ? (
        <p className="text-sm text-slate-600">最近 7 天沒有失敗紀錄</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500">
                <th className="py-1.5 pr-3 font-normal">服務</th>
                <th className="py-1.5 pr-3 font-normal">原因</th>
                {failures.days.map((d, i) => <th key={d} className="py-1.5 px-1 text-right font-normal">{i === 0 ? "今天" : day(d)}</th>)}
              </tr>
            </thead>
            <tbody>
              {failures.rows.map(r => (
                <tr key={`${r.service}:${r.reason}`} className="border-b border-slate-100">
                  <td className="py-1.5 pr-3 whitespace-nowrap">{FAILURE_SERVICES[r.service as keyof typeof FAILURE_SERVICES] ?? r.service}</td>
                  <td className="py-1.5 pr-3">{reasonLabel(r.reason)}</td>
                  {r.counts.map((n, i) => <td key={i} className={`py-1.5 px-1 text-right tabular-nums ${n ? "text-slate-900 font-medium" : "text-slate-300"}`}>{n || "·"}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-xs text-slate-500">只記次數，不記行程或使用者資料。紀錄留 8 天。記帳（Upstash）本身連不上時記不進來，只會出現在 Vercel 的執行紀錄（只留 1 小時）</p>
    </section>
  );
}

/** 使用數字的時間範圍（規則 7.7）。90 天、全部按了才去讀，因為每讀一天用掉 Upstash 2 次指令 */
const RANGES = [
  { days: 1, label: "今天" }, { days: 7, label: "7 天" }, { days: 30, label: "30 天" },
  { days: 90, label: "90 天" }, { days: 400, label: "全部（13 個月）" },
] as const;

/**
 * 使用數字（埋點 2026-12-08 選甲；2026-12-19 Camilla 選乙：分頁匿名編號＋橫條漏斗＋點出卡點，規則 7.6～7.8）。
 * 上面先一句話講「最多人在哪一步離開」：她打開 /admin 要的是卡點，不是自己去減數字。
 * 下面的次數表跟著選的時間一起變，不再固定三欄
 */
function TrackTables({ track }: { track: TrackSummary | null | undefined }) {
  const [range, setRange] = useState<number>(30);
  const [device, setDevice] = useState<"all" | "narrow" | "wide">("all");
  const [longer, setLonger] = useState<Record<number, TrackSummary | null>>({});
  const [loading, setLoading] = useState(false);
  if (track === undefined) return <p className="text-sm text-slate-500">讀取中…</p>;
  if (track === null) return <p className="text-sm text-amber-800">讀不到埋點：記帳的 Upstash 可能連不上</p>;
  const pick = (days: number) => {
    setRange(days);
    if (days <= track.days.length || days in longer) return;
    setLoading(true);
    fetch(`/api/admin?days=${days}`).then(r => r.json()).catch(() => null)
      .then(j => setLonger(v => ({ ...v, [days]: j?.track ?? null }))).finally(() => setLoading(false));
  };
  const src = range <= track.days.length ? track : longer[range];
  const seg = (on: boolean) => `rounded-md border px-3 py-1 text-sm ${on ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 text-slate-700"}`;
  const header = (
    <div className="flex flex-wrap gap-1.5">
      {RANGES.map(r => <button key={r.days} onClick={() => pick(r.days)} className={seg(range === r.days)}>{r.label}</button>)}
    </div>
  );
  if (src === undefined || loading) return <div className="space-y-4">{header}<p className="text-sm text-slate-500">讀取中…</p></div>;
  if (src === null) return <div className="space-y-4">{header}<p className="text-sm text-amber-800">讀不到這段時間的數字：Upstash 可能連不上</p></div>;

  const n = Math.min(range, src.days.length);
  const sum = (key: string) => (src.counts[key] ?? []).slice(0, n).reduce((a, b) => a + b, 0);
  const tabs = inRange(src.tabs, n);
  const all = funnel(tabs);
  const f = device === "all" ? all : funnel(tabs, device);
  const pct = (x: number) => `${Math.round(x * 100)}%`;
  // 卡點：離開最多的那一段（看全部裝置，不跟著切換鈕變，免得同一頁講兩個不同的卡點）
  const worst = all.rows.slice(1).reduce<FunnelRow | undefined>((w, r) => (r.left ?? 0) > (w?.left ?? 0) ? r : w, undefined);
  const worstPrev = worst ? all.rows[all.rows.indexOf(worst) - 1] : undefined;
  const capped = src.cappedDays.filter(d => src.days.indexOf(d) < n);

  // 規則 7.10（2026-12-21 Camilla 選甲）：一欄一段時間、最舊在左、最右合計；四張表用同一組欄，上下對得齊。
  // 合計＝表上這幾欄加總（選「今天」時表上有 7 天，合計只算今天會對不起來）
  const tableKeys = [
    ...Object.keys(STEPS).map(k => `step:${k}`), "step:result_sample",
    ...PLACE_BUCKETS.map(b => `places:${b}`), ...DAY_BUCKETS.map(b => `days:${b}`),
    ...Object.keys(LINKS).map(k => `link:${k}`), ...Object.keys(CALLS).map(k => `call:${k}`),
  ];
  const cols = countColumns(src.days, src.counts, range, tableKeys);
  // 項目名稱欄 9rem（手機只剩這麼寬，名稱可換行）；一欄一天 3rem、一欄一週 6.5rem（「12/09～12/15」）、一欄一月 3.5rem。
  // 後台主要在電腦看（2026-12-22 Camilla）：/admin 改 max-w-5xl，13 個月＋合計在電腦上不用捲就放得下
  const labelW = "9rem", colW = range >= 90 ? "3.5rem" : range >= 30 ? "6.5rem" : "3rem";
  const rows = (title: string, items: { key: string; label: string }[], note?: string) => (
    <section className="space-y-1">
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      {note && <p className="text-xs text-slate-500">{note}</p>}
      {/* 手機放不下就左右滑，項目名稱那欄固定（sticky）才看得出是哪一列 */}
      {/* 一打開就捲到最右（最新），手機上先看到今天，往左滑才是舊的 */}
      <ScrollToEnd watch={`${range}-${cols.length}`}>
        {/* 固定欄寬，四張表的欄才上下對齊（自動欄寬會照各表內容各算各的） */}
        <table className="w-full table-fixed text-sm" style={{ minWidth: `calc(${labelW} + ${cols.length + 1} * ${colW})` }}>
          <colgroup>
            <col style={{ width: labelW }} />
            {cols.map(c => <col key={c.label} style={{ width: colW }} />)}
            <col style={{ width: colW }} />
          </colgroup>
          <thead>
            <tr className="border-b border-slate-200 text-xs text-slate-500">
              <th className="sticky left-0 bg-background py-1 pr-3 text-left font-normal" />
              {cols.map(c => <th key={c.label} className="whitespace-nowrap py-1 px-1.5 text-right font-normal">{c.label}</th>)}
              <th className="whitespace-nowrap bg-slate-100 py-1 px-1.5 text-right font-normal">合計</th>
            </tr>
          </thead>
          <tbody>
            {items.map(({ key, label }) => (
              <tr key={key} className="border-b border-slate-100">
                <td className="sticky left-0 bg-background py-1.5 pr-2 text-slate-800">{label}</td>
                {cols.map(c => {
                  const v = columnSum(src.counts, key, c.idx);
                  return <td key={c.label} className={`py-1.5 px-1.5 text-right tabular-nums ${v ? "text-slate-700" : "text-slate-300"}`}>{v || "·"}</td>;
                })}
                <td className="bg-slate-100 py-1.5 px-1.5 text-right font-semibold tabular-nums text-slate-800">{cols.reduce((t, c) => t + columnSum(src.counts, key, c.idx), 0) || "·"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollToEnd>
    </section>
  );
  // 每排一次行程平均打幾次外部服務：用「加了第一個地點」當作排了一次行程（成本模型要的數字）
  const calls = Object.keys(CALLS).reduce((t, k) => t + sum(`call:${k}`), 0);
  // 呼叫次數含自己人（真的用掉配額），分母也要把自己人排的行程加回來，不然平均會虛高（規則 7.11）
  const trips = sum("step:first_place") + sum(`${OWN_PREFIX}step:first_place`);
  // 用表上的欄加總（選「今天」時表上有 7 天），才跟旁邊的合計是同一段時間
  const ownHome = cols.reduce((t, c) => t + columnSum(src.counts, `${OWN_PREFIX}step:home`, c.idx), 0);
  const hasOld = cols.some(c => c.idx.some(i => src.days[i] < OWN_SINCE));
  return (
    <div className="space-y-6">
      {header}
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-slate-900">漏斗：同一個分頁走到第幾步（V2）</h2>
        {all.base > 0 && <TaskRateCard tabs={tabs} />}
        {all.base === 0 ? <p className="text-sm text-slate-600">這段時間還沒有帶分頁編號的紀錄（2026-12-19 起才有）</p> : <>
          {worst && worstPrev && (worst.left ?? 0) > 0 && (
            <p className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm">
              最多人離開的一步：<b>{STEPS[worstPrev.step]} → {STEPS[worst.step]}</b>，{worstPrev.count} 個分頁裡 {worst.left} 個沒走到下一步（{pct((worst.left ?? 0) / worstPrev.count)}）
              {all.few && <span className="ml-1 text-xs text-amber-800">人太少，只當參考</span>}
            </p>
          )}
          <div className="flex flex-wrap gap-1.5">
            {([["all", "全部"], ["narrow", "窄螢幕（手機）"], ["wide", "寬螢幕（電腦）"]] as const).map(([k, label]) =>
              <button key={k} onClick={() => setDevice(k)} className={seg(device === k)}>{label}</button>)}
          </div>
          <p className="text-xs text-slate-500">
            起點＝開了首頁的分頁（{f.base} 個）。{f.noHome > 0 && `另有 ${f.noHome} 個分頁沒經過首頁就進來（例如點分享連結），不算進來。`}
            {f.few && f.base > 0 && `少於 ${FEW_TABS} 個分頁，百分比只當參考。`}
          </p>
          <div className="space-y-1">
            {f.rows.map((r, i) => (
              <div key={r.step}>
                {i > 0 && (r.left ?? 0) > 0 && <p className="ml-[9.5rem] text-xs text-red-700">↓ {r.left} 個離開（{pct((r.left ?? 0) / (f.rows[i - 1].count || 1))}）</p>}
                <div className="grid grid-cols-[9rem_1fr_7rem] items-center gap-2 text-sm">
                  <span className="text-slate-800">{i + 1}. {STEPS[r.step]}</span>
                  <div className="h-6 rounded bg-slate-100">
                    <div className="h-6 rounded bg-slate-900 px-1.5 text-xs leading-6 text-white whitespace-nowrap" style={{ width: `${Math.max(r.ofFirst * 100, r.count ? 8 : 0)}%` }}>
                      {r.count}{i > 0 && `・${pct(r.ofFirst)}`}
                    </div>
                  </div>
                  <span className="text-xs text-slate-500">{i === 0 ? "—" : `中位 ${durationLabel(r.medianSec)}`}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500">%＝占第 1 步；「離開」＝到了上一步、沒到這一步；時間＝從開首頁到這一步的中位數</p>
        </>}
        {capped.length > 0 && <p className="text-xs text-amber-800">{capped.join("、")} 分頁數到了每天上限（約 500 個），之後的分頁那天只記次數</p>}
      </section>
      <DailyFunnel src={src} range={range} />
      {rows("每一步的次數（含沒有分頁編號的舊紀錄）", [
        ...Object.entries(STEPS).map(([k, label], i) => ({ key: `step:${k}`, label: `${i + 1}. ${label}` })),
        { key: "step:result_sample", label: "（另計）看了沒改過的範例結果" },
      ], `同一個分頁每步只算一次。另有 ${ownHome} 次開首頁是自己人（管理者、測試、預覽網址），沒算進來${hasOld ? `。${OWN_SINCE.slice(5).replace("-", "/")} 以前分不出自己人，全部算在內` : ""}`)}
      {rows("看到結果時排了幾個、幾天", [
        ...PLACE_BUCKETS.map(b => ({ key: `places:${b}`, label: `${b} 個項目` })),
        ...DAY_BUCKETS.map(b => ({ key: `days:${b}`, label: `${b} 天` })),
      ])}
      {rows("點了哪一種連結（T1、T3）", Object.entries(LINKS).map(([k, label]) => ({ key: `link:${k}`, label })))}
      {rows("外部服務呼叫次數（成本）", Object.entries(CALLS).map(([k, label]) => ({ key: `call:${k}`, label })),
        trips ? `這段時間平均每排一次行程打 ${(calls / trips).toFixed(1)} 次（總呼叫 ${calls} ÷ 加了第一個地點 ${trips}，兩個都含自己人）` : undefined)}
    </div>
  );
}

/**
 * 任務完成率的大數字（規則 7.12，2027-01-01 Camilla 選乙，看過甲（漏斗下面一行）丙（每天的漏斗多一欄））。
 * 放漏斗最上面：打開就看到有沒有過門檻。看全部裝置、不跟著切換鈕變，跟下面那句「最多人離開的一步」一致。
 * 一定要寫「中途離開的人不算」：分母是看到結果的人，沒寫會以為數字高就代表沒有人離開
 */
function TaskRateCard({ tabs }: { tabs: TrackSummary["tabs"] }) {
  const r = taskRate(tabs);
  const goal = `${Math.round(TASK_RATE_GOAL * 100)}%`;
  const ok = r.rate !== undefined && r.rate >= TASK_RATE_GOAL;
  const [tag, color] = r.few ? ["人太少，只當參考", "bg-slate-100 text-slate-600"] : ok ? [`有過 ${goal}`, "bg-green-100 text-green-800"] : [`沒到 ${goal}`, "bg-amber-100 text-amber-800"];
  return (
    <div className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white px-4 py-3">
      {/* 無條件捨去：69.6% 四捨五入會寫成 70%，旁邊卻標「沒到 70%」 */}
      <span className="text-3xl font-bold tabular-nums text-slate-900">{r.rate === undefined ? "—" : `${Math.floor(r.rate * 100 + 1e-9)}%`}</span>
      <div className="min-w-0 text-sm">
        <p className="flex flex-wrap items-center gap-2"><b className="text-slate-900">任務完成率（V2）</b>{r.saw > 0 && <span className={`rounded-full px-2 py-0.5 text-xs ${color}`}>{tag}</span>}</p>
        <p className="text-slate-500">{r.saw > 0 ? `${r.saw} 個看到結果的分頁裡，${r.three} 個排了 3 個以上。中途離開的人不算在內，看下面漏斗` : "還沒有人看到結果"}</p>
      </div>
    </div>
  );
}

/** 左右捲動的框，換時間範圍後捲到最右（最新的那欄）；手機上才會捲得動，電腦放得下就沒差 */
function ScrollToEnd({ watch, children }: { watch: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (ref.current) ref.current.scrollLeft = ref.current.scrollWidth; }, [watch]);
  return <div ref={ref} className="overflow-x-auto">{children}</div>;
}

/** 每天的漏斗在手機上的欄名（全名放不下） */
const SHORT_STEPS = ["開首頁", "加地點", "排 3 個", "看結果"];

/**
 * 每天一條小漏斗（規則 7.9，2026-12-21 Camilla 選乙，看過甲（數字表）丙（折線圖））。
 * 橫條長度＝占那天第 1 步幾 %，所以每列自己比，看得出哪天掉得兇；數字一定寫出來，因為人少時長度幾乎只有全滿或全空。
 * 12-20 以前只有次數，整列灰色標「次數」、不算走完率
 */
function DailyFunnel({ src, range }: { src: TrackSummary; range: number }) {
  const list = dailyFunnel(src, range);
  if (!list.length) return null;
  // 7 天以內每天、30 天每週、90 天以上每月（periods）
  const unit = range >= 90 ? "月" : range >= 30 ? "週" : "天";
  const cols = "grid grid-cols-[4.5rem_repeat(4,minmax(0,1fr))_2.5rem] sm:grid-cols-[9rem_repeat(4,minmax(0,1fr))_3.5rem] items-center gap-1";
  return (
    <section className="space-y-1">
      <h2 className="text-base font-semibold text-slate-900">{`每${unit}的漏斗`}</h2>
      <p className="text-xs text-slate-500">
        {TABS_SINCE.slice(5).replace("-", "/")} 起：那{unit}開了首頁的分頁走到第幾步，橫條＝占那{unit}第 1 步幾 %。之前沒有分頁編號，灰色是那{unit}每一步的次數（不是同一批人，不算走完率）
      </p>
      <div className={`${cols} text-xs text-slate-500`}>
        <span>{unit === "天" ? "日期" : unit}</span>
        {/* 手機放不下全名又不想用「…」（她 12-08 的偏好），改寫短名 */}
        {Object.values(STEPS).map((label, i) => <span key={label}><span className="hidden sm:inline">{i + 1}. {label}</span><span className="sm:hidden">{SHORT_STEPS[i]}</span></span>)}
        <span className="text-right">走完</span>
      </div>
      {list.map(d => (
        <div key={d.label} className={`${cols} text-sm ${d.byTabs ? "" : "opacity-50"}`}>
          <span className="flex flex-col items-start text-xs text-slate-800 sm:flex-row sm:items-center sm:text-sm">
            <span className="whitespace-nowrap">{d.label}</span>
            {!d.byTabs && <span className="rounded bg-slate-200 px-1 text-[10px] text-slate-600 sm:ml-1">次數</span>}
          </span>
          {d.counts.map((c, i) => (
            <div key={i} className="h-5 rounded bg-slate-100">
              {/* 0 也寫出來（灰字），才分得出「沒人」和「沒資料」 */}
              {c > 0
                ? <div className="h-5 min-w-[1.5rem] rounded bg-slate-900 px-1 text-[11px] leading-5 text-white whitespace-nowrap" style={{ width: `${Math.max(d.counts[0] ? (c / d.counts[0]) * 100 : 100, 14)}%` }}>{c}</div>
                : <span className="px-1 text-[11px] leading-5 text-slate-400">0</span>}
            </div>
          ))}
          <span className="text-right text-xs tabular-nums text-slate-700">{d.done === undefined ? "—" : `${Math.round(d.done * 100)}%`}</span>
        </div>
      ))}
    </section>
  );
}

/**
 * 使用者從結果頁送來的回報（2026-12-09 Camilla 選乙）。放最上面：這是要動手處理的，埋點只是看趨勢。
 * 看不到是誰送的（IP 沒跟回報存在一起）；留了 email 的才能回信
 */
function FeedbackList({ feedback }: { feedback: FeedbackEntry[] | null | undefined }) {
  if (feedback === undefined) return <p className="text-sm text-slate-500">讀取中…</p>;
  if (feedback === null) return <p className="text-sm text-amber-800">讀不到回報：記帳的 Upstash 可能連不上</p>;
  const when = (iso: string) => new Intl.DateTimeFormat("zh-TW", { timeZone: "Asia/Taipei", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(iso));
  return (
    <section className="space-y-2">
      <h2 className="text-base font-semibold text-slate-900">使用者回報（最近 90 天，{feedback.length} 筆）</h2>
      {feedback.length === 0 ? <p className="text-sm text-slate-600">還沒有人回報</p> : (
        <ul className="space-y-3">
          {feedback.map((f, i) => (
            <li key={`${f.at}-${i}`} className="rounded-lg border border-slate-200 p-3 text-sm space-y-1">
              <p className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-700">{FEEDBACK_KINDS[f.kind] ?? f.kind}</span>
                <span className="text-xs text-slate-500">{when(f.at)}</span>
                {f.email && <a href={`mailto:${f.email}`} className="text-xs text-primary underline">{f.email}</a>}
              </p>
              {f.text ? <p className="whitespace-pre-wrap text-slate-900">{f.text}</p> : <p className="text-slate-400">（沒寫說明）</p>}
              {f.result && <p className="whitespace-pre-wrap text-xs text-slate-600">結果：{f.result}</p>}
              {f.trip ? (
                <details className="text-xs text-slate-600">
                  <summary className="cursor-pointer text-slate-500">附上的行程</summary>
                  <p className="mt-1 whitespace-pre-wrap">{f.trip}</p>
                </details>
              ) : <p className="text-xs text-slate-400">沒附行程</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/**
 * 明細表的欄名與說明（2026-12-22 改白話：舊表頭「黃、對、換、刪黃」看不懂）。說明放 title 與表下一行
 */
const RUN_COLUMNS: [string, string][] = [
  ["時間", ""], ["來源", ""], ["結果", ""],
  ["天", ""], ["地點", "讀出幾個地點"], ["要確認", "標黃的地點（名字對不上，或離太遠）"], ["讀不懂", "AI 讀不懂、放成自訂項目的行"],
  ["確認沒錯", PASTE_EVENTS.confirm], ["換候選", PASTE_EVENTS.pick], ["刪掉", "刪掉匯入的地點；括號是其中原本標黃的"],
  ["自己加", PASTE_EVENTS.add], ["復原", PASTE_EVENTS.undo], ["到結果", "走到比價結果；括號是那時還剩幾個黃色沒確認"], ["花費", "AI 估計美元；括號是 Claude，或 Gemini 的免費／付費金鑰；「?」＝用 Gemini 但 Vercel 沒設 GEMINI_KEY_TIER"], ["秒", "從送出到讀完"],
];

/** 指標的燈號：要處理（紅）＞次數太少（灰）＞正常（綠）。花費沒有門檻，不顯示 */
/**
 * 分頁最上面的警報（規則 1.17～1.19，2026-12-22 Camilla 選乙＋丙，以桌機為主）：沒事一行綠字，有事才列。
 * 品質和輸入同時有警報時加一句提示：讀得變差常常是貼進來的東西變了，不一定是模型變差
 */
function DriftBox({ runs, regionName }: { runs: PasteRunRow[]; regionName: (k: string) => string }) {
  const alerts = driftAlerts(runs, new Date(), regionName);
  const has = (k: DriftAlert["kind"]) => alerts.some(a => a.kind === k);
  if (!alerts.length) return <p className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">✓ 模型、讀得準不準、貼進來的行程，都跟前 4 週差不多（次數太少的不比）</p>;
  return (
    <div className="space-y-1 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm">
      <p className="font-semibold text-red-900">跟前 4 週比，有 {alerts.length} 件要看</p>
      <ol className="list-decimal space-y-0.5 pl-5">
        {alerts.map(a => <li key={a.text} className={a.todo ? "text-slate-900" : "text-slate-700"}>{a.text}{a.todo ? "" : "（只提醒）"}</li>)}
      </ol>
      {has("quality") && has("input") && <p className="text-xs text-slate-600">貼進來的行程也變了：先看品質變差是不是輸入變了造成的（例如截圖變多），再決定要不要補考題或改提示詞</p>}
    </div>
  );
}

/** 每個指標一條 8 週小長條（規則 1.18）：舊的在左、這週在最右；這週變差超過門檻標紅，次數太少的格子淡灰 */
function WeekBars({ t }: { t?: QualityTrend }) {
  if (!t) return null;
  const vals = t.weeks.flatMap(w => (w.value === null ? [] : [w.value]));
  const lo = Math.min(...vals), hi = Math.max(...vals);
  const tip = t.weeks.map((w, i) => `${i === WEEKS - 1 ? "這週" : `${WEEKS - 1 - i} 週前`}：${w.value === null ? "沒資料" : `${Math.round(w.value * 100)}%`}${w.few && w.value !== null ? "（次數太少）" : ""}`).join("\n");
  return (
    <span className="flex h-6 items-end gap-0.5" title={tip}>
      {t.weeks.map((w, i) => {
        const last = i === WEEKS - 1;
        const color = w.value === null ? "bg-slate-100" : last ? (t.alert ? "bg-red-600" : w.few ? "bg-blue-200" : "bg-blue-600") : w.few ? "bg-slate-200" : "bg-slate-400";
        // 高度照這 8 週自己的最低到最高拉開：93% 和 97% 照 0～100% 畫幾乎一樣高，看不出變化（實際數字滑過看）
        const h = w.value === null ? 2 : 4 + Math.round(((w.value - lo) / (hi - lo || 1)) * 20);
        return <i key={i} className={`block w-2 ${color}`} style={{ height: `${h}px` }} />;
      })}
    </span>
  );
}

const SHARE_COLORS = ["bg-slate-500", "bg-violet-500", "bg-amber-500", "bg-emerald-500", "bg-sky-500", "bg-rose-400", "bg-lime-500", "bg-slate-300"];

/** 貼進來的行程長怎樣（規則 1.19）：來源、地區、行程大小，前 4 週對這週的占比堆疊長條 */
function InputShares({ runs, regionName }: { runs: PasteRunRow[]; regionName: (k: string) => string }) {
  const drifts = inputDrifts(runs, new Date(), regionName);
  return (
    <div className="border-t border-slate-200 pt-2">
      <h3 className="text-sm font-semibold text-slate-900">貼進來的行程變了嗎？（這週對前 4 週）</h3>
      <p className="text-xs text-slate-500">任何一類占比變超過 {Math.round(INPUT_SHIFT * 100)} 點列在最上面，只提醒、不算要處理。地區 2026-12-21 起才開始記</p>
      <div className="mt-1 grid gap-3 md:grid-cols-3">
        {drifts.map(d => (
          <div key={d.kind} className="text-xs">
            <p className="font-medium text-slate-800">{d.kind}{d.few ? <span className="ml-1 rounded-full bg-slate-100 px-1.5 text-slate-600">次數太少</span> : null}</p>
            {d.shares.length === 0 ? <p className="text-slate-500">還沒有資料</p> : (
              <>
                {([["前 4 週", "prior", d.nPrior], ["這週", "now", d.nNow]] as const).map(([name, k, n]) => (
                  <div key={k} className="mt-1">
                    <span className="text-slate-500">{name}（{n} 次）</span>
                    <div className="mt-0.5 flex h-3 overflow-hidden rounded bg-slate-100">
                      {d.shares.map((s, i) => <b key={s.label} className={`block ${SHARE_COLORS[i % SHARE_COLORS.length]}`} style={{ width: `${s[k] * 100}%` }} title={`${s.label} ${Math.round(s[k] * 100)}%`} />)}
                    </div>
                  </div>
                ))}
                <p className="mt-1 flex flex-wrap gap-x-2 text-slate-600">
                  {d.shares.map((s, i) => (
                    <span key={s.label} className={d.alerts.includes(s) ? "font-semibold text-red-700" : ""}>
                      <i className={`mr-0.5 inline-block h-2 w-2 ${SHARE_COLORS[i % SHARE_COLORS.length]}`} />{s.label} {Math.round(s.prior * 100)}→{Math.round(s.now * 100)}%
                    </span>
                  ))}
                </p>
              </>
            )}
          </div>
        ))}
      </div>
      <p className="mt-1 text-xs text-slate-500">品質的 8 週小長條在上面每個指標右邊：這週比前 4 週變差超過 {Math.round(QUALITY_DROP * 100)} 點標紅（次數少於 20 不比）</p>
    </div>
  );
}

function PasteLight({ m }: { m: PasteMetric }) {
  if (!m.better || m.value === null) return null;
  const [text, cls] = m.bad ? ["要處理", "bg-red-100 text-red-800"] : m.few ? ["次數太少", "bg-slate-100 text-slate-600"] : ["正常", "bg-green-100 text-green-800"];
  return <span className={`rounded-full px-2 py-0.5 text-xs ${cls}`}>{text}</span>;
}

/**
 * 貼上行程、截圖／PDF 匯入的上線監控（2026-12-11 Camilla 選乙）。上面是三組指標（2026-12-22 選乙：白話名、燈號、次數太少），下面是每一次的明細（預設收起）。
 * 預設不算管理者自己測的（你自己測會把數字帶歪）。欄位意思與警戒線理由見 vault《貼上行程與截圖匯入的上線監控》
 */
function PasteMonitor({ runs, regionName }: { runs: PasteRunRow[] | null | undefined; regionName: (k: string) => string }) {
  const [withAdmin, setWithAdmin] = useState(false);
  if (runs === undefined) return <p className="text-sm text-slate-500">讀取中…</p>;
  if (runs === null) return <p className="text-sm text-amber-800">讀不到讀行程紀錄：記帳的 Upstash 可能連不上</p>;
  const shown = withAdmin ? runs : runs.filter(r => !r.admin);
  const metrics = pasteMetrics(shown);
  // 8 週小長條一律不含管理者自己測的（跟前 4 週比，混進自己測的會把趨勢帶歪），所以用 runs 不用 shown
  const trends = qualityTrends(runs);
  const when = (at: string) => `${at.slice(5, 10).replace("-", "/")} ${at.slice(11, 13)}時`;
  const a = (r: PasteRunRow, k: keyof PasteRunRow["actions"]) => r.actions[k] ?? 0;
  return (
    <section className="space-y-2">
      <h2 className="text-base font-semibold text-slate-900">貼上行程讀得準不準（最近 {shown.length} 次）</h2>
      <label className="flex items-center gap-1.5 text-xs text-slate-600">
        <input type="checkbox" checked={withAdmin} onChange={e => setWithAdmin(e.target.checked)} />含管理者自己測的（{runs.filter(r => r.admin).length} 次）
      </label>
      <DriftBox runs={runs} regionName={regionName} />
      {PASTE_GROUPS.map((g, gi) => (
        <div key={g} className="border-t border-slate-200 pt-2">
          <h3 className="text-sm font-semibold text-slate-900">{g}</h3>
          <table className="w-full text-sm">
            <tbody>
              {metrics.filter(m => m.group === gi).map(m => (
                <tr key={m.label} className="border-b border-slate-100 align-baseline last:border-0">
                  <td className="w-44 py-1.5 pr-3 text-slate-800 whitespace-nowrap">{m.label}</td>
                  <td className="w-40 py-1.5 pr-3 whitespace-nowrap tabular-nums">
                    <span className={`text-lg font-semibold ${m.bad ? "text-red-700" : "text-slate-900"}`}>{m.big}</span>
                    {m.text && <span className="ml-1 text-xs text-slate-500">（{m.text}）</span>}
                  </td>
                  <td className="w-24 py-1.5 pr-3 whitespace-nowrap"><PasteLight m={m} /></td>
                  <td className="w-28 py-1.5 pr-3"><WeekBars t={trends.find(t => t.label === m.label)} /></td>
                  <td className="py-1.5 text-xs text-slate-600">
                    {m.note}{m.better ? `（${m.better === "high" ? "越高越好" : "越低越好"}）` : ""}{m.few && m.value !== null ? "。次數太少，先別下結論" : ""}
                    <span className="ml-1 inline-block align-middle"><InfoTip label={`${m.label}怎麼算`}>{m.how}</InfoTip></span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
      <InputShares runs={runs} regionName={regionName} />
      {shown.length > 0 && (
        <details className="border-t border-slate-200 pt-2">
          <summary className="cursor-pointer text-sm text-orange-700">看每一次的明細（{shown.length} 次）</summary>
        <div className="mt-1 overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500">
                {RUN_COLUMNS.map(([h, tip]) => <th key={h} title={tip} className="py-1 pr-2 font-normal whitespace-nowrap">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {shown.map(r => (
                <tr key={r.id} className={`border-b border-slate-100 tabular-nums whitespace-nowrap ${r.status === "ok" ? "" : "text-amber-800"}`}>
                  <td className="py-1 pr-2 whitespace-nowrap">{when(r.at)}{r.admin ? "（我）" : ""}</td>
                  <td className="py-1 pr-2 whitespace-nowrap">{SOURCE_LABEL[r.source] ?? r.source}{r.site ? `・${r.site}` : ""}{r.images ? `・${r.images}張` : ""}</td>
                  <td className="py-1 pr-2 whitespace-nowrap">{statusLabel(r.status)}</td>
                  <td className="py-1 pr-2">{r.days ?? ""}</td>
                  <td className="py-1 pr-2">{r.places ?? ""}</td>
                  <td className="py-1 pr-2" title={`名稱對不上 ${r.pendingName ?? 0}、離太遠 ${r.pendingFar ?? 0}`}>{r.pending ?? ""}</td>
                  <td className="py-1 pr-2">{r.custom ?? ""}</td>
                  <td className="py-1 pr-2">{a(r, "confirm") || ""}</td>
                  <td className="py-1 pr-2">{a(r, "pick") || ""}</td>
                  <td className="py-1 pr-2">{a(r, "del") + a(r, "del_pending") ? `${a(r, "del") + a(r, "del_pending")}${a(r, "del_pending") ? `（黃 ${a(r, "del_pending")}）` : ""}` : ""}</td>
                  <td className="py-1 pr-2">{a(r, "add") || ""}</td>
                  <td className="py-1 pr-2">{a(r, "undo") ? "✓" : ""}</td>
                  <td className="py-1 pr-2">{a(r, "result") ? `✓${a(r, "pending_left") ? `（剩黃 ${a(r, "pending_left")}）` : ""}` : ""}</td>
                  <td className="py-1 pr-2">{r.usd !== undefined ? `$${r.usd.toFixed(4)}` : ""}{r.keyTier ? `（${r.keyTier === "free" ? "免費" : r.keyTier === "paid" ? "付費" : r.keyTier === "claude" ? "Claude" : "?"}）` : ""}</td>
                  <td className="py-1 pr-2">{r.sec}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
          <p className="mt-1 text-xs text-slate-500">
            {RUN_COLUMNS.filter(([, tip]) => tip).map(([h, tip]) => `${h}＝${tip}`).join("；")}。
          </p>
        </details>
      )}
      <p className="text-xs text-slate-500">
        每次讀行程一筆，只有數字與種類，不記行程內容、地點、網址與 IP，留 90 天。使用者之後的動作只記同一個分頁裡發生的。
      </p>
    </section>
  );
}

/**
 * 每天比對通票官方頁（PRD 4.2，2026-12-16 Camilla 選甲：先只通知、量誤報率）。
 * 只列今天有事的（官方頁有變、新聞有關鍵字標題），每則按「真的有變／誤報」累計誤報率；沒在盯的頁收在最下面，
 * 因為「沒在盯」不能被當成「沒變」，要看得到才知道哪些票其實沒人盯。
 * 真的有變的處理：開讀條款串重讀那張票（甲的範圍：網站資料不自動改）
 */
/** 今天要人判的通知：官方頁有變、新聞有關鍵字標題（「要處理」分頁用來數件數） */
function monitorAlerts(monitor: AdminMonitor | null | undefined): { id: string }[] {
  const r = monitor?.report;
  if (!r) return [];
  return [
    ...r.pages.flatMap(p => (p.status === "changed" && p.id ? [{ id: p.id }] : [])),
    ...r.news.flatMap(n => (n.status === "new" ? (n.items ?? []).map(i => ({ id: i.id })) : [])),
  ];
}

const passLine = (ps: WatchedPass[]) => {
  const names = ps.slice(0, 3).map(p => p.name).join("、") + (ps.length > 3 ? ` 等 ${ps.length} 張` : "");
  return `${ps[0]?.regionName ?? ps[0]?.region ?? ""}｜${names}`;
};
/**
 * 沒在盯的原因各幾頁（12-16 第一次實跑 101 頁沒在盯，要看分佈才知道先修哪種）。
 * 括號裡的細節（HTTP 碼、錯誤訊息）拿掉再數，不然每頁都是自己一類
 */
function reasonTally(details: (string | undefined)[]): string {
  const m = new Map<string, number>();
  for (const d of details) { const k = (d ?? "不明").replace(/（.*$/, ""); m.set(k, (m.get(k) ?? 0) + 1); }
  return [...m].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join("、");
}
const hostOf = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "");

/**
 * 每則通知＋「真的有變／誤報」按鈕。「要處理」與「通票比對」兩個分頁共用；按了直接存，畫面上先換顏色。
 * onlyUnjudged：「要處理」只列還沒判的，判完就從那裡消失（完整的留在「通票比對」）
 */
/** 標黃的那幾段 */
function Marked({ segs }: { segs: Seg[] }) {
  return <>{segs.map((s, i) => (s.changed ? <mark key={i} className="rounded bg-amber-200 px-0.5 font-semibold text-slate-900">{s.text}</mark> : <span key={i}>{s.text}</span>))}</>;
}

/**
 * 「之前 → 現在」對照（2026-12-18 Camilla 選乙）：一行一組，只把不一樣的字標黃，不點進官網就看得出改了哪個數字。
 * 12-18 以前存的指紋沒有舊句子（noOld），之前那欄寫「沒存」，不假裝知道
 */
function ChangeTable({ pairs, noOld, unknownRemoved = 0 }: { pairs: ChangePair[]; noOld: boolean; unknownRemoved?: number }) {
  // 少掉的句子沒存原文（12-18 以前的指紋，或 1/2 以前句子太多只存了前 300 句）：也要列一行，不然卡片寫「少了 1 句」卻什麼都看不到（12-19 慕尼黑）
  if (!pairs.length && unknownRemoved <= 0) return null;
  const empty = (t: string) => <span className="text-slate-400">{t}</span>;
  return (
    <table className="w-full table-fixed border-collapse text-sm">
      <thead><tr className="text-left text-xs text-slate-500"><th className="w-1/2 pb-1 font-normal">之前</th><th className="w-1/2 pb-1 font-normal">現在</th></tr></thead>
      <tbody>
        {pairs.map((c, i) => {
          const d = c.before && c.after ? wordDiff(c.before, c.after) : null;
          return (
            <tr key={i} className="border-t border-amber-200 align-top">
              <td className="py-1 pr-2 break-words text-slate-600">{d ? <Marked segs={d.before} /> : c.before ? <mark className="rounded bg-amber-200 px-0.5 text-slate-900">{c.before}</mark> : empty(noOld ? "（12-18 以前沒存舊句子）" : "（沒有這句）")}</td>
              <td className="py-1 break-words text-slate-900">{d ? <Marked segs={d.after} /> : c.after ? <mark className="rounded bg-amber-200 px-0.5 font-semibold text-slate-900">{c.after}</mark> : empty("（這句不見了）")}</td>
            </tr>
          );
        })}
        {unknownRemoved > 0 && (
          <tr className="border-t border-amber-200 align-top">
            <td className="py-1 pr-2 text-slate-400">（有 {unknownRemoved} 句沒存到原文：12-18 以前存的，或這頁句子太多）</td>
            <td className="py-1 text-slate-400">（不見了，點網址看官網）</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

function MonitorAlerts({ monitor, mark, onlyUnjudged = false }: { monitor: AdminMonitor; mark: (id: string, v: Verdict) => void; onlyUnjudged?: boolean }) {
  // 在「要處理」剛按過的先留著（按錯可以改），換分頁回來才消失
  const [touched, setTouched] = useState<Record<string, true>>({});
  const verdicts = monitor.verdicts;
  const click = (id: string, v: Verdict) => { setTouched(t => ({ ...t, [id]: true })); mark(id, v); };
  const show = (id?: string) => !!id && (!onlyUnjudged || !verdicts[id] || !!touched[id]);
  const Buttons = ({ id }: { id: string }) => (
    <div className="flex items-center gap-2 pt-1">
      {(["real", "false"] as const).map(v => (
        <button key={v} onClick={() => click(id, v)}
          className={`rounded px-2 py-0.5 text-xs ${verdicts[id] === v ? "bg-slate-900 text-white" : "border border-slate-300 text-slate-700"}`}>
          {v === "real" ? "真的有變" : "誤報"}
        </button>
      ))}
      {/* 判斷標準（2026-12-19 Camilla 選乙：按鈕旁 ⓘ，跟網站其他補充說明一樣） */}
      <InfoTip label="怎麼判斷真的有變" align="left">
        會讓網站上某張票的價格、天數、包含景點或規則變錯 → 真的有變。<br />
        不會（排版、連結、日期、跟票無關的新聞）→ 誤報。<br />
        看不出來 → 先點網址看一眼；還不確定就按真的有變，漏掉一次改價比多核對一次代價大。
      </InfoTip>
    </div>
  );
  const r = monitor.report;
  if (!r) return null;
  const changed = r.pages.filter(p => p.status === "changed" && show(p.id));
  const newsHits = r.news.filter(n => n.status === "new").map(n => ({ ...n, items: n.items?.filter(i => show(i.id)) })).filter(n => n.items?.length);
  return (
    <>
      {changed.map(p => (
        <div key={p.url} className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm space-y-1">
          <p className="font-medium text-slate-900">{passLine(p.passes)}{p.ended ? <span className="ml-2 rounded bg-red-100 px-1.5 py-0.5 text-xs text-red-800">可能停售</span> : null}</p>
          <p className="text-xs text-slate-500 break-all"><a href={p.url} target="_blank" rel="noreferrer" className="underline">{hostOf(p.url)}</a>・{p.detail}{p.via === "mac" ? "・Mac 補抓" : ""}</p>
          <ChangeTable pairs={p.pairs ?? (p.added ?? []).map(after => ({ after }))} noOld={!p.pairs}
            unknownRemoved={(p.removedCount ?? 0) - (p.pairs ?? []).filter(c => c.before).length} />
          {p.id && <Buttons id={p.id} />}
        </div>
      ))}
      {newsHits.map(n => (
        <div key={n.host} className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm space-y-1">
          <p className="font-medium text-slate-900">新聞｜{n.host}<span className="ml-2 text-xs font-normal text-slate-500">{passLine(n.passes)}</span></p>
          {n.items?.map(i => (
            <div key={i.id} className="space-y-0.5">
              <p className="text-xs"><a href={i.url} target="_blank" rel="noreferrer" className="underline">・{i.title}</a>{i.ended ? <span className="ml-2 rounded bg-red-100 px-1.5 py-0.5 text-red-800">可能停售</span> : null}</p>
              <Buttons id={i.id} />
            </div>
          ))}
          {n.otherNew ? <p className="text-xs text-slate-500">另有 {n.otherNew} 則新標題沒關鍵字</p> : null}
        </div>
      ))}
    </>
  );
}

function PassPageMonitor({ monitor, mark, reload }: { monitor: AdminMonitor | null | undefined; mark: (id: string, v: Verdict) => void; reload: () => void }) {
  const [running, setRunning] = useState("");
  if (monitor === undefined) return <p className="text-sm text-slate-500">讀取中…</p>;
  if (monitor === null) return <p className="text-sm text-amber-800">讀不到通票官方頁比對：記帳的 Upstash 可能連不上</p>;
  const runNow = async () => {
    setRunning("跑一次約 2～4 分鐘，跑完自動更新…");
    const j = await fetch("/api/cron/pass-monitor").then(r => r.json()).catch(() => ({ ok: false, reason: "連不上" }));
    setRunning(j.ok ? `跑完了：抓 ${j.fetches} 次、${Math.round(j.ms / 1000)} 秒` : `沒跑：${j.reason ?? "不明原因"}`);
    reload();
  };
  // 累計：從目前的判斷重算（在畫面上剛按的也算進去，不用重新整理）
  const tally = { real: 0, false: 0 };
  for (const v of Object.values(monitor.verdicts)) if (v === "real" || v === "false") tally[v]++;
  const judged = tally.real + tally.false;
  const r = monitor.report;
  const host = hostOf;
  const coverage = r ? passCoverage(r) : null;
  const changed = r?.pages.filter(p => p.status === "changed") ?? [];
  const newsHits = r?.news.filter(n => n.status === "new") ?? [];
  const notWatched = r?.pages.filter(p => ["unwatchable", "error", "robots", "terms", "skipped"].includes(p.status)) ?? [];
  const watched = r ? r.pages.length - notWatched.length : 0;
  const ranAt = r ? new Intl.DateTimeFormat("zh-TW", { timeZone: "Asia/Taipei", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(r.startedAt)) : "";
  return (
    <section className="space-y-2">
      <h2 className="text-base font-semibold text-slate-900">通票官方頁每天比對{r ? `（${ranAt} 跑）` : ""}</h2>
      {!r ? <p className="text-sm text-slate-600">還沒跑過。正式網站每天台灣時間凌晨 3 點自動跑</p> : (
        <>
          <p className="text-sm text-slate-600">
            盯得到 {watched}／{r.pages.length} 頁・今天有變 <b className={changed.length ? "text-amber-700" : ""}>{changed.length}</b>
            ・新聞命中 <b className={r.counts.newsHits ? "text-amber-700" : ""}>{r.counts.newsHits}</b>・沒在盯 {notWatched.length} 頁
            {/* 規則 8.3.4；舊報告沒有這個數字 */}
            {r.counts.pending ? `・等明天再確認 ${r.counts.pending} 頁` : ""}
            {r.counts.baseline ? `・第一次抓 ${r.counts.baseline} 頁（建基準，明天起才比得出變化）` : ""}
          </p>
          <MonitorAlerts monitor={monitor} mark={mark} />
          {!changed.length && !newsHits.length && <p className="text-sm text-slate-600">今天沒有要看的</p>}
          <details className="text-sm text-slate-600">
            <summary className="cursor-pointer">沒在盯的 {notWatched.length} 頁：{reasonTally(notWatched.map(p => p.detail))}</summary>
            <ul className="mt-1 space-y-1 text-xs">
              {notWatched.map(p => (
                <li key={p.url} className="break-all">{passLine(p.passes)}：<a href={p.url} target="_blank" rel="noreferrer" className="underline">{host(p.url)}</a>・{p.detail}{p.errorDays && p.errorDays > 1 ? `（連續 ${p.errorDays} 天）` : ""}</li>
              ))}
            </ul>
          </details>
          {/* 規則 8.3.5：打得開不等於盯得到。舊報告沒有記票價，不顯示 */}
          {coverage && (
            <details className="text-sm text-slate-600">
              <summary className="cursor-pointer">看不到票價的 {coverage.total - coverage.seen} 張（共 {coverage.total} 張）：改價不會通知，要人工查</summary>
              <ul className="mt-1 space-y-1 text-xs">
                {coverage.missing.map(g => (
                  <li key={`${g.regionName}|${g.reason}`}>{g.regionName} {g.count} 張・{g.reason}：{g.names.join("、")}</li>
                ))}
              </ul>
            </details>
          )}
          {/* 每個網站用哪個新聞頁：程式從首頁沿連結找，找錯了看不出來（例：News 連到集團新聞稿），要人看這張表才知道 */}
          <details className="text-sm text-slate-600">
            <summary className="cursor-pointer">新聞頁 {r.news.length} 個網站：{reasonTally(r.news.map(n => ({ baseline: "有找到", same: "有找到", new: "有找到" } as Record<string, string>)[n.status] ?? n.detail))}</summary>
            <ul className="mt-1 space-y-1 text-xs">
              {r.news.map(n => (
                <li key={n.host} className="break-all">{n.host}：{n.newsUrl ? <a href={n.newsUrl} target="_blank" rel="noreferrer" className="underline">{host(n.newsUrl)}</a> : "找不到"}{n.detail ? `・${n.detail}` : ""}</li>
              ))}
            </ul>
          </details>
          <p className="text-xs text-slate-500">抓 {r.fetches} 次、{Math.round(r.ms / 1000)} 秒</p>
        </>
      )}
      <p className="text-sm text-slate-600">到目前：判過 {judged} 則{judged ? `，誤報 ${tally.false}（${Math.round((tally.false / judged) * 100)}%）` : ""}</p>
      <div className="flex items-center gap-3 text-xs">
        <button onClick={runNow} disabled={!!running && running.startsWith("跑一次")} className="rounded border border-slate-300 px-2 py-1 text-slate-700 disabled:opacity-50">現在跑一次</button>
        <span className="text-slate-500">{running || "每天最多跑 2 次（排程一次＋手動一次）"}</span>
      </div>
    </section>
  );
}
