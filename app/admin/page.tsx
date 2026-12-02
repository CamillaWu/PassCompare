"use client";

import { useState } from "react";
import Link from "next/link";

/** 管理者登入頁（資安清單，2026-11-25 決定乙）。不放在任何選單裡，Camilla 自己打網址進來 */
export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    setPassword("");
    setMsg(res.ok ? "已登入：這個瀏覽器不受每人每天的次數上限（全站上限一樣有效）" : "密碼不對");
  };
  const logout = async () => {
    await fetch("/api/admin", { method: "DELETE" });
    setMsg("已登出");
  };
  return (
    <main className="mx-auto max-w-sm px-4 py-16 space-y-4">
      <h1 className="text-xl font-semibold text-slate-900">管理者</h1>
      <form onSubmit={submit} className="space-y-3">
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="管理者密碼" autoComplete="current-password"
          className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        <button className="w-full rounded-lg bg-slate-900 px-3 py-2 text-white">登入</button>
      </form>
      {msg && <p className="text-sm text-slate-600">{msg}</p>}
      <div className="flex justify-between text-sm">
        <button onClick={logout} className="text-slate-500 hover:underline">登出</button>
        <Link href="/" className="text-primary hover:underline">回首頁</Link>
      </div>
    </main>
  );
}
