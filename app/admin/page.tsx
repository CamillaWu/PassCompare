"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { FAILURE_SERVICES, reasonLabel, type FailureRow } from "@/lib/failure-labels";

interface Failures { days: string[]; rows: FailureRow[] }

/** 管理者登入頁（資安清單，2026-11-25 決定乙）。不放在任何選單裡，Camilla 自己打網址進來 */
export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [admin, setAdmin] = useState(false);
  // undefined＝還沒讀；null＝讀不到（Upstash 連不上）
  const [failures, setFailures] = useState<Failures | null | undefined>(undefined);

  const load = useCallback(async () => {
    const j = await fetch("/api/admin").then(r => r.json()).catch(() => ({ admin: false }));
    setAdmin(!!j.admin);
    setFailures(j.admin ? j.failures : undefined);
  }, []);
  useEffect(() => { load(); }, [load]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    setPassword("");
    setMsg(res.ok ? "已登入：這個瀏覽器不受每人每天的次數上限（全站上限一樣有效）" : "密碼不對");
    if (res.ok) load();
  };
  const logout = async () => {
    await fetch("/api/admin", { method: "DELETE" });
    setMsg("已登出");
    setAdmin(false);
    setFailures(undefined);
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
