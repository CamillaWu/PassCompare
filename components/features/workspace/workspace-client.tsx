"use client";

import { freeTicketItems, plainName, ticketKey, ticketNameOf } from "@/lib/itinerary/shared-ticket";
import { useState, useEffect, useMemo, useCallback, useRef, useSyncExternalStore } from "react";
import { SearchResults, CompareResponse, CONTRACT_VERSION, ItineraryDay, type CompareRequest, type ItineraryItem, type LegInput, type Lodging, type ResidencyZone } from "@/lib/types/schema";
import { pickGoals, totalText, viewedPlan, type PlanView } from "@/lib/recommend/goals";
import { applyPicks, buildLegViews, legKeys, optionKey } from "@/lib/recommend/leg-view";
import type { LegViewShown } from "@/components/features/legs/leg-choice";
import { TripMenu } from "./trip-menu";
import { bestPlan, compareCheapest, comparePlans } from "@/lib/algorithm/pricing-engine";
import type { CompareDone, CompareJob } from "@/lib/algorithm/compare-worker";
import { aiNoteOf, ResourceCard, stripAiNote, type ResourceData } from "@/components/features/discovery/resource-card";
import { PassSeriesCard } from "@/components/features/discovery/pass-series-card";
import { groupPassSeries } from "@/lib/recommend/pass-series";
import { type CustomMoney, ItineraryBoard, UnpricedNote, type ItemActions, type TicketInfo } from "@/components/features/itinerary/itinerary-board";
import { PasteSummaryBar, type PasteNote } from "@/components/features/itinerary/paste-summary";
import { Button } from "@/components/ui/button";
import { Loader2, AlertTriangle, Info, Search as SearchIcon, CalendarDays, Receipt, ChevronRight, ChevronDown, GripVertical, Home, Plus, Share2, X } from "lucide-react";
import Link from "next/link";
import { PlaceSearch, type PickedPlace } from "@/components/features/home/place-search";
import { coldNote, coldResultText, coldTabLabel, inQueue, limitNote } from "@/lib/background/labels";
import type { RegionStatus } from "@/lib/background/queue";
import { BG_REGISTRY, bgKey, isRegistered, registerColdPack, resolveColdDays, resolveColdItems } from "@/lib/background/packs";
import type { PickedLodging } from "@/components/features/itinerary/lodging-search";
import { PopularPlaces } from "@/components/features/discovery/popular-places";
import { findRegion, placeToItem, REGIONS, REGION_RADIUS_KM } from "@/lib/regions";
import { attractionLink, googleMapsSearchUrl, servingAttraction, servingHint } from "@/lib/places/same-place";
import { dropLatinParen } from "@/lib/recommend/display-names";
import { passPicks, tripAnchors } from "@/lib/recommend/pass-picks";
import { buildSegments, hasRegionData, itemRegion, missingRegions, regionData, segmentDayLabel, setRegionData, setTicketIndex } from "@/lib/multi-region";
import { loadRegions } from "@/lib/region-loader";
import type { FxRates } from "@/lib/fx";
import { TripTotal } from "@/components/features/comparison/trip-total";
import { blockedPasses, passRides } from "@/lib/recommend/pass-rides";
import { FullCompare, GoalResults } from "@/components/features/comparison/goal-results";
import { PriceChangeBanner } from "@/components/features/comparison/price-change-banner";
import { coldTabs, currentPrices, dayRangeText, deleteTrip, dropExpiredCoords, getTrip, missingCoords, nextCoordsSince, priceChanges, saveTrip, type TripSnapshot } from "@/lib/saved-trips";
import { swapNoteLines, swapRetired, type SwapNote } from "@/lib/itinerary/retired-tickets";
import { stayLookup } from "@/lib/itinerary/stay";
import { encodeShare } from "@/lib/share";
import { formatTwd, toTwd } from "@/lib/fx";
import { demoNotice } from "@/lib/demo-notice";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";

interface WorkspaceClientProps {
  initialData: SearchResults;
  city: string;
  /** 首頁帶進來的地點或範例行程（UJM A 站） */
  initialDays?: ItineraryDay[];
  /** 打開瀏覽器裡存的行程（UJM H 站）。沒有就是新的一份 */
  tripId?: string;
  /** 範例行程：使用者改過一個地方才存（2026-11-26 Camilla 選甲，不然多點幾次範例就佔滿 5 份） */
  isSample?: boolean;
  /** 首頁搜尋框選到城市（2026-11-30 Camilla 選甲）：熱門景點先列離這裡最近的城市 */
  near?: { lat: number; lng: number };
  /** 打開存好的行程才有：門票 id → 地區代號，行程跨區時知道要再下載哪幾區 */
  ticketRegions?: Record<string, string>;
}

import { DndContext, DragOverlay, defaultDropAnimationSideEffects, DropAnimation, closestCorners, closestCenter, pointerWithin, MeasuringStrategy, type CollisionDetection } from "@dnd-kit/core";
import { createPortal } from "react-dom";
import { useItinerary, type NewItineraryItem } from "@/hooks/use-itinerary";
import { trackStep } from "@/lib/track-client";
import { pasteRunId, sendPasteEvent, sendPasteEventOnce } from "@/lib/paste-monitor-client";
import { dayBucket, placeBucket } from "@/lib/track-labels";
import { useWorkspaceDnd } from "@/hooks/use-workspace-dnd";
import { useLegs } from "@/hooks/use-legs";
import { nearestCity } from "@/lib/transport/legs";
import { noteDegraded } from "@/lib/degraded";
import { formatMoney } from "@/lib/money";
import { InfoTip } from "@/components/ui/info-tip";
import { FeedbackButton } from "@/components/features/feedback/feedback-button";

