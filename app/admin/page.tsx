"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { FAILURE_SERVICES, reasonLabel, type FailureRow } from "@/lib/failure-labels";
import { FEEDBACK_KINDS, type FeedbackEntry } from "@/lib/feedback-labels";
import { PASTE_EVENTS, SOURCE_LABEL, pasteMetrics, statusLabel, type PasteRunRow } from "@/lib/paste-monitor-labels";
import { CALLS, DAY_BUCKETS, LINKS, PLACE_BUCKETS, STEPS, type TrackSummary } from "@/lib/track-labels";
// 只拿型別：lib/monitor 用到 node:crypto，不能真的載入到瀏覽器
import type { AdminMonitor, Verdict } from "@/lib/monitor/verdict";
import type { WatchedPass } from "@/lib/monitor/targets";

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
  const [monitor, setMonitor] = useState<AdminMonitor | null | undefined>(undefined);

  const load = useCallback(() => fetch("/api/admin").then(r => r.json()).catch(() => ({ admin: false })).then(j => {
    setAdmin(!!j.admin);
    setFailures(j.admin ? j.failures : undefined);
    setTrack(j.admin ? j.track : undefined);
    setFeedback(j.admin ? j.feedback : undefined);
    setPasteRuns(j.admin ? j.pasteRuns : undefined);
    setMonitor(j.admin ? j.monitor : undefined);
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
  };
  return (
    <main className={`mx-auto px-4 py-16 space-y-4 ${admin ? "max-w-3xl" : "max-w-sm"}`}>
      <h1 className="text-xl font-semibold text-slate-900">管理者</h1>
      {!admin && (
        <form onSubmit={submit} className="space-y-3">
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="管理者密碼" autoComplete="current-password"
            className="w-full rounded-lg border border-slate-300 px-3 py-2" />
          <button className="w-full rounded-lg bg-slate-900 px-3 py-2 text-white">登入</button>
        </form>
      )}
      {msg && <p className="text-sm text-slate-600">{msg}</p>}
      {admin && <FeedbackList feedback={feedback} />}
      {admin && <PasteMonitor runs={pasteRuns} />}
      {admin && <PassPageMonitor monitor={monitor} reload={load} />}
      {admin && <TrackTables track={track} />}
      {admin && <FailureTable failures={failures} />}
      <div className="flex justify-between text-sm">
        <button onClick={logout} className="text-slate-500 hover:underline">登出</button>
        <Link href="/" className="text-primary hover:underline">回首頁</Link>
      </div>
    </main>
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

/**
 * 埋點（2026-12-08 Camilla 選甲：自己記在 Upstash）。對應《真人測試與埋點》的 4 件事，
 * 只有次數，看不到是誰。漏斗每步「同一個分頁只算一次」，所以次數約等於「幾個人（分頁）走到這步」
 */
function TrackTables({ track }: { track: TrackSummary | null | undefined }) {
  if (track === undefined) return <p className="text-sm text-slate-500">讀取中…</p>;
  if (track === null) return <p className="text-sm text-amber-800">讀不到埋點：記帳的 Upstash 可能連不上</p>;
  const sum = (key: string, n: number) => (track.counts[key] ?? []).slice(0, n).reduce((a, b) => a + b, 0);
  const cols = [{ label: "今天", n: 1 }, { label: "7 天", n: 7 }, { label: "30 天", n: 30 }];
  const rows = (title: string, items: { key: string; label: string }[], note?: string) => (
    <section className="space-y-1">
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      {note && <p className="text-xs text-slate-500">{note}</p>}
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left text-slate-500">
            <th className="py-1.5 pr-3 font-normal">項目</th>
            {cols.map(c => <th key={c.label} className="py-1.5 px-1 text-right font-normal">{c.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {items.map(({ key, label }) => (
            <tr key={key} className="border-b border-slate-100">
              <td className="py-1.5 pr-3 text-slate-800">{label}</td>
              {cols.map(c => <td key={c.label} className="py-1.5 px-1 text-right tabular-nums text-slate-700">{sum(key, c.n) || "·"}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
  // 每排一次行程平均打幾次外部服務：用「加了第一個地點」當作排了一次行程（成本模型要的數字）
  const calls30 = Object.keys(CALLS).reduce((n, k) => n + sum(`call:${k}`, 30), 0);
  const trips30 = sum("step:first_place", 30);
  return (
    <div className="space-y-6">
      {rows("漏斗：走到第幾步（V2）", [
        ...Object.entries(STEPS).map(([k, label], i) => ({ key: `step:${k}`, label: `${i + 1}. ${label}` })),
        { key: "step:result_sample", label: "（另計）看了沒改過的範例結果" },
      ], "同一個分頁每步只算一次。第 3 步比第 4 步多的，就是排了 3 個以上卻沒看到結果就離開的")}
      {rows("看到結果時排了幾個、幾天", [
        ...PLACE_BUCKETS.map(b => ({ key: `places:${b}`, label: `${b} 個項目` })),
        ...DAY_BUCKETS.map(b => ({ key: `days:${b}`, label: `${b} 天` })),
      ])}
      {rows("點了哪一種連結（T1、T3）", Object.entries(LINKS).map(([k, label]) => ({ key: `link:${k}`, label })))}
      {rows("外部服務呼叫次數（成本）", Object.entries(CALLS).map(([k, label]) => ({ key: `call:${k}`, label })),
        trips30 ? `最近 30 天平均每排一次行程打 ${(calls30 / trips30).toFixed(1)} 次（總呼叫 ${calls30} ÷ 加了第一個地點 ${trips30}）` : undefined)}
    </div>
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
 * 貼上行程、截圖／PDF 匯入的上線監控（2026-12-11 Camilla 選乙）。上面是指標（超過警戒線標紅），下面是最近每一次。
 * 預設不算管理者自己測的（你自己測會把數字帶歪）。欄位意思與警戒線理由見 vault《貼上行程與截圖匯入的上線監控》
 */
function PasteMonitor({ runs }: { runs: PasteRunRow[] | null | undefined }) {
  const [withAdmin, setWithAdmin] = useState(false);
  if (runs === undefined) return <p className="text-sm text-slate-500">讀取中…</p>;
  if (runs === null) return <p className="text-sm text-amber-800">讀不到讀行程紀錄：記帳的 Upstash 可能連不上</p>;
  const shown = withAdmin ? runs : runs.filter(r => !r.admin);
  const metrics = pasteMetrics(shown);
  const when = (at: string) => `${at.slice(5, 10).replace("-", "/")} ${at.slice(11, 13)}時`;
  const a = (r: PasteRunRow, k: keyof PasteRunRow["actions"]) => r.actions[k] ?? 0;
  return (
    <section className="space-y-2">
      <h2 className="text-base font-semibold text-slate-900">貼上行程讀得準不準（最近 {shown.length} 次）</h2>
      <label className="flex items-center gap-1.5 text-xs text-slate-600">
        <input type="checkbox" checked={withAdmin} onChange={e => setWithAdmin(e.target.checked)} />含管理者自己測的（{runs.filter(r => r.admin).length} 次）
      </label>
      <table className="w-full text-sm">
        <tbody>
          {metrics.map(m => (
            <tr key={m.label} className="border-b border-slate-100 align-top">
              <td className="py-1.5 pr-3 text-slate-800 whitespace-nowrap">{m.label}</td>
              <td className={`py-1.5 pr-3 tabular-nums whitespace-nowrap ${m.bad ? "font-semibold text-red-700" : "text-slate-900"}`}>{m.text}</td>
              <td className="py-1.5 text-xs text-slate-500">{m.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {shown.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500">
                {["時間", "來源", "結果", "金鑰", "天", "地點", "黃", "讀不懂", "對", "換", "刪黃", "刪", "自加", "復原", "到結果", "花費", "秒"].map(h => <th key={h} className="py-1 pr-2 font-normal whitespace-nowrap">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {shown.map(r => (
                <tr key={r.id} className={`border-b border-slate-100 tabular-nums ${r.status === "ok" ? "" : "text-amber-800"}`}>
                  <td className="py-1 pr-2 whitespace-nowrap">{when(r.at)}{r.admin ? "（我）" : ""}</td>
                  <td className="py-1 pr-2 whitespace-nowrap">{SOURCE_LABEL[r.source] ?? r.source}{r.site ? `・${r.site}` : ""}{r.images ? `・${r.images}張` : ""}</td>
                  <td className="py-1 pr-2 whitespace-nowrap">{statusLabel(r.status)}</td>
                  <td className="py-1 pr-2">{r.keyTier === "free" ? "免費" : r.keyTier === "paid" ? "付費" : r.keyTier ? "?" : ""}</td>
                  <td className="py-1 pr-2">{r.days ?? ""}</td>
                  <td className="py-1 pr-2">{r.places ?? ""}</td>
                  <td className="py-1 pr-2" title={`名稱對不上 ${r.pendingName ?? 0}、離太遠 ${r.pendingFar ?? 0}`}>{r.pending ?? ""}</td>
                  <td className="py-1 pr-2">{r.custom ?? ""}</td>
                  <td className="py-1 pr-2">{a(r, "confirm") || ""}</td>
                  <td className="py-1 pr-2">{a(r, "pick") || ""}</td>
                  <td className="py-1 pr-2">{a(r, "del_pending") || ""}</td>
                  <td className="py-1 pr-2">{a(r, "del") || ""}</td>
                  <td className="py-1 pr-2">{a(r, "add") || ""}</td>
                  <td className="py-1 pr-2">{a(r, "undo") ? "✓" : ""}</td>
                  <td className="py-1 pr-2">{a(r, "result") ? `✓${a(r, "pending_left") ? `（剩黃 ${a(r, "pending_left")}）` : ""}` : ""}</td>
                  <td className="py-1 pr-2">{r.usd !== undefined ? `$${r.usd.toFixed(4)}` : ""}</td>
                  <td className="py-1 pr-2">{r.sec}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-xs text-slate-500">
        每次讀行程一筆，只有數字與種類，不記行程內容、地點、網址與 IP，留 90 天。使用者之後的動作只記同一個分頁裡發生的。
        欄位：{Object.entries(PASTE_EVENTS).map(([, v]) => v).join("、")}。金鑰「?」＝Vercel 沒設 GEMINI_KEY_TIER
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
function PassPageMonitor({ monitor, reload }: { monitor: AdminMonitor | null | undefined; reload: () => void }) {
  const [local, setLocal] = useState<Record<string, Verdict>>({});
  const [running, setRunning] = useState("");
  if (monitor === undefined) return <p className="text-sm text-slate-500">讀取中…</p>;
  if (monitor === null) return <p className="text-sm text-amber-800">讀不到通票官方頁比對：記帳的 Upstash 可能連不上</p>;
  const verdicts = { ...monitor.verdicts, ...local };
  const mark = async (id: string, verdict: Verdict) => {
    setLocal(v => ({ ...v, [id]: verdict }));
    await fetch("/api/admin/monitor", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, verdict }) });
  };
  const runNow = async () => {
    setRunning("跑一次約 2～4 分鐘，跑完自動更新…");
    const j = await fetch("/api/cron/pass-monitor").then(r => r.json()).catch(() => ({ ok: false, reason: "連不上" }));
    setRunning(j.ok ? `跑完了：抓 ${j.fetches} 次、${Math.round(j.ms / 1000)} 秒` : `沒跑：${j.reason ?? "不明原因"}`);
    reload();
  };
  // 累計：伺服器的數字加上這次在畫面上新按的（重新整理前不重算）
  const tally = { ...monitor.tally };
  for (const [id, v] of Object.entries(local)) {
    const before = monitor.verdicts[id];
    if (before === v) continue;
    if (before) tally[before]--;
    tally[v]++;
  }
  const judged = tally.real + tally.false;
  const r = monitor.report;
  const passLine = (ps: WatchedPass[]) => {
    const names = ps.slice(0, 3).map(p => p.name).join("、") + (ps.length > 3 ? ` 等 ${ps.length} 張` : "");
    return `${ps[0]?.regionName ?? ps[0]?.region ?? ""}｜${names}`;
  };
  const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "");
  const Buttons = ({ id }: { id: string }) => (
    <div className="flex items-center gap-2 pt-1">
      {(["real", "false"] as const).map(v => (
        <button key={v} onClick={() => mark(id, v)}
          className={`rounded px-2 py-0.5 text-xs ${verdicts[id] === v ? "bg-slate-900 text-white" : "border border-slate-300 text-slate-700"}`}>
          {v === "real" ? "真的有變" : "誤報"}
        </button>
      ))}
    </div>
  );
  const changed = r?.pages.filter(p => p.status === "changed") ?? [];
  const newsHits = r?.news.filter(n => n.status === "new") ?? [];
  const notWatched = r?.pages.filter(p => ["unwatchable", "error", "robots", "skipped"].includes(p.status)) ?? [];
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
            {r.counts.baseline ? `・第一次抓 ${r.counts.baseline} 頁（建基準，明天起才比得出變化）` : ""}
          </p>
          {changed.map(p => (
            <div key={p.url} className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm space-y-1">
              <p className="font-medium text-slate-900">{passLine(p.passes)}{p.ended ? <span className="ml-2 rounded bg-red-100 px-1.5 py-0.5 text-xs text-red-800">可能停售</span> : null}</p>
              <p className="text-xs text-slate-500 break-all"><a href={p.url} target="_blank" rel="noreferrer" className="underline">{host(p.url)}</a>・{p.detail}</p>
              {p.added?.length ? <p className="text-xs text-slate-800 whitespace-pre-wrap">{p.added.map(l => `＋ ${l}`).join("\n")}</p> : null}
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
          {!changed.length && !newsHits.length && <p className="text-sm text-slate-600">今天沒有要看的</p>}
          <details className="text-sm text-slate-600">
            <summary className="cursor-pointer">沒在盯的 {notWatched.length} 頁（要跑 JavaScript、被擋、抓不到、robots.txt 不准）</summary>
            <ul className="mt-1 space-y-1 text-xs">
              {notWatched.map(p => (
                <li key={p.url} className="break-all">{passLine(p.passes)}：<a href={p.url} target="_blank" rel="noreferrer" className="underline">{host(p.url)}</a>・{p.detail}{p.errorDays && p.errorDays > 1 ? `（連續 ${p.errorDays} 天）` : ""}</li>
              ))}
            </ul>
          </details>
          {/* 每個網站用哪個新聞頁：程式從首頁沿連結找，找錯了看不出來（例：News 連到集團新聞稿），要人看這張表才知道 */}
          <details className="text-sm text-slate-600">
            <summary className="cursor-pointer">新聞頁：{r.news.length} 個網站，找不到 {r.counts.newsNotFound} 個（點開看每個網站用哪一頁）</summary>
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
