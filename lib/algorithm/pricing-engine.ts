import { freeTicketItems, includedPlaceOf, plainName } from "../itinerary/shared-ticket";
import { countableDays, notCountedNotes } from "../itinerary/countable";
import { dayTimeline, minutesToHhmm } from "../itinerary/timeline";
import { STAY_RULE_TEXT, stayLookup } from "../itinerary/stay";
import { inRange, priceOn } from "./date-price";
import type {
  Alternatives,
  Assumption,
  Attraction,
  ComparisonComponent,
  ComparisonResult,
  CompareRequest,
  Coverage,
  DataFlag,
  Discount,
  Hint,
  LegInput,
  LegOption,
  LegSupport,
  Pass,
  Perk,
  PurchaseNotes,
  PurchaseChannel,
  PurchaseNoteLine,
  PurchaseQuote,
  Evidence,
  Source,
  SearchResults,
  GeoArea,
  Ticket,
  TransportRule,
} from "../types/schema";
import { GUARD_FLAGS, guardSearchResults, type GuardIssue } from "./data-guard";
import { placeInAreas } from "./geo-area";
import { matchOperator, matchStation, matchTerm, normalizeName } from "./name-match";
import { distanceKm, effectiveLodging, endpointNotes } from "../transport/legs";
import { amountText, formatMoney } from "../money";
import { applyFareCaps, legUnit, type CapResult, type CapUnit } from "./fare-cap";
import { discountedPrice, quotaPools } from "../types/schema";

/**
 * 比價引擎（契約 v3，模組 5A）
 *
 * 純規則計算，不呼叫任何 AI。同樣的輸入永遠得到同樣的輸出，
 * 所以可以在前端每次拖曳都重算。
 *
 * 5A 做的事：
 *  - 效期真的參與計算：每張通票挑一段最划算的連續天數，蓋不到的天照原價
 *  - 限定日（usableOn）：有出發日期就檢查；沒有就標 RULE_NOT_MODELLED，該方案不列為最划算
 *  - 季節票、有最晚日期的票：有出發日期就檢查；沒有就照樣算、由畫面提醒，已過期的除外（規則 4.26）
 *  - 景點通票：全額涵蓋、單張額度制（挑單買最貴的 N 個）、每處限用一次
 *  - 條件式涵蓋與折扣：當作沒涵蓋、以原價計入並揭露（行程沒有幾點到，算不了）
 *  - 小時票（v3.15，決定 50）：照推算時刻算，開卡可以在一天中間，留 2 小時緩衝
 *  - 名稱對不上但看起來像同一個設施：不猜，標 NAME_UNMATCHED
 *  - 票券用不上的提示：只說差幾天、挪了能省多少，不改行程
 *
 * 5B：交通用前端查好的路段。每個方案每段在最多 3 條走法裡挑自付最少的，
 *     一條走法有一段沒被涵蓋就付整趟（決定 12）。
 *     v3.10（決定 44）：沒填住宿的日子也查景點之間的路段，畫面不再有「搭一趟車」。
 *     趟數算法（rides）只留給算術驗收題當輸入：那些題目的答案本來就是「地鐵 3 趟 ¥630」。
 *
 * v3.3：路段分「涵蓋／不確定／不涵蓋」。不確定的段保守地自付（排名只算涵蓋），
 *       另算「可能再省」並標 COVERAGE_UNCERTAIN，不影響最划算資格。折扣與優惠只顯示不算錢。
 *
 * 還沒做、已寫進計算前提的：多張額度票互搭不最佳化。
 */

export interface PricingOutput {
  results: ComparisonResult[];
  assumptions: Assumption[];
  hints: Hint[];
  /** 指定搭哪種車、整趟重算的方案（v3.37，決定 104） */
  alternatives: Alternatives;
  /** 每段路的每種走法，哪些通票單獨就能搭完（v3.37，決定 104） */
  legSupport: LegSupport[];
}

/** 一個方案最多組合幾張通票。三張已涵蓋「景點通票＋交通通票＋另一張」的常見情況 */
const MAX_PASSES_PER_PLAN = 3;
/** 除了全部單買之外，最多列出幾個方案 */
const MAX_PLANS_SHOWN = 4;
/**
 * 小時票的緩衝（v3.15，決定 50，Camilla 選乙）：開卡後 N−2 小時內到的景點、出發的車段才算涵蓋。
 * 時刻是推算的（停留照地點預設、車程先估 30 分），實際可能比推算晚；不留緩衝會算太樂觀（規則 3）
 */
const HOURLY_BUFFER_MINUTES = 120;
/**
 * 小時票除了「每天出發時開卡」以外，最多再試幾個開卡時刻。每多一個候選，組合數就乘上去；
 * 挑單張能涵蓋最多錢的幾個，夠找到跨夜最划算的那個
 */
const MAX_EXTRA_STARTS = 6;
const DAY_MINUTES = 1440;
/**
 * 有時段限制的票（v3.31，決定 67）：時段結束前這麼多分鐘以後的才不算。跟小時票的 2 小時緩衝同一個理由：
 * 時刻是推算的（停留照地點預設、車程 30 分），越晚誤差越大。時段開頭不留：每天出發時間是使用者自己填的，不是推算的
 */
const TIME_WINDOW_BUFFER_MINUTES = 30;

// ==========================================
// 內部型別
// ==========================================

interface Visit {
  instanceId: string;
  dayIndex: number;
  /** 推算的到達時刻：從第 1 天 0:00 起算的分鐘數（v3.15） */
  at: number;
  ticket: Ticket;
  attraction: Attraction;
}

interface Day {
  dayIndex: number;
  cityName?: string;
  /** 當天城市的單程票價；沒有就用搜尋結果的主要票價 */
  fare?: number;
  /** 有填出發日期才有 */
  date?: Date;
  rides: number;
  /** 推算的出發到結束時刻，從第 1 天 0:00 起算的分鐘數（v3.15）。不知道幾點的東西要整段都在有效時間內才算 */
  span: [number, number];
}

interface Window {
  from: number;
  to: number;
  /**
   * 小時票才有（v3.15，決定 50）：開卡時刻與最後算涵蓋的時刻，從第 1 天 0:00 起算的分鐘數。
   * 沒有就照整天算（連續 N 天、N 個日曆日，以及「票券用不上的提示」的假設區間）
   */
  startAt?: number;
  endAt?: number;
  /**
   * 彈性天數票才有（v3.20，決定 55）：from～to 之間真正拿來用的那幾天。沒有就是 from～to 每天都能用
   */
  days?: number[];
}

/** 這天在不在使用區間裡（彈性天數票只算挑中的日子） */
function dayIn(w: Window, dayIndex: number): boolean {
  return dayIndex >= w.from && dayIndex <= w.to && (!w.days || w.days.includes(dayIndex));
}

/** 一張通票對一個景點的判斷結果 */
/** group：額度制的組名（v3.19，決定 54），沒分組是 "" */
/** capPrice：業者扣金額上限用的單買價（v3.20，決定 56） */
/** discount：打折模式才有（v3.22，決定 58） */
type Covers = { kind: "full" | "quota" | "discount"; onceOnly: boolean; details: string[]; group?: string; slot?: string; capPrice?: number; discount?: Discount };
type CoverDecision = Covers | { kind: "none"; reason?: string; flag?: DataFlag };

interface PreparedPass {
  pass: Pass;
  /** 這張票可以用的連續天數，date_range 為 null */
  length: number | null;
  /** 每天能不能用：true 能、false 不能、null 不知道（沒填出發日期） */
  usable: Map<number, boolean | null>;
  /** 候選的使用區間 */
  windows: Window[];
  /** slimWindows 拿掉多餘區間之前的完整清單；收據「為什麼用在這幾天」要拿次佳的區間來比，仍看完整的 */
  allWindows?: Window[];
  /** 只有額度的票：組合裡只有它一張有限制時可以用的精簡區間（slimWindows） */
  soloWindows?: Window[];
  /** 額度池：組名 → 能選幾個（v3.19 分組；沒分組只有一個 "" 池）。沒有額度制是空的 */
  quota: Map<string, number>;
  decide: (visit: Visit) => CoverDecision;
}

interface Evaluation {
  cost: number;
  windows: Map<string, Window>;
  /** instanceId → 哪張票涵蓋了它 */
  coveredBy: Map<string, string>;
  /** instanceId → 打折後自付多少（v3.22，決定 58）。全額、額度涵蓋的不在這裡（自付 0） */
  discountedPaid: Map<string, number>;
  /** instanceId → 沒涵蓋的原因 */
  uncoveredNotes: Map<string, { note: string; flag?: DataFlag }>;
  /** dayIndex → 哪張票涵蓋了這天的交通 */
  ridesCoveredBy: Map<number, string>;
  /** 每張票涵蓋了幾樣東西，用來判斷它在組合裡有沒有用 */
  usefulness: Map<string, number>;
  /** 用到了「不知道能不能用」的日子的票 */
  unverified: Set<string>;
  quotaContention: boolean;
  legChoices: LegChoice[];
  /** 對不上條款的業者名（只記同交通方式、有交通涵蓋的票卻對不上的情況） */
  unmatchedOperators: Set<string>;
  /** 交通封頂折回多少（v3.27，決定 63）。已經從 cost 扣掉 */
  fareCap: CapResult;
  /**
   * 「可能再省」的總額（程式審查 低4）。有封頂的城市不能直接把每段的可能再省加起來：
   * 那幾段如果其實有涵蓋，自付變少，封頂折回的錢也跟著變少，直接加會寫多
   */
  uncertainTotal: number;
}

interface LegChoice {
  leg: LegInput;
  option?: LegOption;
  cost: number;
  /** 涵蓋這段的票（全部被涵蓋時才有） */
  coveredBy?: string[];
  /** 這段如果「不確定」其實有涵蓋，可以少付多少（v3.3，決定 26）。排名不算 */
  uncertainSaving?: number;
  /** 為什麼不確定 */
  uncertainNotes?: string[];
  fastestMinutes?: number;
  /** 通票涵蓋但另付的訂位費合計（v3.34，已算進 cost） */
  fee?: number;
}

interface EvalContext {
  visits: Visit[];
  days: Day[];
  fare: number;
  customTotal: number;
  legs: LegInput[];
  /** 城市中心點：通票的公車範圍沒有站點座標時，用來判斷「可能涵蓋」。v3.27 起也帶封頂與分區 */
  cities?: SearchResults["cities"];
  /** 貨幣符號，封頂收據用 */
  sym?: string;
  /** 有分居民價的門票（v3.32），收據寫用了哪一種 */
  residentPriced?: Map<string, ResidentPriced>;
  /** 使用者選的居民身分（v3.32）。比票種價格時要用同一種身分的價（低3） */
  residency?: CompareRequest["residency"];
  /** 今天（v3.44）：沒填出發日時，用來排除已過期的票 */
  today?: string;
  /** 每段路在不在每張票的範圍內（legReach）算過就記著：同一段會被幾千種組合問到，國界有上千個點，不能每次重算 */
  reach: Map<Pass, Map<LegInput, LegReach>>;
  /** 路段在 request.legs 的第幾個、原本的全部路段（v3.37）：指定走法時 options 變少，方案要寫回原本的編號 */
  legIndex: Map<LegInput, number>;
  originalLegs: LegInput[];
  /** 景點照單買價由貴到便宜排好（evaluate 每次都要，排一次就好） */
  ordered?: Visit[];
  /** 每張票的每個使用區間，對每個景點（照 ordered 的順序）的判斷。同一組會被上千種組合問到，記著不重算。
   *  鍵一定要有票：buildHints 讓每張票共用同一個「整趟」區間，只用區間當鍵會拿到別張票的結果 */
  covers: Map<Pass, Map<Window, VisitCover[]>>;
  /** 交通那一半的結果，鍵是「哪幾張含交通的票、各用哪個區間」（transportPart） */
  transport: Map<string, TransportPart>;
  /** 一段路配「這時候能用的是哪幾張票」的結果（legPart）。同一段會被很多種區間組合問到，能用的票一樣結果就一樣 */
  legParts: Map<LegInput, Map<string, LegPart>>;
  /** 區間的編號，組成 transport 的鍵 */
  windowIds: Map<Window, number>;
}

/** 這張票的這個區間對一個景點：涵蓋判斷、時間在不在區間裡，還有「用掉什麼」的編號（先算好，試組合時才快） */
interface VisitCover {
  d: CoverDecision;
  inWindow: boolean;
  /** 用哪一組額度（PassUse.left 的第幾個）；不是額度制，或對不到組，就是 -1 */
  pool: number;
  /** 選項裡再選一的那個選項（票裡的編號） */
  slot?: string;
  /** 金額上限要扣多少 */
  cap: number;
  /** 用這張票時，這個景點還要付多少（全額、額度制是 0） */
  paid: number;
}

/** 試一個組合時，一張票的額度、次數、金額上限用到哪裡 */
interface PassUse {
  /** 每組額度剩幾個（v3.19，決定 54：每組各算各的） */
  left: number[];
  /** 每處限一次：已經用過的景點 */
  once: Set<string>;
  /** 選項裡再選一（v3.26，決定 62）：這個選項已經用在哪個景點 */
  slots: Map<string, string>;
  /** 金額上限還剩多少（v3.20，決定 56） */
  value?: number;
}
type SkipReason = "window" | "once" | "slot" | "quota" | "value";

/** 一段路的結果 */
interface LegPart {
  choice: LegChoice;
  /** 用到了哪幾張票 */
  used: PreparedPass[];
  unmatched: Set<string>;
  /** 用掉了哪些有次數上限的規則（票 id#第幾條規則 → 次數） */
  rides: Map<string, number>;
}

/** 一個組合的交通那一半。只跟含交通的票有關，跟景點通票是哪張、用在哪幾天無關 */
interface TransportPart {
  /** 照原本的順序一筆一筆加進總額：小數的加總順序一變，金額就可能差一點點 */
  addends: number[];
  legChoices: LegChoice[];
  ridesCoveredBy: Map<number, string>;
  /** 哪張票在哪天用到了多少，重放時記到 usefulness */
  credits: { p: PreparedPass; dayIndex: number; amount: number }[];
  unmatchedOperators: Set<string>;
  fareCap: CapResult;
  uncertainTotal: number;
}

/** 有分居民價的門票：用了居民價沒有、另一種價多少（同一天的價） */
interface ResidentPriced {
  name: string;
  resident: boolean;
  other: number;
}

// ==========================================
// 對外入口
// ==========================================

/**
 * 能不能被推薦：沒有「規則沒算進去」（RULE_NOT_MODELLED）也沒有資料守門旗標（CLAUDE.md 規則 3）。
 * 最划算用它；「最省時間」「最簡單」也用它（2026-12-07 Camilla 選甲：以前這兩個從全部方案挑，
 * 挑到有疑點、看起來比最省錢還便宜的方案，畫面又沒寫警告）
 */
export function isCrownable(r: ComparisonResult): boolean {
  return !r.flags.includes("RULE_NOT_MODELLED") && !r.flags.some(f => GUARD_FLAGS.includes(f));
}

/** 換匯合段時，差距小於這個比例當作差不多（決定 52） */
export const FX_TIE_RATIO = 0.05;

/**
 * 畫面要用的「最省錢那一個」：有最划算就是它；換匯合段差不多時沒有最划算（決定 52），取能當最划算裡最便宜的，
 * 不退回全部單買（全部單買可能根本不是那兩個差不多的之一）
 */
export function bestPlan(results: ComparisonResult[]): ComparisonResult | undefined {
  return results.find(r => r.isBestValue)
    ?? results.filter(isCrownable).sort((a, b) => a.price_total - b.price_total)[0]
    ?? results.find(r => r.planId === "baseline_pay_as_you_go");
}

/** 換這一段至少要少搭幾分鐘，才拿來湊「折衷」（規則 5.16）。市區裡差兩三分鐘的走法換來換去沒有意義 */
export const SWAP_MIN_MINUTES = 10;
/** 折衷整趟至少要少搭幾分鐘才列。使用者要的是「多付一點、省很多時間」，少搭幾分鐘不值得多一個方案 */
const BALANCED_MIN_MINUTES = 30;
/** 折衷最多拿省最多分鐘的幾段來湊。每多一段，要重算的組合多一倍，算太久畫面會停在「重新比價中」 */
const MAX_SWAP_LEGS = 3;

/**
 * 比價（v3.37 起分兩層，決定 104）。
 *
 * 照舊的那次（每段路挑最便宜的車）是主結果，算法與金額都沒變。另外指定每段搭哪種車、整趟重算出三個方案：
 * 最省時間、折衷、你選的。為什麼要整趟重算、不能只加車票差價：改搭高鐵之後，原本划算的通票可能就不划算了
 */
export function comparePlans(request: CompareRequest): PricingOutput {
  return addAlternatives(request, compareCheapest(request));
}

/**
 * 只算主結果（每段路挑最便宜的車），不算另外三個方案。
 * 為什麼拆開：香港、倫敦這種通票很多的地區算一次要好幾秒，另外三個方案要重算好幾次；
 * 畫面先顯示主結果，再補上另外三個，使用者等的時間才跟以前一樣
 */
export function compareCheapest(request: CompareRequest): PricingOutput {
  return compareOnce(request);
}

/** 把最省時間、折衷、你選的補進主結果 */
export function addAlternatives(request: CompareRequest, main: PricingOutput): PricingOutput {
  const legs = request.legs ?? [];
  const cheap = bestPlan(main.results);
  const chosen = new Map(cheap?.legs.map(l => [l.leg, l.option]));
  // 有查到走法、最便宜方案也真的選了一種的路段，才談得上換車
  const open = legs.flatMap((l, i) => (!l.drive && l.status === "ok" && l.options.length > 0 && chosen.get(i) !== undefined ? [i] : []));
  if (!cheap || open.length === 0) return main;

  const minutesOf = (i: number, o: number) => legs[i].options[o].minutes;
  const fastestOf = (i: number) => Math.min(...legs[i].options.map(o => o.minutes));
  // 一樣快的走法全部留著，讓引擎挑自付最少的那條
  const fastestOptions = (i: number) => legs[i].options.flatMap((o, k) => (o.minutes === fastestOf(i) ? [k] : []));
  const restricted = (allow: Map<number, number[]>, tag: string): ComparisonResult | undefined => {
    const r = bestPlan(compareOnce(request, allow).results);
    // 方案 id 加尾巴：同一張通票在主結果與這裡都可能出現，金額不同，不能被當成同一個方案。
    // 「比最快多幾分」要跟全部走法比，不是跟指定的那條比
    return r && { ...r, planId: `${r.planId}@${tag}`, fastestTransportMinutes: cheap.fastestTransportMinutes };
  };
  const alternatives: Alternatives = {};

  const slower = open.filter(i => minutesOf(i, chosen.get(i)!) > fastestOf(i));
  if (slower.length > 0) {
    const fast = restricted(new Map(open.map(i => [i, fastestOptions(i)])), "fast");
    alternatives.fast = fast;
    const saving = (i: number) => minutesOf(i, chosen.get(i)!) - fastestOf(i);
    const swaps = slower.filter(i => saving(i) >= SWAP_MIN_MINUTES).sort((a, b) => saving(b) - saving(a)).slice(0, MAX_SWAP_LEGS);
    let bestRate = Infinity;
    for (let mask = 1; mask < 1 << swaps.length; mask++) {
      const picked = swaps.filter((_, k) => mask & (1 << k));
      // 全部較慢的段都換掉就是「最省時間」；少搭不到 30 分鐘的不用算
      if (picked.length === slower.length || picked.reduce((n, i) => n + saving(i), 0) < BALANCED_MIN_MINUTES) continue;
      const r = restricted(new Map(picked.map(i => [i, fastestOptions(i)])), "balanced");
      if (!r || picked.some(i => r.legs.find(l => l.leg === i)?.fareUnknown)) continue;
      const saved = cheap.transportMinutes! - r.transportMinutes!;
      const extra = r.price_total - cheap.price_total;
      // 沒有比較快、沒有比較貴，或跟最省時間一樣快的，都不是「折衷」
      if (saved < BALANCED_MIN_MINUTES || extra <= 0 || r.transportMinutes! <= fast!.transportMinutes!) continue;
      if (extra / saved < bestRate) { bestRate = extra / saved; alternatives.balanced = r; }
    }
  }

  // 旅客自己選的。路線重查後走法可能變少，選的那條不在了就當作沒選
  const mine = new Map(open.flatMap(i => {
    const p = legs[i].pick;
    return p !== undefined && legs[i].options[p] ? [[i, [p]] as const] : [];
  }).map(([i, o]) => [i, [...o]]));
  if (mine.size > 0) alternatives.custom = restricted(mine, "custom");
  return { ...main, alternatives };
}

