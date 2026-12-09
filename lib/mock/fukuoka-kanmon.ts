import { PassSchema } from "../types/schema";

// ==========================================
// 關門海峽幸運草車票（関門海峡クローバーきっぷ）：手寫，不讀條款
//
// 2026-12-09 Camilla 選甲＝手寫：規則只有「三種交通各搭一次」，比 AI 讀條款便宜（不花錢），也不會讀錯。
// 原文：vault 3 Resources/PDFs/【F8 北九州】関門海峡クローバーきっぷ（日文官網原文）（平成筑豊鉄道「潮風号」官網，逐字）。
//
// 為什麼三條規則各 maxRides: 1：官網「各乗り物を各１回ずつご利用いただけます」。沒有這欄引擎會當成無限搭，算得太樂觀。
// 為什麼用 listed_stations 不用 all_lines：三家業者都只開放一段（潮風號全線本來就只有這段，但 Sanden 巴士、關門汽船
//   都有別的路線），寫 all_lines 會把下關市區其他巴士也算進來。
// 效期：官網只寫「2027年6月30日まで」，沒有限當天用完。2026-01-10 起是新價新內容，所以從那天算起。
// 車站座標：官網沒給，是 Claude 依地圖估的位置，半徑放寬到 400 公尺（碼頭、巴士站跟車站名稱位置常差一兩百公尺）。
// 潮風號只在週六日與國定假日開（2026 年度），但那是「班次」不是「票」的限制：平日路線查不到潮風號就不會被這張票涵蓋，不用另外寫 usableOn。
// ==========================================

const CHECKED = "2026-12-09T14:40:00Z";
const URL = "https://www.retro-line.net/value_tickets/clover_tickets_2026/";
const EACH_ONCE = "以下の乗り物が各１回ずつご利用いただけます。";

export const KANMON_CLOVER = PassSchema.parse({
  id: "pass_TRN_KIT_CLOVER",
  name: "幸運草車票（関門海峡クローバーきっぷ）",
  category: "transport",
  price: 1000,
  validity: { type: "date_range", start: "2026-01-10", end: "2027-06-30" },
  startTrigger: "purchase",
  coverage: [],
  transportCoverage: {
    rules: [
      {
        operators: [{ nameInTerms: "平成筑豊鉄道", aliases: ["潮風号", "門司港レトロ観光線", "北九州銀行レトロライン"] }],
        modes: ["rail"],
        scope: {
          kind: "listed_stations", label: "section",
          stations: [
            { nameInTerms: "九州鉄道記念館駅", aliases: ["九州鉄道記念館"], lat: 33.9446, lng: 130.9622, radiusM: 400 },
            { nameInTerms: "出光美術館駅", aliases: ["出光美術館"], lat: 33.9488, lng: 130.9660, radiusM: 400 },
            { nameInTerms: "ノーフォーク広場駅", aliases: ["ノーフォーク広場"], lat: 33.9563, lng: 130.9689, radiusM: 400 },
            { nameInTerms: "関門海峡めかり駅", aliases: ["関門海峡めかり"], lat: 33.9607, lng: 130.9660, radiusM: 400 },
          ],
        },
        maxRides: 1,
        evidence: [{ sourceId: "retro", quote: "潮風号　九州鉄道記念館駅〜関門海峡めかり駅" }, { sourceId: "retro", quote: EACH_ONCE }],
      },
      {
        operators: [{ nameInTerms: "サンデン交通", aliases: ["サンデンバス"] }],
        modes: ["bus"],
        scope: {
          kind: "listed_stations", label: "section",
          stations: [
            { nameInTerms: "御裳川", aliases: ["みもすそ川"], lat: 33.9640, lng: 130.9610, radiusM: 400 },
            { nameInTerms: "唐戸", aliases: ["唐戸バス停"], lat: 33.9566, lng: 130.9434, radiusM: 400 },
          ],
        },
        maxRides: 1,
        evidence: [{ sourceId: "retro", quote: "サンデンバス　御裳川〜唐戸" }, { sourceId: "retro", quote: EACH_ONCE }],
      },
      {
        operators: [{ nameInTerms: "関門汽船" }],
        modes: ["ferry"],
        scope: {
          kind: "listed_stations", label: "section",
          stations: [
            { nameInTerms: "下関唐戸", aliases: ["唐戸桟橋", "唐戸"], lat: 33.9557, lng: 130.9418, radiusM: 400 },
            { nameInTerms: "門司港", aliases: ["門司港桟橋", "マリンゲートもじ"], lat: 33.9455, lng: 130.9605, radiusM: 400 },
          ],
        },
        maxRides: 1,
        evidence: [{ sourceId: "retro", quote: "関門汽船　下関唐戸〜門司港" }, { sourceId: "retro", quote: EACH_ONCE }],
      },
    ],
    exclusions: [{ nameInTerms: "西鉄バス（門司港駅～和布刈）", kind: "not_covered", evidence: [{ sourceId: "retro", quote: "※門司港駅～和布刈間の西鉄バスはご利用いただけません。" }] }],
  },
  purchaseNotes: {
    note: "潮風號、Sanden 巴士（御裳川～唐戶）、關門汽船（唐戶～門司港）各搭一次，可以順時針或逆時針繞一圈；中間要自己走關門人道隧道（約 15 分鐘）。潮風號只在週末與國定假日開。",
    evidence: [{ sourceId: "retro", quote: "各乗り物は、逆区間（時計回り）の周遊利用も可能です。" }],
  },
  provenance: { source_name: "門司港懷舊觀光列車「潮風号」官網（平成筑豊鉄道）", source_url: URL, fetched_at: CHECKED, is_official: true },
  sources: [{ id: "retro", tier: "terms", name: "関門海峡クローバーきっぷ（潮風号官網）", url: URL, fetched_at: CHECKED }],
  flags: [],
  groupName: "關門海峽",
  applicableArea: { cities: ["北九州"] },
  // rawTerms 會顯示在畫面上，只寫給旅客看的內容（手寫的來由寫在檔頭註解）
  rawTerms: "潮風號（九州鐵道紀念館～關門海峽めかり）、Sanden 巴士（御裳川～唐戶）、關門汽船（下關唐戶～門司港）各搭一次，到 2027-06-30 前都能用。",
});
