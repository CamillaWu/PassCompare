import { NextResponse, after } from "next/server";
import { FX_EXTRA_SOURCE, FX_SOURCE, addExtraRates, parseCbcRates, type FxRates } from "@/lib/fx";
import { recordFailure, type FailureReason, type FailureService } from "@/lib/failure-log";

/**
 * 約略台幣用的匯率（UJM B 站，2026-11-26）。中央銀行開放資料，伺服器記憶體留 12 小時
 * （政府資料開放授權，可以保存）。抓不到就回 null，畫面不顯示約 NT$
 */
const KEEP_MS = 12 * 60 * 60 * 1000;
let kept: { at: number; rates: FxRates } | null = null;

/** 失敗記帳（lib/failure-log.ts，2026-12-07 Camilla 選乙）：回應送出後才記，不拖慢使用者 */
const failLater = (service: FailureService) => (reason: FailureReason) => after(() => recordFailure(service, reason));

export async function GET() {
  const fail = failLater("fx");
  if (kept && Date.now() - kept.at < KEEP_MS) return NextResponse.json({ rates: kept.rates, source: FX_SOURCE });
  try {
    const res = await fetch(FX_SOURCE.url, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const cbc = parseCbcRates(await res.json());
    if (!cbc) throw new Error("沒有可用的匯率");
    // 央行沒有的貨幣（澳門幣）另外補；補不到只是少那一種，其他貨幣照常顯示
    let rates = cbc;
    try {
      const extra = await fetch(FX_EXTRA_SOURCE.url, { signal: AbortSignal.timeout(10000) });
      if (!extra.ok) throw new Error(`HTTP ${extra.status}`);
      rates = addExtraRates(cbc, await extra.json());
      if (!rates.extra) throw new Error("沒有補到");
    } catch {
      fail("network");
    }
    kept = { at: Date.now(), rates };
    return NextResponse.json({ rates, source: FX_SOURCE });
  } catch {
    fail("network");
    // 抓失敗時用上一次的（就算超過 12 小時），也沒有就回 null
    return NextResponse.json({ rates: kept?.rates ?? null, source: FX_SOURCE });
  }
}