/** 算一次。allow 有給的路段只能搭指定的走法（鍵是 request.legs 的第幾個，值是 options 的第幾個） */
function compareOnce(request: CompareRequest, allow?: Map<number, number[]>): PricingOutput {
  const { searchResults: data } = request;
  // 待確認的項目確認前不算（v3.11，決定 45）；還沒排的本來就不在 days 裡。原本的行程只拿來寫計算前提
  const itinerary = { ...request.itinerary, days: countableDays(request.itinerary.days) };
  const { currencyCode, currencySymbol } = data.locationInfo;

  const ticketIndex = indexTickets(data);
  const stayOf = stayLookup(data.attractions);
  // 有路段的日子用路段算交通，「搭一趟車」不計；沒有路段的日子沿用趟數（只有算術驗收題會走到，決定 44）
  const legDays = new Set((request.legs ?? []).map(l => l.dayIndex));
  const days = buildDays(itinerary.days, itinerary.startDate, legDays, data);
  const dayIndices = days.map(d => d.dayIndex);

  const visits: Visit[] = [];
  const brokenTickets: string[] = [];
  // 依日期的價格（v3.12，決定 46）：門票看去的那天；沒填日期取最低（單買少算 → 通票省的錢少算）。
  // 換成那天的價格後，後面所有用到 visit.ticket.price 的地方（單買、額度排序、收據）都一致
  const seasonalNoDate = new Set<string>();
  const closedVisits: { dayIndex: number; name: string; note?: string }[] = [];
  // 有分居民價的門票：收據與計算前提要寫出用了哪一種、另一種多少（使用者才知道可以切換）
  const residentPriced = new Map<string, ResidentPriced>();
  // 同一天同一張門票去第二次（v3.35，決定 74，2026-12-16 Camilla 選乙）：門票只算第一次，交通照算。
  // 為什麼：行程「五稜郭 → 朝市 → 五稜郭」要分開列，中間那段車程才算得到；但門票每次都算會讓通票看起來更划算（規則 3 要保守）。
  // 第二次以後的項目照樣留在行程裡推算時刻、產生路段，只是不變成「要付門票的一次參觀」
  const repeatVisits: { dayIndex: number; name: string }[] = [];
  // 一張門票含好幾個地點（v3.39，規則 4.23）：第二個地點起不再收錢。跟行程卡片寫的「不另收」同一套判斷
  const freeItems = freeTicketItems(itinerary.days, id => ticketIndex.get(id)?.attraction);
  // 含的那一處自己也單賣（v3.43，決定 125）：少收了哪一張、為什麼，要寫進計算前提
  const includedVisits = new Map<string, string>();
  const sharedTickets = new Map<string, { attraction: Attraction; places: Set<string>; days: Set<number> }>();
  for (const day of itinerary.days) {
    const date = days.find(d => d.dayIndex === day.dayIndex)?.date;
    const timeline = dayTimeline(day, stayOf);
    for (const item of day.items) {
      if (item.type !== "ticket") continue;
      const found = ticketIndex.get(item.refId);
      if (!found) { brokenTickets.push(item.refId); continue; }
      const visitName = plainName((includedPlaceOf(found.attraction, item.siteId) ?? found.attraction).name);
      if (found.attraction.includedPlaces) {
        const s = sharedTickets.get(item.refId) ?? { attraction: found.attraction, places: new Set<string>(), days: new Set<number>() };
        s.places.add(visitName);
        s.days.add(day.dayIndex);
        sharedTickets.set(item.refId, s);
      }
      const free = freeItems.get(item.instanceId);
      if (free && free.ticketId !== item.refId) {
        const owner = ticketIndex.get(free.ticketId)!.attraction;
        includedVisits.set(`${free.ticketId}>${item.refId}`, `「${visitName}」含在「${plainName(owner.name)}」門票裡${free.note ? `（${free.note}）` : ""}，同一天去只收「${plainName(owner.name)}」一張`);
        continue;
      }
      if (free?.reason === "included") continue;
      if (free?.reason === "repeat") {
        const name = visitName;
        if (!repeatVisits.some(r => r.dayIndex === day.dayIndex && r.name === name)) repeatVisits.push({ dayIndex: day.dayIndex, name });
        continue;
      }
      // 居民價（v3.32，決定 69）：使用者選了同一個身分，就拿居民價那組（自己的價格表）去查那天的價。
      // 休館、停售仍看門票本身的表：那是景點開不開，不分身分
      const rp = found.ticket.residentPrice;
      const resident = !!rp && rp.zone === request.residency;
      const r = priceOn(resident ? rp! : found.ticket, date, "low");
      const closed = resident ? priceOn(found.ticket, date, "low").closed : r.closed;
      if (r.byDate && !date) seasonalNoDate.add(found.ticket.id);
      if (closed) closedVisits.push({ dayIndex: day.dayIndex, name: found.attraction.name.replace(/\s*\(.*\)$/, ""), note: closed.note });
      if (rp) residentPriced.set(found.ticket.id, { name: found.attraction.name.replace(/\s*\(.*\)$/, ""), resident, other: priceOn(resident ? found.ticket : rp, date, "low").price });
      const at = absMinute(day.dayIndex, timeline.items.get(item.instanceId)?.arrive ?? timeline.start);
      visits.push({ instanceId: item.instanceId, dayIndex: day.dayIndex, at, ticket: { ...found.ticket, price: r.price }, attraction: found.attraction });
    }
  }
  const customItems = itinerary.days.flatMap(d => d.items).filter(i => i.type === "custom" || i.type === "place");
  // 沒填價格的自訂項目不算進總額（v3.11）：每個方案都要付，少算不影響排名，計算前提會寫出來
  const customTotal = customItems.reduce((sum, i) => sum + (i.type === "custom" ? (i.price ?? 0) : 0), 0);

  // 資料守門（PRD 4.2）：會讓錢算錯的通票不拿來比價，寫進計算前提；可疑的帶著問題進比價
  const guard = guardSearchResults(data);
  const blocked = data.passes.filter(p => guard.get(p.id)?.some(i => i.level === "block"));
  // 開車的路段（決定 51）不算車資、不算通票涵蓋：直接不放進比價。上面 legDays 照樣算它，那天才不會退回「搭 N 趟」
  const originalLegs = request.legs ?? [];
  const legIndex = new Map<LegInput, number>();
  const legs = originalLegs.flatMap((l, i) => {
    if (l.drive) return [];
    const only = allow?.get(i);
    // 走法的物件沿用同一個：涵蓋判斷的快取掛在上面，換了物件就要全部重算
    const used = only ? { ...l, options: only.map(k => l.options[k]) } : l;
    legIndex.set(used, i);
    return [used];
  });
  const ctx: EvalContext = { visits, days, fare: data.singleRideFare, customTotal, legs, cities: data.cities, sym: currencySymbol, residentPriced, residency: request.residency, today: request.today, reach: new Map(), legIndex, originalLegs, covers: new Map(), transport: new Map(), legParts: new Map(), windowIds: new Map() };
  indexGeoAreas(data);
  const prepared = data.passes.filter(p => !blocked.includes(p)).map(p => preparePass(p, days, ticketIndex, ctx));

  // ---- 全部單買 ----
  const baselineEval = evaluate([], new Map(), ctx);

  // ---- 每個通票組合挑最划算的使用區間 ----
  // 先拿掉這份行程完全用不到的通票再組合（2026-12-12 程式審查 高1）。
  // 為什麼：一個地區有 20～31 張通票時，取 1～3 張的組合有幾千組，每組還要試每一種使用區間，
  // 5 天行程一次比價要 3～30 秒，而且是在瀏覽器裡算，畫面整個卡住。多數行程只碰得到其中幾張。
  // 用不到的票本來就不會被列出來（usefulness 是 0），所以只少算，結果不變；
  // 計算前提與「票券用不上的提示」照舊看全部的票（prepared）
  const relevant = prepared.filter(p => couldMatter(p, ctx)).map(p => slimWindows(p, ctx));
  const subsets = combinations(relevant, MAX_PASSES_PER_PLAN);
  const best = new Map<string, Evaluation>();
  // 張數少的先算。三張的組合要比「拿掉任何一張」都便宜才會列出來（下面 everyPassMatters），
  // 所以先拿兩張組合的金額當門檻，比不過的不用算完（2027-01-02）。一張、兩張的組合都要確切金額，不能套門檻
  for (const subset of [...subsets].sort((a, b) => a.length - b.length)) {
    const mustBeat = subset.length === MAX_PASSES_PER_PLAN
      ? Math.min(...subset.map(p => best.get(subsetKey(subset.filter(q => q !== p)))?.cost ?? Infinity))
      : Infinity;
    const ev = bestEvaluation(subset, ctx, mustBeat);
    if (ev) best.set(subsetKey(subset), ev);
  }

  // 單張通票：只要用得到就列出來，就算比全部單買貴，使用者也該看到它為什麼不划算。
  // 多張組合：每一張都要讓組合變便宜才列出來，不然「周遊券＋一張多餘的地鐵券」
  // 會跟「周遊券」重複出現。
  const candidates: { subset: PreparedPass[]; ev: Evaluation }[] = [];
  for (const subset of subsets) {
    const ev = best.get(subsetKey(subset));
    if (!ev) continue;
    const everyPassMatters = subset.every(p => {
      if ((ev.usefulness.get(p.pass.id) ?? 0) === 0) return false;
      if (subset.length === 1) return true;
      const without = best.get(subsetKey(subset.filter(q => q !== p)));
      return !without || without.cost > ev.cost;
    });
    if (everyPassMatters) candidates.push({ subset, ev });
  }
  candidates.sort((a, b) => a.ev.cost - b.ev.cost || a.subset.length - b.subset.length);

  // ---- 組成方案 ----
  const common = { ctx, data, brokenTickets, customItems, currencyCode, baselineCost: baselineEval.cost, guard };
  const baseline = buildResult({
    ...common,
    planId: "baseline_pay_as_you_go",
    planName: "全部單買",
    subset: [],
    ev: baselineEval,
  });
  const results: ComparisonResult[] = [baseline];
  const build = ({ subset, ev }: (typeof candidates)[number]) => buildResult({
    ...common,
    planId: `plan_${subset.map(p => p.pass.id).join("+")}`,
    planName: subset.map(p => displayName(p.pass)).join(" ＋ "),
    subset,
    ev,
  });
  for (const c of candidates.slice(0, MAX_PLANS_SHOWN)) results.push(build(c));
  // 最便宜的 4 個都不能當最划算（帶沒算的規則或資料有疑點）時，往後找第一個「可以當最划算、又比全部單買便宜」的，
  // 換掉第 4 個（程式審查 低5）。不然明明有合格又省錢的方案，畫面卻只會說全部單買最划算。
  // 只往後看 40 個：組一個方案的收據不便宜，而且排在更後面的幾乎不可能比單買便宜
  if (candidates.length > MAX_PLANS_SHOWN && !results.slice(1).some(isCrownable)) {
    for (const c of candidates.slice(MAX_PLANS_SHOWN, MAX_PLANS_SHOWN + 40)) {
      if (c.ev.cost >= baselineEval.cost) break;
      const r = build(c);
      if (isCrownable(r)) { results[results.length - 1] = r; break; }
    }
  }

  // 最划算：帶 RULE_NOT_MODELLED 的方案結果可能過度樂觀，不能當冠軍；
  // 資料守門標了旗標的也不能（PRD 4.2），比最划算便宜的改寫成「可能再省」。
  // 同價時優先全部單買（不用多買東西），其次通票張數少的（candidates 已經這樣排）。
  results.sort((a, b) => a.price_total - b.price_total);
  const suspicious = (r: ComparisonResult) => r.flags.some(f => GUARD_FLAGS.includes(f));
  const crownable = results.filter(isCrownable);
  const cheapest = crownable[0]?.price_total;
  const winner = crownable.find(r => r.price_total === cheapest && r.planId === baseline.planId) ?? crownable[0];
  if (winner) winner.isBestValue = true;
  for (const r of results) {
    if (winner && suspicious(r) && r.price_total < winner.price_total) {
      r.warnings.push(`資料有疑點，不列為最划算；如果資料正確，比最划算的方案再省 ${data.locationInfo.currencySymbol}${amountText(winner.price_total - r.price_total)}`);
    }
  }
  // 換匯合段（v3.17，決定 52）：金額有換匯時，第一、二名差不到 5% 就都不標最划算（2026-11-26 UJM、2026-12-09 Camilla 確認 5%）。
  // 中央銀行的日圓、韓元約晚一個月，刷卡另有手續費，差距在誤差內硬選一個，換個匯率日就可能翻盤
  if (data.meta.fx && winner) {
    const runnerUp = crownable.filter(r => r !== winner).sort((a, b) => a.price_total - b.price_total)[0];
    const gap = runnerUp ? (runnerUp.price_total - winner.price_total) / Math.max(winner.price_total, 1) : Infinity;
    if (runnerUp && gap < FX_TIE_RATIO) {
      winner.isBestValue = false;
      const pct = Math.max(1, Math.round(gap * 100));
      for (const r of [winner, runnerUp]) r.warnings.push(`跟「${(r === winner ? runnerUp : winner).planName}」差不到 ${pct}%，金額有換匯，兩者差不多，看當天匯率`);
    }
  }

  addSwitchTo(results, candidates.map(c => ({ ev: c.ev, build: () => build(c) })), ctx);

  return {
    results,
    assumptions: [
      ...buildAssumptions(data, itinerary.startDate, prepared, results, blocked.map(p => ({ pass: p, issues: guard.get(p.id)! })), itinerary.days),
      ...notCountedNotes(request.itinerary),
      ...datePriceNotes(itinerary.startDate, seasonalNoDate, prepared, closedVisits),
      ...repeatVisits.map(r => ({
        key: "repeat_visit",
        label: "同一天去兩次",
        value: `第 ${r.dayIndex} 天「${r.name}」去了兩次，門票只算一次、來回的車程照算。如果第二次要另外買票，請自己加一筆自訂項目`,
      })),
      ...sharedTicketNotes(sharedTickets, new Set(itinerary.days.flatMap(d => d.items).flatMap(i => i.type === "ticket" && freeItems.get(i.instanceId)?.reason === "included" ? [i.refId] : []))),
      ...[...includedVisits.values()].map(value => ({ key: "shared_ticket", label: "一張門票含多個地點", value })),
      ...residencyNotes(request.residency, residentPriced, currencySymbol),
      ...fareCapNotes(data, baselineEval),
      ...estimatedLegNotes(ctx.legs),
    ],
    alternatives: {},
    legSupport: allow ? [] : buildLegSupport(prepared, ctx),
    hints: buildHints(prepared, ctx, winner?.price_total ?? baselineEval.cost, dayIndices, currencySymbol),
  };
}

/** 找改買哪張通票時，最多組幾個方案來看能不能推薦。組一個方案不便宜 */
const MAX_SWITCH_TRIES = 40;

/**
 * 推薦的方案有長途車票查不到票價時，算出「車票合計超過多少，改買哪個方案比較省」（規則 4.22，決定 109）。
 * 分界點＝那個方案的總價，減掉推薦方案扣掉估價後的總價；估的錢不能留在裡面，不然分界點會差一點點。
 * 能搭最多段的優先：只搭其中一段的票，旅客還是得猜另一段多少錢
 */
function addSwitchTo(results: ComparisonResult[], candidates: { ev: Evaluation; build: () => ComparisonResult }[], ctx: EvalContext): void {
  const top = bestPlan(results);
  // 票價是 Google 當下特價的段也算分界點（規則 4.24）。兩種都有時只算查不到票價的，免得出現兩個數字
  const target = top?.unpriced ?? top?.liveFares;
  if (!top || !target) return;
  const loose = top.unpriced ? isUnpriced : isLiveFare;
  const missing = target.legs;
  const fits = candidates.flatMap(c => {
    // 換過去的方案不能反而多出查不到票價的段，總價會看起來太低
    if (!top.unpriced && c.ev.legChoices.some(x => isUnpriced(x, ctx))) return [];
    const left = c.ev.legChoices.filter(x => loose(x, ctx)).map(x => ctx.legIndex.get(x.leg)!);
    // 多出別的查不到票價的段就比不出來
    return left.length < missing.length && left.every(l => missing.includes(l)) ? [{ ...c, left }] : [];
  }).sort((a, b) => a.left.length - b.left.length || a.ev.cost - b.ev.cost);
  for (const f of fits.slice(0, MAX_SWITCH_TRIES)) {
    const plan = f.build();
    if (!isCrownable(plan)) continue;
    const legs = missing.filter(l => !f.left.includes(l));
    const estimated = top.legs.filter(l => legs.includes(l.leg)).reduce((s, l) => s + l.paid, 0);
    target.switchTo = { planId: plan.planId, passIds: plan.passWindows.map(w => w.passId), legs, above: plan.price_total - top.price_total + estimated };
    // 提醒要改買的方案，「其他買法」裡一定要看得到
    if (!results.some(r => r.planId === plan.planId)) results.push(plan);
    return;
  }
}

/** 給 API route 用的包裝。引擎本身是同步的純函式 */
export const PricingEngine = {
  calculate: async (request: CompareRequest): Promise<PricingOutput> => comparePlans(request),
};

// ==========================================
// 準備資料
// ==========================================

function indexTickets(data: SearchResults) {
  const index = new Map<string, { ticket: Ticket; attraction: Attraction }>();
  for (const attraction of data.attractions) {
    for (const ticket of attraction.ticketOptions) index.set(ticket.id, { ticket, attraction });
  }
  return index;
}

/** 一張門票含好幾個地點時，寫出哪些地點算同一張（v3.39）：少收了錢要讓使用者看得到原因 */
function sharedTicketNotes(shared: Map<string, { attraction: Attraction; places: Set<string>; days: Set<number> }>, used: Set<string>): Assumption[] {
  return [...shared].filter(([id]) => used.has(id)).map(([, s]) => ({
    key: "shared_ticket",
    label: "一張門票含多個地點",
    value: `${[...s.places].map(n => `「${n}」`).join("")}用同一張「${plainName(s.attraction.name)}」門票，${
      s.days.size > 1 && s.attraction.includedValidDays === undefined ? "官網沒寫有效幾天，這裡只收一次" : "效期內只收一次"}`,
  }));
}

/** 通票照開始用的那天的價格（v3.12，決定 46）；沒填日期取最高（通票成本多算 → 省的錢少算） */
function passPrice(p: PreparedPass, w: Window | undefined, ctx: EvalContext) {
  const date = w ? ctx.days.find(d => d.dayIndex === w.from)?.date : undefined;
  return priceOn(p.pass, date, "high");
}

/**
 * 交通封頂寫進計算前提（v3.27，決定 63）：用了哪些上限、算不準的地方。
 * 用「全部單買」的結果：每段都自付，封頂碰到的情況最完整
 */
function fareCapNotes(data: SearchResults, baseline: Evaluation): Assumption[] {
  const sym = data.locationInfo.currencySymbol;
  const cities = data.cities.filter(c => c.fareCaps?.length);
  if (cities.length === 0) return [];
  const period = { day: "每天", calendar_week: "每週（週一到週日）", rolling_7_days: "第一次刷卡起 7 天" } as const;
  const caps = cities.flatMap(c => c.fareCaps!.map(cap => {
    const tiers = cap.tiers.map(t => `${t.maxZone ? `1～${t.maxZone} 區 ` : ""}${sym}${amountText(t.amount)}`).join("、");
    return `${c.cityName}${cap.name}：${period[cap.period]}最多 ${tiers}`;
  }));
  const list: Assumption[] = [{
    key: "fare_cap",
    label: "交通封頂",
    value: `刷感應卡（同一張卡）自動封頂，自付的車錢超過上限就不再扣；被通票涵蓋的段不算進去。${caps.join("；")}。` +
      "分區看當天最遠坐到第幾區（交界站算便宜的那區）；一段車裡有不封頂的業者（例：Heathrow Express、河船）就整段照付；" +
      "公車 1 小時內轉乘免費、紐約 2 小時內免費轉乘沒另外算，照查到的每段票價",
  }];
  for (const n of baseline.fareCap.notes) list.push({ key: "fare_cap_note", label: "交通封頂", value: n });
  return list;
}

/** 依日期的價格寫進計算前提：沒填日期時用了保守值、排到休館的日子 */
/** 收據那一行的補充：用了哪一種身分的價、另一種多少（v3.32，決定 69） */
function residentDetail(rp: ResidentPriced | undefined, sym: string): string[] {
  if (!rp) return [];
  return [rp.resident
    ? `歐洲經濟區居民價（非居民 ${sym}${amountText(rp.other)}）`
    : `非歐洲經濟區居民價（歐洲經濟區居民 ${sym}${amountText(rp.other)}）`];
}

/**
 * 計算前提：門票照哪種身分的價算（v3.32，決定 69）。
 * 只要行程裡有分價的門票就寫，沒選身分的人才知道結果是照非居民價算的、可以改
 */
function residencyNotes(residency: string | undefined, priced: Map<string, ResidentPriced>, sym: string): Assumption[] {
  if (!priced.size) return [];
  const list = [...priced.values()];
  const names = list.map(p => p.name).join("、");
  return [{
    key: "residency_price",
    label: "居民價",
    value: residency === "EEA"
      ? `${names}照歐洲經濟區居民價算。不是歐洲經濟區居民的話，可以在比價結果上方改回非歐洲居民`
      : `${names}對歐洲經濟區以外的旅客收比較高的票價，這裡照非居民價算。你是歐洲經濟區居民（歐盟＋冰島、挪威、列支敦斯登）的話，可以在比價結果上方切換`,
  }];
}

