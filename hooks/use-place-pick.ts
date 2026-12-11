"use client";

import { useEffect, useRef, useState } from "react";
import { noteDegraded, PLACE_SERVICE_DOWN } from "@/lib/degraded";
import { searchNotice } from "@/lib/places/search-notice";
import type { Lodging } from "@/lib/types/schema";

export interface PlaceSuggestion { placeId: string; mainText: string; secondaryText: string }
export interface NearbyStation { placeId: string; name: string; lat: number; lng: number }

/** 搜尋框選定的地點。countryCode 只有起訖點用得到（v3.9 決定 43），住宿不存 */
export type PickedPlace = Required<Pick<Lodging, "name" | "lat" | "lng" | "placeId" | "kind">> & { countryCode?: string };

/**
 * 住宿與每天起訖點共用的搜尋流程（v3.8 決定 42、v3.9 決定 43）：
 * 自動建議（session token，選定後查基本欄位結束 session，PRD 4.2 計費）→ 查座標 →
 * 搜到區域不直接用，先列附近 2～3 個車站讓人選（區域中心可能在公園裡，交通時間不準）。
 * 抽出來是為了「整個產品只有一種加地點的操作」（PRD 4.2 2026-11-26），兩個地方行為不會走樣。
 */
export function usePlacePick(onPick: (p: PickedPlace) => void) {
  const [input, setInputRaw] = useState("");
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  /** 搜到區域時暫存：等使用者選車站或「就用這個區域」 */
  const [area, setArea] = useState<{ picked: PickedPlace; stations: NearbyStation[] } | null>(null);
  const session = useRef("");
  const newSession = () => { session.current = crypto.randomUUID(); };

  useEffect(() => {
    if (!session.current) newSession();
    const text = input.trim();
    if (!text) return;
    // 打字停 300 毫秒才查：每次建議都算一次請求（前 12 次計費）
    const t = setTimeout(async () => {
      const res = await fetch("/api/places/autocomplete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: text, sessionToken: session.current }),
      }).then(r => r.json()).then(j => { noteDegraded(j); return j; }).catch(() => ({ suggestions: [], error: "連線失敗" }));
      setSuggestions(res.suggestions ?? []);
      // 出錯或找不到都要說出來，不然看起來像沒反應
      setMessage(searchNotice(res, text));
    }, 300);
    return () => clearTimeout(t);
  }, [input]);

  /** 打字：清掉暫存的區域；清空時收起建議與訊息 */
  const setInput = (v: string) => {
    setInputRaw(v);
    setArea(null);
    if (!v.trim()) { setSuggestions([]); setMessage(null); }
  };

  /** 收起所有暫存（取消、按 Esc） */
  const reset = () => { setInputRaw(""); setSuggestions([]); setArea(null); setMessage(null); };

  const finish = (p: PickedPlace) => {
    onPick(p);
    reset();
  };

  const choose = async (s: PlaceSuggestion) => {
    setLoading(true);
    setMessage(null);
    setSuggestions([]);
    const q = new URLSearchParams({ placeId: s.placeId, sessionToken: session.current });
    const res = await fetch(`/api/places/details?${q}`).then(r => r.json()).then(j => { noteDegraded(j); return j; }).catch(() => ({ found: false, error: "連線失敗" }));
    newSession();
    // 服務出錯（連不上、逾時、HTTP 錯誤、配額）跟真的查不到座標分開說（2026-12-10 Camilla 選甲）：原本都說「換個寫法」，使用者會以為自己打錯
    if (!res.found) { setLoading(false); setMessage(res.error ? PLACE_SERVICE_DOWN : "查不到這個地方的位置，換個寫法再試一次"); return; }
    // 示範地點（配額用完時）沒有 kind、也沒有國家：當一般地點、當作同一個國家
    const picked: PickedPlace = {
      name: s.mainText, placeId: s.placeId, lat: res.lat, lng: res.lng, kind: res.kind ?? "place",
      ...(res.countryCode ? { countryCode: res.countryCode } : {}),
    };
    if (picked.kind !== "area") { setLoading(false); finish(picked); return; }
    const near = await fetch(`/api/places/stations?${new URLSearchParams({ lat: String(res.lat), lng: String(res.lng) })}`)
      .then(r => r.json()).then(j => { noteDegraded(j); return j; }).catch(() => ({ stations: [], error: "連線失敗" }));
    setLoading(false);
    // 附近找不到車站（或配額用完、出錯）：直接用區域，比價時計算前提會寫是估算。
    // 出錯時多說一句，不然使用者不知道為什麼沒有車站可選
    if (!near.stations?.length) {
      finish(picked);
      if (near.error) setMessage("暫時查不到附近車站，先用區域估算；之後可以點名稱換成車站");
      return;
    }
    setArea({ picked, stations: near.stations });
  };

  /** 區域旁的車站：選了存成車站，國家沿用區域的 */
  const pickStation = (st: NearbyStation) => {
    if (!area) return;
    finish({ name: st.name, placeId: st.placeId, lat: st.lat, lng: st.lng, kind: "station", ...(area.picked.countryCode ? { countryCode: area.picked.countryCode } : {}) });
  };

  return { input, setInput, suggestions, loading, message, area, choose, finish, pickStation, reset };
}
