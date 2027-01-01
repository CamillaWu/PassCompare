import { hasRegionData, setRegionData } from "./multi-region";
import type { SearchResults } from "./types/schema";

/**
 * 瀏覽器一區一區拿資料包（2027-01-02）：打開的那一區跟著頁面來，行程跨到別區、或搜到別區的地點時才拿那一區。
 * 資料包是部署時先做好的靜態檔（app/api/region-data/[key]），由 CDN 直接給，不經過伺服器計算
 */
const loading = new Map<string, Promise<void>>();

/** 手機網路常斷一下就好，先自己重試；間隔拉長，真的斷線時不會一直打 */
const RETRY_MS = [500, 2000];

async function fetchRegion(key: string): Promise<void> {
  for (let n = 0; ; n++) {
    try {
      const res = await fetch(`/api/region-data/${key}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setRegionData(key, await res.json() as SearchResults);
      return;
    } catch (e) {
      if (n >= RETRY_MS.length) throw e;
      await new Promise(r => setTimeout(r, RETRY_MS[n]));
    }
  }
}

/** 確定這幾區的資料包都在手上。同一區同時要好幾次只下載一次；有一區拿不到就丟錯，由畫面說明 */
export async function loadRegions(keys: string[]): Promise<void> {
  await Promise.all(keys.filter(k => !hasRegionData(k)).map(k => {
    let p = loading.get(k);
    if (!p) { p = fetchRegion(k).finally(() => loading.delete(k)); loading.set(k, p); }
    return p;
  }));
}