function datePriceNotes(
  startDate: string | undefined,
  seasonalTickets: Set<string>,
  prepared: PreparedPass[],
  closedVisits: { dayIndex: number; name: string; note?: string }[]
): Assumption[] {
  const list: Assumption[] = [];
  const seasonalPasses = startDate ? [] : prepared.filter(p => p.pass.priceByDate?.some(e => e.price !== undefined));
  if (!startDate && (seasonalTickets.size || seasonalPasses.length)) {
    list.push({
      key: "seasonal_price_no_date",
      label: "依季節不同價",
      value: `沒有填出發日期：${seasonalTickets.size + seasonalPasses.length} 張票依季節或日期不同價，門票以最低價、通票以最高價計（通票能省多少不會算得太樂觀）。填了日期就用那天的價格`,
    });
  }
  for (const c of closedVisits) {
    list.push({
      key: "closed_on_day",
      label: "不開放的日子",
      value: `第 ${c.dayIndex} 天的「${c.name}」那天不開放${c.note ? `（${c.note}）` : ""}，金額照算，請確認行程`,
    });
  }
  return list;
}

function buildDays(
  itineraryDays: CompareRequest["itinerary"]["days"],
  startDate: string | undefined,
  legDays: Set<number>,
  data: SearchResults
): Day[] {
  const ticketCity = new Map<string, string | undefined>();
  for (const a of data.attractions) for (const t of a.ticketOptions) ticketCity.set(t.id, a.cityName);
  const start = startDate ? parseDate(startDate) : undefined;
  const stayOf = stayLookup(data.attractions);
  return [...itineraryDays]
    .sort((a, b) => a.dayIndex - b.dayIndex)
    .map(d => ({
      dayIndex: d.dayIndex,
      span: daySpan(d, stayOf),
      date: start ? addDays(start, d.dayIndex - 1) : undefined,
      rides: legDays.has(d.dayIndex) ? 0 : d.items.filter(i => i.type === "transport").length,
      // 當天在哪個城市：以第一個景點的城市為準（5C，給通票適用範圍與單程票價用）
      cityName: d.items.map(i => (i.type === "ticket" ? ticketCity.get(i.refId) : undefined)).find(Boolean),
    }))
    .map(d => ({
      ...d,
      fare: data.cities.find(c => c.cityName === d.cityName)?.singleRideFare,
    }));
}

function preparePass(
  pass: Pass,
  days: Day[],
  ticketIndex: Map<string, { ticket: Ticket; attraction: Attraction }>,
  ctx: EvalContext
): PreparedPass {
  const v = pass.validity;

  // 小時票的天數只給「票券用不上的提示」估跨度用；涵蓋照時刻算（v3.15，決定 50）
  const length =
    v.type === "continuous_hours" ? Math.ceil(v.hours / 24)
    : v.type === "date_range" ? null
    : v.type === "flexible_days" ? v.withinDays
    : v.days;

  const usable = new Map<number, boolean | null>();
  for (const day of days) {
    // 沒填出發日時，這一天最早可能是哪天：今天就出發（規則 4.26）
    const earliest = !day.date && ctx.today ? addDays(new Date(`${ctx.today}T00:00:00Z`), day.dayIndex - 1) : undefined;
    usable.set(day.dayIndex, isUsableOn(pass, day.date, earliest));
  }

  const dayIndices = days.map(d => d.dayIndex);
  let windows: Window[] =
    length === null
      ? [{ from: dayIndices[0] ?? 1, to: dayIndices[dayIndices.length - 1] ?? 1 }]
      : dayIndices.map(s => ({ from: s, to: s + length - 1 }));

  const quota = quotaPools(pass.coverage);

  // 先把每筆涵蓋對到的票券找出來；對不上的留著做「看起來像」的檢查。
  const matched = pass.coverage
    .map(c => ({ c, target: c.match?.ticketId ? ticketIndex.get(c.match.ticketId) : undefined }))
    .filter((x): x is { c: Coverage; target: { ticket: Ticket; attraction: Attraction } } => !!x.target);
  const unmatchedNames = pass.coverage.filter(c => !c.match?.ticketId).map(c => c.nameInTerms);
  const perks = (pass.perks ?? [])
    .map(k => ({ k, target: k.match?.ticketId ? ticketIndex.get(k.match.ticketId) : undefined }))
    .filter((x): x is { k: Perk; target: { ticket: Ticket; attraction: Attraction } } => !!x.target);

  const area = pass.applicableArea?.cities;
  const dateOf = new Map(days.map(d => [d.dayIndex, d.date]));
  // 比票種貴不貴要用同一種價（程式審查 低3）：行程那張已經換成當天價、居民價，通票涵蓋的那張也要換成同一天、同一種身分的價。
  // 以前一邊用基本價一邊用當天價，同景點有兩種票時，切居民開關或換季節就可能讓「有沒有涵蓋」翻盤
  const sameBasisPrice = (t: Ticket, visit: Visit): number => {
    const rp = t.residentPrice;
    return priceOn(rp && rp.zone === ctx.residency ? rp : t, dateOf.get(visit.dayIndex), "low").price;
  };
  const decide = (visit: Visit): CoverDecision => {
    // 通票只在適用的城市有效（5C）
    if (area && visit.attraction.cityName && !area.includes(visit.attraction.cityName)) return { kind: "none" };
    // 同一個景點、通票涵蓋的票種不比行程那張便宜，就算涵蓋（產品決定，2026-11-22）。
    const relevant = matched.filter(
      ({ target }) =>
        target.attraction.id === visit.attraction.id &&
        (target.ticket.id === visit.ticket.id || sameBasisPrice(target.ticket, visit) >= visit.ticket.price)
    );

    if (relevant.length === 0) {
      // 只有折扣與優惠（v3.3，決定 25）：票價沒包含，以原價計並寫出來
      const perk = perks.find(k => k.target.attraction.id === visit.attraction.id);
      if (perk) {
        return { kind: "none", reason: `「${displayName(pass)}」對它只有${describeOffer(perk.k.offer)}，未計入`, flag: "RULE_NOT_MODELLED" };
      }
      // 名稱對不上但看起來像：不猜，標出來讓使用者自己確認。
      const name = normalizeName(visit.attraction.name);
      const lookalike = unmatchedNames.find(n => {
        const nn = normalizeName(n);
        return nn.length > 1 && name.length > 1 && (nn.includes(name) || name.includes(nn));
      });
      return lookalike
        ? {
            kind: "none",
            reason: `「${displayName(pass)}」的條款寫「${lookalike}」，可能是這個景點，但名稱對不上，未計入`,
            flag: "NAME_UNMATCHED",
          }
        : { kind: "none" };
    }

    // 同一景點有好幾筆時，第一筆沒有阻擋條件的就用它。
    let fallback: CoverDecision = { kind: "none" };
    for (const { c } of relevant) {
      // 「幾點前入場才免費」（v3.31，決定 67）：以前行程沒有時刻只能當不涵蓋，現在照推算到達時刻算。
      // 在時段內就跟沒有這個條件一樣；時段外自己付（otherwise 的折扣照舊不算錢），不標旗標，因為是算得出來的
      const tw = c.conditions.find(k => k.kind === "time_window");
      if (tw && tw.kind === "time_window") {
        const clock = visit.at - absMinute(visit.dayIndex, 0);
        const from = tw.from ? hhmmToMinutes(tw.from) : 0;
        const until = tw.until ? hhmmToMinutes(tw.until) - TIME_WINDOW_BUFFER_MINUTES : DAY_MINUTES;
        if (clock < from || clock > until) {
          fallback = {
            kind: "none",
            // 推算時刻其實在時段內、只是落在緩衝裡時要講清楚，不然「15:00 前才免費、約 14:40 到」看起來像算錯
            reason: `「${displayName(pass)}」${tw.from ? `${tw.from} 後` : ""}${tw.until ? `${tw.until} 前` : ""}入場才免費，推算約 ${minutesToHhmm(clock)} 到`
              + (tw.until && clock <= hhmmToMinutes(tw.until) && clock >= from ? `，離 ${tw.until} 不到 ${TIME_WINDOW_BUFFER_MINUTES} 分鐘，時刻是推算的，保守不算` : "，未計入"),
          };
          continue;
        }
      }
      const blocking = c.conditions.find(k => k.kind === "other");
      if (blocking) {
        fallback = {
          kind: "none",
          reason: `「${displayName(pass)}」限${blocking.kind === "other" ? blocking.text : ""}。這條規則還算不了，未計入`,
          flag: "RULE_NOT_MODELLED",
        };
        continue;
      }
      // 休館與限期的日期（v3.28，決定 64）：只有行程那天落在區間內才擋，區間外照常涵蓋
      const closed = dateBlock(c.conditions, dateOf.get(visit.dayIndex), displayName(pass));
      if (closed) {
        fallback = closed;
        continue;
      }
      const details = c.conditions.flatMap(k => (k.kind === "reservation_required" ? [`提醒：${k.note}`] : []))
        .concat(closureHints(c.conditions, dateOf.get(visit.dayIndex)));
      return {
        kind: c.mode, onceOnly: c.conditions.some(k => k.kind === "once_per_pass"), details,
        group: c.mode === "quota" ? c.quotaGroup ?? "" : undefined, slot: c.mode === "quota" ? c.quotaSlot : undefined, capPrice: c.capPrice,
        discount: c.mode === "discount" ? c.discount : undefined,
      };
    }
    return fallback;
  };

  // 小時票：開卡時刻可以是每天出發時（等於以前的「一早開卡」），或任何一個這張票能用的景點、車段（跨夜開卡，決定 50）
  if (v.type === "continuous_hours") {
    const prepared: PreparedPass = { pass, length, usable, windows: [], quota, decide };
    const make = (startAt: number) => hourlyWindow(startAt, v.hours, days);
    const morning = days.map(d => make(d.span[0]));
    const morningStarts = new Set(morning.map(w => w.startAt));
    const extra = new Set<number>();
    for (const visit of ctx.visits) if (decide(visit).kind !== "none") extra.add(visit.at);
    if (pass.transportCoverage) {
      for (const leg of ctx.legs) {
        if (leg.departMinute === undefined || !legCoverable(pass, leg, ctx)) continue;
        extra.add(absMinute(leg.dayIndex, leg.departMinute));
      }
    }
    const extras = [...extra]
      .filter(t => !morningStarts.has(t))
      .map(make)
      .map(w => ({ w, value: windowValue(prepared, w, ctx) + legsValue(pass, w, ctx) }))
      .filter(x => x.value > 0)
      .sort((a, b) => b.value - a.value || a.w.startAt! - b.w.startAt!)
      .slice(0, MAX_EXTRA_STARTS)
      .map(x => x.w);
    windows = [...morning, ...extras];
  }

  // 彈性天數票（v3.20，決定 55）：每個可能的開始日，在 withinDays 天內挑這張票最值錢的 N 天（開始日一定算第 1 天）。
  // 只看這張票自己能省多少，不跟其他票一起挑；寫進計算前提
  if (v.type === "flexible_days") {
    const prepared: PreparedPass = { pass, length, usable, windows: [], quota, decide };
    const dayValue = new Map(dayIndices.map(d => [d, usable.get(d) === false ? 0
      // 車票也要算（2026-12-30）：只看景點的話，Interrail 3 日票會漏掉只搭火車的那天，第二段火車變成自付
      : windowValue(prepared, { from: d, to: d }, ctx) + legsValue(pass, { from: d, to: d }, ctx)]));
    windows = dayIndices.map(start => {
      const to = start + v.withinDays - 1;
      const rest = dayIndices
        .filter(d => d > start && d <= to && usable.get(d) !== false && (dayValue.get(d) ?? 0) > 0)
        .sort((a, b) => (dayValue.get(b) ?? 0) - (dayValue.get(a) ?? 0) || a - b)
        .slice(0, v.days - 1);
      return { from: start, to, days: [start, ...rest].sort((a, b) => a - b) };
    });
  }

  return { pass, length, usable, windows, quota, decide };
}

/** 從第 1 天 0:00 起算的分鐘數 */
function absMinute(dayIndex: number, minuteOfDay: number): number {
  return (dayIndex - 1) * DAY_MINUTES + minuteOfDay;
}

/** 這天推算的出發到結束時刻 */
function daySpan(day: CompareRequest["itinerary"]["days"][number], stayOf: ReturnType<typeof stayLookup>): [number, number] {
  const t = dayTimeline(day, stayOf);
  return [absMinute(day.dayIndex, t.start), absMinute(day.dayIndex, t.end)];
}

/**
 * 小時票從 startAt 開卡的區間。from／to 是「有用到的天」：to 取最後一個在 endAt 前就出發的那天，
 * 早上開卡的 24 小時票只寫「第 N 天」，不會因為有效到隔天清晨就寫成兩天
 */
function hourlyWindow(startAt: number, hours: number, days: Day[]): Window {
  const endAt = startAt + hours * 60 - HOURLY_BUFFER_MINUTES;
  const from = Math.floor(startAt / DAY_MINUTES) + 1;
  const reached = days.filter(d => d.dayIndex >= from && d.span[0] <= endAt).map(d => d.dayIndex);
  return { from, to: Math.max(from, ...reached), startAt, endAt };
}

/** 區間內被這張票整段涵蓋的路段值多少錢。只用來挑小時票的開卡時刻、任選天數票用在哪幾天，不進金額 */
function legsValue(pass: Pass, w: Window, ctx: EvalContext): number {
  if (!pass.transportCoverage) return 0;
  let v = 0;
  for (const leg of ctx.legs) {
    if (!dayIn(w, leg.dayIndex) || !inTime(w, legTime(leg, ctx)) || !inHoursOfUse(pass, legTime(leg, ctx), ctx) || !legCoverable(pass, leg, ctx)) continue;
    v += Math.min(...leg.options.map(o => fareOf(leg, o, ctx)));
  }
  return v;
}

/** 這段路有沒有一種走法整段都被這張票涵蓋。只用來挑小時票的開卡時刻、任選天數票用在哪幾天 */
function legCoverable(pass: Pass, leg: LegInput, ctx: EvalContext): boolean {
  if (leg.status !== "ok") return false;
  // 長途段照主計算的判斷（規則 4.20），不然會把使用日浪費在其實搭不了的那天
  const far = legReach(pass, leg, ctx) === "far";
  return leg.options.some(o => o.steps.length > 0 && o.steps.every(step => (far
    ? coversFarStep(pass, step, new Set(), new Set(), NONE_EXHAUSTED)
    : coversStepCached(pass, step, new Set(), new Set())).state === "covered"));
}

/**
 * 這個時刻在不在區間裡（v3.15）。at 是單一時刻（景點到達、車段出發）；
 * 不知道幾點的（沒有推算時刻的路段、「搭 N 趟」）傳整天的時段，要整段都在有效時間內才算（保守）
 */
function inTime(w: Window, at: number | [number, number]): boolean {
  if (w.startAt === undefined || w.endAt === undefined) return true;
  const [a, b] = typeof at === "number" ? [at, at] : at;
  return a >= w.startAt && b <= w.endAt;
}

/** 路段的推算出發時刻；沒有就用整天 */
function legTime(leg: LegInput, ctx: EvalContext): number | [number, number] {
  if (leg.departMinute !== undefined) return absMinute(leg.dayIndex, leg.departMinute);
  return ctx.days.find(d => d.dayIndex === leg.dayIndex)?.span ?? [absMinute(leg.dayIndex, 0), absMinute(leg.dayIndex, DAY_MINUTES - 1)];
}

/** 一天的時段 */
function hhmmToMinutes(s: string): number {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
}

/** 換日時間換成分鐘（v3.31，決定 67）；沒填是 0（午夜） */
function boundaryOf(pass: Pass): number {
  return pass.dayBoundary ? hhmmToMinutes(pass.dayBoundary) : 0;
}

/** 這個時刻是票的第幾天：照換日時間切，不照行程的第幾天（v3.31，決定 67） */
function passDayAt(pass: Pass, at: number): number {
  return Math.floor((at - boundaryOf(pass)) / DAY_MINUTES) + 1;
}

/** 第幾天是哪個日期：行程有日期才有；超出行程的那天（過午夜的隔天）照第一天往後推 */
function dateOfDay(dayIndex: number, ctx: EvalContext): Date | undefined {
  const known = ctx.days.find(d => d.date);
  return known?.date ? addDays(known.date, dayIndex - known.dayIndex) : undefined;
}

/**
 * 票的第 passDay 天，可用時段是哪一段（從第 1 天 0:00 起算的分鐘數）。沒有 hoursOfUse 回 null。
 * 照那天星期幾挑；沒日期就取最嚴的（最晚開始、最早結束），保守
 */
function hoursOfUseSpan(pass: Pass, passDay: number, ctx: EvalContext): { from: number; to: number; text: string } | null {
  const list = pass.hoursOfUse;
  if (!list?.length) return null;
  const b = boundaryOf(pass);
  const dayStart = absMinute(passDay, b);
  // 時鐘時刻換成「從換日起第幾分」：早於換日時間的算隔天凌晨
  const offset = (hhmm: string) => (hhmmToMinutes(hhmm) - b + DAY_MINUTES) % DAY_MINUTES;
  const span = (h: (typeof list)[number]) => ({
    from: h.from ? offset(h.from) : 0,
    // 結束時刻剛好等於換日時間（沒設換日時寫 00:00）＝用到換日為止，跟不填一樣（程式審查 低2）。
    // 不這樣判斷的話 offset 會算成 0，時段變成負的，整張票當天完全不能用
    to: h.until && offset(h.until) > 0 ? offset(h.until) - TIME_WINDOW_BUFFER_MINUTES : DAY_MINUTES - 1,
  });
  const date = dateOfDay(passDay, ctx);
  let picked: { from: number; to: number };
  if (date) {
    const wd = date.getUTCDay();
    const h = list.find(x => x.weekdays?.includes(wd)) ?? list.find(x => !x.weekdays);
    if (!h) return { from: dayStart, to: dayStart - 1, text: describeHours(pass) };
    picked = span(h);
  } else {
    const all = list.map(span);
    picked = { from: Math.max(...all.map(x => x.from)), to: Math.min(...all.map(x => x.to)) };
  }
  return { from: dayStart + picked.from, to: dayStart + picked.to, text: describeHours(pass) };
}

/**
 * 這個時刻（或整天的時段）在不在票的可用時段內（v3.31，決定 67）。
 * 一段時段（不知道幾點的「搭 N 趟」）要整段都在同一天的時段內才算
 */
function inHoursOfUse(pass: Pass, at: number | [number, number], ctx: EvalContext): boolean {
  if (!pass.hoursOfUse?.length) return true;
  const [a, b] = typeof at === "number" ? [at, at] : at;
  const span = hoursOfUseSpan(pass, passDayAt(pass, a), ctx)!;
  return a >= span.from && b <= span.to;
}

function daySpanOf(dayIndex: number, ctx: EvalContext): [number, number] {
  return ctx.days.find(d => d.dayIndex === dayIndex)?.span ?? [absMinute(dayIndex, 0), absMinute(dayIndex, DAY_MINUTES - 1)];
}

/** 沒填出發日時，公休加起來不到這個天數的設施照常涵蓋（規則 4.25，Camilla 選甲，2026-12-30） */
const SHORT_CLOSURE_DAYS = 30;

type UnavailableDates = Extract<Coverage["conditions"][number], { kind: "unavailable_dates" }>;

/** 公休共幾天。限星期幾的也整段都算進去：寧可多算休館，落到保守那邊 */
function closedDays(dated: UnavailableDates[]): number {
  // MM-DD 補一個平年來算天數；end 比 start 早＝跨年，加一年
  const day = (d: string) => Date.parse(d.length === 5 ? `2027-${d}` : d) / 86_400_000;
  return dated.flatMap(k => k.ranges).reduce((sum, r) => {
    const n = day(r.end) - day(r.start) + 1;
    return sum + (n > 0 ? n : n + 365);
  }, 0);
}

/** 沒填日期但先算進去的設施，收據要寫出休哪幾天，旅客才能自己避開 */
function closureHints(conditions: Coverage["conditions"], date: Date | undefined): string[] {
  if (date) return [];
  return conditions.flatMap(k => (k.kind === "unavailable_dates" ? [`提醒：${k.text}。還沒填出發日，先當作去得了`] : []));
}

/**
 * 涵蓋的「不能用的日期」（v3.28，決定 64）。那天不能用就回不涵蓋的原因；能用或沒有這種條件回 null。
 * 沒有日期時不知道會不會碰到休館（規則 4.25、決定 121）：
 *  - 一年休不到 30 天：照常涵蓋，由 closureHints 在收據提醒休哪幾天。多數旅客碰不到，整年當不能用反而害人錯過比較省的票
 *  - 30 天以上：當沒涵蓋並標 RULE_NOT_MODELLED（算不準就保守）
 * 這個旗標掛在收據那一行，不升到方案：那個設施已經照原價算，方案的金額不會太樂觀，所以方案仍可當最划算
 *（2026-12-12 程式審查 中4，Camilla 選甲：維持算法、把說法改對）。有日期時是算得出來的規則，不標旗標
 */
function dateBlock(conditions: Coverage["conditions"], date: Date | undefined, passName: string): CoverDecision | null {
  const dated = conditions.flatMap(k => (k.kind === "unavailable_dates" ? [k] : []));
  if (!dated.length) return null;
  if (!date) {
    if (closedDays(dated) < SHORT_CLOSURE_DAYS) return null;
    return {
      kind: "none",
      reason: `「${passName}」${dated.map(k => k.text).join("；")}。行程沒有填日期，未計入`,
      flag: "RULE_NOT_MODELLED",
    };
  }
  const hit = dated.find(k =>
    k.ranges.some(r => inRange(date, r.start, r.end) && (!r.weekdays || r.weekdays.includes(date.getUTCDay())))
  );
  return hit ? { kind: "none", reason: `「${passName}」這天不能用：${hit.text}` } : null;
}

