"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Flag, Loader2, X } from "lucide-react";
import { FEEDBACK_KINDS, FEEDBACK_MAX, type FeedbackKind } from "@/lib/feedback-labels";
import { CONTACT_EMAIL } from "@/lib/site-info";

/**
 * 結果頁「回報問題」（2026-12-09 Camilla 選乙：結果下面一顆按鈕 → 站內小表單）。
 * 公開給陌生人用之前一定要有回饋管道：他們不會特地找到隱私權聲明裡的 email。
 * 不選開手機郵件 App（甲）：沒設郵件 App 的人點了沒反應，多數人就放棄了。
 * 不在每一列加旗子（丙）：先看收到的回報夠不夠查，真的常常分不出是哪一列再加。
 *
 * 附上行程「預設不勾」（2026-12-09 Camilla 選）：行程算個資，隱私權聲明寫行程只存在使用者的瀏覽器，
 * 要他自己勾才算同意。比價結果（買法名稱與金額）不是個資，一律附上，回報才查得到是哪個結果
 */
interface Props {
  /** 自動附上的比價結果摘要 */
  result: string;
  /** 使用者勾了才送的行程文字（每天的地點名稱與順序） */
  trip: string;
  /** 勾選框上寫「N 天」 */
  dayCount: number;
}

type Status = "idle" | "sending" | "sent" | "too_many" | "error";

export function FeedbackButton({ result, trip, dayCount }: Props) {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<FeedbackKind>("price");
  const [text, setText] = useState("");
  const [email, setEmail] = useState("");
  const [withTrip, setWithTrip] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  // 送出成功一秒半後自動關掉，下次打開是乾淨的表單
  useEffect(() => {
    if (status !== "sent") return;
    const t = setTimeout(() => { setOpen(false); setStatus("idle"); setText(""); setWithTrip(false); }, 1500);
    return () => clearTimeout(t);
  }, [status]);

  const close = () => { setOpen(false); if (status !== "sending") setStatus("idle"); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind, text, email,
        result: result.slice(0, FEEDBACK_MAX.result),
        ...(withTrip ? { trip: trip.slice(0, FEEDBACK_MAX.trip) } : {}),
      }),
    }).catch(() => null);
    setStatus(res?.ok ? "sent" : res?.status === 429 ? "too_many" : "error");
  };

  const emailBad = email.trim() !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  return (
    <>
      <div className="flex justify-center">
        <button onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm text-slate-600 hover:bg-slate-50">
          <Flag className="w-3.5 h-3.5 text-red-500" />結果怪怪的？回報問題
        </button>
      </div>

      {open && (
        // 手機從下面滑出；桌面置中。點外面關掉
        <div className="fixed inset-0 z-50 flex items-end lg:items-center lg:justify-center bg-black/40" onClick={close}>
          <form onSubmit={submit} onClick={e => e.stopPropagation()} role="dialog" aria-label="回報問題"
            className="w-full lg:max-w-md max-h-[90dvh] overflow-y-auto rounded-t-2xl lg:rounded-2xl bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">回報問題</h3>
              <button type="button" onClick={close} className="tap p-1 text-slate-600" aria-label="關掉"><X className="w-5 h-5" /></button>
            </div>

            {status === "sent" ? (
              <p className="py-6 text-center text-base text-teal-700">收到了，謝謝你！</p>
            ) : (
              <>
                <div className="space-y-1.5">
                  <p className="text-sm text-slate-600">哪裡不對？</p>
                  <div className="flex flex-wrap gap-1.5">
                    {(Object.entries(FEEDBACK_KINDS) as [FeedbackKind, string][]).map(([k, label]) => (
                      <button key={k} type="button" onClick={() => setKind(k)} aria-pressed={kind === k}
                        className={`rounded-full border px-3 py-1 text-sm ${kind === k ? "border-teal-700 bg-teal-50 text-teal-800" : "border-slate-300 text-slate-700"}`}>
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea value={text} onChange={e => setText(e.target.value)} maxLength={FEEDBACK_MAX.text} rows={3}
                  placeholder="例如：官網寫成人 ¥1,800，這裡寫 ¥2,100"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base" />

                <label className="flex items-start gap-2 text-sm text-slate-700">
                  <input type="checkbox" checked={withTrip} onChange={e => setWithTrip(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>附上這份行程（{dayCount} 天的地點名稱與順序，不含住宿、座標和你貼上的原文）</span>
                </label>

                <div className="space-y-1">
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} maxLength={FEEDBACK_MAX.email}
                    placeholder="Email（選填，想收到回覆再填）" autoComplete="email"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base" />
                  {emailBad && <p className="text-xs text-amber-700">Email 格式好像不對</p>}
                </div>

                <button disabled={status === "sending" || emailBad}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 py-2.5 font-semibold text-white disabled:opacity-50">
                  {status === "sending" && <Loader2 className="w-4 h-4 animate-spin" />}送出
                </button>

                {status === "too_many" && <p className="text-sm text-amber-800">今天送太多次了，明天再試，或寫信到 {CONTACT_EMAIL}</p>}
                {status === "error" && <p className="text-sm text-amber-800">暫時送不出去，請稍後再試，或寫信到 {CONTACT_EMAIL}</p>}

                <p className="text-xs text-slate-500">
                  會一起附上這次的比價結果（買法與金額）。只有站長看得到，保存 90 天。
                  <Link href="/privacy" className="underline">隱私權聲明</Link>
                </p>
              </>
            )}
          </form>
        </div>
      )}
    </>
  );
}
