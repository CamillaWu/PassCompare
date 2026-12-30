import type { Pass } from "../types/schema";
import { TOKYO_SUBWAY_24H } from "./extracted/tokyo-subway-24h";
import { TOKYO_SUBWAY_48H } from "./extracted/tokyo-subway-48h";
import { TOKYO_SUBWAY_72H } from "./extracted/tokyo-subway-72h";
import { TOKYO_METRO_24H } from "./extracted/tokyo-metro-24h";
import { TOKYO_METRO_TOEI_1DAY } from "./extracted/tokyo-metro-toei-1day";
import { TOKYO_TOEI_1DAY } from "./extracted/tokyo-toei-1day";
import { TOKYO_JR_TOKYO_FREE } from "./extracted/tokyo-jr-tokyo-free";
import { TOKYO_JR_TOKUNAI } from "./extracted/tokyo-jr-tokunai";
import { TOKYO_GRUTTO } from "./extracted/tokyo-grutto";
import { TOKYO_CITY_PASS } from "./extracted/tokyo-city-pass";
import { TOKYO_GREATER_TOKYO } from "./extracted/tokyo-greater-tokyo";
import { HAKONE_FREEPASS_SHINJUKU_2D } from "./extracted/hakone-freepass-shinjuku-2d";
import { HAKONE_FREEPASS_SHINJUKU_3D } from "./extracted/hakone-freepass-shinjuku-3d";
import { HAKONE_FREEPASS_ODAWARA_2D } from "./extracted/hakone-freepass-odawara-2d";
import { HAKONE_FREEPASS_ODAWARA_3D } from "./extracted/hakone-freepass-odawara-3d";
import { HAKONE_KAMAKURA_PASS } from "./extracted/hakone-kamakura-pass";
import { ENOSHIMA_KAMAKURA_SHINJUKU } from "./extracted/enoshima-kamakura-shinjuku";
import { ENOSHIMA_KAMAKURA_FUJISAWA } from "./extracted/enoshima-kamakura-fujisawa";
import { ENODEN_NORIORIKUN } from "./extracted/enoden-noriorikun";
import { KAMAKURA_KANKYO_TEGATA } from "./extracted/kamakura-kankyo-tegata";
import { FUJI_HAKONE_PASS } from "./extracted/fuji-hakone-pass";
import { JR_TOKYO_WIDE } from "./extracted/jr-tokyo-wide";
import { JAPAN_RAIL_PASS_7 } from "./extracted/japan-rail-pass-7";
import { FUJI_SHIZUOKA_MINI } from "./extracted/fuji-shizuoka-mini";
import { JR_EAST_PASS_5 } from "./extracted/jr-east-pass-5";
import { JR_EAST_PASS_10 } from "./extracted/jr-east-pass-10";
import { JRW_HOKURIKU_ARCH } from "./extracted/jrw-hokuriku-arch";
import { MTFUJI_PASS_1D } from "./extracted/mtfuji-pass-1d";
import { MTFUJI_PASS_2D } from "./extracted/mtfuji-pass-2d";
import { MTFUJI_PASS_3D } from "./extracted/mtfuji-pass-3d";
import { FUJIKYU_RAIL_BUS_2D } from "./extracted/fujikyu-rail-bus-2d";
import { KAWAGUCHIKO_LAKE_BUS_1D } from "./extracted/kawaguchiko-lake-bus-1d";
import { KAWAGUCHIKO_LAKE_BUS_2D } from "./extracted/kawaguchiko-lake-bus-2d";
import { KAWAGUCHIKO_COMBO_PASSES, withMtFujiFacilities } from "./kawaguchiko";

/**
 * 東京＋箱根、鎌倉、河口湖的通票（2026-12-11 接上網站）。
 * 頭 27 張都是對話中的 Claude 讀官方條款、程式檢查通過後由 pipeline publish 產生（決定 66），
 * 讀取過程與限制在 vault《【評測】比價王：對話中讀條款（東京）》。京成 Skyliner & Tokyo Subway Ticket 價格在圖片，沒讀（Camilla 12-10 選乙）。
 */
export const TOKYO_PASSES: Pass[] = [
  TOKYO_SUBWAY_24H,
  TOKYO_SUBWAY_48H,
  TOKYO_SUBWAY_72H,
  TOKYO_METRO_24H,
  TOKYO_METRO_TOEI_1DAY,
  TOKYO_TOEI_1DAY,
  TOKYO_JR_TOKYO_FREE,
  TOKYO_JR_TOKUNAI,
  TOKYO_GRUTTO,
  TOKYO_CITY_PASS,
  TOKYO_GREATER_TOKYO,
  HAKONE_FREEPASS_SHINJUKU_2D,
  HAKONE_FREEPASS_SHINJUKU_3D,
  HAKONE_FREEPASS_ODAWARA_2D,
  HAKONE_FREEPASS_ODAWARA_3D,
  HAKONE_KAMAKURA_PASS,
  ENOSHIMA_KAMAKURA_SHINJUKU,
  ENOSHIMA_KAMAKURA_FUJISAWA,
  ENODEN_NORIORIKUN,
  // 2026-12-30 鎌倉環境手形：這區唯一含鎌倉市區巴士的一日券；中間站牌在 route-scopes.ts 補
  KAMAKURA_KANKYO_TEGATA,
  FUJI_HAKONE_PASS,
  JR_TOKYO_WIDE,
  // 附的設施和富士急行線在 kawaguchiko.ts 補（2026-12-30）
  ...[MTFUJI_PASS_1D, MTFUJI_PASS_2D, MTFUJI_PASS_3D].map(withMtFujiFacilities),
  FUJIKYU_RAIL_BUS_2D,
  KAWAGUCHIKO_LAKE_BUS_1D,
  KAWAGUCHIKO_LAKE_BUS_2D,
  ...KAWAGUCHIKO_COMBO_PASSES,
  // 大範圍 JR 通票（2026-12-16 區域型通票補缺口）：早就讀好，只是沒掛進東京。
  // JR Pass 也在北海道、關西：同一張票出現在兩區，東京＋京都這種行程會合成一段一起比（lib/multi-region.ts）。
  // 富士山靜岡 Mini 的範圍（熱海～豐橋、御殿場線、三島～修善寺）是從東京去箱根、富士山南側會碰到的，所以掛東京
  JAPAN_RAIL_PASS_7,
  FUJI_SHIZUOKA_MINI,
  // 2026-12-16 JR EAST PASS 5／10 日：JR 東日本全線（東京出發往仙台、青森、長野、新潟的行程）。不限外國旅客
  JR_EAST_PASS_5,
  JR_EAST_PASS_10,
  // 2026-12-16 北陸拱型 Pass：東京～長野～北陸～關西（不走東海道新幹線），同一張也掛關西
  JRW_HOKURIKU_ARCH,
];