/**
 * 這張票在這一天能不能用。只限週末這類票沒有日期就回 null（不知道）。
 * 只差「最晚用到哪天」的票（決定 127，Camilla 選甲，規則 4.26）：沒有日期也照樣能用，由畫面寫最晚用到哪天。
 * 為什麼改：以前回 null、方案不列最划算，畫面上面推薦單買 ¥7,270，下面周遊卡卻只要 ¥4,070，自相矛盾。
 * earliest：沒填出發日時這天最早可能是哪天。連最早都超過期限＝已過期，不能用
 */
function isUsableOn(pass: Pass, date?: Date, earliest?: Date): boolean | null {
  const v = pass.validity;
  const last = v.type === "date_range" ? undefined : v.lastDate;
  if (!pass.usableOn && v.type !== "date_range" && !last) return true;
  if (!date) {
    const end = v.type === "date_range" ? v.end : last;
    if (end && earliest && toYMD(earliest) > end) return false;
    return pass.usableOn ? null : true;
  }

  if (v.type === "date_range") {
    const d = toYMD(date);
    if (d < v.start || d > v.end) return false;
  }
  // 最晚日期（v3.14，決定 49）：超過那天不能用，跟固定日期區間同一套
  if (last && toYMD(date) > last) return false;

  const u = pass.usableOn;
  if (!u) return true;
  if ((u.extraDateRanges ?? []).some(r => inRange(date, r.start, r.end))) return true;
  if (u.weekdays) return u.weekdays.includes(date.getUTCDay());
  // 只寫 holidays 沒寫 weekdays：沒有假日曆，保守地當作不能用並揭露。
  return false;
}

// ==========================================
// 計算
// ==========================================

/**
 * 這張票對這份行程有沒有可能有用：不看使用區間、不看額度與次數，只問「有沒有任何一樣東西它可能涵蓋」。
 * 條件刻意放寬，是 evaluate 裡會記 usefulness 的所有情況的聯集：
 *  - 景點：decide 不是「不涵蓋」
 *  - 搭 N 趟的日子（算術驗收題）：有交通涵蓋就算
 *  - 路段：任何一種走法的任何一小段是涵蓋或不確定（一段路可以由兩張票各包一小段，所以看小段不看整段）
 *  - 查不到路線的段：兩端在它的公車範圍附近（可能再省）
 * 回 false 的票放進任何組合都不會多涵蓋一樣東西，只會多付票錢，所以不用試
 */
function couldMatter(p: PreparedPass, ctx: EvalContext): boolean {
  if (ctx.visits.some(v => p.decide(v).kind !== "none")) return true;
  if (!p.pass.transportCoverage) return false;
  if (ctx.days.some(d => d.rides > 0)) return true;
  const scratch = new Set<string>();
  return ctx.legs.some(leg =>
    leg.status === "ok"
      ? leg.options.some(o => o.steps.some(step => coversStepCached(p.pass, step, scratch, scratch).state !== "no"))
      : leg.status === "unavailable" && busAreaPossible(p.pass, leg, ctx.cities));
}

/** 這個時刻（或時段）的東西，在不在這張票的這個使用區間裡。evaluate 與 slimWindows 共用同一份判斷 */
function inWindowOf(p: PreparedPass, w: Window | undefined, dayIndex: number, at: number | [number, number], ctx: EvalContext): boolean {
  if (!w || !inTime(w, at) || !inHoursOfUse(p.pass, at, ctx)) return false;
  const [a, b] = typeof at === "number" ? [at, at] : at;
  const passDays = w.startAt === undefined && p.pass.dayBoundary ? [passDayAt(p.pass, a), passDayAt(p.pass, b)] : [dayIndex];
  return passDays.every(d => dayIn(w, d) && p.usable.get(d) !== false);
}

/** 額度、金額上限、次數上限：有這些的票，多涵蓋一樣東西可能擠掉別的，區間大不保證比較省 */
function hasLimits(p: PreparedPass): boolean {
  return p.quota.size > 0 || !!p.pass.valueCap || !!p.pass.transportCoverage?.rules.some(r => r.maxRides !== undefined);
}

/**
 * 拿掉一定不會比較好的使用區間（2026-12-12 程式審查 高1 第二步）。
 * 為什麼：7 日票配 5 天行程有 5 個候選區間，但「第 1 天開始」已經蓋住整趟，另外 4 個能涵蓋的東西只會更少；
 * 三張票的組合要試 區間數³ 種，這些多餘的區間讓倫敦、紐約 5 天行程一次比價要好幾秒到幾十秒。
 * 做法：某個區間「可能涵蓋的東西」是前面另一個區間的子集、票價與停售狀態一樣，就不用試。
 * 只拿掉排在後面的：同價時引擎本來就選前面那個，所以結果（含「用在第幾天」）不變。
 * 只對沒有額度、金額上限、次數上限的票做（hasLimits）：那些票多涵蓋一樣東西可能擠掉更值錢的，子集不保證比較差
 */
function slimWindows(p: PreparedPass, ctx: EvalContext): PreparedPass {
  // 只有額度（任選 N 個）的票：組合裡只有它一張有限制時，區間大一樣不會比較差（額度本來就先用在最貴的）；
  // 兩張有限制的票搶同一批景點時不保證，所以另外記成 soloWindows，bestEvaluation 看組合再決定用不用
  const quotaOnly = p.quota.size > 0 && !p.pass.valueCap && !p.pass.transportCoverage?.rules.some(r => r.maxRides !== undefined);
  if (p.windows.length < 2 || (hasLimits(p) && !quotaOnly)) return p;
  const scratch = new Set<string>();
  const itemsOf = (w: Window): Set<string> => {
    const items = new Set<string>();
    for (const v of ctx.visits) if (inWindowOf(p, w, v.dayIndex, v.at, ctx) && p.decide(v).kind !== "none") items.add(`v${v.instanceId}`);
    if (p.pass.transportCoverage) {
      for (const d of ctx.days) if (d.rides > 0 && inWindowOf(p, w, d.dayIndex, d.span, ctx)) items.add(`r${d.dayIndex}`);
      ctx.legs.forEach((leg, i) => {
        if (!inWindowOf(p, w, leg.dayIndex, legTime(leg, ctx), ctx)) return;
        if (leg.status === "ok") {
          leg.options.forEach((o, oi) => o.steps.forEach((step, si) => {
            if (coversStepCached(p.pass, step, scratch, scratch).state !== "no") items.add(`l${i}.${oi}.${si}`);
          }));
        } else if (leg.status === "unavailable" && busAreaPossible(p.pass, leg, ctx.cities)) items.add(`u${i}`);
      });
    }
    return items;
  };
  const kept: { w: Window; items: Set<string>; price: number; closed: boolean }[] = [];
  for (const w of p.windows) {
    const items = itemsOf(w);
    const pr = passPrice(p, w, ctx);
    const dominated = kept.some(k => k.price === pr.price && k.closed === !!pr.closed && [...items].every(x => k.items.has(x)));
    if (!dominated) kept.push({ w, items, price: pr.price, closed: !!pr.closed });
  }
  if (kept.length === p.windows.length) return p;
  return quotaOnly ? { ...p, soloWindows: kept.map(k => k.w) } : { ...p, windows: kept.map(k => k.w), allWindows: p.windows };
}

/**
 * 這個組合的每一種使用區間都試，挑最便宜的（同價取先試到的）。
 * 分兩步（2027-01-02）：先只算金額，挑到之後才對那一種算完整結果。
 * 為什麼：香港 7 天三張任選票有上千種區間，以前每一種都把「為什麼沒涵蓋」的說明文字組好，只用得到其中一份。
 *
 * mustBeat：有給的話，金額沒有比它低就回 null，不用算出確切是多少（少算的是一定不會被列出來的組合）。
 * 不變的前提：挑票的規則只有 pickCover 一份，costOf 與 evaluate 都用它，兩邊加總的順序也一樣
 */
function bestEvaluation(subset: PreparedPass[], ctx: EvalContext, mustBeat = Infinity): Evaluation | null {
  const windows = windowsOf(subset);
  if (windows.some(w => w.length === 0)) return null;
  const prices = subset.map((p, i) => windows[i].map(w => passPrice(p, w, ctx).price));
  const covers = subset.map((p, i) => windows[i].map(w => visitCovers(p, w, ctx)));
  const onlyPlain = subset.every(p => !p.pass.transportCoverage) ? transportPart([], new Map(), ctx) : undefined;
  // 沒有交通封頂的城市，總額不會低於票價本身：票價就超過門檻的，連交通都不用算
  const canRebate = ctx.cities?.some(c => c.fareCaps?.length);
  const at = subset.map(() => 0);
  let best: { combo: Map<string, Window>; cost: number } | undefined;
  for (;;) {
    const combo = () => new Map(subset.map((p, i) => [p.pass.id, windows[i][at[i]]]));
    const price = at.reduce((sum, k, i) => sum + prices[i][k], 0);
    const limit = Math.min(mustBeat, best?.cost ?? Infinity);
    const hopeless = !canRebate && price + ctx.customTotal > limit + COST_SLACK;
    const cost = hopeless ? Infinity : costOf(subset, covers.map((c, i) => c[at[i]]), price, onlyPlain ?? transportPart(subset, combo(), ctx), limit, ctx);
    if (cost < limit) best = { combo: combo(), cost };
    // 下一種：最後一張票的區間先換，跟以前試的順序一樣，同價時才會選到同一種
    let i = subset.length - 1;
    while (i >= 0 && ++at[i] === windows[i].length) at[i--] = 0;
    if (i < 0) break;
  }
  return best ? evaluate(subset, best.combo, ctx) : null;
}

/** 景點照單買價由貴到便宜：額度要用在最值錢的地方，這樣單張額度票保證最省 */
function orderedVisits(ctx: EvalContext): Visit[] {
  return (ctx.ordered ??= [...ctx.visits].sort((a, b) => b.ticket.price - a.ticket.price));
}

/** 這張票用這個區間時，每個景點的涵蓋判斷（照 orderedVisits 的順序） */
function visitCovers(p: PreparedPass, w: Window | undefined, ctx: EvalContext): VisitCover[] {
  let byWindow = ctx.covers.get(p.pass);
  if (!byWindow) { byWindow = new Map(); ctx.covers.set(p.pass, byWindow); }
  const hit = w && byWindow.get(w);
  if (hit) return hit;
  const pools = [...p.quota.keys()];
  const out = orderedVisits(ctx).map((v): VisitCover => {
    const d = p.decide(v);
    return {
      d,
      inWindow: inWindowOf(p, w, v.dayIndex, v.at, ctx),
      pool: d.kind === "quota" ? pools.indexOf(d.group ?? "") : -1,
      slot: d.kind === "quota" && d.slot !== undefined ? `${d.group ?? ""}:${d.slot}` : undefined,
      // 每用一個景點扣 max(業者單買價, 本站單買價)，扣不夠就自己付
      cap: Math.max(d.kind === "none" ? 0 : d.capPrice ?? 0, v.ticket.price),
      paid: d.kind === "discount" ? discountedPrice(v.ticket.price, d.discount!) : 0,
    };
  });
  if (w) byWindow.set(w, out);
  return out;
}

function newUse(p: PreparedPass): PassUse {
  return { left: [...p.quota.values()], once: new Set(), slots: new Map(), value: p.pass.valueCap?.amount };
}

/**
 * 這個景點用組合裡的哪一張票，並記下用掉的額度。回第幾張；都不能用、或打折後沒比較便宜，回 -1。
 * 全額涵蓋優先（不消耗額度），其次額度制，最後打折（v3.22）。打折的好幾張取自付最少的一張，不疊加（決定 58）。
 * 景點由貴到便宜處理，所以每組額度、每個選項都先用在最貴的那一個，單張票照樣保證最省。
 * seen：要寫說明時才給，每張不能用的票為什麼不能用、有沒有兩張額度票搶同一個景點
 */
function pickCover(covers: VisitCover[][], uses: PassUse[], vi: number, visit: Visit, seen?: { skip: (pi: number, why: SkipReason) => void; contention: () => void }): number {
  let full = -1, quota = -1, discount = -1, quotas = 0;
  for (let pi = 0; pi < covers.length; pi++) {
    const c = covers[pi][vi];
    const { d } = c;
    if (d.kind === "none") continue;
    const u = uses[pi];
    const why: SkipReason | undefined =
      !c.inWindow ? "window"
      : d.onceOnly && u.once.has(visit.attraction.id) ? "once"
      : c.slot !== undefined && u.slots.has(c.slot) ? "slot"
      : d.kind === "quota" && (u.left[c.pool] ?? 0) <= 0 ? "quota"
      : u.value !== undefined && c.cap > u.value ? "value"
      : undefined;
    if (why) { seen?.skip(pi, why); continue; }
    if (d.kind === "full") { if (full < 0) full = pi; }
    else if (d.kind === "quota") { quotas++; if (quota < 0) quota = pi; }
    else if (discount < 0 || c.paid < covers[discount][vi].paid) discount = pi;
  }
  if (quotas >= 2) seen?.contention();
  const pick = full >= 0 ? full : quota >= 0 ? quota : discount;
  if (pick < 0) return -1;
  const c = covers[pick][vi];
  // 選中的一定有涵蓋，這行只是讓型別知道
  if (c.d.kind === "none") return -1;
  // 折完沒比較便宜（折 0%）就不算用到這張票
  if (c.d.kind === "discount" && c.paid >= visit.ticket.price) return -1;
  const u = uses[pick];
  if (c.d.onceOnly) u.once.add(visit.attraction.id);
  if (c.d.kind === "quota") u.left[c.pool]--;
  if (c.slot !== undefined) u.slots.set(c.slot, visit.attraction.name);
  if (u.value !== undefined) u.value -= c.cap;
  return pick;
}

/** 比較用的餘裕：加總順序不同，小數會差一點點，差這麼近的照樣算完，不提早放棄 */
const COST_SLACK = 1e-6;

/** 只算一個組合的總額，不組說明。已經確定不會低於 limit 就提早回 Infinity */
function costOf(subset: PreparedPass[], covers: VisitCover[][], price: number, t: TransportPart, limit: number, ctx: EvalContext): number {
  const rebate = t.fareCap.rebates.reduce((s, r) => s + r.amount, 0);
  const rest = t.addends.reduce((s, x) => s + x, 0) - rebate + ctx.customTotal;
  const giveUp = limit + COST_SLACK - rest;
  let cost = price;
  if (cost > giveUp) return Infinity;
  const ordered = orderedVisits(ctx);
  const uses = subset.map(newUse);
  for (let vi = 0; vi < ordered.length; vi++) {
    const pick = pickCover(covers, uses, vi, ordered[vi]);
    cost += pick < 0 ? ordered[vi].ticket.price : covers[pick][vi].paid;
    if (cost > giveUp) return Infinity;
  }
  for (const x of t.addends) cost += x;
  cost -= rebate;
  return cost + ctx.customTotal;
}

/** 一個組合的完整結果：總額，加上每個景點用了哪張票、為什麼沒涵蓋 */
function evaluate(subset: PreparedPass[], windows: Map<string, Window>, ctx: EvalContext): Evaluation {
  const coveredBy = new Map<string, string>();
  const discountedPaid = new Map<string, number>();
  const uncoveredNotes = new Map<string, { note: string; flag?: DataFlag }>();
  const usefulness = new Map<string, number>(subset.map(p => [p.pass.id, 0]));
  const unverified = new Set<string>();
  // at：景點到達、車段出發的推算時刻；不知道幾點就是整天（小時票才看，v3.15）。
  // 有換日時間的天數票（v3.31，決定 67）：過了午夜、還沒到換日時間的車，算前一天的票；
  // 沒填換日時間照舊看行程的第幾天，不改舊資料的結果。小時票照開卡時刻算，不看換日時間
  // 判斷在 inWindowOf，景點的結果先算好放在 visitCovers
  const credit = (p: PreparedPass, dayIndex: number, amount: number) => {
    usefulness.set(p.pass.id, (usefulness.get(p.pass.id) ?? 0) + amount);
    if (p.usable.get(dayIndex) === null) unverified.add(p.pass.id);
  };

  let cost = subset.reduce((sum, p) => sum + passPrice(p, windows.get(p.pass.id), ctx).price, 0);
  let quotaContention = false;

  const ordered = orderedVisits(ctx);
  const covers = subset.map(p => visitCovers(p, windows.get(p.pass.id), ctx));
  const uses = subset.map(newUse);
  for (let vi = 0; vi < ordered.length; vi++) {
    const visit = ordered[vi];
    // 沒涵蓋的原因，照票的順序取第一個
    const notes: ({ note: string; flag?: DataFlag } | undefined)[] = subset.map((_, pi) => {
      const { d, inWindow } = covers[pi][vi];
      return d.kind === "none" && d.reason && inWindow ? { note: d.reason, flag: d.flag } : undefined;
    });
    const pick = pickCover(covers, uses, vi, visit, {
      contention: () => { quotaContention = true; },
      skip: (pi, why) => {
        const p = subset[pi];
        const { d, slot } = covers[pi][vi];
        const name = `「${displayName(p.pass)}」`;
        notes[pi] = { note:
          why === "window" ? (p.pass.hoursOfUse && !inHoursOfUse(p.pass, visit.at, ctx)
            ? `${name}${describeHours(p.pass)}，推算約 ${minutesToHhmm(visit.at - absMinute(visit.dayIndex, 0))} 到，未計入`
            : `不在${name}的使用區間內`)
          : why === "once" ? `${name}每處限用一次，已經用過`
          : why === "slot" ? `${name}這幾個只能選一個，已經用在「${uses[pi].slots.get(slot!)}」`
          : why === "quota" ? `${name}${d.kind !== "none" && d.group ? `${d.group} 組` : ""}的額度已經用完`
          : `${name}的金額上限用完了` };
      },
    });
    if (pick >= 0) {
      const { d, paid } = covers[pick][vi];
      coveredBy.set(visit.instanceId, subset[pick].pass.id);
      if (d.kind === "discount") discountedPaid.set(visit.instanceId, paid);
      cost += paid;
      credit(subset[pick], visit.dayIndex, 1);
    } else {
      cost += visit.ticket.price;
      // 有票能打折、只是折完沒比較便宜：不寫「沒涵蓋」的原因（跟以前一樣）
      const note = notes.find(n => n);
      if (note && !covers.some((c, pi) => c[vi].d.kind === "discount" && !notes[pi])) uncoveredNotes.set(visit.instanceId, note);
    }
  }

  const { addends, legChoices, ridesCoveredBy, credits, unmatchedOperators, fareCap, uncertainTotal } = transportPart(subset, windows, ctx);
  for (const x of addends) cost += x;
  for (const c of credits) credit(c.p, c.dayIndex, c.amount);
  // 交通封頂（v3.27，決定 63）：自付的段套每日／每週上限。被通票涵蓋的段沒刷卡，不算進去
  cost -= fareCap.rebates.reduce((s, r) => s + r.amount, 0);

  cost += ctx.customTotal;
  return {
    cost, windows, coveredBy, discountedPaid, uncoveredNotes, ridesCoveredBy, usefulness, unverified, quotaContention,
    legChoices, unmatchedOperators, fareCap, uncertainTotal,
  };
}

const ruleKey = (p: PreparedPass, i: number) => `${p.pass.id}#${i}`;

/** 一段路在「這時候能用這幾張票」時的結果。有次數上限的票要看前面用掉幾次，每次重算；其他的記著重用 */
function legPart(leg: LegInput, usable: PreparedPass[], ridesUsed: Map<string, number>, ctx: EvalContext): LegPart {
  if (usable.some(p => p.pass.transportCoverage!.rules.some(r => r.maxRides !== undefined))) return computeLeg(leg, usable, ridesUsed, ctx);
  let byPasses = ctx.legParts.get(leg);
  if (!byPasses) { byPasses = new Map(); ctx.legParts.set(leg, byPasses); }
  const key = usable.map(p => p.pass.id).join("+");
  let hit = byPasses.get(key);
  if (!hit) { hit = computeLeg(leg, usable, ridesUsed, ctx); byPasses.set(key, hit); }
  return hit;
}

