import { NextResponse } from "next/server";
import { FX_SOURCE, parseCbcRates, type FxRates } from "@/lib/fx";

/**
 * 約略台幣用的匯率（UJM B 站，2026-11-26）。中央銀行開放資料，伺服器記憶體留 12 小時
 * （政府資料開放授權，可以保存）。抓不到就回 null，畫面不顯示約 NT$
 */
const KEEP_MS = 12 * 60 * 60 * 1000;
let kept: { at: number; rates: FxRates } | null = null;

export async function GET() {
  if (kept && Date.now() - kept.at < KEEP_MS) return NextResponse.json({ rates: kept.rates, source: FX_SOURCE });
  try {
    const res = await fetch(FX_SOURCE.url, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rates = parseCbcRates(await res.json());
    if (!rates) throw new Error("沒有可用的匯率");
    kept = { at: Date.now(), rates };
    return NextResponse.json({ rates, source: FX_SOURCE });
  } catch {
    // 抓失敗時用上一次的（就算超過 12 小時），也沒有就回 null
    return NextResponse.json({ rates: kept?.rates ?? null, source: FX_SOURCE });
  }
}