/** 手機版（< lg，1024px）：一次只顯示一個分頁、加入時選第幾天（2026-11-27 Camilla 同意） */
const MOBILE_QUERY = "(max-width: 1023px)";
function subscribeMobile(cb: () => void) {
  const m = window.matchMedia(MOBILE_QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}
const useIsMobile = () => useSyncExternalStore(subscribeMobile, () => window.matchMedia(MOBILE_QUERY).matches, () => false);

/** 居民身分存在瀏覽器的鍵（決定 69） */
const RESIDENCY_KEY = "passcompare:residency";

interface EngineInput {
  segments: ReturnType<typeof buildSegments>;
  legsByGroup: LegInput[][];
  startDate?: string;
  hasItems: boolean;
  unscheduled: ItineraryItem[];
  residency?: ResidencyZone;
  /** 旅客自己選的車（路段鍵 → 走法鍵） */
  picks: Record<string, string>;
}
type Segment = EngineInput["segments"][number];
interface Comparison { /** 這次比價用的出發日，沒填就沒有 */ startDate?: string; name: string; days: string; currency: string; data: SearchResults; response: CompareResponse;
  /** 這次比價用的路段（跟引擎的編號對得上），行程欄要標每種車的票價與通票 */
  legs: LegInput[];
  /** 另外三個方案還在算 */
  partial: boolean }

/** 把畫面上的行程整理成每一段要丟給引擎的輸入。跟算分開，算的那一步才能搬到背景執行緒 */
function prepareComparisons(input: EngineInput): { sg: Segment; request: CompareRequest }[] {
  const { segments, legsByGroup, startDate, hasItems, unscheduled, residency, picks } = input;
  if (!hasItems) return [];
  return segments.filter(sg => sg.days.some(d => d.items.length)).map(sg => {
    const i = segments.indexOf(sg);
    // 換匯合段（決定 52）：資料包已換成比價貨幣，那幾天的路段車資、自訂項目價格是當地貨幣，這裡照同一份匯率換
    const rate = (dayIndex: number) => sg.fx?.dayRate[dayIndex];
    const days = sg.fx ? sg.days.map(d => (rate(d.dayIndex) === undefined ? d : {
      ...d,
      items: d.items.map(it => (it.type === "custom" && it.price !== undefined ? { ...it, price: Math.round(it.price * rate(d.dayIndex)! * 100) / 100 } : it)),
    })) : sg.days;
    const legs = applyPicks(legsByGroup[i] ?? [], picks).map(l => (rate(l.dayIndex) === undefined ? l : {
      ...l,
      options: l.options.map(o => (o.fare === undefined ? o : { ...o, fare: Math.round(o.fare * rate(l.dayIndex)! * 100) / 100 })),
    }));
    return {
      sg,
      request: {
        searchResults: sg.data,
        // 還沒排的不屬於任何一段，交給第一段寫進計算前提（v3.11）
        itinerary: { days, ...(startDate ? { startDate } : {}), ...(i === 0 && unscheduled.length ? { unscheduled } : {}) },
        legs,
        userInfo: { language: "zh-TW" },
        // 沒填出發日時，引擎拿今天（旅遊地的日期）排除已過期的票（規則 4.26）
        today: new Date(Date.now() + (sg.data.locationInfo.utcOffsetMinutes ?? 540) * 60000).toISOString().slice(0, 10),
        ...(residency ? { residency } : {}),
      },
    };
  });
}

/** 一段路有哪些走法。路線重查後走法變了，上一次的「換車」選項就不能沿用 */
const optionsKey = (v: Pick<LegViewShown, "options">) => v.options.map(o => `${o.label}/${o.minutes}`).join("|");

/**
 * 引擎算出來的結果包成畫面要的樣子。沒給 outputs 就當場算（第一次打開頁面、背景執行緒不能用時）。
 * partial：只有主結果，最省時間、折衷、你選的之後再補
 */
function finishComparisons(prepared: ReturnType<typeof prepareComparisons>, partial: boolean, outputs?: CompareDone["outputs"]): Comparison[] {
  return prepared.map(({ sg, request }, k) => {
    const { results, assumptions, hints, alternatives, legSupport } = outputs?.[k] ?? (partial ? compareCheapest : comparePlans)(request);
    return {
      name: sg.name,
      days: segmentDayLabel(sg),
      currency: sg.data.locationInfo.currencyCode,
      data: sg.data,
      legs: request.legs ?? [],
      startDate: request.itinerary.startDate,
      partial,
      response: {
        meta: {
          contract_version: CONTRACT_VERSION,
          generated_at: sg.data.meta.generated_at,
          // 沿用搜尋結果的來源數與旗標。比價不會新增來源，也不會讓假資料變真。
          source_count: sg.data.meta.source_count,
          flags: sg.data.meta.flags,
        },
        comparisonResults: results,
        assumptions,
        hints,
        alternatives,
        legSupport,
      },
    };
  });
}

export function WorkspaceClient({ initialData, city, initialDays, tripId: openTripId, isSample, near, ticketRegions }: WorkspaceClientProps) {
  // 1. State Management (Custom Hook)
  const { 
      itineraryDays, 
      setItineraryDays,
      addItem, 
      removeItem, 
      reorderItem, 
      moveItemBetweenDays,
      setLodging,
      setEndpoint,
      setStartTime,
      setDrive,
      addDay,
      removeDay,
      moveDay,
      copyItem,
      unscheduled,
      setUnscheduled,
      scheduleItem,
      removeUnscheduled,
      updateItem,
  } = useItinerary(initialDays);

  // 桌機按「加入」加到哪一天（2026-12-01 Camilla 選 1 乙）：點天數標題切換，預設第 1 天。
  // 天數刪掉之後超過範圍就退回最後一天
  const [targetDayRaw, setTargetDay] = useState(1);
  const targetDay = Math.min(targetDayRaw, itineraryDays.length);

  // ---------- 手機版 ----------
  const isMobile = useIsMobile();
  // 打開已經有地點的行程（範例、存好的、首頁帶地點進來）先看行程；空的先找地點
  const [mobileTab, setMobileTab] = useState<"find" | "plan" | "results">(() => (openTripId || initialDays?.some(d => d.items.length) ? "plan" : "find"));
  // 手機不能拖曳：點「加入」先問加到第幾天
  const [pendingAdd, setPendingAdd] = useState<NewItineraryItem | null>(null);
  const requestAdd = useCallback((item: NewItineraryItem) => {
    if (isMobile) setPendingAdd(item); else addItem(item, targetDay);
  }, [isMobile, addItem, targetDay]);
  const addLabel = isMobile ? "加入" : `加到第 ${targetDay} 天`;
  const addToDay = (dayIndex: number | "new") => {
    if (!pendingAdd) return;
    if (dayIndex === "new") {
      const next = Math.max(0, ...itineraryDays.map(d => d.dayIndex)) + 1;
      setItineraryDays(prev => [...prev, { dayIndex: next, items: [] }]);
      // 新的一天加進去之後再放項目（同一輪更新裡那天還不存在）
      setTimeout(() => addItem(pendingAdd, next), 0);
    } else addItem(pendingAdd, dayIndex);
    setPendingAdd(null);
  };

  // Discovery State
  // 地區由打開這一頁的地點決定（PRD 4.2）；不再有切換城市
  const currentCity = city;
  const currentData = initialData;
  const isLoadingCity = false;

  // 搜尋框選定地點（C 站 C1）：同一個地區就對景點加進行程；別的地區照樣加，標「不在這次比價的地區」（決定 39a）
  const currentRegion = REGIONS.find(r => r.key === currentCity.toLowerCase() || r.name === currentCity || r.name === currentData.locationInfo.cityName);
  // 打開的那一區資料跟著頁面來，先登記好，下面切段、認門票的地區才查得到。
  // 放在 useState 的初始值：要比第一次切段早，effect 太晚；伺服器畫第一次畫面時也要有
  useState(() => {
    setRegionData(currentRegion?.key ?? city.toLowerCase(), initialData);
    if (ticketRegions) setTicketIndex(ticketRegions);
  });
  // 熱門 10 個已經列過的景點，下面不重複
  const [matchedIds, setMatchedIds] = useState<string[]>([]);

  // 熱門景點先列哪個城市：首頁或搜尋框選到的城市
  const [focus, setFocus] = useState(near);

  // 左欄多地區（UJM B 站，2026-12-09 Camilla 選甲：地區分頁）。
  // 右邊早就照地區分段比價，左欄卻只列打開那一頁的地區，排了東京也看不到東京的熱門景點與通票。
  // 選分頁、不選往下排或混在一起：一次一個地區，金額只有一種貨幣；Google 熱門景點只查看著的那區，費用不變。
  // 分頁＝打開的地區＋行程裡出現的地區＋這次搜過的別區城市；只有一區時不出現按鈕，畫面跟以前一樣
  const homeKey = currentRegion?.key ?? currentCity.toLowerCase();
  const [browsedKeys, setBrowsedKeys] = useState<string[]>([]);
  // 資料包登記的次數（冷門地區讀好、別區下載好）：地區資料在 lib 裡、React 看不到它變，靠這個重算
  const [packVer, setPackVer] = useState(0);
  const tabKeys = useMemo(() => {
    const keys = [homeKey];
    for (const d of itineraryDays) for (const i of d.items) {
      const k = itemRegion(i);
      // 資料包還在下載的地區先不出現分頁，點了也沒東西可看
      if (k && !keys.includes(k) && hasRegionData(k)) keys.push(k);
    }
    for (const k of browsedKeys) if (!keys.includes(k)) keys.push(k);
    // 整份行程都在背景讀好的冷門地區（key 以 bg: 開頭）：打開的地區只是「借來」讓規劃頁打得開（例如北海道），
    // 不是使用者要去的地方。冷門地區讀好前這個分頁本來就藏起來（onlyCold），讀好變成正式分頁後也要繼續藏，
    // 不然左邊又列出札幌的熱門景點、像是行程多了北海道（2026-12-16 Camilla 截圖「萬惡的北海道又出現」）
    const tripKeys = keys.filter(k => k !== homeKey && !browsedKeys.includes(k));
    if (tripKeys.length && tripKeys.every(k => k.startsWith("bg:")) && !itineraryDays.some(d => d.items.some(i => itemRegion(i) === homeKey))) {
      return keys.filter(k => k !== homeKey);
    }
    return keys;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [homeKey, itineraryDays, browsedKeys, packVer]);
  const [viewKeyRaw, setViewKey] = useState(homeKey);
  // 冷門地區（UJM B 站「地區判斷」，2026-12-16 Camilla 選乙）：貼上行程時不在熱門地區的地點，標「在別的地區」＋城市名。
  // 地區按鈕多一顆灰色虛線「○○ 沒有通票資料」，上方一行說明。之後背景讀取的進度也顯示在這行
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const colds = useMemo(() => coldTabs(itineraryDays, unscheduled, REGIONS.map(r => r.name)), [itineraryDays, unscheduled, packVer]);
  // 整份都在冷門地區：規劃頁借了北海道的資料包才打開得了（貼上行程 mainRegion），北海道分頁藏起來，免得左邊列札幌的熱門景點
  const onlyCold = colds.length > 0 && !itineraryDays.some(d => d.items.some(i => itemRegion(i)));
  const hotTabs = onlyCold ? [] : tabKeys;
  const [viewColdRaw, setViewCold] = useState<string | null>(null);
  const viewCold = colds.some(c => c.name === viewColdRaw) ? viewColdRaw : onlyCold ? colds[0].name : null;
  const hotNames = hotTabs.map(k => REGIONS.find(r => r.key === k)?.name ?? k);
  // 刪掉某區的最後一個地點，那個分頁就消失，退回打開的地區
  const viewKey = tabKeys.includes(viewKeyRaw) ? viewKeyRaw : tabKeys.includes(homeKey) ? homeKey : tabKeys[0] ?? homeKey;
  const viewRegion = REGIONS.find(r => r.key === viewKey) ?? currentRegion;
  const viewData = viewKey === homeKey ? currentData : regionData(viewKey);
  const viewDemo = demoNotice(viewData);
  const showRegion = (key: string) => {
    if (key !== homeKey) setBrowsedKeys(b => (b.includes(key) ? b : [...b, key]));
    setViewKey(key);
  };
  // 搜尋框選到的城市只用在它那個地區（在東京分頁不該拿札幌當「先列哪個城市」）
  const viewFocus = focus && findRegion(focus)?.key === viewKey ? focus : undefined;

  // 「用通票可以省錢」只列離行程地點 30 公里內的（2026-12-01 Camilla 選甲，PRD 4.2）；
  // 行程還沒有地點時，用打開的城市中心（搜尋框選到的城市，沒有就是這個地區的第一個城市）
  // 代表卡展開了哪幾張（同一張任選票的其他景點）
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const passPickResult = useMemo(() => {
    // 只看這個分頁地區裡的行程地點：別區的地點離這區的景點都超過 30 公里，留著會讓「行程裡的通票」整段消失
    const anchors = tripAnchors(viewData, itineraryDays).filter(a => findRegion(a)?.key === viewKey);
    const fallback = viewFocus ?? viewData.cities[0]?.center ?? viewRegion?.centers[0];
    // 行程有地點：只推薦跟行程有關的（2026-12-08 Camilla 選乙）；還空白：列附近有涵蓋的
    const tripTicketIds = anchors.length ? itineraryDays.flatMap(d => d.items.flatMap(i => i.type === "ticket" ? [i.refId] : [])) : undefined;
    return passPicks(viewData, matchedIds, undefined, anchors.length ? anchors : fallback ? [fallback] : [], REGION_RADIUS_KM, tripTicketIds);
  }, [viewData, viewKey, matchedIds, itineraryDays, viewFocus, viewRegion]);
  const handlePicked = async (place: PickedPlace): Promise<string | void> => {
    // 冷門地區（UJM B 站背景讀取，2026-12-16 草圖流程①）：照樣加進行程，標在別的地區；排隊與說明條由下面的冷門說明處理
    if (!place.region) {
      requestAdd({ type: "place", name: place.name, reason: "other_region", regionName: place.coldName, placeId: place.placeId, ...(Number.isFinite(place.lat) && Number.isFinite(place.lng) ? { lat: place.lat, lng: place.lng } : {}) });
      return `「${place.name}」在${place.coldName}，還沒有通票資料，已加進行程並排進讀取（上方說明排第幾、預計哪天好）`;
    }
    // 別區的資料包用到才下載（2027-01-02）。拿不到就說清楚、不加：少了那一區的資料，門票會對不到
    try { await loadRegions([place.region.key]); } catch {
      return `暫時拿不到${place.region.name}的通票資料，「${place.name}」還沒加進行程，請再試一次`;
    }
    setPackVer(v => v + 1);
    // 選到城市（2026-11-30 Camilla 選甲）：城市沒有門票可比，不加進行程，改列那個城市的熱門景點
    if (place.isArea) {
      // 別區的城市（2026-12-09 甲）：左欄切到那個地區的分頁，熱門景點從這個城市開始列
      showRegion(place.region.key);
      setFocus({ lat: place.lat, lng: place.lng });
      return place.region.key !== viewKey
        ? `「${place.name}」在${place.region.name}，左邊已經切到${place.region.name}，熱門景點換成這附近的`
        : `「${place.name}」是城市，下面的熱門景點已經換成這附近的，從那裡挑`;
    }
    // 別的地區（UJM B 站）：載入那個地區的資料包，照樣對景點、加門票；比價時另外分一段（有跨區通票才合在一起）
    if (place.region.key !== currentRegion?.key) {
      const { instanceId: _other, ...other } = placeToItem(regionData(place.region.key), place);
      requestAdd(other as NewItineraryItem);
      showRegion(place.region.key);
      return `「${place.name}」在${place.region.name}，已加進行程。${place.region.name}的部分會另外比價，左邊也切到${place.region.name}`;
    }
    const { instanceId: _id, ...item } = placeToItem(currentData, place);
    requestAdd(item as NewItineraryItem);
  };

  // 多地區（UJM B 站，2026-11-26）：行程照地區切段，各段各自比價；有跨區通票的地區合成一段
  const primaryKey = currentRegion?.key ?? currentCity.toLowerCase();
  // 約略台幣（Camilla 選乙）：中央銀行匯率，抓不到就不顯示
  const [fx, setFx] = useState<FxRates | null>(null);
  // 抓不到要說出來（2026-12-07 失敗對照表缺口三）：不然台幣切換默默消失，使用者不知道為什麼變成日圓
  const [fxFailed, setFxFailed] = useState(false);
  useEffect(() => {
    fetch("/api/fx").then(r => r.json()).then(j => { setFx(j.rates ?? null); setFxFailed(!j.rates); }).catch(() => { setFx(null); setFxFailed(true); });
  }, []);
  // 行程用到、資料包還沒下載的地區（打開跨區的行程、座標重查後發現在別區）。下載好之前：
  // 切段沿用上一次的、不查路線、不存結果。少一區的通票就算，會出現錯的最省錢方案，還會被存成「上次的價格」
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const missingKey = useMemo(() => missingRegions(itineraryDays).join("|"), [itineraryDays, packVer]);
  const [missingFailed, setMissingFailed] = useState(false);
  const loadMissing = useCallback((key: string) => {
    setMissingFailed(false);
    loadRegions(key.split("|")).then(() => setPackVer(v => v + 1)).catch(() => setMissingFailed(true));
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (missingKey) loadMissing(missingKey); }, [missingKey, loadMissing]);
  const missingNote = missingKey && missingFailed ? (
    <p className="rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900" role="status">
      暫時拿不到{missingKey.split("|").map(k => REGIONS.find(r => r.key === k)?.name ?? k).join("、")}的通票資料，比價結果還沒更新。
      <button onClick={() => loadMissing(missingKey)} className="underline">再試一次</button>
    </p>
  ) : null;
  // 匯率也是切段的輸入（決定 52）：跨區通票連到不同貨幣時，有匯率才合成一段換匯比，沒有就先分開比
  // packVer：冷門地區資料包登記之後要重算（地區清單在 lib 裡，React 看不到它變）
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const freshSegments = useMemo(() => (missingKey ? null : buildSegments(itineraryDays, primaryKey, fx)), [itineraryDays, primaryKey, fx, packVer, missingKey]);
  // 缺資料時沿用上一次切好的段（規則 6.19）；一打開就缺的話還沒有上一次，先當空行程
  const [keptSegments, setKeptSegments] = useState(freshSegments);
  if (freshSegments && freshSegments !== keptSegments) setKeptSegments(freshSegments);
  const emptySegments = useMemo(() => buildSegments([], primaryKey, null), [primaryKey]);
  const segments = freshSegments ?? keptSegments ?? emptySegments;
  const legGroups = useMemo(() => segments.map(sg => ({ days: sg.days, data: sg.data })), [segments]);

  // 地點的提示（v3.6，決定 40）：去這裡常用某張票，只提示、不自動加；同一天已經有那張票就不再提示
  const placeHint = useCallback((dayIndex: number, item: ItineraryItem) => {
    if (item.type !== "place" || item.reason === "other_region") return undefined;
    const seg = segments.find(sg => sg.days.some(d => d.dayIndex === dayIndex && d.items.some(i => i.instanceId === item.instanceId)));
    const data = seg?.data ?? currentData;
    const a = servingAttraction(item.placeId, data.attractions);
    if (!a) return undefined;
    const ids = new Set(a.ticketOptions.map(t => t.id));
    const day = itineraryDays.find(d => d.dayIndex === dayIndex);
    if (day?.items.some(i => i.type === "ticket" && ids.has(i.refId))) return undefined;
    const h = servingHint(data, a);
    return { text: h.text, onAdd: () => addItem({ type: "ticket", refId: h.ticketId }, dayIndex) };
  }, [currentData, itineraryDays, addItem, segments]);

  // 「還沒排」裡別區的門票：不算進比價，所以不用擋住比價，但要拿到那一區才寫得出票名，
  // 不然好好的票會被寫成「認不出的景點」（規則 7.14）
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const laterKey = useMemo(() => [...new Set(unscheduled.flatMap(i => (i.type === "ticket" ? [itemRegion(i) ?? ""] : [])))].filter(k => k && hasRegionData(k)).join("|"), [unscheduled, packVer]);
  useEffect(() => {
    const need = [...new Set(unscheduled.flatMap(i => (i.type === "ticket" ? [itemRegion(i) ?? ""] : [])))].filter(k => k && !hasRegionData(k));
    if (need.length) loadRegions(need).then(() => setPackVer(v => v + 1)).catch(() => { /* 拿不到就先寫「門票載入中」，排進某天時會再拿、也會說明 */ });
  }, [unscheduled]);

  // 行程卡片顯示票券名稱，不顯示 id
  const ticketNames = useMemo(() => {
    const m: Record<string, string> = {};
    // 那一區還在下載：先寫載入中，不然行程卡片會露出票的代號
    if (missingKey) for (const d of itineraryDays) for (const i of d.items) if (i.type === "ticket") m[i.refId] = "門票載入中…";
    for (const i of unscheduled) if (i.type === "ticket" && itemRegion(i)) m[i.refId] = "門票載入中…";
    for (const a of [currentData, ...segments.map(sg => sg.data), ...laterKey.split("|").filter(Boolean).map(regionData)].flatMap(d => d.attractions)) for (const t of a.ticketOptions) {
      m[t.id] = `${a.name.replace(/\s*\(.*\)$/, "")}　${t.name}`;
      // 門票裡的其中一個地點（v3.39）：行程照旅客搜的名字寫，不改成博物館
      for (const s of a.includedPlaces ?? []) m[ticketKey({ refId: t.id, siteId: s.id })] = plainName(s.name);
    }
    return m;
  }, [currentData, segments, missingKey, itineraryDays, unscheduled, laterKey]);

  // 行程裡的門票：價格與連結（2026-12-07 Camilla：只寫「門票」摸不著頭緒；排進行程的也要有地圖、官網、來源，跟左欄一樣）
  const ticketInfo = useMemo(() => {
    const m: Record<string, TicketInfo> = {};
    // 用各地區沒換匯的原始資料包：行程裡的票顯示自己貨幣的原價（首爾的票寫 ₩，不寫換算後的 ¥，決定 52）
    const packs = [currentData, ...[...new Set(segments.flatMap(sg => sg.regionKeys))].map(regionData)];
    for (const d of packs) for (const a of d.attractions) {
      const official = attractionLink(a)?.url;
      for (const t of a.ticketOptions) {
        if (m[t.id]) continue;
        m[t.id] = { attraction: plainName(a.name), price: t.price, ...(t.priceByDate ? { priceByDate: t.priceByDate } : {}), currency: d.locationInfo.currencyCode, mapsUrl: googleMapsSearchUrl(a.name.replace(/\s*\(.*\)$/, "")), ...(official ? { officialUrl: official } : {}), ...(t.provenance ? { sourceUrl: t.provenance.source_url } : {}) };
        for (const s of a.includedPlaces ?? []) m[ticketKey({ refId: t.id, siteId: s.id })] = { ...m[t.id], mapsUrl: googleMapsSearchUrl(plainName(s.name)) };
      }
    }
    return m;
  }, [currentData, segments]);

  // 地點旁顯示的估計停留時間（決定 128）：跟引擎推算時刻用同一支
  const stayOf = useMemo(() => stayLookup([currentData, ...segments.map(sg => sg.data)].flatMap(d => d.attractions)), [currentData, segments]);

  // 同一張門票的第二個地點起寫「不另收」（v3.39）：跟引擎同一套判斷
  const freeTickets = useMemo(() => {
    const byTicket = new Map([currentData, ...segments.map(sg => sg.data)].flatMap(d => d.attractions).flatMap(a => a.ticketOptions.map(t => [t.id, a] as const)));
    return freeTicketItems(itineraryDays, id => byTicket.get(id));
  }, [currentData, segments, itineraryDays]);

  // 出發日期選填（契約 v3 決定 1）。有填才檢查限定日的票
  const [startDate, setStartDate] = useState<string>("");

  // ---------- 冷門地區排隊（UJM B 站背景讀取，2026-12-16 Camilla 選乙：排隊、每天固定讀；通知選甲：只在網站上） ----------
  // 行程裡有冷門地區就記一次「有人要這區」；同一個瀏覽器 7 天內再打開只查狀態、不再加人數，免得重新整理就把排隊順序灌上去
  const [coldStatus, setColdStatus] = useState<Record<string, RegionStatus>>({});
  const coldKey = colds.map(c => c.name).join("|");
  // 今天名額用完、沒排進去的地區合成一條說明（規則 2.16）
  const limited = colds.filter(c => coldStatus[c.name]?.status === "limit");
  const limitedText = limited.length
    ? limitNote(limited.map(c => c.name), dayRangeText([...new Set(limited.flatMap(c => c.days))].sort((a, b) => a - b)), hotNames).text
    : null;
  useEffect(() => {
    if (!coldKey) return;
    const names = coldKey.split("|");
    const sentKey = (n: string) => `passcompare.bgq.${n}`;
    const fresh = (n: string) => {
      try { const at = window.localStorage.getItem(sentKey(n)); return !at || Date.now() - Number(at) > 7 * 86400_000; } catch { return true; }
    };
    const toSend = names.filter(fresh);
    const toAsk = names.filter(n => !toSend.includes(n));
    const coldItem = (n: string) => [...itineraryDays.flatMap(d => d.items), ...unscheduled].find(i => i.type === "place" && i.reason === "other_region" && i.regionName === n);
    const placeOf = (n: string) => { const i = coldItem(n); return i?.type === "place" ? i.placeId : undefined; };
    // 座標只送去對「附近有沒有讀好的資料包」，伺服器不存（Google 條款：只存地點 ID）。行程的座標 30 天後本來就會清掉
    const coordsOf = (n: string) => { const i = coldItem(n); return i?.type === "place" && i.lat !== undefined && i.lng !== undefined ? { lat: i.lat, lng: i.lng } : {}; };
    const take = (j: { regions?: RegionStatus[] }) => setColdStatus(prev => ({ ...prev, ...Object.fromEntries((j.regions ?? []).map(r => [r.name, r])) }));
    if (toSend.length) {
      fetch("/api/background", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ regions: toSend.map(n => ({ name: n, ...(startDate ? { startDate } : {}), ...(placeOf(n) ? { placeId: placeOf(n) } : {}), ...coordsOf(n) })) }),
      }).then(r => r.json()).then((j: { regions?: RegionStatus[] }) => {
        take(j);
        // 真的排進去了才記「送過」：服務連不上、隊伍滿、今天名額用完時，下次打開還會再送（規則 2.16）
        for (const r of j.regions ?? []) if (inQueue(r.status)) try { window.localStorage.setItem(sentKey(r.name), String(Date.now())); } catch { /* 存不了就下次再送 */ }
      }).catch(() => {});
    }
    if (toAsk.length) {
      fetch(`/api/background?${new URLSearchParams({ q: JSON.stringify(toAsk.map(n => ({ name: n, ...coordsOf(n) }))) })}`).then(r => r.json()).then(take).catch(() => {});
    }
    // 只在冷門地區有變時送；行程其他地方改了不用重送（出發日、地點 ID 只是排序的參考，第一次送的就夠）
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coldKey]);

  // ---------- 讀好的冷門地區接進比價（草圖流程③） ----------
  // 讀好了就拿資料包、登記成一個地區，行程裡那區的地點改對門票；之後比價、分頁跟熱門地區一樣。
  // 這個瀏覽器用過的資料包記在 BG_REGISTRY：重新打開時行程裡已經是那區的票，要先把資料包拿回來，票名、價格才對得上
  const [justRead, setJustRead] = useState<{ name: string; passCount: number }[]>([]);
  const loadingPacks = useRef(new Set<string>());
  // name＝資料包的名字；forName＝行程裡地點標的城市名（座標對到別名的資料包時兩個不同，例如 Google 寫 Kanazawa、資料包叫金澤）
  const loadPack = useCallback(async (name: string, announce: boolean, forName: string = name) => {
    const key = `${name}<-${forName}`;
    if (loadingPacks.current.has(key)) return;
    loadingPacks.current.add(key);
    try {
      let data: SearchResults | undefined;
      if (isRegistered(name)) data = regionData(bgKey(name));
      else {
        const j = await fetch(`/api/background/pack?${new URLSearchParams({ name })}`).then(r => r.json()) as { found?: boolean; data?: SearchResults };
        if (!j.found || !j.data) return;
        data = j.data;
        registerColdPack(name, data);
      }
      if (!data) return;
      const d = data;
      setItineraryDays(prev => { const r = resolveColdDays(prev, forName, d); return r.changed ? r.days : prev; });
      setUnscheduled(prev => { const r = resolveColdItems(prev, forName, d); return r.changed ? r.items : prev; });
      try {
        const list = JSON.parse(window.localStorage.getItem(BG_REGISTRY) ?? "[]") as string[];
        if (!list.includes(name)) window.localStorage.setItem(BG_REGISTRY, JSON.stringify([...list, name].slice(-50)));
      } catch { /* 存不了只是下次要重新對一次 */ }
      if (announce) setJustRead(prev => prev.some(x => x.name === name) ? prev : [...prev, { name, passCount: d.passes.length }]);
      setPackVer(v => v + 1);
    } catch { /* 拿不到就照舊顯示排隊狀態，下次打開再試 */ } finally {
      loadingPacks.current.delete(key);
    }
  }, [setItineraryDays, setUnscheduled]);
  // 打開時：先把以前用過的資料包拿回來（不宣告「讀好了」，使用者已經看過）
  useEffect(() => {
    let names: string[] = [];
    try { names = JSON.parse(window.localStorage.getItem(BG_REGISTRY) ?? "[]"); } catch { /* 沒有就算了 */ }
    for (const n of Array.isArray(names) ? names : []) void loadPack(n, false);
  }, [loadPack]);
  // 排隊狀態變成「讀好了」：拿資料包，結果區上面顯示綠色說明（通知甲：只在網站上）
  useEffect(() => {
    for (const st of Object.values(coldStatus)) if (st.status === "done") void loadPack(st.packName ?? st.name, true, st.name);
  }, [coldStatus, loadPack]);

  // 路段由這裡非同步查回來（沒住宿的天是景點之間，決定 44）；查到之前引擎以一趟估算
  const { legsByGroup } = useLegs(legGroups, startDate || undefined);

  /** 那天屬於哪一段，就用那一段的資料判斷城市（多地區） */
  const dataForDay = (dayIndex: number) =>
    segments.find(sg => sg.days.some(d => d.dayIndex === dayIndex && d.items.length))?.data ?? currentData;

  // 住宿從搜尋框選（UJM D 站，決定 42）：座標、地點 ID、類型都跟著來，只要照座標判斷最近的城市
  const handleSetLodging = (dayIndex: number, l: PickedLodging | undefined) => {
    if (!l) return setLodging(dayIndex, undefined);
    setLodging(dayIndex, { ...l, cityName: nearestCity(dataForDay(dayIndex), l) });
  };

  /**
   * 座標過期（30 天，Google 條款）後重查住宿。有地點 ID 用 Place Details 基本欄位；
   * v3.8 之前打字存的住宿只有名稱，照舊用 Geocoding
   */
  const relocateLodging = async (dayIndex: number, l: Lodging) => {
    const dayData = dataForDay(dayIndex);
    try {
      let at: { lat: number; lng: number } | undefined;
      if (l.placeId) {
        const q = new URLSearchParams({ placeId: l.placeId, sessionToken: crypto.randomUUID() });
        const res = await fetch(`/api/places/details?${q}`).then(r => r.json());
        noteDegraded(res);
        if (res.found) at = { lat: res.lat, lng: res.lng };
      } else {
        const country = dayData.locationInfo.countryName;
        const region = country === "日本" ? "jp" : country === "韓國" ? "kr" : undefined;
        const res = await fetch("/api/geocode", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ address: l.name, ...(region ? { region } : {}) }),
        }).then(r => r.json());
        noteDegraded(res);
        if (res.found) at = { lat: res.lat, lng: res.lng };
      }
      if (at) setLodging(dayIndex, { ...l, ...at, cityName: nearestCity(dayData, at) });
    } catch {
      // 查不到就只留名字，路段改用城市大站或地址文字估算
    }
  };

  // 引擎在前端即時重算（PRD v0.4）：純規則計算、不呼叫 AI、不打 API，
  // 所以行程一變就重算，不需要按鈕。
  const hasItems = itineraryDays.some(d => d.items.length > 0);
  // 只有「還沒排」的行程（貼上沒分天的行程）也要存（v3.11）
  const hasAnything = hasItems || unscheduled.length > 0;
  // 比價等畫面畫完才算（2026-12-02 Camilla 回報刪地點、刪住宿很卡）：刪掉的東西先從畫面消失，比價下一拍再算，
  // 算的這段時間結果區先顯示上一次的。連續改好幾下只算最後一次。
  // 行程、路段、日期、還沒排的包成同一份一起延後，算的時候一定對得上，不會拿新行程配舊路段
  // 居民身分（v3.32，決定 69，2026-12-11 Camilla 選乙：開關放在比價結果上方、台幣切換旁）。
  // 存在瀏覽器、不存進行程：身分是「這個人」的，換一份行程也一樣；分享連結給朋友時，朋友的身分不一定跟你一樣
  const [residency, setResidencyState] = useState<ResidencyZone | undefined>(undefined);
  useEffect(() => { if (localStorage.getItem(RESIDENCY_KEY) === "EEA") setResidencyState("EEA"); }, []);
  const setResidency = (r: ResidencyZone | undefined) => {
    if (r) localStorage.setItem(RESIDENCY_KEY, r); else localStorage.removeItem(RESIDENCY_KEY);
    setResidencyState(r);
  };
  // 旅客在行程欄自己選的車（決定 104）。只留在這次開著的頁面、不跟行程一起存：
  // 路線是 Google、NAVITIME 即時查的，條款不准存，重開時班次也可能不一樣
  const [picks, setPicks] = useState<Record<string, string>>({});
  // 每一段正在看哪個方案：行程欄亮哪種車、下面顯示哪個方案，兩邊用同一份才會連動
  const [views, setViews] = useState<Record<string, PlanView>>({});
  const engineInput = useMemo(() => ({ segments, legsByGroup, startDate, hasItems, unscheduled, residency, picks }), [segments, legsByGroup, startDate, hasItems, unscheduled, residency, picks]);
  const [paintedInput, setPaintedInput] = useState(engineInput);
  useEffect(() => {
    // requestAnimationFrame 在下一次畫面更新前執行，裡面再排 setTimeout，就一定在畫面更新之後
    let t: ReturnType<typeof setTimeout> | undefined;
    const r = requestAnimationFrame(() => { t = setTimeout(() => setPaintedInput(engineInput), 0); });
    return () => { cancelAnimationFrame(r); clearTimeout(t); };
  }, [engineInput]);
  // 比價在背景執行緒算（2026-12-12 Camilla 選乙）：倫敦、香港行程排滿時一次要好幾秒，在畫面這條算會整頁卡住。
  // 第一次（伺服器端與剛打開頁面）照舊直接算：那時行程很小，而且這樣打開頁面就有結果、不會先閃一下空白。
  // 之後每次改動丟給背景算，算的期間結果區留著上一次的；又改了就把還在算的那次丟掉，只算最後一次。
  const [computed, setComputed] = useState(() => ({ input: paintedInput, comparisons: finishComparisons(prepareComparisons(paintedInput), true), partial: true }));
  // 主結果與補算會連著回來兩次；補算回來前這個 effect 不能因為 computed 變了又重丟一次，所以從 ref 讀
  const computedRef = useRef(computed);
  computedRef.current = computed;
  const workerRef = useRef<Worker | null>(null);
  const jobId = useRef(0);
  const busy = useRef(false);
  useEffect(() => () => { workerRef.current?.terminate(); workerRef.current = null; }, []);
  useEffect(() => {
    // 第一次在畫面這條只算了主結果，也要丟給背景補另外三個方案
    if (paintedInput === computedRef.current.input && !computedRef.current.partial) return;
    const prepared = prepareComparisons(paintedInput);
    const id = ++jobId.current;
    // 背景執行緒開不起來或中途出錯（很舊的瀏覽器、程式檔載入失敗）就退回在畫面這條算：慢，但一定有結果
    const inline = () => { if (id === jobId.current) setComputed({ input: paintedInput, comparisons: finishComparisons(prepared, false), partial: false }); };
    if (!prepared.length || typeof Worker === "undefined") { inline(); return; }
    // 上一次還沒算完才整條關掉重開：背景執行緒一次只能算一件事，不關的話新的要排在舊的後面等。
    // 閒著的就留著重複用，省掉每次重開、重新載入引擎的時間
    if (busy.current) { workerRef.current?.terminate(); workerRef.current = null; busy.current = false; }
    let w = workerRef.current;
    if (!w) {
      try { w = new Worker(new URL("../../../lib/algorithm/compare-worker.ts", import.meta.url)); } catch { inline(); return; }
      workerRef.current = w;
    }
    const worker = w;
    worker.onmessage = (e: MessageEvent<CompareDone>) => {
      if (e.data.id !== jobId.current) return;
      if (!e.data.partial) busy.current = false;
      setComputed({ input: paintedInput, comparisons: finishComparisons(prepared, e.data.partial, e.data.outputs), partial: e.data.partial });
    };
    worker.onerror = () => { worker.terminate(); if (workerRef.current === worker) workerRef.current = null; busy.current = false; inline(); };
    busy.current = true;
    const job: CompareJob = { id, requests: prepared.map(x => x.request) };
    worker.postMessage(job);
  }, [paintedInput]);
  const comparisons = computed.comparisons;

  // ---------- 選較快的車（規則 5.16、5.17，決定 104） ----------
  // 每次改行程或換車，都會先回來一份只有最省錢的結果。這時還不知道較快的方案搭什麼車，先沿用上一次的選項，
  // 不然「換車」按鈕會消失一下，開著的小視窗跟著被關掉
  const lastChoices = useRef<Record<string, { options: string; choices: LegViewShown["choices"] }>>({});
  const legViews = useMemo(() => Object.assign({}, ...comparisons.map(c => {
    const goals = pickGoals(c.response.comparisonResults, c.response.alternatives);
    if (!goals) return {};
    const plan = viewedPlan(goals, c.response.comparisonResults, views[c.name]).plan;
    // 較快的方案還在算時，引擎先拿最省錢頂著，不能標成「最省時間」
    const own = buildLegViews({ legs: c.legs, plan, goals: { ...goals, ...(c.partial ? { fast: undefined } : {}) }, support: c.response.legSupport, data: c.data });
    let pending = false;
    const shown = Object.entries(own).map(([k, fresh]) => {
      const last = lastChoices.current[k];
      const v = c.partial && last?.options === optionsKey(fresh) ? { ...fresh, choices: last.choices } : fresh;
      // 剛點完、新結果還沒算好時，先亮旅客點的那種車，不然會先跳回舊的再跳過去
      const mine = views[c.name]?.goal === "custom" ? picks[k] : undefined;
      const leg = mine === undefined ? undefined : c.legs[legKeys(c.legs).indexOf(k)];
      const at = leg ? leg.options.findIndex(o => optionKey(o) === mine) : -1;
      const v2 = at < 0 || at === v.selected ? v : { options: v.options, choices: v.choices, coveredBy: [], singleCheaper: false, selected: at };
      if (v2 !== v) pending = true;
      return [k, v2] as const;
    });
    // 小視窗下面的整趟總價：還有一段沒跟上就先不寫，舊的金額會讓人以為換車不影響價錢
    const trip = pending ? {} : { trip: plan };
    return Object.fromEntries(shown.map(([k, v]) => [k, { ...v, ...trip, currency: c.currency }]));
  })) as Record<string, LegViewShown>, [comparisons, views, picks]);

  useEffect(() => {
    for (const c of comparisons) {
      if (c.partial) continue;
      for (const k of legKeys(c.legs)) {
        const v = legViews[k];
        if (v) lastChoices.current[k] = { options: optionsKey(v), choices: v.choices };
      }
    }
  }, [comparisons, legViews]);

  // 通票卡片的「你行程的 N 段車，能搭 M 段」（規則 5.19）：用比價時已經查好的路段，不另外查路線
  const rideSources = useMemo(() => comparisons.map(c => ({
    name: c.name, legs: c.legs, support: c.response.legSupport, data: c.data, selected: legKeys(c.legs).map(k => legViews[k]?.selected), blocked: blockedPasses(c.data),
  })), [comparisons, legViews]);

  /** 旅客換了一段的車：沒改的段照正在看的方案，一起記下來，「你選的」才是一份完整的買法 */
  const pickOption = useCallback((legKey: string, option: number) => {
    const c = comparisons.find(x => legKeys(x.legs).includes(legKey));
    if (!c) return;
    const next: Record<string, string> = {};
    legKeys(c.legs).forEach((k, i) => {
      const o = k === legKey ? option : legViews[k]?.selected;
      const picked = o === undefined ? undefined : c.legs[i].options[o];
      if (picked) next[k] = optionKey(picked);
    });
    setPicks(prev => ({ ...prev, ...next }));
    setViews(prev => ({ ...prev, [c.name]: { goal: "custom", picked: null } }));
  }, [comparisons, legViews]);
  const customShown = comparisons.some(c => views[c.name]?.goal === "custom");
  const resetPicks = useCallback(() => {
    setPicks({});
    setViews(prev => Object.fromEntries(Object.entries(prev).map(([k, v]) => [k, v.goal === "custom" ? { goal: "cheap" as const, picked: null } : v])));
  }, []);
  const setView = (name: string) => (v: PlanView) => setViews(prev => ({ ...prev, [name]: v }));
  // 超過半秒還沒算好才顯示「重新比價中」：大部分地區不到半秒，每改一下就閃一次字反而干擾
  const [comparing, setComparing] = useState(false);
  useEffect(() => {
    if (engineInput === computed.input && !missingKey) { setComparing(false); return; }
    const t = setTimeout(() => setComparing(true), 500);
    return () => clearTimeout(t);
  }, [engineInput, computed.input, missingKey]);
  const comparingNote = comparing && !missingFailed ? <span className="text-xs font-normal text-slate-500" role="status">重新比價中…</span> : null;

  // 回報問題要附的東西（2026-12-09 Camilla 選乙）。比價結果一律附：只有買法與金額，不是個資，
  // 少了它收到「價格不對」也查不出是哪個結果。金額用當地貨幣，不跟著畫面切成台幣，查官網才對得上
  const feedbackResult = useMemo(() => comparisons.map(c => {
    const best = bestPlan(c.response.comparisonResults);
    return `${c.name}（${c.days}）：最省錢＝${best?.planName ?? "算不出"} ${best ? totalText(best, n => formatMoney(n, c.currency)) : ""}`;
  }).join("\n"), [comparisons]);
  // 行程只附名稱與順序（使用者勾了才送）：不附住宿、座標、時間，夠重現比價就好
  const feedbackTrip = useMemo(() => itineraryDays.map(d => {
    const names = d.items.flatMap(it => it.type === "ticket" ? [ticketNameOf(it, ticketNames)?.split("　")[0] ?? "門票"]
      : it.type === "place" || it.type === "custom" ? [it.name] : []);
    return `第 ${d.dayIndex} 天：${names.join("、") || "（沒有地點）"}`;
  }).join("\n"), [itineraryDays, ticketNames]);


  // ---------- 自動存在瀏覽器（UJM H 站，2026-11-26） ----------
  const router = useRouter();
  // 這份行程的 id：打開存好的就用它；新的一份在第一次存時產生，並把網址換成 ?trip=，重新整理才接得回來
  const [tripId] = useState(() => openTripId ?? crypto.randomUUID());
  const [loaded, setLoaded] = useState(!openTripId);
  const [previous, setPrevious] = useState<TripSnapshot | undefined>();
  // 下架被換掉的門票（規則 7.15）：行程最上面說一次，按 ✕ 才清掉
  const [swapNotes, setSwapNotes] = useState<SwapNote[]>([]);
  const coordsSince = useRef<string | undefined>(undefined);
  const lastDaysJson = useRef<string>("");
  const lastUpdatedAt = useRef<string>("");
  // 範例行程一打開的樣子：跟它一樣就不存
  const sampleJson = useRef<string | undefined>(isSample ? JSON.stringify(itineraryDays) : undefined);
  const [sampleStart] = useState(() => (isSample ? JSON.stringify(itineraryDays) : undefined));
  const untouchedSample = sampleStart !== undefined && JSON.stringify(itineraryDays) === sampleStart;

  // ---------- 埋點（2026-12-08 Camilla 選甲：自己記在 Upstash）----------
  // 漏斗第 2、3 步：行程裡有 1 個、3 個以上的項目。沒改過的範例行程不算，因為那不是使用者自己排的；
  // 改過之後就算（改範例也是在排行程）。首頁帶一個地點進來就算第 2 步
  const placeCount = itineraryDays.reduce((n, d) => n + d.items.length, 0);
  useEffect(() => {
    if (untouchedSample) return;
    if (placeCount >= 1) trackStep("first_place");
    if (placeCount >= 3) trackStep("three_places");
  }, [placeCount, untouchedSample]);
  // 第 4 步：比價結果真的出現在畫面上（桌機捲到下方、手機切到「比價結果」分頁都會觸發）。
  // 有結果才算；沒改過的範例另外記，不混進漏斗。看到時順便記行程大小的級距（V2）
  const resultSeen = useRef({ untouchedSample, placeCount, dayCount: itineraryDays.length });
  // 上線監控用：這次讀行程的編號與當下還剩幾筆黃（值在下面「上線監控」那段更新）
  const pasteMon = useRef<{ id: string | null; pendingLeft: number }>({ id: null, pendingLeft: 0 });
  resultSeen.current = { untouchedSample, placeCount, dayCount: itineraryDays.length };
  const hasResult = comparisons.length > 0;
  useEffect(() => {
    const el = document.getElementById("compare-results");
    if (!el || !hasResult || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      const r = resultSeen.current;
      if (r.untouchedSample) trackStep("result_sample");
      else trackStep("result", [`places:${placeBucket(r.placeCount)}`, `days:${dayBucket(r.dayCount)}`]);
      // 上線監控：讀出來的行程走到比價結果，順便記當下還剩幾筆黃（很多＝使用者懶得確認）
      sendPasteEventOnce(pasteMon.current.id, "result", pasteMon.current.pendingLeft);
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
    // 範例一改過就重新觀察：結果本來就在畫面上時，重新觀察會馬上回報一次，才記得到「改過範例後看到結果」
  }, [hasResult, untouchedSample]);

  /** 座標過期後重查：地點用地點 ID（Place Details 基本欄位），住宿用名稱重新 Geocoding */
  const relocate = async (days: ItineraryDay[]) => {
    for (const d of days) {
      // 已經有座標的不重查：分享連結打開時只缺一部分，也可能是上次重查到一半
      if (d.lodging?.name && d.lodging.lat === undefined) relocateLodging(d.dayIndex, d.lodging);
      // 搜尋到的起訖點（v3.9 決定 43）：用地點 ID 重查座標
      for (const which of ["startFrom", "endAt"] as const) {
        const e = d[which];
        if (!e || typeof e === "string" || !e.placeId || e.lat !== undefined) continue;
        const q = new URLSearchParams({ placeId: e.placeId, sessionToken: crypto.randomUUID() });
        const res = await fetch(`/api/places/details?${q}`).then(r => r.json()).then(j => { noteDegraded(j); return j; }).catch(() => null);
        if (res?.found) setEndpoint(d.dayIndex, which, { ...e, lat: res.lat, lng: res.lng });
      }
      for (const i of d.items) {
        if (i.type !== "place" || !i.placeId || i.lat !== undefined) continue;
        const q = new URLSearchParams({ placeId: i.placeId, sessionToken: crypto.randomUUID() });
        const res = await fetch(`/api/places/details?${q}`).then(r => r.json()).then(j => { noteDegraded(j); return j; }).catch(() => null);
        if (!res?.found) continue;
        setItineraryDays(prev => prev.map(day => ({
          ...day,
          items: day.items.map(it => it.instanceId === i.instanceId && it.type === "place" ? { ...it, lat: res.lat, lng: res.lng } : it),
        })));
      }
    }
  };

  // 打開存好的行程：讀回來、超過 30 天的座標丟掉再用地點 ID 重查（Google 條款）
  useEffect(() => {
    if (!openTripId) return;
    // 瀏覽器的儲存只能在畫面掛載後讀（伺服器沒有），所以在 effect 裡設定狀態
    const trip = getTrip(openTripId);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!trip) { setLoaded(true); return; }
    const { days, unscheduled: later, expired } = dropExpiredCoords(trip, new Date());
    // 上次換過票、還沒按掉的說明接著顯示（規則 7.15）
    setSwapNotes(trip.swapNotes ?? []);
    coordsSince.current = expired ? undefined : trip.coordsSince;
    lastDaysJson.current = JSON.stringify([days, later]);
    lastUpdatedAt.current = trip.updatedAt;
    setItineraryDays(days);
    setUnscheduled(later);
    setPrevious(trip.snapshot);
    setLoaded(true);
    // 分享連結打開的副本沒有座標（網址不放座標，Google 條款），跟過期一樣用地點 ID 重查
    if (expired || missingCoords(days)) relocate(days);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openTripId]);

  // 下架的門票換成那個景點（規則 7.14）。等那一區的資料包到了才換：要看景點還有沒有別的票。
  // 換完的行程裡已經沒有下架的票，所以不會一直換
  useEffect(() => {
    if (!loaded || missingKey) return;
    const r = swapRetired(itineraryDays, unscheduled);
    if (!r.notes.length) return;
    // 換票不是旅客自己改行程，不更新「編輯時間」
    if (lastDaysJson.current === JSON.stringify([itineraryDays, unscheduled])) lastDaysJson.current = JSON.stringify([r.days, r.unscheduled]);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItineraryDays(r.days);
    setUnscheduled(r.unscheduled);
    // 同一個景點又換一次時，用新的那句
    setSwapNotes(old => [...old.filter(o => !r.notes.some(n => n.name === o.name)), ...r.notes]);
  }, [loaded, missingKey, itineraryDays, unscheduled, laterKey, packVer, setItineraryDays, setUnscheduled]);

  // ---------- 分享連結（2026-12-09 Camilla 選甲：整份行程放在網址 # 後面，不上傳伺服器）----------
  // 從分享連結打開的副本：上方說明一次「這是別人分享的副本」。記在這個分頁的 sessionStorage，關掉就不再出現
  const [sharedNote, setSharedNote] = useState(false);
  useEffect(() => {
    if (!openTripId) return;
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (window.sessionStorage.getItem(`shared:${openTripId}`)) setSharedNote(true);
    } catch { /* 讀不到就不顯示 */ }
  }, [openTripId]);
  const closeSharedNote = () => {
    setSharedNote(false);
    try { window.sessionStorage.removeItem(`shared:${tripId}`); } catch { /* 同上 */ }
  };
  // 按「分享」：手機叫出系統分享選單（LINE、訊息），桌機複製連結；複製不了就把網址秀出來讓人自己選
  const [shareResult, setShareResult] = useState<{ url: string; copied: boolean } | null>(null);
  const shareTrip = async () => {
    const hash = await encodeShare({ q: primaryKey, days: itineraryDays, unscheduled });
    const url = `${window.location.origin}/s#${hash}`;
    if (isMobile && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: `${segments.map(sg => sg.name).join("・")} ${itineraryDays.length} 天行程`, url });
        return;
      } catch (e) {
        // 使用者自己關掉分享選單：什麼都不做；其他錯誤（不支援、被擋）改用複製
        if ((e as Error)?.name === "AbortError") return;
      }
    }
    let copied = false;
    try { await navigator.clipboard.writeText(url); copied = true; } catch { /* 下面秀網址 */ }
    setShareResult({ url, copied });
  };

  // 行程或比價結果變了就存（停 600 毫秒才存）。空的行程不存
  useEffect(() => {
    if (!loaded || !hasAnything) return;
    if (sampleJson.current !== undefined) {
      if (JSON.stringify(itineraryDays) === sampleJson.current) return;
      sampleJson.current = undefined; // 改過了，之後照常存
    }
    const t = setTimeout(() => {
      const now = new Date();
      const daysJson = JSON.stringify([itineraryDays, unscheduled]);
      // 只有行程本身變了才算「編輯」；只是重新算出結果不改編輯時間
      if (daysJson !== lastDaysJson.current) { lastDaysJson.current = daysJson; lastUpdatedAt.current = now.toISOString(); }
      coordsSince.current = nextCoordsSince(itineraryDays, coordsSince.current, now, unscheduled);
      // 有一區的資料還沒拿到（規則 6.19）：旅客改的行程照樣存，網路不好也不會白改；
      // 名稱與比價金額沿用上次存的，不拿少一區算出來的數字蓋掉
      const before = missingKey ? getTrip(tripId) : undefined;
      let tripTwd: number | undefined = 0;
      const segs = comparisons.map(c => {
        const best = bestPlan(c.response.comparisonResults);
        const twd = best ? toTwd(best.price_total, c.currency, fx) : undefined;
        tripTwd = tripTwd === undefined || twd === undefined ? undefined : tripTwd + twd;
        return { name: c.name, currency: c.currency, bestPlanName: best?.planName ?? "", bestTotal: best?.price_total ?? 0 };
      });
      saveTrip({
        id: tripId,
        primaryRegion: primaryKey,
        // 標題加上冷門地區；整份都在冷門地區時不寫借來的北海道
        title: before?.title ?? [...(onlyCold ? [] : segments.map(sg => sg.name)), ...colds.map(c => c.name)].join("・"),
        days: itineraryDays,
        ...(unscheduled.length ? { unscheduled } : {}),
        ...(swapNotes.length ? { swapNotes } : {}),
        updatedAt: lastUpdatedAt.current || now.toISOString(),
        coordsSince: coordsSince.current,
        snapshot: missingKey ? before?.snapshot : { at: now.toISOString(), prices: currentPrices(segments.map(sg => sg.data), itineraryDays), segments: segs, ...(tripTwd ? { tripTwd } : {}) },
      });
      // 新的一份：網址換成 ?trip=，重新整理時接回同一份（不新增一筆瀏覽紀錄）
      if (!openTripId && !window.location.search.includes(`trip=${tripId}`)) {
        window.history.replaceState(null, "", `/search?${new URLSearchParams({ q: primaryKey, trip: tripId })}`);
      }
    }, 600);
    return () => clearTimeout(t);
  }, [loaded, hasAnything, itineraryDays, unscheduled, comparisons, fx, segments, tripId, primaryKey, openTripId, colds, onlyCold, missingKey, swapNotes]);

  // ---------- 貼上行程讀完（UJM 入口二，2026-12-02 Camilla 選甲）：上方一條總結列＋復原 ----------
  // 首頁讀完把總結放在這個分頁的 sessionStorage（不上傳），打開這份行程時讀一次
  const [paste, setPaste] = useState<PasteNote | null>(null);
  // 看不出城市的地點（規則 2.1）。跟總結列分開記：旅客關掉總結列，「還沒排」裡的提醒還要在。舊的總結沒有這一格
  const [noCity, setNoCity] = useState<string[]>([]);
  // ---------- 上線監控（2026-12-11 Camilla 選乙）：讀出來的行程，使用者之後改了什麼 ----------
  // 只有首頁剛讀完、同一個分頁打開的行程有編號；之後再打開、分享出去的副本都不記。
  // 只送動作名稱與次數，不送地點。理由與指標見 vault《貼上行程與截圖匯入的上線監控》
  const [monId] = useState(() => (typeof window === "undefined" ? null : pasteRunId(openTripId)));
  useEffect(() => {
    if (!openTripId) return;
    try {
      const raw = window.sessionStorage.getItem(`paste:${openTripId}`);
      if (!raw) return;
      const note: PasteNote = JSON.parse(raw);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPaste(note);
      setNoCity(note.summary.noCity ?? []);
    } catch { /* 讀不到就不顯示總結列 */ }
  }, [openTripId]);
  const closePaste = () => {
    setPaste(null);
    try { window.sessionStorage.removeItem(`paste:${tripId}`); } catch { /* 同上 */ }
  };
  // 復原：刪掉這份行程，回首頁，原文放回輸入框（使用者貼的東西不能消失）
  const undoPaste = () => {
    if (!paste) return;
    try {
      window.sessionStorage.setItem("paste-restore", paste.text);
      window.sessionStorage.removeItem(`paste:${tripId}`);
    } catch { /* 同上 */ }
    sendPasteEvent(monId, "undo");
    deleteTrip(tripId);
    router.push("/");
  };
  const pendingIds = [...itineraryDays.flatMap(d => d.items), ...unscheduled].filter(i => i.pending).map(i => i.instanceId);
  const pendingLeft = pendingIds.length;
  useEffect(() => { pasteMon.current = { id: monId, pendingLeft }; }, [monId, pendingLeft]);
  const allItems = [...itineraryDays.flatMap(d => d.items), ...unscheduled];
  const findItem = (id: string) => allItems.find(i => i.instanceId === id);
  /** 地點類：有門票的景點（ticket）與一般地點（place）。交通、自訂項目不算 */
  const isSpot = (i: ItineraryItem) => i.type === "place" || i.type === "ticket";
  /** 刪掉的是讀出來的地點才記（有原文的）；分「原本是黃的」「原本沒標黃」：沒標黃卻被刪＝可能漏抓 */
  const noteRemoved = (id: string) => {
    const it = findItem(id);
    if (it && isSpot(it) && it.pastedText) sendPasteEvent(monId, it.pending ? "del_pending" : "del");
  };
  const removeItemMon = (dayIndex: number, id: string) => { noteRemoved(id); removeItem(dayIndex, id); };
  const removeUnscheduledMon = (id: string) => { noteRemoved(id); removeUnscheduled(id); };
  // 讀完後自己用搜尋加的地點（沒有原文的）：多＝AI 可能漏讀，也可能只是想多去幾個。第一次算的當基準，只送增加的
  const addedCount = allItems.filter(i => isSpot(i) && !i.pastedText).length;
  const addedBase = useRef<number | null>(null);
  useEffect(() => {
    if (!monId) return;
    if (addedBase.current === null) { addedBase.current = addedCount; return; }
    for (let k = addedBase.current; k < addedCount; k++) sendPasteEvent(monId, "add");
    addedBase.current = Math.max(addedBase.current, addedCount);
  }, [monId, addedCount]);
  const [showTransport, setShowTransport] = useState(false);

  // 待確認、還沒排、自訂項目（v3.11）
  const noCityIds = unscheduled.map(i => i.instanceId).filter(id => noCity.includes(id));
  const itemActions: ItemActions = {
    noCityIds,
    onConfirm: id => {
      if (findItem(id)?.pending) sendPasteEvent(monId, "confirm");
      updateItem(id, i => { const { pending: _p, ...rest } = i; void _p; return rest as ItineraryItem; });
    },
    onPickCandidate: async (id, k) => {
      const item = [...itineraryDays.flatMap(d => d.items), ...unscheduled].find(i => i.instanceId === id);
      const c = item?.pending?.candidates?.[k];
      if (!item || !c) return;
      sendPasteEvent(monId, "pick");
      let at = c.lat !== undefined && c.lng !== undefined ? { lat: c.lat, lng: c.lng } : undefined;
      // 座標超過 30 天被丟掉了：用地點 ID 重查
      if (!at && c.placeId) {
        const q = new URLSearchParams({ placeId: c.placeId, sessionToken: crypto.randomUUID() });
        const res = await fetch(`/api/places/details?${q}`).then(r => r.json()).then(j => { noteDegraded(j); return j; }).catch(() => null);
        if (res?.found) at = { lat: res.lat, lng: res.lng };
      }
      const next = placeToItem(currentData, { name: c.name, placeId: c.placeId, ...(at ?? {}) });
      updateItem(id, old => ({
        ...next,
        instanceId: old.instanceId,
        ...(old.pastedText ? { pastedText: old.pastedText } : {}),
      } as ItineraryItem));
    },
    onSchedule: scheduleItem,
    onRemoveUnscheduled: removeUnscheduledMon,
    onSetCustom: (id, name, price) => updateItem(id, i => {
      if (i.type !== "custom") return null;
      const { price: _old, ...rest } = i;
      void _old;
      return price === undefined ? { ...rest, name } : { ...rest, name, price };
    }),
    onAddCustom: (dayIndex, name, price) => addItem(price === undefined ? { type: "custom", name } : { type: "custom", name, price }, dayIndex),
  };

  // 金額只顯示一種幣別，可以切換（E、F 站，2026-11-26 Camilla）：預設台幣（熟悉的貨幣才知道價值），沒有匯率就用當地貨幣
  const [money, setMoney] = useState<"twd" | "local">("twd");
  const fmtFor = useCallback((currency: string) => (n: number) => {
    if (money === "twd" && currency !== "TWD") {
      const t = toTwd(n, currency, fx);
      // 「約」只寫在幣別切換旁一次，不在每個數字前面重複（Camilla：資訊太多）
      if (t !== undefined) return formatTwd(t);
    }
    return formatMoney(n, currency);
  }, [money, fx]);
  // 自訂項目價格跟著切換（2026-12-07 Camilla）：存當地貨幣，選台幣時照同一份匯率換算顯示與輸入
  const customMoney = useMemo<CustomMoney>(() => {
    const { currencyCode: cur, currencySymbol: sym } = currentData.locationInfo;
    const rate = fx?.twdPer[cur];
    if (money === "twd" && cur !== "TWD" && rate) return { symbol: "NT$", toShown: n => Math.round(n * rate), fromShown: n => Math.round(n / rate) };
    return { symbol: sym, toShown: n => n, fromShown: n => n };
  }, [money, fx, currentData.locationInfo]);
  const localSymbols = [...new Set(comparisons.map(c => c.data.locationInfo.currencySymbol))].join("／") || currentData.locationInfo.currencySymbol;
  // 居民價開關（決定 69）：這個地區的資料裡有分價門票就一直顯示，沒有的地區看不到。
  // 不看行程裡有沒有那張票（2026-12-11 Camilla 選乙）：以前跟著行程判斷，加入或拿掉羅浮宮時開關忽然出現、消失，
  // 下面的分頁被推來推去
  const hasResidentPrice = comparisons.some(c => c.data.attractions.some(a => a.ticketOptions.some(t => t.residentPrice)));
  const residencySwitch = hasResidentPrice ? (
    <span className="inline-flex items-center gap-1.5 text-sm text-slate-500">
      <span className="inline-flex items-center gap-1 whitespace-nowrap">門票價
        <InfoTip label="門票價是什麼">羅浮宮、凡爾賽等對歐洲經濟區以外的旅客收比較高的票價。歐洲經濟區＝歐盟＋冰島、挪威、列支敦斯登</InfoTip>
      </span>
      <span className="inline-flex overflow-hidden rounded-lg border border-slate-300">
        {([undefined, "EEA"] as const).map(r => (
          <button key={r ?? "none"} onClick={() => setResidency(r)} aria-pressed={residency === r}
            className={`whitespace-nowrap px-2.5 py-1 ${residency === r ? "bg-slate-900 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}>
            {r ? "歐洲居民" : "非歐洲居民"}
          </button>
        ))}
      </span>
    </span>
  ) : null;
  // 匯率出處收進 ⓘ 氣泡（2026-12-11 Camilla）：以前是一行灰字，切到當地貨幣時隱藏，開關中間空一塊、看起來很怪。
  // 切當地貨幣時 ⓘ 照樣在，位置不動
  const currencyToggle = fx ? (
    <span className="inline-flex flex-wrap items-center justify-end gap-x-1.5 gap-y-1 text-sm text-slate-500">
      {residencySwitch && <span className="mr-2.5">{residencySwitch}</span>}
      <span className="whitespace-nowrap">金額顯示</span>
      <InfoTip label="台幣怎麼換算的">台幣是用中央銀行 {fx.date.slice(5).replace("-", "/")} 匯率約略換算</InfoTip>
      <span className="inline-flex overflow-hidden rounded-lg border border-slate-300">
        {(["twd", "local"] as const).map(m => (
          <button key={m} onClick={() => setMoney(m)} className={`whitespace-nowrap px-2.5 py-1 ${money === m ? "bg-slate-900 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}>
            {m === "twd" ? "台幣" : `當地（${localSymbols}）`}
          </button>
        ))}
      </span>
    </span>
  ) : fxFailed ? (
    <span className="text-sm text-slate-500">暫時抓不到匯率，金額用當地貨幣（{localSymbols}）顯示</span>
  ) : null;
  // 手機（2026-12-07 Camilla 選乙）：標題區只留一行說明，幣別改成一顆小按鈕，點了整頁一起換。
  // 原本標題在左、匯率說明與切換在右、「以官網為準」又回左邊，忽左忽右用掉四五行。
  // 按鈕後來從金額句尾搬到標題右邊（2026-12-07 Camilla）：句尾會隨字數換行跑版；放標題旁位置固定，手指也好按
  const moneySwitch = fx ? (
    <button onClick={() => setMoney(m => (m === "twd" ? "local" : "twd"))}
      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-sm text-slate-500"
      aria-label={money === "twd" ? `改用當地貨幣（${localSymbols}）顯示` : "改用台幣顯示"}>
      <span className={money === "twd" ? "font-semibold text-slate-900" : ""}>NT$</span>⇄<span className={money === "local" ? "font-semibold text-slate-900" : ""}>{localSymbols}</span>
    </button>
  ) : null;
  const moneyNote = fx
    ? (money === "twd" ? `・台幣為中央銀行 ${fx.date.slice(5).replace("-", "/")} 匯率約略換算` : "")
    : fxFailed ? `・暫時抓不到匯率，金額用當地貨幣（${localSymbols}）顯示` : "";
  // 手機版（2026-12-11 Camilla 選乙）：跟 NT$⇄€ 一樣是一顆小按鈕放標題列，不多佔一行，下面的分頁位置跟其他地區一樣
  const residencyButton = hasResidentPrice ? (
    <button onClick={() => setResidency(residency ? undefined : "EEA")}
      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-sm text-slate-500"
      aria-label={residency ? "門票價改用非歐洲居民價" : "門票價改用歐洲居民價（歐盟＋冰島、挪威、列支敦斯登）"}>
      <span className={residency ? "" : "font-semibold text-slate-900"}>非歐</span>⇄<span className={residency ? "font-semibold text-slate-900" : ""}>歐洲居民</span>
    </button>
  ) : null;
  // 左欄每一區可以收合（2026-12-01 Camilla：地區、城市一多就超長）。通票兩區只是資訊、不能加進行程，預設收起
  const [sectionOpen, setSectionOpen] = useState<Record<string, boolean>>({ picks: true, attraction: false, transport: false });
  const sectionHeader = (key: string, title: string, border: string, count?: number) => (
    <button onClick={() => setSectionOpen(s => ({ ...s, [key]: !s[key] }))} aria-expanded={sectionOpen[key]}
      className={`flex items-center gap-1 text-base font-semibold text-slate-900 border-l-4 pl-2 hover:text-slate-600 ${border}`}>
      {sectionOpen[key] ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      {title}
      {!sectionOpen[key] && count !== undefined && <span className="text-sm font-normal text-slate-600">（{count}）</span>}
    </button>
  );
  // 看完整比較：哪一段（UJM E 站：右欄精簡、展開成整個畫面寬度）
  const [expanded, setExpanded] = useState<string | null>(null);
  // 手機的返回鍵／返回手勢要回到比價結果，不是離開網站（2026-12-07 Camilla 選甲：完整比較回不去）。
  // 打開時在瀏覽紀錄多放一筆，按返回或「‹ 比價結果」都走 history.back()，由 popstate 統一關掉
  const openFull = (name: string) => {
    window.history.pushState({ fullCompare: name }, "");
    setExpanded(name);
  };
  const closeFull = () => {
    if (window.history.state?.fullCompare) window.history.back();
    else setExpanded(null);
  };
  useEffect(() => {
    const onPop = () => setExpanded(null);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // 回來時價格有變：跟上次存的價格比（只比上次看過的票與通票）
  const changes = useMemo(
    () => (previous && !missingKey ? priceChanges(previous.prices, currentPrices(segments.map(sg => sg.data), itineraryDays)) : []),
    [previous, segments, itineraryDays, missingKey]
  );

  const handleDeleteTrip = () => {
    if (!window.confirm("刪除這份行程？只會從這個瀏覽器刪掉，刪了就找不回來")) return;
    deleteTrip(tripId);
    router.push("/");
  };
  
  // 2. Drag & Drop Logic (Custom Hook)
  // 移動整天：拖曳（桌機把手）與「⇅ 排序」共用
  const handleMoveDay = (from: number, to: number) => {
    moveDay(from, to);
    // 目標天跟著那一天走，不然移完會指到別天
    setTargetDay(t => (t === from ? to : from < to && t > from && t <= to ? t - 1 : from > to && t >= to && t < from ? t + 1 : t));
  };
  const { 
      sensors, 
      activeDragItem, 
      activeDragType, 
      handleDragStart, 
      handleDragOver, 
      handleDragEnd 
  } = useWorkspaceDnd({
      itineraryDays,
      onAddItem: addItem,
      onReorderItem: reorderItem,
      onMoveItem: moveItemBetweenDays,
      onMoveDay: handleMoveDay,
  });

  // 拖整天時只跟「天」比位置；拖地點時不跟整天的區塊比，才會插到地點之間。
  // 拖地點看游標在哪個地點上（2026-12-07 Camilla：插入位置看不出來）：以前比「拖曳卡片的角落離誰最近」，
  // 左欄卡片很寬、每天的區塊很高，游標在第 1 天，卻判成第 2 天。游標在地點上優先算地點，其次算那天；都不在才找最近的
  const collisionDetection: CollisionDetection = (args) => {
    const isDay = args.active.data.current?.type === "day";
    const containers = args.droppableContainers.filter(c => (c.data.current?.type === "day") === isDay);
    if (isDay) return closestCorners({ ...args, droppableContainers: containers });
    const hits = pointerWithin({ ...args, droppableContainers: containers });
    const onItem = hits.filter(h => args.droppableContainers.find(c => c.id === h.id)?.data.current?.type === "itinerary-item");
    if (onItem.length) return onItem;
    // 同一天裡排序、游標在兩個地點中間的交通那行：找最近的地點，排序函式庫才會把地點讓開（不然會跳到最後）
    const laneDay = hits.map(h => args.droppableContainers.find(c => c.id === h.id)?.data.current?.dayIndex).find(d => d !== undefined);
    if (args.active.data.current?.type === "itinerary-item" && laneDay === args.active.data.current?.dayIndex) {
      return closestCenter({ ...args, droppableContainers: containers.filter(c => c.data.current?.type === "itinerary-item" && c.data.current?.dayIndex === laneDay) });
    }
    if (hits.length) return hits;
    return closestCenter({ ...args, droppableContainers: containers });
  };

  // Hydration fix
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const dropAnimation: DropAnimation = {
    sideEffects: defaultDropAnimationSideEffects({
        styles: {
            active: { opacity: '0.4' },
        },
    }),
  };

  // 桌機行程上方的摘要條：跟手機底部那條同一個說法（第一段的最划算方案）。
  // 沒有方案被標最划算時退回「不買通票」，不拿最便宜的：那可能是規則沒算進去的方案（CLAUDE.md 規則 3）
  const desktopBest = (() => {
    // 整份都在冷門地區：比價是拿借來的資料包算的 ¥0，不能寫成「最省錢」（2026-12-16 草圖流程②）
    const first = onlyCold ? undefined : comparisons[0];
    const best = first ? (bestPlan(first.response.comparisonResults)) : undefined;
    if (!first || !best) return "";
    return `${comparisons.length > 1 ? `${first.name} ` : ""}最省錢 ${totalText(best, fmtFor(first.currency))}（${best.planName}）`;
  })();

  return (
    <DndContext 
        id="workspace-dnd-context"
        sensors={sensors} 
        onDragStart={handleDragStart} 
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        collisionDetection={collisionDetection}
        // 拖整天時每天會收起來、位置全變，要一直重新量，不然會對到收起前的位置
        measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
    >
    {/* 桌機兩欄、比價結果放下方（2026-11-30 Camilla 選甲）：三欄並排每欄太窄、字只能很小。
        上面兩欄固定一個螢幕高、各自捲動；結果整列在下面，寬度夠放三個目標卡片 */}
    {/* 左欄再窄一點（2026-12-07 Camilla）：約 38%，原本 5/12；拿掉「收起」按鈕，左欄一直在 */}
    {/* 手機是「整頁不捲、只捲內容區」的 app 殼（2026-12-07 Camilla 選甲）：
        iPhone 網址列在整頁捲動時會縮起來，固定在底部的分頁沒跟著下移，切回行程就多一塊空白。
        整頁不捲，網址列就不會縮，底部分頁放在版面裡（不用 fixed），空白不會出現。代價是網址列一直在，少約一行 */}
    <div className="max-lg:fixed max-lg:inset-x-0 max-lg:top-0 max-lg:h-[100dvh] max-lg:z-30 max-lg:flex max-lg:flex-col max-lg:bg-background lg:grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-6 h-auto">
      
      {/* 左：找地點 */}
      {/* 桌機高度跟著右邊的行程欄（h-0 不撐高這一列、min-h-full 再填滿），兩欄底部才對齊。
          以前左欄固定用畫面高度算，視窗矮的時候右欄比較高，左欄會短一截（2026-12-30 Camilla） */}
      <div className={`min-w-0 max-lg:flex-1 max-lg:min-h-0 max-lg:px-4 max-lg:pt-2 lg:h-0 lg:min-h-full space-y-4 overflow-y-auto lg:pr-4 pb-6 lg:pb-20 scrollbar-hide lg:flex flex-col ${mobileTab === "find" ? "flex" : "hidden"}`}>
        <div className="sticky top-0 bg-background z-10 py-2 space-y-2 border-b pb-4 mb-2">
            <h2 className="text-lg font-semibold flex items-center gap-2">
                加入要去的地方
                {isLoadingCity && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}
            </h2>
            {/* C 站 C1（2026-11-26）：不讓使用者選城市，跟首頁同一個搜尋框。地區由地點決定（PRD 4.2） */}
            <PlaceSearch compact onPicked={handlePicked} />
            {/* 只有一個地區時不寫（2026-12-07 Camilla：意義不明）；行程跨兩個地區才說明會分開比價 */}
            {segments.length > 1 && <p className="text-xs text-slate-500">這份行程分 {segments.length} 個地區比價：{segments.map(sg => sg.name).join("、")}</p>}
            {/* 地區分頁（2026-12-09 Camilla 選甲）：兩區以上才出現 */}
            {/* 有冷門地區時，只有一個熱門地區也出現按鈕：要讓使用者看到那一區沒有資料 */}
            {hotTabs.length + colds.length > 1 && (
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="左邊清單顯示哪個地區">
                {hotTabs.map(k => {
                  const name = REGIONS.find(r => r.key === k)?.name ?? (k === homeKey ? currentData.locationInfo.cityName : k);
                  const on = !viewCold && k === viewKey;
                  return (
                    <button key={k} role="tab" aria-selected={on} onClick={() => { setViewCold(null); setViewKey(k); }}
                      className={`rounded-full border px-3 py-1 text-sm ${on ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"}`}>
                      {name}
                    </button>
                  );
                })}
                {colds.map(c => {
                  const on = c.name === viewCold;
                  return (
                    <button key={`cold-${c.name}`} role="tab" aria-selected={on} onClick={() => setViewCold(c.name)}
                      className={`rounded-full border border-dashed px-3 py-1 text-sm ${on ? "border-slate-500 bg-slate-100 text-slate-700" : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"}`}>
                      {c.name}<span className="ml-1.5 text-xs">{coldTabLabel(coldStatus[c.name])}</span>
                    </button>
                  );
                })}
              </div>
            )}
            {/* 冷門地區說明（乙）：一區一行。熱門地區照常比價，說清楚不影響它；排第幾、預計哪天好也寫在這行（背景讀取，2026-12-16） */}
            {colds.filter(c => coldStatus[c.name]?.status !== "limit").map(c => {
              const note = coldNote(coldStatus[c.name], c.name, dayRangeText(c.days), hotNames);
              return (
                <p key={`cold-note-${c.name}`} className={`rounded-md border px-3 py-2 text-sm ${note.tone === "green" ? "border-emerald-300 bg-emerald-50 text-emerald-900" : "border-amber-300 bg-amber-50 text-amber-900"}`}>
                  {note.text}
                </p>
              );
            })}
            {limitedText && <p className="rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900">{limitedText}</p>}
        </div>
        
        {/* 示範資料警告：說對哪些是真的、哪些還是手寫（lib/demo-notice.ts，2026-12-07 Camilla 選甲） */}
        {viewDemo && !viewCold && (
            <div className="flex items-start gap-1.5 rounded-md border border-amber-300 bg-amber-50 px-3 py-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-sm text-amber-900">
                    <span className="font-semibold">{viewDemo.title}</span>
                    {viewDemo.body}
                </p>
            </div>
        )}

        {/* 「未查價」的說明：桌機放左欄，不佔右邊行程的高度（2026-12-08 Camilla）；手機在行程分頁頂端 */}
        <UnpricedNote days={itineraryDays} className="hidden lg:block" />

        {/* 看冷門地區：沒有熱門景點與通票可列，只留上面的說明 */}
        <div className={`space-y-6 flex-1 ${viewCold ? "hidden" : ""}`}>
             <div className={isLoadingCity ? "opacity-50 pointer-events-none" : "space-y-6"}>

                {/* 1. 熱門 10 個：Google 即時查（C 站 C2） */}
                {/* key 換地區就重新掛載：收合狀態、查詢結果各區自己的 */}
                <PopularPlaces key={viewKey} data={viewData} regionKey={viewRegion?.key} itineraryDays={itineraryDays} focus={viewFocus} onAdd={requestAdd} onMatched={setMatchedIds} addLabel={addLabel} formatPrice={fmtFor(viewData.locationInfo.currencyCode)} />

                {/* 2. 用通票可以省錢的 5 個（C 站 C3，2026-11-26 Camilla 選丙：先做門票涵蓋，交通涵蓋之後做）。熱門清單已經列過的不重複列 */}
                {/* 行程有地點、卻沒有景點被通票涵蓋：整段不出現（2026-12-08 Camilla 選乙）。不然會推薦跟行程無關的景點 */}
                {passPickResult.mode !== "none" && <div className="space-y-3">
                    <div className="flex items-center justify-between">
                         {sectionHeader("picks", passPickResult.mode === "related" ? "行程裡的通票還涵蓋這些" : "附近有通票涵蓋的景點", "border-teal-500", passPickResult.picks.length)}
                         {/* 手機不能拖，按「加入」選天數，不放這個標籤（2026-12-07 Camilla） */}
                         <Badge variant="secondary" className="hidden lg:inline-flex text-xs">拖進行程</Badge>
                    </div>
                    {sectionOpen.picks && <>
                    <p className="text-xs text-muted-foreground">{passPickResult.mode === "related"
                      ? "你的行程已經有景點被這些通票涵蓋，加進行程可能讓通票更划算。要不要買，系統會算"
                      : "還沒排進行程。排進去，系統才會算買通票划不划算"}</p>
                    {passPickResult.picks.length === 0 ? (
                        <p className="text-sm text-slate-500">
                            {passPickResult.coveredTotal > 0
                              ? "通票涵蓋的景點都在上面的熱門景點裡（標「○○涵蓋」）"
                              // 只看 30 公里內之後（2026-12-01），遠處可能有涵蓋景點（函館看不到定山溪），所以說「附近」
                              : "附近的景點沒有通票涵蓋，省錢主要在交通"}
                        </p>
                    ) : passPickResult.picks.map(({ attraction: attr, label, siblings }) => (
                        <ResourceCard
                            key={attr.id}
                            data={{ kind: "attraction", attraction: attr }}
                            currencySymbol={viewData.locationInfo.currencySymbol}
                            formatPrice={fmtFor(viewData.locationInfo.currencyCode)}
                            onAdd={(item) => requestAdd(item)}
                            draggableId={`source-${attr.id}`}
                            note={label}
                            addLabel={addLabel}
                            extra={siblings?.length ? (
                              // 同一張任選票的其他景點：代表卡只佔一格，點了才展開（2026-12-08 Camilla 選乙）
                              <div className="mt-1">
                                <button type="button" onClick={e => { e.stopPropagation(); setOpenGroups(g => ({ ...g, [attr.id]: !g[attr.id] })); }}
                                  onPointerDown={e => e.stopPropagation()}
                                  className="text-xs text-sky-700 hover:underline" aria-expanded={!!openGroups[attr.id]}>
                                  同一張票還可以選另外 {siblings.length} 個 {openGroups[attr.id] ? "▴" : "▾"}
                                </button>
                                {openGroups[attr.id] && (
                                  <ul className="mt-1 divide-y divide-slate-100">
                                    {siblings.map(sb => (
                                      <li key={sb.attraction.id} className="flex items-center justify-between gap-2 py-1 text-xs text-slate-700">
                                        <span className="min-w-0 break-words">{dropLatinParen(sb.attraction.name)}　<span suppressHydrationWarning>{fmtFor(viewData.locationInfo.currencyCode)(sb.ticket.price)}</span></span>
                                        <button type="button" onClick={e => { e.stopPropagation(); requestAdd({ type: "ticket", refId: sb.ticket.id }); }}
                                          onPointerDown={e => e.stopPropagation()}
                                          className="shrink-0 inline-flex items-center gap-1 rounded px-2 py-1 text-slate-600 hover:bg-orange-50 hover:text-primary">
                                          <Plus className="w-3 h-3" />{addLabel}
                                        </button>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            ) : undefined}
                        />
                    ))}
                    </>}
                </div>}

                {/* 3. 通票：只顯示不給加。要不要買是引擎算出來的結論 */}
                {["attraction", "transport"].map(category => {
                    const passes = viewData.passes.filter(p => p.category === category);
                    if (passes.length === 0) return null;
                    return (
                      <div key={category} className="space-y-3">
                        {sectionHeader(category, category === "attraction" ? "景點通票" : "交通通票", category === "attraction" ? "border-teal-500" : "border-blue-500", groupPassSeries(passes, () => "").length)}
                        {sectionOpen[category] && <>
                        {/* AI 讀條款的出處說明：整區說一次、收進 ⓘ（2026-12-01 Camilla：不在每張卡片重複；
                            2026-12-16 Camilla：這類說明統一放 ⓘ）。讀法不同（對話中讀、尚無 AI 獨立核對）分開列，不合併成一句好聽的 */}
                        {(() => {
                          const counts = new Map<string, number>();
                          for (const p of passes) { const n = aiNoteOf(p.rawTerms); if (n) counts.set(n, (counts.get(n) ?? 0) + 1); }
                          const others = passes.length - [...counts.values()].reduce((x, y) => x + y, 0);
                          return (
                            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                              不用自己選，排完行程系統會算要不要買
                              {counts.size > 0 && (
                                <InfoTip label="通票規則怎麼來的" align="right">
                                  {[...counts].map(([note, n]) => <span key={note} className="block">・{note}（{n} 張）</span>)}
                                  {others > 0 && <span className="block">・其餘 {others} 張沒有經過 AI 讀條款</span>}
                                </InfoTip>
                              )}
                            </p>
                          );
                        })()}
                        <div className="space-y-3">
                            {/* 同系列（同一個 groupName）合併成一張卡、版本一行一行列（2026-12-16 Camilla 選丙）；只有一張的照舊 */}
                            {groupPassSeries(passes, p => stripAiNote(p.rawTerms)).map(series => series.passes.length > 1 ? (
                                <PassSeriesCard
                                    key={`series-${series.passes[0].id}`}
                                    series={series}
                                    rides={passRides(series.passes, rideSources)}
                                    describe={p => stripAiNote(p.rawTerms)}
                                    currency={viewData.locationInfo.currencyCode}
                                    formatPrice={p => fmtFor(p.currency ?? viewData.locationInfo.currencyCode)(p.price)}
                                />
                            ) : (
                                <ResourceCard
                                    key={series.passes[0].id}
                                    data={{ kind: "pass", pass: series.passes[0] }}
                                    rides={passRides(series.passes, rideSources)}
                                    currency={viewData.locationInfo.currencyCode}
                                    currencySymbol={viewData.locationInfo.currencySymbol}
                            // 通票用別的貨幣標價（v3.25，決定 61，例 Klook Pass 澳門標港幣）：清單照原文貨幣寫，比價時才換
                            formatPrice={fmtFor(series.passes[0].currency ?? viewData.locationInfo.currencyCode)}
                                />
                            ))}
                        </div>
                        </>}
                      </div>
                    );
                })}

            </div>
        </div>
      </div>

      {/* 右：行程 */}
      {/* 行程區至少 600 高（2026-12-02 Camilla 選丙：筆電螢幕矮時一次只看得到一個地點）。
          欄的高度是「一個螢幕」與「上方＋600」取大的，螢幕矮時整頁多捲一點，行程區不會被壓扁 */}
      <div className={`min-w-0 lg:flex flex-col lg:h-auto lg:min-h-[calc(100vh-8rem)] max-lg:flex-1 max-lg:min-h-0 max-lg:overflow-y-auto max-lg:overflow-x-hidden max-lg:px-4 ${mobileTab === "plan" ? "flex" : "hidden"}`} data-plan-scroll>
         {/* 手機：這一塊跟著內容滑走，只有下面天數那一排固定（2026-12-30 Camilla：標題佔太多畫面） */}
         <div className="flex shrink-0 flex-col gap-2 lg:mb-3 max-lg:pt-2 max-lg:pb-1">
             {/* 結果放到下方之後，拖景點的人看不到結論變了：上面放一條摘要，點了捲到結果（決定同上） */}
             {desktopBest && (
               <button
                 onClick={() => document.getElementById("compare-results")?.scrollIntoView({ behavior: "smooth" })}
                 className="hidden lg:flex items-center justify-between gap-3 rounded-xl bg-slate-900 px-4 py-2 text-base text-white shadow"
                 title={desktopBest}
               >
                 {/* 方案名稱可能很長（兩張通票），截成一行，不擠壓「看比較」 */}
                 <span className="min-w-0 truncate text-left">{desktopBest}</span>
                 <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap">看比較<ChevronDown className="w-4 h-4" /></span>
               </button>
             )}
             {sharedNote && (
               <div className="flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900">
                 <Share2 className="mt-0.5 h-4 w-4 shrink-0" />
                 <p className="flex-1">這是別人分享給你的行程副本，已存在你的瀏覽器。你改了不會影響對方。</p>
                 <button onClick={closeSharedNote} className="tap shrink-0 text-amber-700" aria-label="關掉這個說明"><X className="h-4 w-4" /></button>
               </div>
             )}
             {/* 門票下架被換掉（規則 7.15，決定 177）：金額變了要說原因，不然旅客會以為網站算錯 */}
             {swapNotes.length > 0 && (
               <div className="flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900">
                 <div className="min-w-0 flex-1 space-y-1">
                   {swapNoteLines(swapNotes).map((l, i) => <p key={i}>{l.name && <span className="font-semibold">{l.name}：</span>}{l.text}</p>)}
                 </div>
                 <button onClick={() => setSwapNotes([])} className="tap shrink-0 text-amber-700" aria-label="關掉換票說明"><X className="h-4 w-4" /></button>
               </div>
             )}
             {paste && (
               <PasteSummaryBar note={paste} pendingIds={pendingIds} unscheduledCount={unscheduled.length} noCityCount={noCityIds.length}
                 showTransport={showTransport} onToggleTransport={() => setShowTransport(s => !s)} onUndo={undoPaste} onClose={closePaste} />
             )}
             {/* 標題、存檔狀態、天數、出發日期併成一列（2026-12-02 Camilla 選丙），寬度不夠才換行。
                 手機（2026-12-30 Camilla）：全部收成一行，存檔說明和刪除收進「⋯」 */}
             <div className="flex items-center gap-x-2 lg:flex-wrap lg:gap-x-4 gap-y-1">
                <h2 className="text-lg font-semibold flex shrink-0 items-center gap-1.5 lg:gap-2 whitespace-nowrap">
                  {/* 手機內頁拿掉 logo 列，回首頁改放這裡 */}
                  <Link href="/" className="tap lg:hidden -ml-1 rounded-md p-1 text-slate-500 hover:bg-slate-100" aria-label="回首頁"><Home className="w-4 h-4" /></Link>
                  我的行程
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-normal text-slate-600">{itineraryDays.length} 天</span>
                  {hasAnything && (
                    <button onClick={shareTrip} className="tap inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-0.5 text-sm font-normal text-slate-600 hover:bg-slate-50" title="把這份行程變成一條連結，給旅伴或換裝置打開">
                      <Share2 className="h-3.5 w-3.5" />分享
                    </button>
                  )}
                </h2>
                {/* 自動存在瀏覽器（UJM H 站） */}
                {hasAnything && (
                  <div className="hidden items-start gap-2 lg:flex">
                    {untouchedSample ? (
                      <p className="text-xs text-slate-500">範例行程，改過任何地方就會自動存在這個瀏覽器</p>
                    ) : (
                      <p className="text-xs text-slate-500">
                        ✓ 已自動存在這個瀏覽器・
                        <button onClick={handleDeleteTrip} className="text-teal-700 hover:underline">刪除這份行程</button>
                      </p>
                    )}
                  </div>
                )}
                {/* 出發日期：選填。只限週末、季節性的票要有日期才判斷得了 */}
                <label className="ml-auto hidden items-center gap-2 text-sm text-slate-600 lg:flex">
                  <span className="shrink-0">出發日期</span>
                  <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)}
                    className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-sm" aria-label="出發日期（選填）" />
                  <span className="shrink-0 text-xs text-slate-600">選填</span>
                </label>
                {/* 手機：做成小按鈕，真正的日期框透明疊在上面。日期框在 iPhone 是一片空白、又一定要 16px 才不會放大畫面，直接放太寬 */}
                <label className="relative ml-auto inline-flex shrink-0 items-center gap-1 rounded-md px-1 py-0.5 text-sm text-teal-700 lg:hidden">
                  <CalendarDays className="h-4 w-4" aria-hidden />
                  {startDate ? `${Number(startDate.slice(5, 7))}/${Number(startDate.slice(8, 10))} 出發` : "出發日"}
                  <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)}
                    // 電腦和 Android 點日期框的文字不會打開月曆，要自己叫；不支援的瀏覽器維持原本的行為
                    onClick={e => { try { e.currentTarget.showPicker?.(); } catch { /* 不給開就算了，還是可以打字 */ } }}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0" aria-label="出發日期（選填）" />
                </label>
                {hasAnything && <TripMenu note={untouchedSample ? "範例行程，改過任何地方就會自動存在這個瀏覽器" : "✓ 已自動存在這個瀏覽器"} {...(untouchedSample ? {} : { onDelete: handleDeleteTrip })} />}
             </div>
             {shareResult && (
               <div className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
                 <div className="min-w-0 flex-1">
                   <p>{shareResult.copied ? "✓ 已複製連結，貼給朋友就能打開這份行程的副本。" : "複製不了，請自己選取下面的連結複製："}
                     <span className="text-slate-500">拿到連結的人都看得到這份行程；之後再改，對方那份不會跟著變。</span></p>
                   {!shareResult.copied && (
                     <input readOnly value={shareResult.url} onFocus={e => e.currentTarget.select()} className="mt-1 w-full rounded border border-slate-200 px-2 py-1 text-xs" aria-label="分享連結" />
                   )}
                 </div>
                 <button onClick={() => setShareResult(null)} className="tap shrink-0 text-slate-600" aria-label="關掉"><X className="h-4 w-4" /></button>
               </div>
             )}
         </div>
         <div className="lg:flex-1 lg:basis-0 lg:min-h-[600px] lg:overflow-hidden lg:border lg:rounded-xl lg:shadow-inner lg:bg-slate-50/50">
            <ItineraryBoard
                days={itineraryDays}
                onRemoveItem={removeItemMon}
                startDate={startDate}
                ticketNames={ticketNames}
                ticketInfo={ticketInfo}
                stayOf={stayOf}
                freeTickets={freeTickets}
                formatPriceIn={fmtFor}
                legs={legsByGroup.flat()}
                legViews={legViews}
                onPickOption={pickOption}
                {...(customShown ? { onResetPicks: resetPicks } : {})}
                onSetLodging={handleSetLodging}
                hubs={[...new Map([currentData, ...segments.map(sg => sg.data)].flatMap(d => d.hubs).map(h => [h.id, h])).values()]}
                onSetEndpoint={setEndpoint}
                onSetStartTime={setStartTime}
                onSetDrive={setDrive}
                placeHint={placeHint}
                unscheduled={unscheduled}
                itemActions={itemActions}
                currencySymbol={currentData.locationInfo.currencySymbol}
                customMoney={customMoney}
                            formatPrice={fmtFor(currentData.locationInfo.currencyCode)}
                dayActions={{
                  onAddDay: () => { addDay(); setTargetDay(itineraryDays.length + 1); },
                  onRemoveDay: removeDay,
                  onCopyItem: copyItem,
                  onMoveDay: handleMoveDay,
                  // 手機加入時本來就會問第幾天，不需要目標天
                  ...(isMobile ? {} : { targetDay, onSelectTarget: setTargetDay }),
                }}
            />
         </div>
      </div>

      {/* 下方：比價結果（整列） */}
      <div id="compare-results" className={`min-w-0 lg:col-span-full scroll-mt-4 max-lg:flex-1 max-lg:min-h-0 max-lg:overflow-y-auto max-lg:px-4 max-lg:pt-2 lg:h-auto lg:overflow-visible pb-6 lg:pb-20 lg:block ${mobileTab === "results" ? "block" : "hidden"}`}>
         {/* 手機標題區：一行標題＋一行說明（乙）。幣別按鈕放標題右邊（2026-12-07 Camilla）：
             以前放在「總共…，比全部單買省…」句尾，切幣別字數一變，按鈕一下在第二行、一下在第三行 */}
         <div className="lg:hidden mb-3">
           <div className="flex items-center justify-between gap-2">
             <h2 className="text-lg font-semibold flex items-baseline gap-2">比價結果{comparingNote}</h2>
             {comparisons.length > 0 && <span className="flex items-center gap-1.5">{residencyButton}{moneySwitch}</span>}
           </div>
           {comparisons.length > 0 && (
             <p className="mt-0.5 text-xs text-slate-500" suppressHydrationWarning>購買前請以官網為準{moneyNote}</p>
           )}
         </div>
         <div className="hidden lg:flex flex-wrap items-center justify-between gap-2 mb-4">
           <h2 className="text-lg font-semibold flex items-baseline gap-2">比價結果{comparingNote}</h2>
           {/* 抓不到匯率時沒有幣別切換，門票價開關自己放右邊 */}
           {comparisons.length > 0 && (fx ? currencyToggle : (
             <span className="inline-flex flex-wrap items-center justify-end gap-x-4 gap-y-1">{residencySwitch}{currencyToggle}</span>
           ))}
           {/* 以官網為準（2026-12-07 Camilla 選甲：放在結果標題下一行灰字）。整頁只說一次：
               每張方案都放會重複到沒人看；放頁尾等於沒放。佔滿一整列，才會換行到標題下方 */}
           {comparisons.length > 0 && (
             <p className="basis-full text-xs text-slate-500 inline-flex items-center gap-1">
               <Info className="w-3.5 h-3.5 shrink-0" />票價與規則整理自官方公告，購買前請以官網為準
             </p>
           )}
         </div>
         {missingNote && <div className="mb-3">{missingNote}</div>}
         {/* 這次打開才讀好的冷門地區（通知甲：只在網站上，回來打開才看到）。已經看過的下次不再說 */}
         {justRead.map(j => (
           <div key={j.name} className="mb-3 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900">
             {j.name}讀好了：多了 {j.passCount} 張通票，比價已經把{j.name}算進去。
           </div>
         ))}
         {onlyCold ? (
             // 整份都在冷門地區（2026-12-16 草圖流程②）：以前這裡用借來的北海道資料包算出 ¥0「全部單買最划算」，
             // 冷門地點根本沒算進去，容易被當成結論。改說還在排隊、這段先不算
             <div className="space-y-3">
               {colds.map(c => {
                 const t = coldResultText(coldStatus[c.name], c.name);
                 return (
                   <div key={`cold-result-${c.name}`} className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-5">
                     <p className="font-semibold text-slate-800">{t.title}</p>
                     <p className="mt-1 text-sm text-slate-600">{t.body}</p>
                   </div>
                 );
               })}
             </div>
         ) : comparisons.length ? (
             <div className="space-y-6">
               {/* 回來時價格有變（UJM H 站）：放最上面 */}
               {previous && changes.length > 0 && (
                 <PriceChangeBanner changes={changes} previous={previous} segments={comparisons} fx={fx} />
               )}
               {/* 跨區通票連到不同貨幣、但查不到匯率（決定 52）：先分開比，說清楚通票合起來用可能更划算，不讓使用者以為通票不划算 */}
               {(fx || fxFailed) && segments.some(sg => sg.splitByCurrency) && (
                 <p className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                   {segments.filter(sg => sg.splitByCurrency).map(sg => sg.name).join("、")}有同一張通票都能用，但貨幣不同、{fx ? "其中有貨幣查不到匯率" : "暫時抓不到匯率"}，這裡先分開比。通票合起來用可能更划算，請自己把兩段加起來比。
                 </p>
               )}
               {/* 整趟總計（約 NT$）：跨好幾段時放最上面（Camilla 選乙） */}
               {comparisons.length > 1 && <TripTotal segments={comparisons} fx={fx} />}
               {comparisons.map(c => (
                 <div key={c.name}>
                   {/* 桌機直接展開明細（2026-12-01 Camilla 選甲）；手機維持精簡版＋全螢幕完整比較 */}
                   <div className="hidden lg:block">
                     <FullCompare inline onStartDate={setStartDate} legViews={legViews} onPickOption={pickOption} view={views[c.name]} onView={setView(c.name)} segment={c} fmt={fmtFor(c.currency)} showName={comparisons.length > 1} />
                   </div>
                   <div className="lg:hidden">
                     <GoalResults
                       onStartDate={setStartDate}
                       view={views[c.name]}
                       onView={setView(c.name)}
                       segment={c}
                       fmt={fmtFor(c.currency)}
                       showName={comparisons.length > 1}
                       onExpand={() => openFull(c.name)}
                     />
                   </div>
                 </div>
               ))}
               <FeedbackButton result={feedbackResult} trip={feedbackTrip} dayCount={itineraryDays.length} />
             </div>
         ) : (
             <div className="h-64 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-muted-foreground p-8 text-center bg-slate-50">
                 {missingKey ? (
                   // 行程有東西、只是別區的資料還沒到：不能叫旅客「把景點加進行程」，看起來像行程不見了
                   <p>{missingFailed ? "拿到資料後，這裡會算出最划算的買法" : "正在載入通票資料…"}</p>
                 ) : (
                   <>
                   <p className="mb-2"><span className="hidden lg:inline">把景點拖進行程</span><span className="lg:hidden">把景點加進行程</span>，這裡會即時算出最划算的買法</p>
                   <p className="text-sm">行程每改一次就重算一次，不用按按鈕</p>
                   </>
                 )}
             </div>
         )}
      </div>
      
      {/* 手機版底部：三個分頁（2026-11-27 Camilla 同意），比價結果分頁上寫最省錢金額 */}
      {(() => {
        const first = onlyCold ? undefined : comparisons[0];
        const best = first ? (bestPlan(first.response.comparisonResults)) : undefined;
        const fmtBest = best && first ? totalText(best, fmtFor(first.currency)) : "";
        const tabs = [
          { k: "find" as const, label: "找地點", Icon: SearchIcon },
          { k: "plan" as const, label: "行程", Icon: CalendarDays },
          { k: "results" as const, label: "比價結果", Icon: Receipt },
        ];
        return (
          <div className="lg:hidden shrink-0 z-40">
            <nav className="grid grid-cols-3 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)]">
              {tabs.map(({ k, label, Icon }) => (
                <button key={k} onClick={() => setMobileTab(k)}
                  className={`flex flex-col items-center gap-0.5 py-2 text-xs ${mobileTab === k ? "text-teal-700 font-semibold" : "text-slate-500"}`}>
                  <Icon className="w-5 h-5" />
                  {/* 最省錢金額直接寫在分頁上（2026-12-07 Camilla 選甲：原本的黑條擋住行程） */}
                  {k === "results" && best ? <span className="leading-tight" suppressHydrationWarning>{label}<span className="block font-semibold text-teal-700">{fmtBest}</span></span> : label}
                </button>
              ))}
            </nav>
          </div>
        );
      })()}

      {/* 手機版：加到第幾天 */}
      {pendingAdd && (
        <div className="lg:hidden fixed inset-0 z-50 flex items-end bg-black/30" onClick={() => setPendingAdd(null)}>
          <div className="w-full rounded-t-2xl bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]" onClick={e => e.stopPropagation()}>
            <p className="text-base font-semibold text-slate-900">
              「{pendingAdd.type === "ticket" ? (ticketNameOf(pendingAdd, ticketNames)?.split("　")[0] ?? "這個景點") : pendingAdd.name}」加到第幾天？
            </p>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {itineraryDays.map(d => (
                <button key={d.dayIndex} onClick={() => addToDay(d.dayIndex)} className="rounded-lg border border-slate-300 py-2 text-base text-slate-800 hover:bg-slate-50">
                  第 {d.dayIndex} 天
                </button>
              ))}
              <button onClick={() => addToDay("new")} className="rounded-lg border border-dashed border-slate-300 py-2 text-base text-slate-600">＋新的一天</button>
            </div>
            <button onClick={() => setPendingAdd(null)} className="mt-3 w-full py-2 text-base text-slate-500">取消</button>
          </div>
        </div>
      )}

      {/* 完整比較：整個畫面寬度（UJM E 站） */}
      {expanded && (() => {
        const c = comparisons.find(x => x.name === expanded);
        return c ? <FullCompare onStartDate={setStartDate} legViews={legViews} onPickOption={pickOption} view={views[c.name]} onView={setView(c.name)} segment={c} fmt={fmtFor(c.currency)} moneySwitch={moneySwitch} residencySwitch={residencyButton} moneyNote={moneyNote.replace(/^・/, "")} onClose={closeFull} /> : null;
      })()}

      {/* Drag Overlay - Client Only Portal */}
      {mounted && createPortal(
          <DragOverlay dropAnimation={dropAnimation}>
            {activeDragItem ? (
                <div className="w-[300px] cursor-grabbing">
                    <div className="shadow-2xl ring-2 ring-primary rounded-xl overflow-hidden bg-background scale-105">
                         {/* 拖曳中的資源卡資料原樣就是 ResourceData（resource-card 放進 itemData 的那包）。
                             以前多塞一個 type: "attraction"，但沒有任何地方讀它，型別收緊後拿掉 */}
                         {activeDragType === "resource" && activeDragItem.kind ? (
                             <ResourceCard 
                             data={activeDragItem as ResourceData} 
                             currencySymbol={currentData.locationInfo.currencySymbol}
                            formatPrice={fmtFor(currentData.locationInfo.currencyCode)} 
                          />
                         ) : (
                             // 拖曳中的預覽：顯示名稱（原本顯示「?」與內部 id，看不出拖的是什麼）
                             <div className="bg-white border p-3 rounded-lg shadow-lg flex items-center gap-3">
                                 <GripVertical className="w-4 h-4 text-slate-600" />
                                 <div className="font-medium text-base truncate">
                                   {activeDragType === "day" ? `DAY ${activeDragItem.dayIndex}`
                                     : activeDragType === "resource" ? activeDragItem.label
                                     : activeDragItem.type === "ticket" ? (ticketNameOf(activeDragItem as { refId: string; siteId?: string }, ticketNames) ?? "門票")
                                     : activeDragItem.name}
                                 </div>
                             </div>
                         )}
                    </div>
                </div>
            ) : null}
        </DragOverlay>,
        document.body
      )}

    </div>
    </DndContext>
  );
}