/** 每段在最多 3 條走法裡挑自付最少的；同價挑快的。usable：含交通、這個時刻在使用區間內的票 */
function computeLeg(leg: LegInput, usable: PreparedPass[], ridesUsed: Map<string, number>, ctx: EvalContext): LegPart {
  const used: PreparedPass[] = [];
  const unmatched = new Set<string>();
  if (leg.status !== "ok" || leg.options.length === 0) {
    // 查不到路線的段照一趟估：用「那天所在城市」的單程價，不是地區主要城市的（程式審查 低6）。
    // 一區多城（義大利、奧地利）時兩個城市單程價不同，用錯城市會多算或少算
    const oneRide = ctx.days.find(d => d.dayIndex === leg.dayIndex)?.fare ?? ctx.fare;
    const choice: LegChoice = { leg, cost: oneRide };
    // 查不到路線（日本的公車沒有開放資料，PRD 4.2，2026-11-26）：兩端都在某張通票的公車範圍附近，
    // 就算「可能涵蓋」，用「可能再省」顯示。金額照樣保守算一趟，不影響排名
    if (leg.status === "unavailable") {
      const possible = usable.filter(p => busAreaPossible(p.pass, leg, ctx.cities));
      if (possible.length > 0) {
        choice.uncertainSaving = oneRide;
        choice.uncertainNotes = possible.map(p =>
          `查不到「${leg.fromName}→${leg.toName}」的大眾運輸路線；兩端都在「${displayName(p.pass)}」的公車範圍附近，可能可以搭範圍內的公車，但不知道實際搭哪家、哪條路線`);
        used.push(...possible);
      }
    }
    return { choice, used, unmatched, rides: new Map() };
  }
  let best: LegChoice | undefined;
  let bestUnsure = false;
  // 如果「不確定」其實都有涵蓋，這段最少付多少（只給「可能再省」用，不進排名）
  let optimistic = Infinity;
  let optimisticNotes: string[] = [];
  let optimisticBy: PreparedPass[] = [];
  // 被選中的走法會用掉哪些有上限規則的次數；全部涵蓋（不用付錢）才真的扣
  let bestPending = new Map<string, number>();
  for (const option of leg.options) {
    const notes = new Set<string>();
    // 這個走法自己用掉的次數：同一走法兩段都靠同一條單程規則，第二段就不算涵蓋
    const pending = new Map<string, number>();
    // ratio：這一小段要付票價的幾成（免費 0、5 折 0.5），v3.22
    const steps = option.steps.map((step): { state: StepState; by?: PreparedPass; ratio?: number; fee?: number } => {
      let state: StepState = "no";
      let by: PreparedPass | undefined;
      let capped: { p: PreparedPass; key: string; fee?: number } | undefined;
      // 只打折的票先記著，看有沒有別張免費或折更多；折扣不疊加，取最便宜的一張（決定 58）
      let cheapest: { p: PreparedPass; ratio: number; fee?: number } | undefined;
      for (const p of usable) {
        const rules = p.pass.transportCoverage!.rules;
        const exhausted = new Set<number>();
        rules.forEach((r, i) => {
          if (r.maxRides === undefined) return;
          const k = ruleKey(p, i);
          if ((ridesUsed.get(k) ?? 0) + (pending.get(k) ?? 0) >= r.maxRides) exhausted.add(i);
        });
        // 30 公里外的長途段：全線、列路線、只有地圖的規則不能用，當作不存在（決定 100）
        const far = legReach(p.pass, leg, ctx) === "far";
        const s = far ? coversFarStep(p.pass, step, unmatched, notes, exhausted) : coversStepCached(p.pass, step, unmatched, notes, exhausted);
        if (s.state === "covered") {
          const off = rules[s.rule!].discount?.value;
          if (off !== undefined) {
            const ratio = (100 - off) / 100;
            if (ratio < 1 && (!cheapest || ratio < cheapest.ratio)) cheapest = { p, ratio, fee: s.fee };
            continue;
          }
          // 同一段兩張票都能涵蓋時，先用沒有次數上限的，把有限的次數留著
          // 不用訂位費的票優先（v3.34）：同一段一張免費、一張要付訂位費，用免費那張
          if (rules[s.rule!].maxRides === undefined && !s.fee) return { state: s.state, by: p, ratio: 0 };
          if (!capped || (capped.fee && !s.fee)) capped = { p, key: ruleKey(p, s.rule!), fee: s.fee };
          continue;
        }
        if (s.state === "uncertain" && state === "no") { state = s.state; by = p; }
      }
      if (capped) {
        // 要付訂位費、沒有次數上限的票不佔次數（key 只對有上限的規則有意義）
        if (capped.p.pass.transportCoverage!.rules.some((r, i) => ruleKey(capped!.p, i) === capped!.key && r.maxRides !== undefined))
          pending.set(capped.key, (pending.get(capped.key) ?? 0) + 1);
        return { state: "covered" as StepState, by: capped.p, ratio: 0, fee: capped.fee };
      }
      if (cheapest) return { state: "covered" as StepState, by: cheapest.p, ratio: cheapest.ratio, fee: cheapest.fee };
      return { state, by };
    });
    const allCovered = option.steps.length > 0 && steps.every(s => s.state === "covered");
    const noneMissing = steps.every(s => s.state !== "no");
    const fare = fareOf(leg, option, ctx);
    // 只有步行的走法不用錢；有一段不確定也付整趟（保守，排名只算涵蓋）。
    // 有打折的小段：票價只有整段一個數字，整段照折最少的那段算（v3.22，決定 58，寧可少算）
    const ratio = Math.max(0, ...steps.map(st => st.ratio ?? 0));
    // 訂位費（v3.34）：涵蓋的小段各付各的，加總；不會超過整趟單買票價（比票還貴的話使用者會直接買票）
    const fees = steps.reduce((sum, st) => sum + (st.state === "covered" ? st.fee ?? 0 : 0), 0);
    // 長途段查不到票價（規則 4.21）：fare 是低估的，不能拿來封訂位費的頂，不然 €10 的訂位費會變成 €1.50
    const fareUnsure = option.steps.length > 0 && option.fare === undefined && isLongLeg(leg);
    const withFee = fareUnsure ? fare * ratio + fees : Math.min(fare, fare * ratio + fees);
    const optionCost = option.steps.length === 0 ? 0 : allCovered ? withFee : fare;
    const optimisticCost = option.steps.length === 0 ? 0 : noneMissing ? withFee : fare;
    const choice: LegChoice = {
      leg,
      option,
      cost: optionCost,
      coveredBy: allCovered ? [...new Set(steps.map(s => s.by!.pass.id))] : undefined,
      fee: allCovered && fees > 0 ? fees : undefined,
    };
    // 金額確定的先挑，再比便宜，再比快（規則 4.21）：查不到票價的長途車不知道多貴，不能因為估得低就贏。
    // 通票免費搭的（只付訂位費）不管票價多少，金額都是確定的
    const unsure = fareUnsure && !(allCovered && ratio === 0);
    if (!best || (unsure !== bestUnsure ? bestUnsure : optionCost < best.cost || (optionCost === best.cost && option.minutes < best.option!.minutes))) {
      best = choice;
      bestUnsure = unsure;
      // 沒全部涵蓋就整趟自付，有上限的規則也沒真的用到，不扣次數
      bestPending = allCovered ? pending : new Map();
    }
    // 查不到票價的長途車打幾折都不知道是多少錢，不能拿來說「可能再省」（規則 4.21）
    if (!allCovered && noneMissing && !(fareUnsure && ratio > 0) && optimisticCost < optimistic) {
      optimistic = optimisticCost;
      optimisticNotes = [...notes];
      optimisticBy = steps.filter(s => s.state === "uncertain").map(s => s.by!);
    }
  }
  if (optimistic < best!.cost) {
    best!.uncertainSaving = best!.cost - optimistic;
    best!.uncertainNotes = optimisticNotes;
    // 只有「不確定」的票也要列成方案，使用者才看得到可能再省多少（PRD：模糊的票不該被整張藏起來）。
    // 這裡只影響「列不列出來」，金額已經保守算過
    used.push(...new Set(optimisticBy));
  }
  best!.fastestMinutes = Math.min(...leg.options.map(o => o.minutes));
  for (const id of best!.coveredBy ?? []) used.push(usable.find(q => q.pass.id === id)!);
  return { choice: best!, used, unmatched, rides: bestPending };
}

/**
 * 一個組合的交通那一半：搭 N 趟、每段路、封頂。
 * 只看含交通的票，所以同樣幾張交通票、同樣的區間只算一次，記在 ctx 重用（2027-01-02）：
 * 倫敦、紐約的景點通票有十幾張，配同一張交通票時，同樣的路段以前要重算幾萬次
 */
function transportPart(all: PreparedPass[], windows: Map<string, Window>, ctx: EvalContext): TransportPart {
  const subset = all.filter(p => p.pass.transportCoverage);
  const key = subset.map(p => {
    const w = windows.get(p.pass.id)!;
    if (!ctx.windowIds.has(w)) ctx.windowIds.set(w, ctx.windowIds.size);
    // 票也要寫進鍵：不同的票可能共用同一個區間物件（buildHints 的「整趟」）
    return `${p.pass.id}@${ctx.windowIds.get(w)}`;
  }).join("+");
  const hit = ctx.transport.get(key);
  if (hit) return hit;
  const inWindow = (p: PreparedPass, dayIndex: number, at: number | [number, number]) => inWindowOf(p, windows.get(p.pass.id), dayIndex, at, ctx);
  const ridesCoveredBy = new Map<number, string>();
  const unmatchedOperators = new Set<string>();
  const credits: TransportPart["credits"] = [];
  const credit = (p: PreparedPass, dayIndex: number, amount: number) => { credits.push({ p, dayIndex, amount }); };
  const addends: number[] = [];
  const add = (x: number) => { addends.push(x); };

  // 交通：5A 還沒有路段資料，只要這天有一張含交通的票在用，就當作每一趟都涵蓋（寫進計算前提）。
  for (const day of ctx.days) {
    if (day.rides === 0) continue;
    // 規則全都有次數上限的票（v3.13，決定 47，例：只含 Skyliner 單程的票）不拿來涵蓋「搭 N 趟」：
    // 這種日子沒有路段，數不了用掉幾次，保守地不算
    const p = subset.find(q =>
      q.pass.transportCoverage && !q.pass.transportCoverage.rules.every(r => r.maxRides !== undefined) &&
      inWindow(q, day.dayIndex, day.span) &&
      (!q.pass.applicableArea || !day.cityName || q.pass.applicableArea.cities.includes(day.cityName))
    );
    if (p) {
      ridesCoveredBy.set(day.dayIndex, p.pass.id);
      credit(p, day.dayIndex, day.rides);
    } else {
      add(day.rides * (day.fare ?? ctx.fare));
    }
  }

  const legChoices: LegChoice[] = [];
  // 有次數上限的規則還剩幾次（v3.13，決定 47）。鍵是「票 id#第幾條規則」。
  // 照行程順序扣：先遇到的路段先用。這是簡化，可能沒把次數留給後面更貴的那段；
  // 但機場套票的車站清單通常只對得到機場那段，影響小（資料契約決定 47）
  const ridesUsed = new Map<string, number>();
  for (const leg of ctx.legs) {
    const usable = subset.filter(p => inWindow(p, leg.dayIndex, legTime(leg, ctx)));
    const part = legPart(leg, usable, ridesUsed, ctx);
    for (const x of part.unmatched) unmatchedOperators.add(x);
    for (const [k, n] of part.rides) ridesUsed.set(k, (ridesUsed.get(k) ?? 0) + n);
    for (const p of part.used) credit(p, leg.dayIndex, 1);
    add(part.choice.cost);
    legChoices.push(part.choice);
  }

  const fareCap = capSelfPaid(legChoices, ridesCoveredBy, ctx);
  let uncertainTotal = legChoices.reduce((s, c) => s + (c.uncertainSaving ?? 0), 0);
  if (uncertainTotal > 0 && fareCap.rebates.length > 0) {
    // 假設不確定的段其實都有涵蓋，再封頂一次；兩次折回的差額就是「不能重複算」的部分
    const rebate = (r: CapResult) => r.rebates.reduce((s, x) => s + x.amount, 0);
    const ifCovered = capSelfPaid(legChoices.map(c => (c.uncertainSaving ? { ...c, cost: c.cost - c.uncertainSaving } : c)), ridesCoveredBy, ctx);
    uncertainTotal = Math.max(0, uncertainTotal - (rebate(fareCap) - rebate(ifCovered)));
  }
  const part: TransportPart = { addends, legChoices, ridesCoveredBy, credits, unmatchedOperators, fareCap, uncertainTotal };
  ctx.transport.set(key, part);
  return part;
}

const NO_CAP: CapResult = { rebates: [], notes: [] };

/** 把這個方案自付的段與「搭 N 趟」交給封頂（v3.27）。沒有城市設封頂就直接跳過，其他地區完全不受影響 */
function capSelfPaid(legChoices: LegChoice[], ridesCoveredBy: Map<number, string>, ctx: EvalContext): CapResult {
  if (!ctx.cities?.some(c => c.fareCaps?.length)) return NO_CAP;
  const dayCity = new Map(ctx.days.map(d => [d.dayIndex, d.cityName]));
  const units: CapUnit[] = [];
  for (const c of legChoices) {
    // 查不到路線的段不知道搭誰的車，不進封頂（照一趟估算付）
    if (!c.option || c.coveredBy || c.cost <= 0) continue;
    units.push(legUnit(c.leg, c.option, c.cost, dayCity.get(c.leg.dayIndex)));
  }
  for (const d of ctx.days) {
    if (!d.rides || ridesCoveredBy.has(d.dayIndex)) continue;
    units.push({ dayIndex: d.dayIndex, cityName: d.cityName, cost: d.rides * (d.fare ?? ctx.fare), rides: true });
  }
  const dates = new Map(ctx.days.filter(d => d.date).map(d => [d.dayIndex, d.date!]));
  return applyFareCaps(units, ctx.cities, dates, ctx.sym);
}

/** 一段搭車對一張票的判斷：涵蓋、不確定（v3.3，決定 26）、不涵蓋 */
type StepState = "covered" | "uncertain" | "no";
/** rule：涵蓋時是哪一條規則（第幾條），扣次數上限用 */
/** fee：這段涵蓋但要另付的訂位費（v3.34，決定 73） */
interface StepResult { state: StepState; rule?: number; fee?: number }


/** 公車站附近的範圍：兩端離清單上的站多近才算在範圍內 */
const BUS_STOP_RADIUS_M = 500;
/** 公車範圍沒有站點座標時，離城市中心多遠以內算「可能在範圍內」。函館巴士範圍圖：函館機場離市中心約 8 公里、大沼約 25 公里 */
const BUS_AREA_FALLBACK_KM = 12;

/**
 * 這段路離通票的適用城市多遠（v3.24，決定 60，2026-12-09 Camilla 選丙；v3.36，決定 100 修正長途段）。
 * 為什麼：Berner Oberland Pass 條款寫「SBB 全線免費」，照字面蘇黎世到琉森也免費，算出來太樂觀。
 * 區域型通票以後每張都會碰到，不要每張手寫車站清單，改用通票本來就有的適用城市限制：起點、終點都要在某個適用城市中心 30 公里內。
 * 不在 30 公里內（far）時，只有寫得出邊界的規則能用（coversFarStep），其他當沒涵蓋（不是不確定）：標不確定會讓「可能再省」一直出現。
 * 例外是標了全路網可用的票（wholeNetwork）：北海道 5 日的札幌→釧路真的能搭。單國票另外要起點終點都在國界內，
 * 因為 ÖBB、SNCF 會開到隔壁國家；國界附近當範圍外（保守）。
 * 30 公里跟「地點歸哪個地區」同一個半徑（lib/regions.ts REGION_RADIUS_KM；那個檔引用示範資料，引擎不引用它，所以這裡另寫一個）。
 * 這些情況不限制，照以前的算法：通票沒寫適用城市、路段沒有起訖座標（舊行程與測試資料）、適用城市都對不到地區城市（資料沒寫好，不要整張票失效）
 */
const AREA_RADIUS_KM = 30;

/**
 * 長途段（規則 4.21）：起點到終點直線超過 30 公里。市區單程票價只能拿來估市區的車，拿來估高鐵會差幾十倍。
 * 跟「離適用城市多遠」用同一個半徑，不多一個數字。沒有座標時不知道多遠，照舊當市區
 */
export function isLongLeg(leg: LegInput): boolean {
  if (leg.from?.lat === undefined || leg.from.lng === undefined || leg.to?.lat === undefined || leg.to.lng === undefined) return false;
  return distanceKm({ lat: leg.from.lat, lng: leg.from.lng }, { lat: leg.to.lat, lng: leg.to.lng }) > AREA_RADIUS_KM;
}

/**
 * 這條走法單買多少錢。查不到票價用市區單程估；長途段至少用同一段查得到的最低票價估（規則 4.21）。
 * 為什麼看原本的全部走法：「最省時間」只留最快的那條，只看留下的就不知道區域車賣多少，高鐵又會變成 €1.50
 */
function fareOf(leg: LegInput, option: LegOption, ctx: EvalContext): number {
  if (option.fare !== undefined) return option.fare;
  if (!isLongLeg(leg)) return ctx.fare;
  const all = ctx.originalLegs[ctx.legIndex.get(leg)!].options;
  const known = all.flatMap(o => (o.steps.length > 0 && o.fare !== undefined ? [o.fare] : []));
  return known.length ? Math.max(ctx.fare, Math.min(...known)) : ctx.fare;
}

/** 自付、長途、每一種車都查不到票價（規則 4.22）。還在查的不算：查到就會重算 */
function isUnpriced(c: LegChoice, ctx: EvalContext): boolean {
  return !c.coveredBy && noFareFound(c, ctx);
}

/** 自付、長途、票價是路線服務當下查到的（規則 4.24）：可能是特價，越晚買越貴 */
function isLiveFare(c: LegChoice): boolean {
  return !c.coveredBy && c.option?.fare !== undefined && !!c.option.liveFare && isLongLeg(c.leg);
}

/** 長途段每一種車都查不到票價，不管有沒有被通票涵蓋：涵蓋的時候也說不出「單買要多少」 */
function noFareFound(c: LegChoice, ctx: EvalContext): boolean {
  if (c.leg.status === "pending" || !isLongLeg(c.leg)) return false;
  if (c.option?.steps.length === 0) return false;
  return !ctx.originalLegs[ctx.legIndex.get(c.leg)!].options.some(o => o.steps.length > 0 && o.fare !== undefined);
}

type LegReach = "near" | "far";
function legReach(pass: Pass, leg: LegInput, ctx: EvalContext): LegReach {
  let perLeg = ctx.reach.get(pass);
  if (!perLeg) { perLeg = new Map(); ctx.reach.set(pass, perLeg); }
  let hit = perLeg.get(leg);
  if (!hit) {
    hit = legInArea(pass, leg, ctx.cities) || legInNetwork(pass, leg) ? "near" : "far";
    perLeg.set(leg, hit);
  }
  return hit;
}

/** 全路網可用的票（v3.36）：不限範圍，或起點終點都在國界內。國界資料缺了當範圍外 */
function legInNetwork(pass: Pass, leg: LegInput): boolean {
  const network = pass.applicableArea?.wholeNetwork;
  if (!network) return false;
  if (network.areas.length === 0) return true;
  const index = geoAreasByPass.get(pass);
  const areas = network.areas.map(id => index?.get(id));
  if (areas.some(a => !a)) return false;
  // 走到這裡一定有座標：沒有座標的路段 legInArea 已經放行
  return [leg.from, leg.to].every(e => placeInAreas({ lat: e!.lat!, lng: e!.lng! }, areas as GeoArea[]) === "inside");
}

/**
 * 30 公里外的長途段（v3.36，決定 100）：只留得出邊界的規則，直接比上下車站。
 * 車站清單不完整的不留：不在清單上會變「不確定」，大阪周遊卡這種市區票就會對每段長途都說可能再省
 */
function coversFarStep(pass: Pass, step: LegOption["steps"][number], unmatched: Set<string>, notes: Set<string>, exhausted: Set<number>): StepResult {
  const skip = new Set(exhausted);
  let left = 0;
  pass.transportCoverage!.rules.forEach((r, i) => {
    const bounded = r.scope.kind === "geo_area" || (r.scope.kind === "listed_stations" && !r.scope.incomplete);
    if (!bounded || !step.fromStop || !step.toStop) skip.add(i);
    else left++;
  });
  return left === 0 ? { state: "no" } : coversStep(pass, step, unmatched, notes, skip);
}

function legInArea(pass: Pass, leg: LegInput, cities?: EvalContext["cities"]): boolean {
  const area = pass.applicableArea?.cities;
  if (!area || area.length === 0) return true;
  const centers = (cities ?? []).filter(c => area.includes(c.cityName)).map(c => c.center);
  if (centers.length === 0) return true;
  const ends = [leg.from, leg.to];
  if (ends.some(e => e?.lat === undefined || e?.lng === undefined)) return true;
  return ends.every(e => centers.some(c => distanceKm({ lat: e!.lat!, lng: e!.lng! }, c) <= AREA_RADIUS_KM));
}

/**
 * 查不到路線的一段，兩端是不是都在這張票的公車範圍附近（2026-11-26，PRD 4.2）。
 * 站點清單有座標：兩端都要在某一站 500 公尺內；沒有座標（依路線圖、全線）：兩端都要在通票適用城市的中心 12 公里內。
 * 只回答「可能」，因為不知道實際搭的是哪家（例：函館機場還有帝產巴士，不能用一日券）
 */
