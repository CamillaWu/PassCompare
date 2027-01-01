import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "找不到這個頁面｜票券通卡比價王" };

/**
 * 找不到頁面、網址裡的地區不認得（規則 6.18，決定 175，2027-01-02）。
 * 只放一句話和一顆按鈕，不放搜尋框：Camilla 看草圖時以為是要把網址貼進去。排版跟「分享連結打不開」那頁一樣
 */
export default function NotFound() {
  return (
    <main className="container mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-lg font-semibold text-slate-900">找不到這個頁面</h1>
      <p className="text-sm text-slate-600">網址可能打錯了，或連結不完整。你存過的行程都還在，回首頁就看得到。</p>
      <Link href="/" className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white">回首頁</Link>
    </main>
  );
}
