import { normalizeName } from "../algorithm/name-match";
import { ASSUMED_LEG_MINUTES } from "../itinerary/timeline";
import type { Access, LegOption } from "../types/schema";

/**
 * NAVITIME 額度用完時，用兩端的到達路線拼一條「估算走法」（v3.29，決定 65，2026-12-10 Camilla 選甲）。純函式。
 *
 * 為什麼這樣拼：
 *  - 兩端有同一條線 → 一段，從起點的站坐到終點的站。上下車站都知道，區間型通票也判斷得了
 *  - 沒有同一條線 → 兩段：起點的主要線（第一條）＋終點的主要線。轉乘站不知道，這兩段不放上下車站，
 *    區間型通票會被引擎算成「不確定」（保守，規則 3）
 *  - 只回一種走法：組合是我們猜的，讓引擎從好幾個猜的組合裡挑最省的會太樂觀
 *  - 任一端沒有到達路線 → 回 undefined（照舊當查不到）。只拼一端會把另一端的車也當成被涵蓋
 *  - 兩端同一站 → 走路，不用錢
 * 時間不知道：填推算時刻用的每段 30 分，畫面另外寫「時間不準」
 */
export function estimateFromAccess(from: Access[] | undefined, to: Access[] | undefined): LegOption | undefined {
  if (!from?.length || !to?.length) return undefined;

  const shared = sharedLine(from, to);
  if (shared) {
    const [a, b] = shared;
    if (sameStation(a, b)) return { minutes: ASSUMED_LEG_MINUTES, steps: [] };
    return {
      minutes: ASSUMED_LEG_MINUTES,
      steps: [{
        mode: a.mode,
        operatorName: a.operatorName,
        lineName: a.lineName ?? "",
        minutes: ASSUMED_LEG_MINUTES,
        fromStop: stop(a),
        toStop: stop(b),
      }],
    };
  }

  // 沒有同一條線：起點的主要線＋終點的主要線，各估一半時間
  const a = from[0];
  const b = to[0];
  const half = Math.round(ASSUMED_LEG_MINUTES / 2);
  return {
    minutes: ASSUMED_LEG_MINUTES,
    steps: [a, b].map(x => ({ mode: x.mode, operatorName: x.operatorName, lineName: x.lineName ?? "", minutes: half })),
  };
}

/**
 * 交通大站有好幾條線時挑哪條給住宿那端用（契約第三十節）：先挑跟另一端同一條線的，沒有就用第一條。
 * 回傳整份清單、把挑中的放第一個，estimateFromAccess 就會照「第一條當主要」處理
 */
export function preferSharedLine(hub: Access[] | undefined, other: Access[] | undefined): Access[] | undefined {
  if (!hub?.length || !other?.length) return hub;
  const hit = hub.find(h => other.some(o => sameLine(h, o)));
  return hit ? [hit, ...hub.filter(h => h !== hit)] : hub;
}

/** 依兩端寫的順序找第一個同線的組合（起點的順序優先），「第一條當主要」的精神 */
function sharedLine(from: Access[], to: Access[]): [Access, Access] | undefined {
  for (const a of from) {
    const b = to.find(x => sameLine(a, x));
    if (b) return [a, b];
  }
  return undefined;
}

/**
 * 同一條線：同交通方式、同業者，而且兩邊都寫了路線名、名稱一樣。
 * 為什麼沒寫路線名就不算同線：同業者不同線（例如 JR 的兩條線）中間要轉車，當成同一段會把轉車吃掉
 */
function sameLine(a: Access, b: Access): boolean {
  return a.mode === b.mode
    && normalizeName(a.operatorName) === normalizeName(b.operatorName)
    && !!a.lineName && !!b.lineName
    && normalizeName(a.lineName) === normalizeName(b.lineName);
}

function sameStation(a: Access, b: Access): boolean {
  return normalizeName(a.station.name) === normalizeName(b.station.name);
}

function stop(a: Access) {
  return { name: a.station.name, ...(a.station.lat !== undefined && a.station.lng !== undefined ? { lat: a.station.lat, lng: a.station.lng } : {}) };
}