function busAreaPossible(pass: Pass, leg: LegInput, cities?: EvalContext["cities"]): boolean {
  const ends = [leg.from, leg.to];
  if (ends.some(e => e?.lat === undefined || e?.lng === undefined)) return false;
  const pts = ends.map(e => ({ lat: e!.lat!, lng: e!.lng! }));
  const busRules = (pass.transportCoverage?.rules ?? []).filter(r => r.modes.includes("bus"));
  // 一張票常把每條巴士路線寫成一條規則（鎌倉環境手形：建長寺在一條、淨明寺在另一條），中間轉一次車整段都能搭，
  // 所以兩端可以落在不同規則的站牌附近，照規則 4.15「兩端都在通票巴士站牌 500 公尺內」。
  // 只併有座標的站牌；全線、地理範圍的規則照下面各自判斷。
  // radiusM 是「路線資料的站是不是這一站」的誤差（巴士 100 公尺），這裡量的是「景點離站牌多遠」，走路 500 公尺內都算，
  // 兩件事不同：只用 radiusM 的話，離站牌 200 公尺的寺會被當成搭不到。大站特別放大的照大的算
  const located = busRules.flatMap(r => (r.scope.kind === "listed_stations" ? r.scope.stations : [])).filter(st => st.lat !== undefined && st.lng !== undefined);
  if (located.length > 0 && pts.every(pt => located.some(st => distanceKm(pt, { lat: st.lat!, lng: st.lng! }) * 1000 <= Math.max(st.radiusM ?? 0, BUS_STOP_RADIUS_M)))) return true;
  return busRules.some(rule => {
    const scope = rule.scope;
    // 地理範圍（v3.33）：兩端都在範圍裡才算「可能」，不再退回城市中心 12 公里
    if (scope.kind === "geo_area") {
      const index = geoAreasByPass.get(pass);
      const areas = scope.areas.map(id => index?.get(id));
      if (areas.some(a => !a)) return false;
      return pts.every(pt => placeInAreas(pt, areas as GeoArea[]) === "inside");
    }
    // 有座標的站牌上面已經一起量過了，不再退回城市中心 12 公里
    if (scope.kind === "listed_stations" && scope.stations.some(st => st.lat !== undefined && st.lng !== undefined)) return false;
    const area = pass.applicableArea?.cities;
    const centers = (cities ?? []).filter(c => !area || area.includes(c.cityName));
    return centers.length > 0 && pts.every(pt => centers.some(c => distanceKm(pt, c.center) <= BUS_AREA_FALLBACK_KM));
  });
}

/**
 * 地理範圍表（v3.33，決定 70）：交通規則的 geo_area 只寫範圍編號，範圍本身在資料包的 geoAreas。
 * coversStep 只拿得到票，所以比價開始時把「這張票看得到的範圍表」掛在票物件上（WeakMap，比價結束跟著丟）。
 * 用票物件當鍵，跟 stepCache 同一個理由：多地區合併時票會被複製成新物件
 */
const geoAreasByPass = new WeakMap<Pass, Map<string, GeoArea>>();
function indexGeoAreas(data: SearchResults) {
  const index = new Map((data.geoAreas ?? []).map(a => [a.id, a]));
  for (const p of data.passes) geoAreasByPass.set(p, index);
}

/** 範圍外、邊界附近、對不到範圍資料。inside＝兩站都在範圍裡 */
type GeoVerdict = { state: "inside" } | { state: "outside" } | { state: "unsure"; why: string };

/**
 * 一段車的上下車站在不在地理範圍裡（v3.33）。照規則 3 保守：
 * 有一站確定在範圍外＝不涵蓋；有一站在邊界附近、沒有座標、或範圍資料缺＝不確定；兩站都在裡面、也不在排除區＝涵蓋
 */
function geoVerdict(pass: Pass, scope: Extract<TransportRule["scope"], { kind: "geo_area" }>, step: LegOption["steps"][number]): GeoVerdict {
  const index = geoAreasByPass.get(pass);
  const resolve = (ids: string[]) => ids.map(id => index?.get(id));
  const areas = resolve(scope.areas);
  const except = resolve(scope.exceptAreas ?? []);
  if (areas.some(a => !a) || except.some(a => !a)) return { state: "unsure", why: `範圍（${scope.note}）的邊界資料還沒補` };
  const stops = [step.fromStop!, step.toStop!];
  const located = stops.filter(st => st.lat !== undefined && st.lng !== undefined);
  const places = located.map(st => ({ st, place: placeInAreas({ lat: st.lat!, lng: st.lng! }, areas as GeoArea[]) }));
  if (places.some(x => x.place === "outside")) return { state: "outside" };
  if (located.length < stops.length) return { state: "unsure", why: `「${stops.filter(st => !located.includes(st)).map(st => st.name).join("」「")}」沒有座標，判斷不了在不在範圍（${scope.note}）內` };
  const edge = places.find(x => x.place === "edge");
  if (edge) return { state: "unsure", why: `「${edge.st.name}」在範圍（${scope.note}）邊界附近，無法確定` };
  if (except.length) {
    const ex = places.map(x => ({ st: x.st, place: placeInAreas({ lat: x.st.lat!, lng: x.st.lng! }, except as GeoArea[]) }));
    if (ex.some(x => x.place === "inside")) return { state: "outside" };
    const exEdge = ex.find(x => x.place === "edge");
    if (exEdge) return { state: "unsure", why: `「${exEdge.st.name}」在不能用的區塊邊界附近，無法確定` };
  }
  return { state: "inside" };
}

/**
 * coversStep 的結果只跟「哪張票、哪一段車」有關，跟通票從第幾天開始用無關。
 * 引擎會試每一種使用區間的組合，同一段車對同一張票重算上百次，北海道 8 天行程因此一次比價要好幾百毫秒，
 * 刪地點時畫面卡住（2026-12-02 Camilla 回報）。所以記起來重用，連帶寫進的「不確定原因」與「業者對不上」也一起重放，
 * 結果跟每次重算一模一樣。用 WeakMap 掛在路段物件上，那次比價結束、路段物件不用了就自動丟掉
 */
// 用票的物件本身當鍵、不用 id：測試或資料修正時可能有同 id、內容不同的票，用物件才保證不會拿錯
const stepCache = new WeakMap<object, WeakMap<Pass, StepResult & { notes: string[]; unmatched: string[] }>>();
const NONE_EXHAUSTED = new Set<number>();
function coversStepCached(
  pass: Pass,
  step: LegOption["steps"][number],
  unmatched: Set<string>,
  uncertainNotes: Set<string>,
  exhausted: Set<number> = NONE_EXHAUSTED
): StepResult {
  // 有規則次數用完時，結果跟「用了幾次」有關，不能記起來重用。這種票很少（只有限單程、來回的），直接重算
  if (exhausted.size > 0) return coversStep(pass, step, unmatched, uncertainNotes, exhausted);
  let perPass = stepCache.get(step);
  if (!perPass) { perPass = new WeakMap(); stepCache.set(step, perPass); }
  let hit = perPass.get(pass);
  if (!hit) {
    const u = new Set<string>();
    const n = new Set<string>();
    hit = { ...coversStep(pass, step, u, n), notes: [...n], unmatched: [...u] };
    perPass.set(pass, hit);
  }
  for (const x of hit.unmatched) unmatched.add(x);
  for (const x of hit.notes) uncertainNotes.add(x);
  return { state: hit.state, rule: hit.rule, fee: hit.fee };
}

/**
 * 排除的車名有沒有出現在路線資料裡（規則 4.15.3）。一般用「包含」；四個字母以內的縮寫前後不能再接英文字母（2027-01-01）：
 * 布魯塞爾機場站「Zaventem」裡面就有西班牙高鐵「AVE」，用包含比會多收 €10。
 * 縮寫要看原本的空白（「Lyon TGV」），所以另外給沒去掉空白的 words
 */
function inTrainName(term: string, text: string, words: string): boolean {
  const t = term.trim();
  if (!/^[a-z]{1,4}$/i.test(t)) return text.includes(normalizeName(term));
  return new RegExp(`(?<![a-z])${t.toLowerCase()}(?![a-z])`).test(words);
}

/**
 * 一段搭車有沒有被這張票的交通涵蓋（v3.1，決定 17～20；v3.3 加「不確定」）。
 *
 * 先看排除項目，再逐條規則看：交通方式、業者（規則有寫才看）、範圍。
 * 有一條確定的規則符合就算涵蓋。「要補費」的排除也當作不涵蓋（保守，會影響金額但算不準）。
 * 判斷不了的算「不確定」，原因寫進 uncertainNotes：
 *  - 規則本身 unclear／conflicting（條款沒寫清楚、來源衝突）
 *  - listed_stations 但路段沒有上下車站
 *  - map_area（依路線圖）
 */
function coversStep(
  pass: Pass,
  step: LegOption["steps"][number],
  unmatched: Set<string>,
  uncertainNotes: Set<string>,
  /** 次數已經用完的規則（第幾條），當作不存在（v3.13，決定 47） */
  exhausted: Set<number> = NONE_EXHAUSTED
): StepResult {
  const tc = pass.transportCoverage!;
  const text = normalizeName(`${step.operatorName}${step.lineName}`);
  // 排除項目：不能搭、或要補費但沒寫多少錢 → 不涵蓋；要補費而且有金額（v3.34 訂位費）→ 照規則判斷，涵蓋的話另付這筆
  const words = `${step.operatorName} ${step.lineName}`.normalize("NFKC").toLowerCase();
  const hits = tc.exclusions.filter(e => inTrainName(e.nameInTerms, text, words));
  if (hits.some(e => e.kind === "not_covered" || e.fee === undefined)) return { state: "no" };
  // 車名互相包含時用完整的那個（規則 4.15.3，2027-01-01）：全歐票同時列西班牙 Intercity €6.5、荷蘭 Intercity Direct €3，
  // 荷蘭那班兩個都比得到，取最高會多收。只用在算金額，「不能搭」上面已經先擋掉
  const names = hits.map(e => normalizeName(e.nameInTerms));
  const exact = hits.filter((_, i) => !names.some(n => n !== names[i] && n.includes(names[i])));
  const fee = exact.length > 0 ? Math.max(...exact.map(e => e.fee!)) : undefined;

  let operatorMatched = false;
  let operatorMissed = false;
  let uncertain = false;
  const segment = step.lineName || step.operatorName;
  const name = displayName(pass);
  // 只打折的規則先記著，繼續找免費的（v3.22：Swiss Travel Pass 同一段可能同時符合「火車免費」與「登山鐵道 5 折」）
  let discounted: number | undefined;
  // 不限次數的規則先看（規則 4.15，2026-12-31）：飛驒區域自由券在自由區間內不限次數，名古屋來回只有兩趟，
  // 照原本順序會讓高山～下呂先用掉那兩趟，回名古屋反而算自付
  const ordered = [...tc.rules.entries()].sort(([, a], [, b]) => Number(a.maxRides !== undefined) - Number(b.maxRides !== undefined));
  for (const [ruleIndex, rule] of ordered) {
    if (exhausted.has(ruleIndex)) continue;
    // 單軌和火車當同一種（2026-12-31，規則 4.15）：NAVITIME 把單軌標成火車，條款有的寫單軌、有的寫火車。
    // 只在規則有寫業者時放寬，業者對得上才算，不會因此多算到別家
    const sameTrack = rule.operators !== undefined && (step.mode === "monorail" || step.mode === "rail") && (rule.modes.includes("monorail") || rule.modes.includes("rail"));
    if (!rule.modes.includes(step.mode) && !sameTrack) continue;
    if (rule.operators) {
      if (matchOperator(step.operatorName, rule.operators) === "unmatched") {
        operatorMissed = true;
        continue;
      }
      operatorMatched = true;
    }
    const scope = rule.scope;
    let inScope = false;
    if (scope.kind === "all_lines") {
      inScope = true;
    } else if (scope.kind === "listed_lines") {
      inScope = matchTerm(step.lineName, scope.lines, "line") !== "unmatched";
    } else if (scope.kind === "listed_stations") {
      const where = scope.label === "area" ? "特定區域內的車站" : "指定區間";
      if (!step.fromStop || !step.toStop) {
        uncertain = true;
        uncertainNotes.add(`「${name}」只涵蓋${where}，「${segment}」這段沒有上下車站資料，無法確定`);
        continue;
      }
      const missing = [step.fromStop, step.toStop].filter(st => matchStation(st, scope.stations).method === "unmatched");
      inScope = missing.length === 0;
      // 清單不完整（決定 32）：不在清單上不代表不涵蓋，只是判斷不了
      if (!inScope && scope.incomplete) {
        uncertain = true;
        uncertainNotes.add(`「${name}」的車站清單不完整，「${missing.map(st => st.name).join("」「")}」不在清單上，無法確定`);
        continue;
      }
    } else if (scope.kind === "geo_area") {
      if (!step.fromStop || !step.toStop) {
        uncertain = true;
        uncertainNotes.add(`「${name}」只涵蓋特定範圍（${scope.note}），「${segment}」這段沒有上下車站資料，無法確定`);
        continue;
      }
      const v = geoVerdict(pass, scope, step);
      if (v.state === "unsure") {
        uncertain = true;
        uncertainNotes.add(`「${name}」：${v.why}`);
        continue;
      }
      inScope = v.state === "inside";
    } else {
      uncertain = true;
      uncertainNotes.add(`「${name}」對「${step.operatorName}」依路線圖判斷（${scope.note}），我們沒有逐站比對，無法確定`);
      continue;
    }
    if (!inScope) continue;
    if (!rule.certainty || rule.certainty === "stated") {
      if (!rule.discount) return { state: "covered", rule: ruleIndex, fee };
      if (discounted === undefined || rule.discount.value > tc.rules[discounted].discount!.value) discounted = ruleIndex;
      continue;
    }
    uncertain = true;
    const why = rule.certainty === "conflicting" ? "不同官方來源說法不一致" : "條款沒寫清楚";
    uncertainNotes.add(`「${name}」對「${segment}」${why}${rule.certaintyNote ? `：${rule.certaintyNote}` : ""}`);
  }
  if (discounted !== undefined) return { state: "covered", rule: discounted, fee };
  if (uncertain) return { state: "uncertain" };
  // 只有「同交通方式的規則都對不上業者」才算業者對不上；業者對上但範圍外，不是名稱問題
  if (operatorMissed && !operatorMatched) unmatched.add(step.operatorName);
  return { state: "no" };
}

// ==========================================
// 組成畫面要的方案
// ==========================================

interface BuildArgs {
  planId: string;
  planName: string;
  subset: PreparedPass[];
  ev: Evaluation;
  ctx: EvalContext;
  data: SearchResults;
  brokenTickets: string[];
  customItems: CompareRequest["itinerary"]["days"][number]["items"];
  currencyCode: string;
  baselineCost: number;
  guard: Map<string, GuardIssue[]>;
}

