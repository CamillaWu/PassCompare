import { PassSchema, type Pass } from "../types/schema";

// ==========================================
// 沖繩的交通票（手寫，不讀條款）
//
// ゆいレール 1日／2日フリー乗車券：規則只有「哪家業者、全線、幾小時」，照下一批熱門地區的規則手寫，
// 不花錢也不會讀錯（PRD 4.2「沖繩通票照規則挑官方票直接報價」，2026-12-10）。
// 原文（Mac scripts/private/sources/，逐字保存，gitignored；完整檔名寫在這裡，check-sources 才知道還在用）。引文一字不改照抄：
//   【F8 沖繩】ゆいレール 1日・2日フリー乗車券と割引施設（日文官網原文）.html
// 為什麼是 continuous_hours 不是日曆日：官網寫「購入後から24時間有効」，跨午夜也能用（跟周遊パス原文沒寫、先填日曆日不一樣）。
// 起算是「購買」不是第一次使用：官網要旅客「乗車直前にお買求め下さい」，所以先買放著會浪費時數。
// 設施折扣（首里城、玉陵、識名園等出示打 8 折）照福岡的決定先記錄不算，寫在 purchaseNotes。
// ==========================================

const CHECKED = "2026-12-10T00:00:00Z";
const URL = "https://www.yui-rail.co.jp/ticketinfo-ticket/ticketinfo/1day-pass/";
const YUI = { nameInTerms: "沖縄都市モノレール", aliases: ["ゆいレール", "沖縄都市モノレール株式会社", "Yui Rail"] };
const q = (quote: string) => ({ sourceId: "yui", quote });

const ALL_STATIONS_Q = "フリー乗車券はゆいレール全駅が有効期間内なら何度でも自由に乗り降りができる乗車券です。";
const DISCOUNT_NOTE = {
  note: "出示可享首里城、玉陵、識名園、舊海軍司令部壕等設施入場折扣（只記錄不算）。官網建議搭車前才買，購買後就開始計時。",
  evidence: [q("フリー乗車券提示で割引になる施設をご案内します。"), q("購入後から24時間有効です。乗車直前にお買求め下さい。")],
};

function yui(id: string, name: string, price: number, hours: number, priceQ: string, hoursQ: string): Pass {
  return PassSchema.parse({
    id, name, category: "transport", price,
    validity: { type: "continuous_hours", hours }, startTrigger: "purchase", coverage: [],
    transportCoverage: {
      rules: [{ operators: [YUI], modes: ["monorail"], scope: { kind: "all_lines" }, certainty: "stated", evidence: [q(ALL_STATIONS_Q)] }],
      exclusions: [],
    },
    purchaseNotes: DISCOUNT_NOTE,
    purchaseChannels: [{ kind: "ticket_machine", name: "ゆいレール各駅", obtain: "physical", note: "各站都有賣", evidence: [q("ゆいレール各駅にて発売中。")] }],
    provenance: { source_name: "ゆいレール 官網票種頁（日文）", source_url: URL, fetched_at: CHECKED, is_official: true },
    sources: [{ id: "yui", tier: "terms", name: "フリー乗車券＆割引施設案内｜ゆいレール", url: URL, fetched_at: CHECKED }],
    flags: [], groupName: "ゆいレール", applicableArea: { cities: ["那霸"] },
    rawTerms: `ゆいレール全線，購買起 ${hours} 小時內無限搭；出示有部分設施入場折扣。（${priceQ}／${hoursQ}）`,
  });
}

export const YUI_RAIL_1DAY = yui("pass_TRN_OKA_YUI1", "ゆいレール 1日フリー乗車券", 1000, 24, "おとな ／ 1,000円", "有効期限：24時間");
export const YUI_RAIL_2DAY = yui("pass_TRN_OKA_YUI2", "ゆいレール 2日フリー乗車券", 1800, 48, "おとな ／ 1,800円", "有効期限：48時間");

export const OKINAWA_HANDWRITTEN: Pass[] = [YUI_RAIL_1DAY, YUI_RAIL_2DAY];
