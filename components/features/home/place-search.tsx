"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2, MapPin, Search } from "lucide-react";
import { noteDegraded, PLACE_SERVICE_DOWN } from "@/lib/degraded";
import { searchNotice } from "@/lib/places/search-notice";
import { PasteItinerary, looksLikeItinerary } from "./paste-itinerary";
import { clipboardImages } from "@/lib/paste/files";
import type { StayKind } from "@/lib/types/schema";

interface Suggestion { placeId: string; mainText: string; secondaryText: string }

/** 選定的地點：名稱用建議清單的，座標只拿來判斷地區與對景點，不存（PRD 4.2） */
export interface PickedPlace {
  name: string; placeId: string; lat: number; lng: number;
  /** 熱門地區；null＝冷門地區（coldName 是排隊用的城市名，UJM B 站背景讀取 2026-12-16） */
  region: { key: string; name: string } | null;
  coldName?: string;
  /**
   * 選到的是城市或區域（2026-11-30 Camilla 選甲）。城市沒有門票可比，不能當景點加進行程；
   * 改打開那個城市的熱門景點清單讓使用者挑。判斷跟住宿搜尋框同一套（Google 類型，基本欄位，不多花錢）
   */
  isArea: boolean;
  /** 餐飲、商店（Google 類型判斷，不多花錢）：不對門票（2026-12-02 Camilla） */
  foodShop?: boolean;
  /** 待多久的級別（規則 3.5），伺服器從 Google 種類換算 */
  stayKind?: StayKind;
}

/**
 * 整份行程都在冷門地區時，規劃頁借哪個地區的資料包開（地區判斷 PR 129 的做法：借北海道、藏起北海道分頁）。
 * 冷門地點不對門票、不算進比價，借來的資料不會被用到
 */
export const COLD_HOST = "hokkaido";

/** 「試試看」（UJM A 站決定乙）：點了就加進行程。都是熱門地區、對得到景點清單的 */
const EXAMPLES = [
  { label: "函館山", region: "hokkaido", place: "函館山纜車" },
  { label: "五稜郭塔", region: "hokkaido", place: "五稜郭塔" },
  { label: "景福宮", region: "seoul", place: "景福宮" },
];

/**
 * 首頁搜尋框（UJM A 站，2026-11-26）。不問城市：選一個地點，系統照距離判斷地區（PRD 4.2）。
 * 自動建議用 session token，選定後查座標結束 session（PRD 4.2 計費）。
 */
