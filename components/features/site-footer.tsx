import Link from "next/link";

/**
 * 頁尾（2026-12-08 Camilla 選甲）：隱私權聲明、使用條款連結＋一句價格免責；2026-12-12 加「資料出處」連結。
 * 只放首頁：規劃頁是工作區，空間留給行程與比價；結果頁原本就有「價格以官網為準」的說明
 */
export function SiteFooter() {
  return (
    <footer className="space-y-1 pt-6 text-xs text-slate-600">
      <p>
        <Link href="/privacy" className="tap-sm text-slate-500 underline hover:text-slate-700">隱私權聲明</Link>
        <span className="mx-1.5">·</span>
        <Link href="/terms" className="tap-sm text-slate-500 underline hover:text-slate-700">使用條款</Link>
        <span className="mx-1.5">·</span>
        {/* 2026-12-12 Camilla 選丙：邊界資料的授權要求看得到出處；放連結、內容在條款頁，頁尾維持兩行 */}
        <Link href="/terms#data-sources" className="tap-sm text-slate-500 underline hover:text-slate-700">資料出處</Link>
      </p>
      <p>價格與規則整理自各官網，可能過期，購買前請以官網為準。</p>
    </footer>
  );
}
