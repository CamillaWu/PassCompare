import { PassSchema, type Pass } from "../types/schema";

// ==========================================
// 熊本的交通票（手寫，不讀條款）
//
// 規則只有「哪家業者、全線、多久」，照下一批熱門地區的規則手寫，不花錢也不會讀錯
// （vault《02 規格/通票清單/【清單】比價王：名古屋熊本通票清單》#16～#18）。
// 原文（Mac scripts/private/sources/，逐字保存，gitignored；完整檔名寫在這裡，check-sources 才知道還在用）。引文一字不改照抄：
//   【F8 熊本】熊本市電 1日乗車券（日文官網原文）.html
//   【F8 熊本】熊本市電 モバイル24時間乗車券（日文官網原文）.html
//   【F8 熊本】熊本城周遊バス しろめぐりん 1日乗車券（日文官網原文）.html
// 市電一日券有手機票 ¥500 與紙本 ¥700，放便宜的手機票（紙本價寫在說明），跟わくわく讀數位券同一個理由：旅客多半用手機買。
// ==========================================

const CHECKED = "2026-12-10T00:00:00Z";
const DAY_URL = "https://www.kotsu-kumamoto.jp/kihon/pub/detail.aspx?c_id=66&id=1433&pg=1";
const H24_URL = "https://www.kotsu-kumamoto.jp/kihon/pub/detail.aspx?c_id=66&id=1434&pg=1";
const SHIRO_URL = "https://www.city.kumamoto.jp/kiji0036349/index.html";

const TRAM = { nameInTerms: "熊本市電", aliases: ["熊本市交通局", "熊本市営電車", "Kumamoto City Tram"] };
const prov = (name: string, url: string) => ({ source_name: name, source_url: url, fetched_at: CHECKED, is_official: true });
const apps = (sourceId: string, quote: string) => [
  { kind: "official_app" as const, name: "乗換案内（ジョルダン）／My route／QUICK TRIP", obtain: "digital" as const, note: "QUICK TRIP 用瀏覽器就能買，另外兩個要先裝 App", evidence: [{ sourceId, quote }] },
];
const MOBILE_NOTE = (sourceId: string) => ({
  refund: { kind: "not_after_activation" as const, note: "還沒按「チケットを使う」才能退，每張手續費 ¥50",
    evidence: [{ sourceId, quote: "払戻しは、有効期間内・使用開始前で、「チケットを使う」ボタンを押していない場合に限り可能です。" }] },
  note: "下車時把手機畫面給乘務員看，不要碰 IC 卡讀卡機；手機沒電看不到票就要另付車資。出示可享熊本城等設施團體價（只記錄不算）。",
  evidence: [{ sourceId, quote: "券面情報の提示ができない場合（スマートフォンの電池切れ、故障等）は無効となります。" }],
});

export const KUMAMOTO_TRAM_1DAY = PassSchema.parse({
  id: "pass_TRN_KMJ_TRAM1D", name: "熊本市電1日乗車券（モバイルチケット）", category: "transport", price: 500,
  validity: { type: "calendar_days", days: 1 }, startTrigger: "first_use", coverage: [],
  transportCoverage: {
    rules: [{ operators: [TRAM], modes: ["tram"], scope: { kind: "all_lines" }, certainty: "stated",
      evidence: [{ sourceId: "day", quote: "施設利用割引が付いたお得な1日乗車券です。モバイルチケットと紙券にて販売しております。" }] }],
    exclusions: [{ nameInTerms: "バス", kind: "not_covered", note: "只能搭市電，不能搭巴士", evidence: [{ sourceId: "day", quote: "※バスにはご利用いただけません。" }] }],
  },
  purchaseNotes: { ...MOBILE_NOTE("day"), note: "手機票 ¥500；紙本 ¥700（刮開年月日使用，窗口買）。" + MOBILE_NOTE("day").note },
  purchaseChannels: apps("day", "QUICK TRIP（レシップ）"),
  provenance: prov("熊本市交通局 官網（日文）", DAY_URL),
  sources: [{ id: "day", tier: "terms", name: "1日乗車券｜熊本市交通局", url: DAY_URL, fetched_at: CHECKED, source_updated_at: "2026-04-01T00:00:00Z" }],
  flags: [], groupName: "熊本市電", applicableArea: { cities: ["熊本"] },
  rawTerms: "熊本市電全線一天無限搭（手機票）；不能搭巴士。",
});

