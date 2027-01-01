import { getMockData, isKnownCity } from "@/lib/mock/data";
import { WorkspaceClient } from "@/components/features/workspace/workspace-client";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { Map } from "lucide-react";
import { ticketRegions } from "@/lib/region-source";
import { placeToItem } from "@/lib/regions";
import { sampleItinerary } from "@/lib/sample-itinerary";
import { StayKindSchema, type ItineraryDay, type ItineraryItem } from "@/lib/types/schema";

interface SearchPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const p = await searchParams;

  // 範例行程（UJM A 站）：直接載入排好的行程
  const sample = sampleItinerary(one(p.sample) ?? "");
  const q = sample?.region ?? one(p.q);
  if (!q) redirect("/");

  // 存在瀏覽器裡的行程（UJM H 站）：伺服器讀不到，交給前端讀；只收 uuid 格式
  const tripParam = one(p.trip);
  const trip = tripParam && /^[0-9a-f-]{36}$/i.test(tripParam) ? tripParam : undefined;

  // 地區打錯：說找不到，不要默默帶去東京（規則 6.18）。有存好的行程就照常打開，
  // 因為行程的地區看裡面的地點，擋掉的話旅客會以為行程不見了
  if (!trip && !isKnownCity(q)) notFound();

  // 伺服器端直接讀資料，不透過 HTTP 呼叫自己：
  // 部署到 Vercel 後沒有 localhost:3000，預覽版又有登入保護，自己呼叫自己會被擋（2026-11-25）。
  // 舊的 /api/search 2027-01-02 拿掉：沒有任何畫面在用，卻讓任何人都能叫伺服器回整包地區資料
  // 只給打開的這一區；行程跨到別區時，瀏覽器再拿那一區（lib/region-loader.ts，2027-01-02）
  const searchData = getMockData(q);

  // 從首頁搜尋框或「試試看」帶進來的地點：先加在第 1 天（UJM A 站第一步）
  let initialDays: ItineraryDay[] | undefined = sample?.days;
  const name = one(p.place);
  if (!initialDays && name) {
    const lat = Number(one(p.lat));
    const lng = Number(one(p.lng));
    // 網址帶進來的地點 ID 只收 Google 的格式（英數、底線、連字號），其他丟掉
    const pid = one(p.pid);
    const placeId = pid && /^[A-Za-z0-9_-]{10,300}$/.test(pid) ? pid : undefined;
    // 冷門地區（UJM B 站背景讀取，2026-12-16）：首頁搜尋框選到不在熱門地區的地點，照樣加進行程、標在別的地區（城市名＝排隊的地區名）。
    // 不對門票：拿借來的資料包比名稱會對錯、算錯錢
    const cold = one(p.cold)?.replace(/\s+/g, " ").trim().slice(0, 40);
    const item: ItineraryItem = cold
      ? { instanceId: crypto.randomUUID(), type: "place", name: name.slice(0, 100), reason: "other_region", regionName: cold, ...(placeId ? { placeId } : {}), ...(Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : {}) }
      : placeToItem(searchData, { name: name.slice(0, 100), placeId, foodShop: one(p.fs) === "1", stayKind: StayKindSchema.safeParse(one(p.sk)).data, ...(Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : {}) });
    initialDays = [{ dayIndex: 1, items: [item] }, { dayIndex: 2, items: [] }, { dayIndex: 3, items: [] }];
  }

  // 首頁搜尋框選到城市（2026-11-30 Camilla 選甲）：不加地點，只讓熱門景點先列那個城市
  const [nLat, nLng] = (one(p.near) ?? "").split(",").map(Number);
  const near = Number.isFinite(nLat) && Number.isFinite(nLng) && one(p.near) ? { lat: nLat, lng: nLng } : undefined;

  return (
    // 左右邊界隨螢幕加寬（2026-12-02 Camilla：內容太貼螢幕邊緣）；手機維持 16px 才不擠
    <main className="container mx-auto px-4 py-2 lg:py-4 md:px-8 md:py-6 md:pt-3 lg:px-12 xl:px-16 max-w-[1600px]">
        {/* 整頁的大標題：畫面上已經有 logo 和「我的行程」，不重複佔位置，只給讀螢幕的人（用標題跳著讀）和搜尋引擎 */}
        <h1 className="sr-only">規劃行程，比較買通票還是單買</h1>
        {/* 回首頁（2026-12-01 Camilla：整頁沒有辦法回去重新搜地區）。行程自動存在瀏覽器，離開不會不見。
            手機內頁不放（2026-12-07 Camilla：logo 只要在首頁出現，內頁省空間）；手機回首頁改在行程標題列 */}
        <Link href="/" className="mb-3 hidden lg:inline-flex items-center gap-2 text-base font-semibold text-slate-800 hover:text-primary">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white"><Map className="h-4 w-4" /></span>
          票券通卡比價王
        </Link>
        <WorkspaceClient initialData={searchData} city={q} initialDays={trip ? undefined : initialDays} tripId={trip} isSample={!!sample && !trip} near={near}
          // 存好的行程可能跨區：給門票對地區的表（約 3 KB），瀏覽器才知道還要拿哪幾區
          ticketRegions={trip ? ticketRegions() : undefined} />
    </main>
  );
}
