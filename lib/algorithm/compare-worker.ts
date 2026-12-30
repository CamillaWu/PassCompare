/**
 * 比價的背景執行緒（2026-12-12 Camilla 選乙，程式審查 高1 的後續）。
 *
 * 為什麼要有：比價是在瀏覽器裡算的，倫敦、香港這種同一種通票有很多天數版本的地區，行程排滿時一次要算好幾秒，
 * 在畫面那條執行緒算，整頁會卡住不能點。搬到這裡算，畫面照常能操作，結果算好再換上去。
 * 算法完全不變：這裡只是呼叫同一個 comparePlans，同樣的輸入還是同樣的輸出（CLAUDE.md 規則 3）。
 * 甲案（同一種通票的不同天數不互相組合）會改變結果，所以沒選。
 */
import { addAlternatives, compareCheapest, type PricingOutput } from "./pricing-engine";
import type { CompareRequest } from "../types/schema";

export interface CompareJob { id: number; requests: CompareRequest[] }
/** partial＝只有主結果，最省時間、折衷、你選的還在算（v3.37，決定 104） */
export interface CompareDone { id: number; outputs: PricingOutput[]; partial: boolean }

self.onmessage = (e: MessageEvent<CompareJob>) => {
  const { id, requests } = e.data;
  // 分兩次回：主結果先顯示，等的時間跟以前一樣；另外三個方案要重算好幾次，算好再補
  const main = requests.map(r => compareCheapest(r));
  self.postMessage({ id, outputs: main, partial: true } satisfies CompareDone);
  self.postMessage({ id, outputs: requests.map((r, i) => addAlternatives(r, main[i])), partial: false } satisfies CompareDone);
};