export function PlaceSearch({ onPicked, compact = false }: {
  /** 規劃畫面用（C 站 C1）：選定後交給畫面處理；沒給就是首頁，直接打開那個地區 */
  onPicked?: (place: PickedPlace) => string | void | Promise<string | void>;
  compact?: boolean;
} = {}) {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  // 鍵盤選的那一筆（2026-11-30 Camilla 選甲：Enter 選亮起的那筆，預設第一筆）
  const [active, setActive] = useState(0);
  // 清單還沒出來就按了 Enter：等清單回來直接選第一筆，不讓使用者覺得「沒反應」
  const enterPending = useRef(false);
  const session = useRef<string>("");
  // 貼上行程（UJM 入口二，2026-12-02 Camilla）：只在首頁。貼進來的有換行或超過 40 字，就切成大輸入框
  const [pasteText, setPasteText] = useState<string | null>(null);
  const [pasteImages, setPasteImages] = useState<File[]>([]);
  // 復原（規劃頁的總結列）：原文放回輸入框
  useEffect(() => {
    if (onPicked) return;
    try {
      const back = window.sessionStorage.getItem("paste-restore");
      // 原文放在 sessionStorage（瀏覽器才有），只能掛到瀏覽器後在 effect 裡讀；讀完就刪，只會設一次，不會連鎖重畫
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (back) { window.sessionStorage.removeItem("paste-restore"); setPasteText(back); }
    } catch { /* 讀不到就算了 */ }
  }, [onPicked]);
  const newSession = () => { session.current = crypto.randomUUID(); };


  const choose = async (s: Suggestion) => {
    setLoading(true);
    setMessage(null);
    const q = new URLSearchParams({ placeId: s.placeId, sessionToken: session.current });
    const res = await fetch(`/api/places/details?${q}`).then(r => r.json()).then(j => { noteDegraded(j); return j; }).catch(() => ({ found: false, error: "連線失敗" }));
    newSession(); // session 結束，下一次搜尋用新的
    setLoading(false);
    setSuggestions([]);
    // 服務出錯（連不上、逾時、HTTP 錯誤、配額）跟真的查不到座標分開說（2026-12-10 Camilla 選甲）：原本都說「換個寫法」，使用者會以為自己打錯
    if (!res.found) { setMessage(res.error ? PLACE_SERVICE_DOWN : "查不到這個地點的位置，請換個寫法再試一次"); return; }
    if (!res.region && !res.coldName) {
      // 不在熱門地區、地址裡也找不到城市（海上、國界附近）：沒辦法排隊，只能老實說
      setMessage(`「${s.mainText}」附近還沒有通票資料，也認不出在哪個城市，沒辦法排進讀取。`);
      return;
    }
    const picked: PickedPlace = { name: s.mainText, placeId: s.placeId, lat: res.lat, lng: res.lng, region: res.region ?? null, ...(res.region ? {} : { coldName: res.coldName }), isArea: res.kind === "area", foodShop: !!res.foodShop, ...(res.stayKind ? { stayKind: res.stayKind } : {}) };
    if (onPicked) {
      // 畫面回傳一句話就顯示（例如換地區的說明），沒回傳就清空輸入框
      // 別區的地點要先下載那一區的資料包，等的時候沿用搜尋中的轉圈
      setLoading(true);
      const note = await onPicked(picked);
      setLoading(false);
      if (note) setMessage(note); else setInput("");
      return;
    }
    // 冷門地區（UJM B 站背景讀取，2026-12-16 Camilla 選乙＋草圖流程①）：以前只說「沒資料」不讓加；
    // 改成照樣加進行程（標在別的地區），規劃頁會排進讀取、說排第幾。城市本身也照加：冷門地區沒有熱門景點清單可以改列
    if (!res.region) {
      router.push(`/search?${new URLSearchParams({ q: COLD_HOST, place: s.mainText, pid: s.placeId, cold: res.coldName, ...(Number.isFinite(res.lat) && Number.isFinite(res.lng) ? { lat: String(res.lat), lng: String(res.lng) } : {}) })}`);
      return;
    }
    // 首頁選到城市：不加進行程，打開地區、熱門景點先列這個城市的（near 只拿來挑城市，不存）
    const go = picked.isArea
      ? new URLSearchParams({ q: res.region.key, near: `${res.lat},${res.lng}` })
      : new URLSearchParams({ q: res.region.key, place: s.mainText, pid: s.placeId, lat: String(res.lat), lng: String(res.lng), ...(res.foodShop ? { fs: "1" } : {}), ...(res.stayKind ? { sk: res.stayKind } : {}) });
    router.push(`/search?${go}`);
  };

  // 自動建議。放在 choose 下面：Enter 早按時要呼叫 choose，寫在它前面時 lint 會報「宣告前就使用」。
  // 實際跑的時候不會出錯（300 毫秒後才呼叫，那時 choose 早就宣告了），搬位置只是讓順序跟讀的順序一致；
  // hooks 的呼叫順序沒變（choose 不是 hook），所以行為不變
  useEffect(() => {
    if (!session.current) newSession();
    const text = input.trim();
    if (!text || pasteText !== null) return; // 清空輸入框時，建議由 onChange 清掉；貼上行程時不查建議
    // 打字停 300 毫秒才查：每次建議都算一次請求（前 12 次計費）
    const t = setTimeout(async () => {
      const res = await fetch("/api/places/autocomplete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: text, sessionToken: session.current }),
      }).then(r => r.json()).then(j => { noteDegraded(j); return j; }).catch(() => ({ suggestions: [], error: "連線失敗" }));
      const list: Suggestion[] = res.suggestions ?? [];
      setSuggestions(list);
      setActive(0);
      // 出錯或找不到都要說出來，不然看起來像沒反應
      setMessage(searchNotice(res, text));
      // 建議還沒回來就按了 Enter：等回來直接選第一筆；沒有建議時上面那句已經說明原因
      if (enterPending.current) {
        enterPending.current = false;
        if (list.length) choose(list[0]);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [input, pasteText]);

  // 點建議清單以外的地方就收起來（2026-12-08 Camilla：不小心跳出來，點空白處也不會消失，擋住下面的景點）。
  // 用 pointerdown 而不是 click：清單裡的按鈕在 click 之前就會被這裡判斷成「裡面」，不影響選取
  const boxRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!suggestions.length) return;
    const close = (e: PointerEvent) => { if (!boxRef.current?.contains(e.target as Node)) setSuggestions([]); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [suggestions.length]);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // 注音、日文輸入法選字時按的 Enter 是在確定文字，不是送出
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (e.key === "ArrowDown" && suggestions.length) { e.preventDefault(); setActive(i => (i + 1) % suggestions.length); }
    else if (e.key === "ArrowUp" && suggestions.length) { e.preventDefault(); setActive(i => (i - 1 + suggestions.length) % suggestions.length); }
    else if (e.key === "Escape") setSuggestions([]);
    else if (e.key === "Enter") {
      e.preventDefault();
      if (loading) return;
      if (suggestions.length) choose(suggestions[Math.min(active, suggestions.length - 1)]);
      else if (input.trim()) enterPending.current = true;
    }
  };

  if (pasteText !== null) {
    return (
      <div className="w-full max-w-xl mx-auto text-left">
        <PasteItinerary text={pasteText} setText={setPasteText} initialFiles={pasteImages} onExit={line => { setPasteText(null); setPasteImages([]); setInput(line ?? ""); }} />
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto text-left">
      <div ref={boxRef} className="relative">
        <Search className={`absolute top-1/2 -translate-y-1/2 text-slate-600 ${compact ? "left-3 w-4 h-4" : "left-4 w-5 h-5"}`} />
        <input
          value={input}
          onChange={e => {
            // 單行輸入框會吃掉換行，所以貼上在 onPaste 處理；這裡處理一路打字打超過 40 字的
            if (!onPicked && looksLikeItinerary(e.target.value)) { setPasteText(e.target.value); setSuggestions([]); return; }
            setInput(e.target.value); setMessage(null); if (!e.target.value.trim()) setSuggestions([]);
          }}
          onPaste={e => {
            if (onPicked) return;
            // 貼的是圖片：切到行程框，圖片一起帶過去（規則 1.23）
            const images = clipboardImages(e.clipboardData.files, e.clipboardData.getData("text"));
            if (images.length) { e.preventDefault(); setPasteImages(images); setPasteText(input); setSuggestions([]); return; }
            const pasted = e.clipboardData.getData("text");
            if (!looksLikeItinerary(input + pasted)) return;
            e.preventDefault();
            setPasteText(input + pasted);
            setSuggestions([]);
          }}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-expanded={suggestions.length > 0}
          aria-autocomplete="list"
          placeholder={onPicked ? "搜尋要去的地方，例如：函館山、景福宮" : "搜尋要去的地方，或貼上整份行程"}
          aria-label="搜尋要去的地方"
          className={compact
            ? "w-full h-10 pl-10 pr-10 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:border-primary"
            : "w-full h-14 pl-12 pr-12 rounded-2xl border-2 border-slate-200 bg-white text-lg shadow-sm focus:outline-none focus:border-primary"}
        />
        {loading && <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 animate-spin text-slate-600" />}
        {suggestions.length > 0 && (
          <div className="absolute z-10 mt-2 w-full rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden">
            {suggestions.map((s, i) => (
              <button
                key={s.placeId}
                role="option"
                aria-selected={i === active}
                onClick={() => choose(s)}
                onMouseEnter={() => setActive(i)}
                className={`w-full flex items-start gap-2 px-4 py-2.5 text-left ${i === active ? "bg-orange-50" : ""}`}
              >
                <MapPin className="w-4 h-4 mt-1 shrink-0 text-slate-600" />
                <span>
                  <span className="block text-slate-900">{s.mainText}</span>
                  {s.secondaryText && <span className="block text-xs text-slate-500">{s.secondaryText}</span>}
                </span>
              </button>
            ))}
            {/* Google 條款：自動建議要標示 */}
            <div className="flex justify-between px-4 py-1.5 text-xs text-slate-600 border-t border-slate-100">
              <span>↑↓ 換一筆，Enter 選定</span>
              <span>Powered by Google</span>
            </div>
          </div>
        )}
      </div>

      {message && <p className="mt-3 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">{message}</p>}

      {!onPicked && (
        <button onClick={() => { setPasteText(input); setSuggestions([]); }} className="tap mt-3 text-sm text-primary font-medium hover:underline">
          已經有行程？貼上文字或上傳檔案 →
        </button>
      )}

      {!onPicked && <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-slate-500">試試看：</span>
        {EXAMPLES.map(e => (
          <button
            key={e.label}
            onClick={() => router.push(`/search?${new URLSearchParams({ q: e.region, place: e.place })}`)}
            className="tap-sm rounded-full border border-slate-200 bg-white px-3 py-1 text-slate-700 hover:border-primary hover:text-primary"
          >
            {e.label}
          </button>
        ))}
      </div>}
    </div>
  );
}