export const KUMAMOTO_TRAM_24H = PassSchema.parse({
  id: "pass_TRN_KMJ_TRAM24H", name: "熊本市電24時間乗車券（モバイルチケット）", category: "transport", price: 600,
  validity: { type: "continuous_hours", hours: 24 }, startTrigger: "first_use", coverage: [],
  transportCoverage: {
    rules: [{ operators: [TRAM], modes: ["tram"], scope: { kind: "all_lines" }, certainty: "stated",
      evidence: [{ sourceId: "h24", quote: "熊本市内で使える施設割引クーポンがついた24時間乗り降り自由なモバイルチケットです。" }, { sourceId: "h24", quote: "・アプリ上で有効化してから24時間利用可能です。" }] }],
    exclusions: [],
  },
  purchaseNotes: { ...MOBILE_NOTE("h24"), note: "只有手機票；在 App 上啟用起 24 小時，買了 3 個月內要用。" + MOBILE_NOTE("h24").note },
  purchaseChannels: apps("h24", "QUICK TRIP（レシップ）"),
  provenance: prov("熊本市交通局 官網（日文）", H24_URL),
  sources: [{ id: "h24", tier: "terms", name: "モバイル24時間乗車券｜熊本市交通局", url: H24_URL, fetched_at: CHECKED, source_updated_at: "2026-04-01T00:00:00Z" }],
  flags: [], groupName: "熊本市電", applicableArea: { cities: ["熊本"] },
  rawTerms: "熊本市電全線，在 App 啟用起 24 小時無限搭（手機票）。",
});

// しろめぐりん：熊本站 ↔ 櫻町巴士總站 ↔ 熊本城周邊的觀光循環巴士。2026-04-01 換營運業者，NAVITIME 的業者名不確定，
// 用路線愛稱當名稱；對不到只會少算（保守）
export const KUMAMOTO_SHIROMEGURIN_1DAY = PassSchema.parse({
  id: "pass_TRN_KMJ_SHIRO1D", name: "熊本城周遊バス1日乗車券", category: "transport", price: 500,
  validity: { type: "calendar_days", days: 1 }, startTrigger: "purchase", coverage: [],
  transportCoverage: {
    rules: [{ operators: [{ nameInTerms: "熊本城周遊バス", aliases: ["しろめぐりん", "Shiromegurin"] }], modes: ["bus"], scope: { kind: "all_lines" }, certainty: "stated",
      evidence: [{ sourceId: "shiro", quote: "「熊本城周遊バス1日乗車券」は、発売日当日に限り熊本城周遊バスの乗降が自由になります。" }] }],
    exclusions: [],
  },
  purchaseNotes: { note: "只在買的當天有效；年末年始停駛。附設施折扣券（只記錄不算）。單程均一 ¥200。",
    evidence: [{ sourceId: "shiro", quote: "※年末年始は運休いたします。" }] },
  purchaseChannels: [{ kind: "counter", name: "熊本城周遊バス車内・熊本駅総合観光案内所・桜の馬場 城彩苑 総合観光案内所 等", obtain: "physical", note: "車上就能買",
    evidence: [{ sourceId: "shiro", quote: "・熊本城周遊バス車内" }] }],
  provenance: prov("熊本市官網（日文）", SHIRO_URL),
  sources: [{ id: "shiro", tier: "terms", name: "熊本城周遊バス「しろめぐりん」｜熊本市", url: SHIRO_URL, fetched_at: CHECKED, source_updated_at: "2026-11-09T00:00:00Z" }],
  flags: [], groupName: "熊本城周遊巴士", applicableArea: { cities: ["熊本"] },
  rawTerms: "熊本城周遊巴士（しろめぐりん）買的當天無限搭：熊本站、櫻町巴士總站、櫻之馬場城彩苑、熊本城周邊。",
});

export const KUMAMOTO_HANDWRITTEN: Pass[] = [KUMAMOTO_TRAM_1DAY, KUMAMOTO_TRAM_24H, KUMAMOTO_SHIROMEGURIN_1DAY];
