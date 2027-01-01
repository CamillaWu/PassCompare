import Link from "next/link";
import { Map } from "lucide-react";
import { PlaceSearch } from "@/components/features/home/place-search";
import { RecentTrips } from "@/components/features/home/recent-trips";
import { TrackHome } from "@/components/features/track-links";
import { SiteFooter } from "@/components/features/site-footer";

/**
 * 首頁（UJM A 站，2026-11-26）：不問城市。搜尋框加地點＋試試看的例子＋範例行程。
 * 貼上行程（UJM 入口二，2026-12-02）：跟搜尋共用同一個框，貼進來的有換行或超過 40 字就切成大輸入框
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-slate-100 flex flex-col items-center justify-center px-4 py-12 text-center">
      <div className="w-full max-w-2xl space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-white shadow-lg rotate-3">
            <Map className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 font-outfit">票券通卡比價王</h1>
          <p className="text-lg text-slate-600">行程差不多了，卡在要不要買通票？加入要去的地方或貼上整份行程，幫你算哪種買法最省。</p>
        </div>

        {/* 埋點：漏斗第 1 步「開了首頁」 */}
        <TrackHome />
        <PlaceSearch />

        {/* 最近的行程（UJM H 站）：只從這個瀏覽器讀 */}
        <RecentTrips />

        <div className="text-sm text-slate-500">
          還不知道要去哪？
          <Link href="/search?sample=hokkaido8" className="tap ml-1 text-primary font-medium hover:underline">
            看一個北海道 8 天的範例 →
          </Link>
        </div>

        {/* 頁尾（2026-12-08 Camilla 選甲）：隱私權聲明、使用條款＋價格免責 */}
        <SiteFooter />
      </div>
    </div>
  );
}
