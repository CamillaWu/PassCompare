import { getMockData } from "./mock/data";
import { regionData, setRegionSource } from "./multi-region";
import { REGIONS } from "./regions";
import { retiredRegions } from "./itinerary/retired-tickets";
import { REGION_INDEX } from "./region-index";

/**
 * 伺服器與腳本用的資料來源：全部熱門地區都在程式裡，要哪一區直接拿。
 *
 * ⚠️ 瀏覽器會用到的檔案（"use client" 的元件、它們引用的 lib）不能引用這個檔，也不能引用 lib/mock/data：
 * 一引用，24 區資料又會整包塞回手機（2027-01-02 以前就是這樣，壓縮後 1.3 MB）。瀏覽器用 lib/region-loader.ts 一區一區拿
 */
setRegionSource(getMockData);

export { regionData };

/** 每張門票在哪個地區（門票 id → 地區代號）。打開存好的行程時給瀏覽器，它才知道要先拿哪幾區的資料包 */
let index: Record<string, string> | undefined;
export function ticketRegions(): Record<string, string> {
  return (index ??= { ...retiredRegions(), ...Object.fromEntries(REGION_INDEX.flatMap(r => regionData(r.key).attractions.flatMap(a => a.ticketOptions.map(t => [t.id, r.key] as const)))) });
}

/** 是不是熱門地區的代號（網址帶進來的要先檢查：getMockData 遇到不認得的會回東京） */
export const isRegionKey = (key: string) => REGIONS.some(r => r.key === key && !key.startsWith("bg:"));
