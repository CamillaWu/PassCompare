"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { decodeShare } from "@/lib/share";
import { listTrips, saveTrip } from "@/lib/saved-trips";

/**
 * 打開分享連結（2026-12-09 Camilla 選甲）：`/s#1.<資料>`。
 * 行程在 # 後面，伺服器收不到，所以整頁在瀏覽器做：解開 → 存成這個人自己的一份 → 換到一般的行程頁。
 * 存成自己的一份是因為分享的是副本：他改了不影響分享的人，重新整理、隔天回來也還在。
 * 同一條連結再點一次，打開上次存的那份，不再多存一份（最多只存 5 份）
 */
export default function SharedTripPage() {
  const router = useRouter();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const hash = window.location.hash;
    (async () => {
      const trip = await decodeShare(hash);
      if (!trip) { setFailed(true); return; }
      // 用連結內容的雜湊認「同一條連結」：不存整段連結，前 16 碼就夠分辨
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(hash));
      const sharedKey = [...new Uint8Array(digest)].slice(0, 8).map(b => b.toString(16).padStart(2, "0")).join("");
      const seen = listTrips().find(t => t.sharedKey === sharedKey);
      const id = seen?.id ?? crypto.randomUUID();
      if (!seen) {
        saveTrip({
          id,
          primaryRegion: trip.q,
          // 標題打開後由行程頁照地區重寫，這裡先放一個看得懂的
          title: "分享的行程",
          days: trip.days,
          ...(trip.unscheduled?.length ? { unscheduled: trip.unscheduled } : {}),
          updatedAt: new Date().toISOString(),
          sharedKey,
        });
      }
      try { window.sessionStorage.setItem(`shared:${id}`, "1"); } catch { /* 存不進去就不顯示說明，行程照樣打開 */ }
      // replace：按返回鍵不會再回到這頁又跳走一次
      router.replace(`/search?${new URLSearchParams({ q: trip.q, trip: id })}`);
    })();
  }, [router]);

  return (
    <main className="container mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
      {failed ? (
        <>
          <h1 className="text-lg font-semibold text-slate-900">這條分享連結打不開</h1>
          <p className="text-sm text-slate-600">連結可能沒有複製完整（有些通訊軟體會把很長的網址截斷），請對方重新按「分享」再傳一次。</p>
          <Link href="/" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white">回首頁</Link>
        </>
      ) : (
        <p className="inline-flex items-center gap-2 text-slate-600"><Loader2 className="h-4 w-4 animate-spin" />正在打開分享的行程…</p>
      )}
    </main>
  );
}