function buildResult(a: BuildArgs): ComparisonResult {
  const { subset, ev, ctx, data } = a;
  const sym = data.locationInfo.currencySymbol;
  const components: ComparisonComponent[] = [];
  const flags: DataFlag[] = [];
  const warnings: string[] = [];

  // 通票本身
  for (const p of subset) {
    const w = ev.windows.get(p.pass.id);
    const purchase = describePurchase(p.pass.purchaseNotes, p.pass.purchaseChannels, p.pass.sources);
    // 資料守門的旗標（PRD 4.2）：方案也帶上，才不會被選成最划算
    const guardIssues = (a.guard.get(p.pass.id) ?? []).filter(i => i.level === "flag");
    const guardFlags = [...new Set([...guardIssues.map(i => i.flag!), ...p.pass.flags.filter(f => GUARD_FLAGS.includes(f))])];
    flags.push(...guardFlags);
    // 開始用的那天不在販售期間（v3.12，決定 46）：這一版只提醒不改金額，所以方案不能列最划算（規則 3）
    const closed = passPrice(p, w, ctx).closed;
    if (closed) {
      flags.push("RULE_NOT_MODELLED");
      warnings.push(`「${displayName(p.pass)}」開始用的那天不在販售期間${closed.note ? `（${closed.note}）` : ""}，請確認買得到`);
    }
    if (guardIssues.length) warnings.push(`「${displayName(p.pass)}」資料有疑點：${guardIssues.map(i => i.reason).join("；")}。請點來源確認`);
    components.push({
      id: p.pass.id,
      type: "pass",
      name: displayName(p.pass),
      qty: 1,
      unit_price: passPrice(p, w, ctx).price,
      subtotal: passPrice(p, w, ctx).price,
      notes: [describeValidity(p.pass), w ? `用在${w.days ? dayList(w.days) : dayRange(w.from, Math.min(w.to, lastDay(ctx)))}${startClock(w, ctx, p.pass.validity.type === "continuous_hours" ? p.pass.validity.hours : undefined)}` : ""]
        .filter(Boolean)
        .join("・"),
      // 購買須知改到「怎麼買」裡（UJM G 站，2026-11-26），收據只留折扣與優惠
      details: describePerks(p.pass),
      purchase_info: {
        notes: purchase.notes,
        quotes: purchase.quotes,
      },
      purchase_channels: p.pass.purchaseChannels?.map(({ evidence: _e, ...c }) => c),
      purchase_warnings: purchase.warnings,
      provenance: p.pass.provenance,
      flags: [...new Set([...p.pass.flags, ...guardFlags, ...(purchase.warnings.length ? (["PURCHASE_RESTRICTED"] as DataFlag[]) : [])])],
    });
    if (ev.unverified.has(p.pass.id)) {
      flags.push("RULE_NOT_MODELLED");
      warnings.push(`「${displayName(p.pass)}」只能在特定日子使用。填入出發日期才能確認，所以這個方案不列為最划算`);
    }
  }
  if (ev.quotaContention) {
    warnings.push("這個方案有兩張任選 N 個的通票可以用在同一批景點，我們沒有幫你最佳化怎麼分配，金額可能偏高");
  }

  // 景點：依「票券＋涵蓋狀態＋原因」分組，收據才不會一長串
  const groups = new Map<string, ComparisonComponent>();
  for (const visit of ctx.visits) {
    const by = ev.coveredBy.get(visit.instanceId);
    const unc = ev.uncoveredNotes.get(visit.instanceId);
    const byPass = by ? subset.find(p => p.pass.id === by) : undefined;
    const key = `${visit.ticket.id}|${by ?? ""}|${unc?.note ?? ""}`;
    // 打折的自付折後價（v3.22），其他被涵蓋的是 0
    const paid = by ? ev.discountedPaid.get(visit.instanceId) ?? 0 : visit.ticket.price;
    const existing = groups.get(key);
    if (existing) {
      existing.qty = (existing.qty ?? 1) + 1;
      existing.subtotal += paid;
      continue;
    }
    const decision = byPass?.decide(visit);
    groups.set(key, {
      id: visit.ticket.id,
      type: "ticket",
      name: `${visit.attraction.name}　${visit.ticket.name}`,
      qty: 1,
      unit_price: visit.ticket.price,
      subtotal: paid,
      notes: byPass
        ? decision?.kind === "discount"
          ? `用「${displayName(byPass.pass)}」${describeDiscount(decision.discount!)}，自付 ${sym}${amountText(paid)}`
          : `由「${displayName(byPass.pass)}」涵蓋`
        : unc?.note ?? (subset.length ? "沒有通票涵蓋，需另外購票" : undefined),
      details: [
        ...(decision && decision.kind !== "none" ? decision.details : []),
        ...residentDetail(ctx.residentPriced?.get(visit.ticket.id), ctx.sym ?? ""),
      ],
      buy_url: visit.ticket.buyUrl,
      provenance: visit.ticket.provenance,
      flags: [...visit.ticket.flags, ...(unc?.flag ? [unc.flag] : [])],
    });
  }
  components.push(...groups.values());

  // 查不到的票：資料壞了，標出來而不是默默當成 0 元。名稱跟行程欄寫的一樣（規則 7.14，lib/itinerary/retired-tickets.ts 的 UNKNOWN_PLACE）
  for (const refId of a.brokenTickets) {
    components.push({ id: refId, type: "ticket", name: "認不出的景點", qty: 1, subtotal: 0, details: [], flags: ["BROKEN_COVERAGE"] });
  }

  // 沒有門票的地點（v3.5，決定 39）：不收錢，每個方案都一樣，列出來讓使用者知道有算到
  for (const item of a.customItems) {
    if (item.type !== "place") continue;
    components.push({
      type: "ticket",
      name: item.name,
      qty: 1,
      unit_price: 0,
      subtotal: 0,
      notes: item.reason === "area" ? "區域，沒有門票"
        : item.reason === "other_region" ? `不在這次比價的地區${item.regionName ? `（${item.regionName}）` : ""}，價格未查，不算進比價`
        : "價格未查，不影響比價結果（每個方案都要自付）",
      details: [],
      flags: [],
    });
  }

  // 自訂項目：每個方案都以原價計入，通票不涵蓋。沒填價格的列出來但算 0（v3.11），寫明沒算
  for (const item of a.customItems) {
    if (item.type !== "custom") continue;
    components.push({
      type: "ticket",
      name: item.name,
      qty: 1,
      ...(item.price !== undefined ? { unit_price: item.price } : {}),
      subtotal: item.price ?? 0,
      notes: item.price !== undefined ? "你自己輸入的，未納入通票涵蓋判斷" : "價格未填，沒算進總額（每個方案都要付，不影響哪個方案最划算）",
      details: [],
      flags: ["USER_PROVIDED"],
    });
  }

  // 交通
  const coveredRides = new Map<string, number>();
  let uncoveredRides = 0;
  for (const day of ctx.days) {
    const by = ev.ridesCoveredBy.get(day.dayIndex);
    if (by) coveredRides.set(by, (coveredRides.get(by) ?? 0) + day.rides);
    else uncoveredRides += day.rides;
  }
  for (const [passId, n] of coveredRides) {
    const p = subset.find(q => q.pass.id === passId);
    components.push({
      type: "transport",
      name: "交通",
      qty: n,
      subtotal: 0,
      notes: `${n} 趟由「${p ? displayName(p.pass) : passId}」涵蓋`,
      details: [],
      flags: [],
    });
  }
  if (uncoveredRides > 0) {
    components.push({
      type: "transport",
      name: "單程票（IC 卡）",
      qty: uncoveredRides,
      unit_price: ctx.fare,
      subtotal: uncoveredRides * ctx.fare,
      notes: `估算值：單趟 ${sym}${amountText(ctx.fare)}，非實際起訖站票價${coveredRides.size ? "（通票沒涵蓋的那幾天）" : ""}`,
      details: [],
      flags: [],
    });
  }

  // 路段
  const uncertainSavings = ev.uncertainTotal;
  if (ev.legChoices.length > 0) {
    const lines = ev.legChoices.map(c => {
      const label = `第 ${c.leg.dayIndex} 天 ${c.leg.fromName}→${c.leg.toName}`;
      // 規則 4.22：收據也不寫估的錢，旅客會當成真的票價
      const unpricedLeg = isUnpriced(c, ctx);
      if (!c.option && unpricedLeg) return `${label}：查不到大眾運輸，車票沒算進總價`;
      if (!c.option) {
        return c.leg.status === "pending"
          ? `${label}：交通時間更新中，暫以一趟 ${sym}${amountText(ctx.fare)} 估算`
          : `${label}：查不到大眾運輸，以一趟 ${sym}${amountText(ctx.fare)} 估算`;
      }
      const how = c.option.steps.length ? c.option.steps.map(s => s.lineName || s.operatorName).join(" → ") : "步行";
      // 估算走法（v3.29，決定 65）：線是從景點的到達路線拼的，分鐘數是預設值，不能寫成像查到的一樣
      if (c.leg.estimatedFrom === "access") {
        const paidEst = c.option.steps.length === 0 ? "不用錢" : c.coveredBy
          ? `由「${c.coveredBy.map(id => displayName(subset.find(p => p.pass.id === id)!.pass)).join("、")}」涵蓋`
          : unpricedLeg ? "車票查不到票價，沒算進總價" : `自付 ${sym}${amountText(c.cost)}（估算）`;
        const maybeEst = c.uncertainSaving ? `，無法確定是否涵蓋（可能再省 ${sym}${amountText(c.uncertainSaving)}）` : "";
        return `${label}：依景點到達路線估算 ${how}，時間不準，${paidEst}${maybeEst}`;
      }
      const slower = c.fastestMinutes !== undefined && c.option.minutes > c.fastestMinutes
        ? `（比最快多 ${c.option.minutes - c.fastestMinutes} 分鐘）` : "";
      const byNames = c.coveredBy?.map(id => displayName(subset.find(p => p.pass.id === id)!.pass)).join("、");
      const paid = c.option.steps.length === 0 ? "不用錢" : c.coveredBy
        ? c.fee ? `由「${byNames}」涵蓋，另付訂位費 ${sym}${amountText(c.cost)}`
          : c.cost > 0 ? `用「${byNames}」打折，自付 ${sym}${amountText(c.cost)}` : `由「${byNames}」涵蓋`
        : unpricedLeg ? "車票查不到票價，沒算進總價"
        : `自付 ${sym}${amountText(c.cost)}${c.option.fare === undefined ? "（估算）" : c.option.fareNote ? `（${c.option.fareNote}）` : ""}`;
      const maybe = !c.uncertainSaving ? "" : unpricedLeg ? "，無法確定是否涵蓋" : `，無法確定是否涵蓋（可能再省 ${sym}${amountText(c.uncertainSaving)}）`;
      return `${label}：${how}，${c.option.minutes} 分鐘${slower}，${paid}${maybe}`;
    });
    const total = ev.legChoices.reduce((s, c) => s + c.cost, 0);
    const legFlags: DataFlag[] = [];
    if (ev.legChoices.some(c => !c.option)) legFlags.push("ROUTE_UNAVAILABLE");
    // 估算走法（v3.29）：涵蓋照規則算，所以不擋最划算（同 COVERAGE_UNCERTAIN 只提醒），但方案與收據都要看得到
    const estimated = ev.legChoices.filter(c => c.leg.estimatedFrom === "access").length;
    if (estimated > 0) {
      legFlags.push("ROUTE_ESTIMATED");
      flags.push("ROUTE_ESTIMATED");
    }
    if (ev.unmatchedOperators.size > 0 && ev.legChoices.some(c => !c.coveredBy)) legFlags.push("NAME_UNMATCHED");
    // 不確定的路段（v3.3，決定 26、28）：已保守算成自付，所以不影響最划算資格，只另列「可能再省」
    const uncertainNotes = [...new Set(ev.legChoices.flatMap(c => c.uncertainNotes ?? []))];
    if (uncertainSavings > 0) {
      legFlags.push("COVERAGE_UNCERTAIN");
      flags.push("COVERAGE_UNCERTAIN");
      warnings.push(`有 ${ev.legChoices.filter(c => c.uncertainSaving).length} 段交通無法確定是否涵蓋，已先算成自付。如果其實有涵蓋，可能再省${ev.legChoices.some(c => c.uncertainSaving && isUnpriced(c, ctx)) ? "車票錢" : ` ${sym}${amountText(uncertainSavings)}`}，出發前請向業者確認`);
    }
    const scopeNotes = uncertainNotes;
    components.push({
      type: "transport",
      name: `交通路段（${ev.legChoices.length} 段）`,
      qty: 1,
      subtotal: total,
      notes: total === 0 ? "全部由通票涵蓋" : undefined,
      details: [
        ...lines,
        ...(legFlags.includes("NAME_UNMATCHED") ? [`對不上條款的業者：${[...ev.unmatchedOperators].join("、")}`] : []),
        ...scopeNotes,
      ],
      flags: legFlags,
    });
  }

  // 交通封頂（v3.27，決定 63）：已經從總價扣掉，這裡列出每次折回多少
  const capTotal = ev.fareCap.rebates.reduce((s, r) => s + r.amount, 0);
  if (capTotal > 0) {
    components.push({
      type: "transport",
      name: "交通封頂折回",
      qty: 1,
      subtotal: -capTotal,
      notes: "刷感應卡自動封頂，超過上限的車錢不扣",
      details: ev.fareCap.rebates.map(r => `${r.detail}，折回 ${sym}${amountText(r.amount)}`),
      flags: [],
    });
  }

  // 每一天的明細（UJM E、F 站）：從同一份 Evaluation 讀，不重算，所以加起來一定等於總價
  const daily = buildDaily(ev, ctx, subset);
  const windowChoices = subset.flatMap(p => {
    const w = ev.windows.get(p.pass.id);
    const all = p.allWindows ?? p.windows;
    if (!w || all.length < 2) return [];
    const valueOf = (x: Window) => windowValue(p, x, ctx);
    const chosen = { ...shownDays(w, ctx), value: valueOf(w) };
    const others = all.filter(x => x.from !== w.from).map(x => ({ ...shownDays(x, ctx), value: valueOf(x) }))
      .sort((x, y) => y.value - x.value);
    return [{ passId: p.pass.id, chosen, ...(others[0] ? { nextBest: others[0] } : {}) }];
  });

  const unpriced = ev.legChoices.filter(c => isUnpriced(c, ctx));
  const live = ev.legChoices.filter(isLiveFare);
  const okChoices = ev.legChoices.filter(c => c.option);
  const transportMinutes = okChoices.length ? okChoices.reduce((s, c) => s + c.option!.minutes, 0) : undefined;
  const fastestTransportMinutes = okChoices.length ? okChoices.reduce((s, c) => s + (c.fastestMinutes ?? 0), 0) : undefined;

  return {
    planId: a.planId,
    planName: a.planName,
    isBestValue: false,
    transportMinutes,
    fastestTransportMinutes,
    legs: ev.legChoices.map(c => {
      const leg = ctx.legIndex.get(c.leg)!;
      const option = c.option && ctx.originalLegs[leg].options.indexOf(c.option);
      // 查不到票價、又不是被通票免費涵蓋：付的錢是拿單程票價估的。查不到路線的段本來就是估的，也算
      const free = !!c.coveredBy && c.cost === (c.fee ?? 0);
      const fareUnknown = c.option ? c.option.steps.length > 0 && c.option.fare === undefined && !free : true;
      return {
        leg, paid: c.cost,
        ...(option === undefined ? {} : { option }),
        ...(c.coveredBy ? { coveredBy: c.coveredBy } : {}),
        ...(fareUnknown ? { fareUnknown: true as const } : {}),
      };
    }),
    ...(unpriced.length ? { unpriced: { legs: unpriced.map(c => ctx.legIndex.get(c.leg)!), estimated: unpriced.reduce((s, c) => s + c.cost, 0) } } : {}),
    ...(live.length ? { liveFares: { legs: live.map(c => ctx.legIndex.get(c.leg)!) } } : {}),
    currency: a.currencyCode,
    price_total: ev.cost,
    tax_included: true,
    savings: a.baselineCost - ev.cost,
    uncertainSavings: uncertainSavings > 0 ? uncertainSavings : undefined,
    passWindows: subset.flatMap(p => {
      const w = ev.windows.get(p.pass.id);
      return w ? [{ passId: p.pass.id, ...shownDays(w, ctx) }] : [];
    }),
    flags: [...new Set(flags)],
    warnings,
    components,
    daily,
    windowChoices,
  };
}

/**
 * 每段路的每種走法，單獨一張票能不能搭完（v3.37，決定 104）。
 * 沒買的票也要標：旅客改搭高鐵後通票被拿掉，還是要看得出區域車原本可以用哪張票（2026-12-30 Camilla）。
 * 那天根本用不到的票（只限週末、時段不合）不算；次數上限不看，因為那跟整趟怎麼用有關
 */
function buildLegSupport(prepared: PreparedPass[], ctx: EvalContext): LegSupport[] {
  const scratch = new Set<string>();
  const passes = prepared.filter(p => p.pass.transportCoverage);
  return ctx.legs.filter(leg => leg.status === "ok").map(leg => {
    const at = legTime(leg, ctx);
    const usable = passes.filter(p => p.windows.some(w => inWindowOf(p, w, leg.dayIndex, at, ctx)));
    return {
      leg: ctx.legIndex.get(leg)!,
      options: leg.options.map(option => {
        const out = { covered: [] as string[], discounted: [] as string[], uncertain: [] as string[] };
        if (option.steps.length === 0) return out;
        for (const p of usable) {
          const far = legReach(p.pass, leg, ctx) === "far";
          const states = option.steps.map(step => (far
            ? coversFarStep(p.pass, step, scratch, scratch, NONE_EXHAUSTED)
            : coversStepCached(p.pass, step, scratch, scratch)));
          if (states.some(x => x.state === "no")) continue;
          const cut = states.some(x => x.state === "covered" && p.pass.transportCoverage!.rules[x.rule!].discount !== undefined);
          (states.some(x => x.state === "uncertain") ? out.uncertain : cut ? out.discounted : out.covered).push(p.pass.id);
        }
        return out;
      }),
    };
  });
}

/** 每一天的明細：景點門票、搭一趟車（合在一起）、查好的路段 */
function buildDaily(ev: Evaluation, ctx: EvalContext, subset: PreparedPass[]): ComparisonResult["daily"] {
  const name = (id?: string) => (id ? subset.find(p => p.pass.id === id)?.pass.id : undefined);
  const days = new Map<number, ComparisonResult["daily"][number]["lines"]>();
  const push = (d: number, l: ComparisonResult["daily"][number]["lines"][number]) => days.set(d, [...(days.get(d) ?? []), l]);
  for (const v of ctx.visits) {
    const by = ev.coveredBy.get(v.instanceId);
    const unc = ev.uncoveredNotes.get(v.instanceId);
    push(v.dayIndex, {
      kind: "ticket", name: v.attraction.name.replace(/\s*\(.*\)$/, ""), single: v.ticket.price,
      paid: by ? ev.discountedPaid.get(v.instanceId) ?? 0 : v.ticket.price,
      ...(by ? { coveredBy: name(by) } : {}), ...(unc ? { note: unc.note } : {}),
    });
  }
  for (const d of ctx.days) {
    if (!d.rides) continue;
    const fare = d.fare ?? ctx.fare;
    const by = ev.ridesCoveredBy.get(d.dayIndex);
    push(d.dayIndex, { kind: "rides", name: `${d.rides} 趟車`, single: d.rides * fare, paid: by ? 0 : d.rides * fare, ...(by ? { coveredBy: by } : {}) });
  }
  for (const c of ev.legChoices) {
    // 單買要多少：這段走法的票價；查不到就是估算的一趟
    const single = c.option ? (c.option.steps.length ? fareOf(c.leg, c.option, ctx) : 0) : ctx.fare;
    push(c.leg.dayIndex, {
      kind: "leg", name: `${c.leg.fromName}→${c.leg.toName}`, single: Math.max(single, c.cost), paid: c.cost,
      ...(c.coveredBy ? { coveredBy: c.coveredBy.join("、") } : {}),
      ...(noFareFound(c, ctx) ? { unpriced: true as const } : {}),
    });
  }
  // 封頂折回（v3.27）：記成負的一行，每天加起來才會等於總價
  for (const r of ev.fareCap.rebates) {
    push(r.dayIndex, { kind: "fare_cap", name: r.capName, single: 0, paid: -r.amount, note: r.detail });
  }
  return [...days.entries()].sort((a, b) => a[0] - b[0]).map(([dayIndex, lines]) => ({ dayIndex, lines }));
}

/** 一張通票放在某個區間能涵蓋多少錢（景點＋搭一趟車）。只用來說明「為什麼用在這幾天」 */
function windowValue(p: PreparedPass, w: Window, ctx: EvalContext): number {
  let v = 0;
  // 額度、每處限一次、選項裡選一、金額上限都要照主計算一樣扣（2026-12-16 Camilla 說修）：
  // 以前每個涵蓋到的景點都加，Pick 3 這種任選 3 個的票說明會寫「涵蓋 ₩147,000」，實際只用得到 3 個（₩131,000），
  // 挑區間時也可能挑錯。跟 evaluate 一樣從單買最貴的開始用，只看這張票自己
  const quotaLeft = new Map(p.quota);
  const slotUsed = new Set<string>();
  const usedOnce = new Set<string>();
  let valueLeft = p.pass.valueCap?.amount ?? Infinity;
  const ordered = [...ctx.visits].sort((a, b) => b.ticket.price - a.ticket.price);
  for (const visit of ordered) {
    if (!dayIn(w, visit.dayIndex) || p.usable.get(visit.dayIndex) === false || !inTime(w, visit.at) || !inHoursOfUse(p.pass, visit.at, ctx)) continue;
    const d = p.decide(visit);
    if (d.kind === "none") continue;
    const once = `${visit.attraction.id}`;
    if (d.onceOnly && usedOnce.has(once)) continue;
    const g = d.group ?? "";
    const sk = d.kind === "quota" && d.slot !== undefined ? `${g}:${d.slot}` : undefined;
    if (sk && slotUsed.has(sk)) continue;
    if (d.kind === "quota" && (quotaLeft.get(g) ?? 0) <= 0) continue;
    const capCost = Math.max(d.capPrice ?? 0, visit.ticket.price);
    if (p.pass.valueCap && capCost > valueLeft) continue;
    if (d.onceOnly) usedOnce.add(once);
    if (sk) slotUsed.add(sk);
    if (d.kind === "quota") quotaLeft.set(g, (quotaLeft.get(g) ?? 0) - 1);
    if (p.pass.valueCap) valueLeft -= capCost;
    // 折扣只算省下的部分（v3.22，決定 58）
    v += d.kind === "discount" ? visit.ticket.price - discountedPrice(visit.ticket.price, d.discount!) : visit.ticket.price;
  }
  if (p.pass.transportCoverage) {
    for (const d of ctx.days) {
      if (!dayIn(w, d.dayIndex) || !d.rides || !inTime(w, d.span) || !inHoursOfUse(p.pass, d.span, ctx)) continue;
      if (p.pass.applicableArea && d.cityName && !p.pass.applicableArea.cities.includes(d.cityName)) continue;
      v += d.rides * (d.fare ?? ctx.fare);
    }
  }
  return v;
}

/**
 * 票券用不上的提示（PRD「票券用不上的時候要提示，但不自動改行程」）。
 * 不做重排搜尋：假設這張票蓋得住整趟，算出「如果排得進去」的金額；
 * 比現在最划算的方案還便宜，就說差在哪、能省多少。
 */
function buildHints(
  prepared: PreparedPass[],
  ctx: EvalContext,
  bestTotal: number,
  dayIndices: number[],
  sym: string
): Hint[] {
  const hints: Hint[] = [];
  if (dayIndices.length === 0) return hints;
  const allDays: Window = { from: dayIndices[0], to: dayIndices[dayIndices.length - 1] };

  for (const p of prepared) {
    if (p.length === null || p.length >= allDays.to - allDays.from + 1) continue;
    // 彈性天數票本來就能跳著用，「排進連續幾天」的提示不適用；整趟當區間也會算得太樂觀（v3.20）
    if (p.pass.validity.type === "flexible_days") continue;
    const ideal = evaluate([p], new Map([[p.pass.id, allDays]]), ctx);
    const actual = bestEvaluation([p], ctx);
    if (!actual || ideal.cost >= actual.cost || ideal.cost >= bestTotal) continue;

    const coveredDays = [
      ...ctx.visits.filter(v => ideal.coveredBy.get(v.instanceId) === p.pass.id).map(v => v.dayIndex),
      ...[...ideal.ridesCoveredBy.entries()].filter(([, id]) => id === p.pass.id).map(([d]) => d),
    ];
    if (coveredDays.length === 0) continue;
    const first = Math.min(...coveredDays);
    const last = Math.max(...coveredDays);
    const saving = bestTotal - ideal.cost;

    hints.push({
      passId: p.pass.id,
      potentialSavings: saving,
      message:
        `「${displayName(p.pass)}」可以用 ${p.length} 天，但它涵蓋的項目排在第 ${first} 到第 ${last} 天，跨度 ${last - first + 1} 天。` +
        `把它們排進連續 ${p.length} 天內，這張票就用得上，比現在最划算的方案再省 ${sym}${amountText(saving)}。`,
    });
  }
  return hints.sort((a, b) => b.potentialSavings - a.potentialSavings);
}

/**
 * 換匯合段寫進計算前提（決定 52）：哪些地區換過、匯率日期、1 單位等於多少。
 * 寫成大於 1 的那個方向（€1 ≈ Ft 400，不寫 Ft 1 ≈ €0.0025），比較好讀
 */
/** 「歐元」「日圓」：貨幣代碼給一般人看不懂 */
function currencyName(code: string): string {
  // Intl 叫「澳門元」，台灣旅客與 PRD 都說「澳門幣」（2026-12-09 澳門地區）
  if (code === "MOP") return "澳門幣";
  try { return new Intl.DisplayNames(["zh-TW"], { type: "currency" }).of(code) ?? code; } catch { return code; }
}

function fxNote(data: SearchResults): Assumption[] {
  const fx = data.meta.fx;
  const out: Assumption[] = [];
  if (fx) {
    const rates = Object.entries(fx.rates).map(([c, r]) => {
      const round = (n: number) => Number(n.toPrecision(4));
      return r >= 1 ? `${formatMoney(1, c)} ≈ ${formatMoney(round(r), fx.currency)}` : `${formatMoney(1, fx.currency)} ≈ ${formatMoney(round(1 / r), c)}`;
    });
    // 換的是地區（v3.17）還是單張通票（v3.25，決定 61：例「Klook Pass 澳門」標港幣），兩種都可能有
    const what = [...fx.regions.map(r => `${r}的金額`), ...(fx.passes ?? []).map(n => `${n}的價格`)].join("、");
    out.push({
      key: "fx_converted",
      label: "換匯",
      value: `${what}用${fx.source} ${fx.date.slice(5).replace("-", "/")} 匯率換成${currencyName(fx.currency)}才比（${rates.join("、")}），實際依刷卡匯率；兩個方案差不到 ${FX_TIE_RATIO * 100}% 不分高下`,
    });
  }
  // 別的貨幣標價、查不到匯率的通票先不比（v3.25）：照原數字算會太樂觀，使用者要知道少了哪張
  const skipped = data.meta.fxSkippedPasses ?? [];
  if (skipped.length) {
    out.push({
      key: "fx_skipped_passes",
      label: "換匯",
      value: `${skipped.join("、")}不是用${currencyName(data.locationInfo.currencyCode)}標價，今天的匯率還沒抓到，先不比`,
    });
  }
  return out;
}

/**
 * 估算走法的計算前提（v3.29，決定 65）：NAVITIME 額度用完或一直太忙（規則 6.2、6.17），改用景點的到達路線拼的段。
 * 規則 3：算了但算不準的，要讓使用者看得到是哪幾段、哪裡不準
 */
function estimatedLegNotes(legs: LegInput[]): Assumption[] {
  const est = legs.filter(l => l.estimatedFrom === "access");
  if (est.length === 0) return [];
  const names = est.map(l => `第 ${l.dayIndex} 天 ${l.fromName}→${l.toName}`);
  return [{
    key: "route_estimated",
    label: "交通估算",
    value: `路線查詢（NAVITIME）額度用完或太忙，這 ${est.length} 段以景點官網寫的到達路線估算：${names.join("、")}。` +
      "通票涵蓋照估算的路線判斷；轉車、時間與票價不準，票價以單程估算",
  }];
}

