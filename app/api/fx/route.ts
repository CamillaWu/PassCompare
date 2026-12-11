import { NextResponse, after } from "next/server";
import { FX_SOURCE, fxKeepMs, loadFxRates, type FxRates } from "@/lib/fx";
import { recordFailure } from "@/lib/failure-log";

/**
 * 約略台幣用的匯率（UJM B 站，2026-11-26）。中央銀行開放資料，伺服器記憶體留 12 小時
 * （政府資料開放授權，可以保存）；央行沒有、向 Frankfurter 補的貨幣沒補到的只留 10 分鐘（lib/fx.ts fxKeepMs）。
 * 抓不到就回上一次的，也沒有就回 null，畫面不顯示約 NT$
 */
let kept: { at: number; rates: FxRates } | null = null;

export async function GET() {
  if (kept && Date.now() - kept.at < fxKeepMs(kept.rates)) return NextResponse.json({ rates: kept.rates, source: FX_SOURCE });
  // 失敗記帳（lib/failure-log.ts，2026-12-07 Camilla 選乙）：回應送出後才記，不拖慢使用者
  const rates = await loadFxRates(fetch, (service, reason) => after(() => recordFailure(service, reason)));
  if (rates) kept = { at: Date.now(), rates };
  return NextResponse.json({ rates: rates ?? kept?.rates ?? null, source: FX_SOURCE });
}