function buildAssumptions(
  data: SearchResults,
  startDate: string | undefined,
  prepared: PreparedPass[],
  results: ComparisonResult[],
  blocked: { pass: Pass; issues: GuardIssue[] }[] = [],
  days: CompareRequest["itinerary"]["days"] = []
): Assumption[] {
  const sym = data.locationInfo.currencySymbol;
  // 「搭 N 趟」只有算術驗收題會帶進來（決定 44）；使用者的行程只會有路段，單程票價是查不到路線時的估算
  const hasRides = days.some(d => d.items.some(i => i.type === "transport"));
  const list: Assumption[] = [
    {
      key: "single_ride_fare",
      label: "交通",
      value: hasRides
        ? `以趟數估算，每趟 ${sym}${amountText(data.singleRideFare)}。含交通的通票在使用的那幾天，假設每一趟都在它的範圍內`
        : `交通照路段算；查不到路線、或還在查的路段，以單程 ${sym}${amountText(data.singleRideFare)} 估算`,
    },
    {
      key: "hours_to_days",
      label: "小時制通票",
      value: `照推算的時刻算：每天出發時間沒填是 09:00，${STAY_RULE_TEXT}，每段車程先估 30 分鐘。開卡可以在一天中間（例如下午到才開），開卡後到第 N−2 小時前到的景點、出發的車段才算涵蓋，留 2 小時誤差`,
    },
    {
      key: "ticket_option",
      label: "同一景點的票種",
      value: "加入行程時自動選最便宜的票種。通票涵蓋的票種只要不比它便宜，就當作涵蓋（以價格推斷「不比較差」）",
    },
    {
      key: "one_each",
      label: "通票張數",
      value: `每種通票最多買一張，一個方案最多組合 ${MAX_PASSES_PER_PLAN} 張`,
    },
    {
      key: "conditions",
      label: "有條件的涵蓋與折扣",
      value: "限時段免費、只打折的項目，一律以原價計入並在收據上標示，不會算出過度樂觀的金額",
    },
    {
      key: "custom_items",
      label: "自己輸入的項目",
      value: "以原價計入，不判斷通票涵不涵蓋，因為我們不知道那是什麼",
    },
    { key: "tax", label: "稅金", value: "所有金額視為含稅" },
    ...fxNote(data),
  ];

  // 彈性天數、金額上限（v3.20，決定 55、56）：有這種票才寫，讓使用者知道是怎麼挑、怎麼扣的
  if (prepared.some(p => p.pass.validity.type === "flexible_days")) {
    list.push({
      key: "flexible_days",
      label: "幾天內任選幾天的通票",
      value: "一天以日曆日算（不是 24 小時），第一次使用那天一定算第 1 天；其他日子挑這張票能省最多的幾天，只看這張票自己，沒有跟其他通票一起挑",
    });
  }
  // 訂位費（v3.34，決定 73）：靠路線名稱辨認車種，路線資料沒寫車種的段沒加，可能算少，要讓使用者看得到（規則 3）
  if (prepared.some(p => p.pass.transportCoverage?.exclusions.some(e => e.fee !== undefined))) {
    list.push({
      key: "reservation_fee",
      label: "高鐵訂位費",
      value: "必須訂位的列車（例：TGV、Frecciarossa）靠路線名稱辨認，用通票搭要另付條款寫的訂位費（寫範圍的照上限算）；路線資料沒寫車種的那段沒加訂位費，實際可能多付",
    });
  }
  if (prepared.some(p => p.pass.valueCap)) {
    list.push({
      key: "value_cap",
      label: "有金額上限的通票",
      value: "用掉的景點照單買價從最貴的開始扣，扣到不夠的景點自己付。業者有寫自己的定價就用比較高的那個扣；沒寫就用本站單買價，實際可用額度可能較少",
    });
  }

  // 沒有住宿也沒選起訖點的天（決定 44）：路段只有景點之間，往返飯店兩段沒算。
  // 每個方案都少算一樣的段，不影響排名，所以不加旗標（比照決定 39a、43）；少算交通只會讓通票看起來比較不划算，是保守的方向
  const sortedDays = [...days].sort((a, b) => a.dayIndex - b.dayIndex);
  const nightOf = effectiveLodging(sortedDays);
  const noLodgingDays = sortedDays.filter((d, i) =>
    !nightOf.get(d.dayIndex) && !(i > 0 && nightOf.get(sortedDays[i - 1].dayIndex)) && !d.startFrom && !d.endAt &&
    d.items.some(it => it.type === "ticket" || (it.type === "place" && it.reason !== "other_region"))
  ).map(d => d.dayIndex);
  if (noLodgingDays.length) {
    list.push({
      key: "no_lodging_legs",
      label: "沒有住宿的日子",
      value: `第 ${noLodgingDays.join("、")} 天沒有住宿，往返飯店的交通沒算，只算景點之間的路段（只排一個景點的那天就沒有交通）。填了住宿會自動補上`,
    });
  }

  // 自駕的日子（決定 51）：刻意不算的要讓使用者看得到。租車費每個方案都一樣，不影響哪個最划算
  const driveDays = days.filter(d => d.drive).map(d => d.dayIndex).sort((a, b) => a - b);
  if (driveDays.length) {
    list.push({
      key: "drive_days",
      label: "自駕的日子",
      value: `第 ${driveDays.join("、")} 天有開車：開車的路段不查大眾運輸、不算車資，也不算通票涵蓋。租車費、油錢、過路費沒算進比價（每個方案都一樣要付，不影響哪個最划算；自己加成自訂項目就照價算）`,
    });
  }

  // 住宿只填了區域（v3.8 決定 42）：不改算法，但要讓使用者看得到交通時間是估算
  const areaNights = days.filter(d => d.lodging?.kind === "area").map(d => d.lodging!.name);
  if (areaNights.length) {
    list.push({
      key: "lodging_area",
      label: "住宿是區域",
      value: `住宿只填了區域（${[...new Set(areaNights)].join("、")}），起訖點以區域中心估算，交通時間可能不準。選一個車站或飯店會比較準`,
    });
  }

  // 起訖點在國外、兩天之間沒算的段、起訖點是區域（v3.9 決定 43）：刻意不算的要讓使用者看得到
  list.push(...endpointNotes(days, data));

  if (results.some(r => r.components.some(c => c.name.startsWith("交通路段")))) {
    list.push({
      key: "legs",
      label: "交通路段",
      value: "路段由住宿（或選的起訖點）與景點順序自動產生，查最多 3 種走法（日本用 NAVITIME，其他地區用 Google Routes API），每個方案各挑自付最少的。一種走法只要有一段沒被涵蓋，就付整趟的票價；沒有票價資料時以單程估算；30 公里以上的路段改搭查得到票價的車，都查不到時車票不算進總價，另外註明",
    });
    list.push({
      key: "coverage_scope",
      label: "通票的交通範圍",
      value: "逐段比對交通方式、業者，以及條款寫的路線或車站。只限指定區間、特定區域的票，上下車站都要在條款的車站清單裡。判斷不了的段（查不到上下車站、條款只說「依路線圖」、條款沒寫清楚、官方來源說法不一致）算「不確定」：排名時先算成自付，收據另列「可能再省」，請出發前向業者確認",
    });
    list.push({
      key: "departure",
      label: "出發時間",
      value: "每天用你設定的出發時間（預設 9:00）查班表",
    });
  }
  if (prepared.some(p => p.quota.size > 0)) {
    list.push({
      key: "quota",
      label: "任選 N 個的通票",
      value: "額度用在單買最貴的幾個景點。同一個方案有兩張這種票時，不幫你最佳化怎麼分配",
    });
  }
  // 設施有休館、限期日期的（v3.28）也要日期才算得出來
  const hasClosureDates = (p: PreparedPass) => p.pass.coverage.some(c => c.conditions.some(k => k.kind === "unavailable_dates"));
  if (!startDate && prepared.some(p => p.pass.usableOn || p.pass.validity.type === "date_range" || ("lastDate" in p.pass.validity && p.pass.validity.lastDate) || hasClosureDates(p))) {
    list.push({
      key: "no_start_date",
      label: "出發日期",
      // 2026-12-12 程式審查 中4（Camilla 選甲）：只有「整張票限定日子」會讓方案不列最划算；
      // 設施的休館日期只影響那個設施（休得短先算進去、休得久照原價，規則 4.25），方案照樣能當最划算。以前這句把兩件事寫成一樣，跟實際算法對不上
      value: "沒有填，所以只限特定日子使用的票無法確認能不能用，含這種票的方案不列為最划算；有最晚使用日的票，先當作在期限內出發（已過期的不算）；設施一年休不到 30 天的，先當作去得了並提醒休哪幾天，休更久的先以原價計；填了日期才照實際日子算",
    });
  }
  // 有時段、換日時間、「幾點前入場」的票（v3.31，決定 67）：寫出時刻怎麼來的，使用者才知道晚出門結果會變
  const hasTimed = (p: PreparedPass) => !!p.pass.hoursOfUse?.length || p.pass.coverage.some(c => c.conditions.some(k => k.kind === "time_window"));
  if (prepared.some(hasTimed)) {
    list.push({
      key: "hours_of_use",
      label: "有時段的通票",
      value: `照推算的時刻算：景點看幾點到、車看幾點上車（每天出發時間沒填是 09:00，${STAY_RULE_TEXT}，車程先估 30 分鐘）。時段結束前 ${TIME_WINDOW_BUFFER_MINUTES} 分鐘以後才到的不算，留誤差。實際出門比較晚，結果會不同`
        + (prepared.some(p => p.pass.hoursOfUse?.some(h => h.weekdays))
          ? "。平日和週末時段不同的票，沒有出發日期時，照比較嚴的時段算；有日期時只看星期幾，平日剛好是國定假日也照平日的時段算" : ""),
    });
  }
  if (prepared.some(p => p.pass.usableOn?.holidays)) {
    list.push({
      key: "holidays",
      label: "國定假日",
      value: "還沒有假日曆。平日剛好是國定假日時，限週末假日的票會被當作不能用",
    });
  }
  if (results.some(r => r.components.some(c => c.flags.includes("NAME_UNMATCHED")))) {
    list.push({
      key: "name_unmatched",
      label: "名稱對不上",
      value: "條款上的設施名稱跟景點名稱不完全一樣時，我們不猜，以原價計入並標示，請點來源確認",
    });
  }
  if (blocked.length) {
    list.push({
      key: "data_guard_blocked",
      label: "沒拿來比價的通票",
      value: blocked.map(b => `「${displayName(b.pass)}」${b.issues.filter(i => i.level === "block").map(i => i.reason).join("；")}`).join("。") + "。資料有明顯錯誤，修好之前不列入比價",
    });
  }
  return list;
}

// ==========================================
// 文字
// ==========================================

function displayName(pass: Pass): string {
  return pass.groupName ? `${pass.groupName}　${pass.name}` : pass.name;
}

function describeValidity(pass: Pass): string {
  const v = pass.validity;
  const base =
    (v.type === "continuous_hours" ? `啟用後 ${v.hours} 小時內`
    : v.type === "consecutive_days" ? `啟用後連續 ${v.days} 天`
    : v.type === "calendar_days" ? `${v.days} 個日曆日`
    : v.type === "flexible_days" ? `第一次使用起 ${v.withinDays} 天內任選 ${v.days} 天（日曆日）`
    : `${v.start} 至 ${v.end}`)
    // 最晚日期（決定 49）跟效期一起寫，使用者才知道為什麼後面幾天沒算
    + (v.type !== "date_range" && v.lastDate ? `，最晚到 ${v.lastDate}` : "");
  const u = pass.usableOn;
  // 時段、換日時間（v3.31，決定 67）跟效期一起寫：使用者才知道為什麼早上那班車沒算
  const extra = [pass.hoursOfUse?.length ? describeHours(pass) : "", pass.dayBoundary && v.type !== "continuous_hours" ? `每天 ${pass.dayBoundary} 換日` : ""]
    .filter(Boolean).map(t => `，${t}`).join("");
  if (!u) return base + extra;
  const names = ["日", "一", "二", "三", "四", "五", "六"];
  const parts = [
    u.weekdays?.length ? `週${u.weekdays.map(d => names[d]).join("、")}` : "",
    u.holidays ? "國定假日" : "",
    ...(u.extraDateRanges ?? []).map(r => `${r.start}～${r.end}`),
  ].filter(Boolean);
  return `${base}，限${parts.join("、")}使用${extra}`;
}

/**
 * 可用時段的文字（v3.31，決定 67）。例「限 9:00～16:00 上車或入場」「平日 9:00 起、週六日全天可用」。
 * until 不填寫「到換日」：Bayern-Ticket 平日 9:00 到隔天 3:00
 */
function describeHours(pass: Pass): string {
  const list = pass.hoursOfUse ?? [];
  const names = ["日", "一", "二", "三", "四", "五", "六"];
  const end = pass.dayBoundary && pass.dayBoundary !== "00:00" ? `隔天 ${pass.dayBoundary}` : "午夜";
  const one = (h: (typeof list)[number]) =>
    !h.from && !h.until ? "全天可用"
    : h.from && h.until ? `${h.from}～${h.until}`
    : h.from ? `${h.from} 起（到${end}）`
    : `${h.until} 前`;
  if (list.length === 1 && !list[0].weekdays) return `限 ${one(list[0])} 上車或入場`;
  return "時段：" + list.map(h => `${h.weekdays ? `週${h.weekdays.map(d => names[d]).join("")}` : "其他日子"} ${one(h)}`).join("、");
}

/**
 * 購買須知的文字與提醒標籤。
 * 標籤只看固定選項（v3.4，決定 36）：note、eligibility.other 這類文字照樣列出，但不上標籤，
 * 因為標籤會影響使用者買不買，要每次結果一樣。
 */
function describePurchase(n?: PurchaseNotes, channels?: PurchaseChannel[], sources?: Source[]): { lines: string[]; warnings: string[]; notes: PurchaseNoteLine[]; quotes: PurchaseQuote[] } {
  const notes: PurchaseNoteLine[] = [];
  const warnings: string[] = [];
  // 原文（UJM G 站，2026-11-26 Camilla 選甲）：evidence 的 sourceId 換成來源名稱與網址，畫面才能附連結
  const toQuotes = (ev?: Evidence[]): PurchaseQuote[] => (ev ?? []).map(e => {
    const src = sources?.find(x => x.id === e.sourceId);
    return { text: e.quote, ...(src ? { sourceName: src.name, sourceUrl: src.url } : {}) };
  });
  const add = (text: string, ev?: Evidence[]) => notes.push({ text, quotes: toQuotes(ev) });

  if (n?.eligibility === "foreign_passport_only") {
    add("購買須知：限持非日本護照的旅客");
    warnings.push("限外國護照");
  } else if (n?.eligibility && typeof n.eligibility === "object") {
    add(`購買須知：${n.eligibility.other}`);
  }
  if (n?.paymentMethods?.length) {
    const label = { cash: "現金", credit_card: "信用卡", ic_card: "IC 卡", mobile_pay: "行動支付" } as const;
    add(`付款方式：${n.paymentMethods.map(m => label[m]).join("、")}`);
    // 只有一種付款方式就算限制，例如ドニチカ只收現金、大阪周遊卡只能刷卡。
    if (n.paymentMethods.length === 1) {
      const only = { cash: "只收現金", credit_card: "只能刷卡", ic_card: "只收 IC 卡", mobile_pay: "只收行動支付" } as const;
      warnings.push(only[n.paymentMethods[0]]);
    }
  }
  if (n?.cardRestriction) {
    const sure = (n.cardRestriction.certainty ?? "stated") === "stated";
    add(`付款限制：${sure ? "" : "可能"}只收當地發行的卡${n.cardRestriction.note ? `（${n.cardRestriction.note}）` : ""}`, n.cardRestriction.evidence);
    warnings.push(sure ? "只收當地發行的卡" : "可能只收當地發行的卡");
  }
  if (n?.activationDeadline?.monthsAfterPurchase) {
    add(`購買後 ${n.activationDeadline.monthsAfterPurchase} 個月內要開始使用`);
  }
  if (n?.activationDeadline?.latestStartDate) {
    add(`最晚 ${n.activationDeadline.latestStartDate} 前開始使用`);
  }
  if (n?.refund) {
    const label = { refundable: "可以退票", not_after_activation: "開通後不能退", non_refundable: "不能退票" } as const;
    add(`退票：${label[n.refund.kind]}${n.refund.note ? `（${n.refund.note}）` : ""}`, n.refund.evidence);
    // 開通後不能退幾乎每張票都是，標了等於沒標
    if (n.refund.kind === "non_refundable") warnings.push("不能退");
  }
  if (n?.note) add(`購買須知：${n.note}`);

  // 取得方式：每個管道都要換票才上標籤。只有部分管道要換，使用者可以選別的管道避開；
  // 但有裝置限制的管道不算可以避開（決定 38）。全部都有限制時才全部一起看
  const all = (channels ?? []).filter(c => c.kind !== "official_info");
  const open = all.filter(c => !c.deviceRestriction);
  const real = open.length ? open : all;
  if (real.length && real.every(c => c.obtain === "exchange_required")) warnings.push("要到窗口換票");
  if (real.length && real.every(c => c.obtain === "card_then_charge")) warnings.push("要先買實體卡");

  // 購買須知整體的原文（付款方式、其他須知等共用的依據）；已經附在個別須知下的不重複
  const shown = new Set(notes.flatMap(x => x.quotes.map(q => q.text)));
  const quotes = toQuotes(n?.evidence).filter(q => !shown.has(q.text));
  return { lines: notes.map(x => x.text), warnings, notes, quotes };
}

/** 折扣與優惠的寫法（v3.3）。percent 是「折掉幾 %」，30 → 7 折 */
function describeOffer(o: Perk["offer"]): string {
  if (o.kind === "percent") {
    const zhe = (100 - o.value) / 10;
    return `${Number.isInteger(zhe) ? zhe : zhe.toFixed(1)} 折優惠`;
  }
  if (o.kind === "amount") return `折抵 ${o.value.toLocaleString()} 的優惠`;
  return `「${o.text}」的優惠`;
}

/** 涵蓋的打折怎麼寫（v3.22）：percent 50 → 打 5 折 */
function describeDiscount(d: Discount): string {
  if (d.kind === "amount") return `折抵 ${d.value.toLocaleString()}`;
  const zhe = (100 - d.value) / 10;
  return `打 ${Number.isInteger(zhe) ? zhe : zhe.toFixed(1)} 折`;
}

function describePerks(pass: Pass): string[] {
  return (pass.perks ?? []).map(k =>
    `折扣與優惠（不計入比價）：${k.nameInTerms} ${describeOffer(k.offer)}${k.note ? `（${k.note}）` : ""}`
  );
}

// ==========================================
// 小工具
// ==========================================

/**
 * 小時票不是一早開卡時，寫出推算的開卡時刻（v3.15，決定 50）：使用者要知道那天下午才開，
 * 不然一早就用掉，後面算好的涵蓋就不成立
 */
function startClock(w: Window, ctx: EvalContext, hours?: number): string {
  if (w.startAt === undefined) return "";
  const day = ctx.days.find(d => d.dayIndex === w.from);
  // 一早開卡、而且用的天數跟整天算一樣（24 小時用 1 天、48 小時用 2 天）就不用特別寫；
  // 跨夜（24 小時用到隔天）一定要寫，不然使用者會一早就開
  const crossesNight = hours !== undefined && w.to - w.from + 1 > Math.ceil(hours / 24);
  if (day && day.span[0] === w.startAt && !crossesNight) return "";
  return `（第 ${w.from} 天約 ${minutesToHhmm(w.startAt)} 開始用）`;
}

/** 彈性天數票挑中的日子（v3.20），例「第 1、3、4 天」 */
function dayList(days: number[]): string {
  return `第 ${days.join("、")} 天`;
}

function dayRange(from: number, to: number): string {
  return from === to ? `第 ${from} 天` : `第 ${from}–${to} 天`;
}

/**
 * 畫面上寫「第幾天到第幾天」用的範圍。
 * 14 天內任選 N 天（v3.20）的視窗長 14 天，但只用在挑到的那幾天；寫成整個視窗的話，
 * 一天的行程會顯示「第 1～3 天的…」（2026-12-09 香港瀏覽器檢查發現），所以改寫挑到的第一天到最後一天
 */
function shownDays(w: Window, ctx: EvalContext): { fromDay: number; toDay: number } {
  if (w.days?.length) return { fromDay: Math.min(...w.days), toDay: Math.max(...w.days) };
  return { fromDay: w.from, toDay: Math.min(w.to, lastDay(ctx)) };
}

function lastDay(ctx: EvalContext): number {
  return ctx.days[ctx.days.length - 1]?.dayIndex ?? 1;
}

function combinations<T>(items: T[], maxSize: number): T[][] {
  const out: T[][] = [];
  const walk = (start: number, current: T[]) => {
    if (current.length > 0) out.push([...current]);
    if (current.length === maxSize) return;
    for (let i = start; i < items.length; i++) {
      current.push(items[i]);
      walk(i + 1, current);
      current.pop();
    }
  };
  walk(0, []);
  return out;
}

/** 每張票要試哪些使用區間（照 subset 的順序）。組合裡只有它一張有額度、上限時，用拿掉多餘區間的那份（slimWindows） */
function windowsOf(subset: PreparedPass[]): Window[][] {
  const limited = subset.filter(hasLimits);
  const onlyLimited = limited.length === 1 ? limited[0] : undefined;
  return subset.map(p => (onlyLimited === p && p.soloWindows) || p.windows);
}

function subsetKey(subset: PreparedPass[]): string {
  return subset.map(p => p.pass.id).sort().join("+");
}

function parseDate(ymd: string): Date {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function addDays(date: Date, n: number): Date {
  return new Date(date.getTime() + n * 86400000);
}

function toYMD(date: Date): string {
  return date.toISOString().slice(0, 10);
}

