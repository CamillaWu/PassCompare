/**
 * 一個一個做，而且兩次開始之間至少隔一段時間（規則 6.17）。
 *
 * 為什麼：行程一次有十幾段路，以前同時全部送給 NAVITIME，免費方案會擋。排隊送，查到一段畫面先更新一段。
 */
export const NAVITIME_GAP_MS = 1100;

export function spacedQueue(gapMs: number, clock = { now: () => Date.now(), wait: (ms: number) => new Promise<void>(r => setTimeout(r, ms)) }) {
  let tail: Promise<unknown> = Promise.resolve();
  let nextAt = 0;
  /**
   * wanted：輪到時還需不需要做。排隊中使用者可能已刪掉那段，不該再花一次額度；不需要就回 undefined。
   * noGap：這次結果之後不用隔（例如伺服器說額度用完、根本沒打出去），不讓後面的白等
   */
  return function run<T>(task: () => Promise<T>, opts: { wanted?: () => boolean; noGap?: (r: T) => boolean } = {}): Promise<T | undefined> {
    const job = tail.then(async () => {
      if (opts.wanted && !opts.wanted()) return undefined;
      const left = nextAt - clock.now();
      if (left > 0) await clock.wait(left);
      // 等的時候也可能被刪掉
      if (opts.wanted && !opts.wanted()) return undefined;
      const started = clock.now();
      nextAt = started + gapMs;
      const r = await task();
      // 花得比間隔還久，多半是伺服器等過再重試：最後一次才剛送出，要從現在重新隔，不然下一段又被擋、一路連鎖
      if (clock.now() - started > gapMs) nextAt = clock.now() + gapMs;
      if (opts.noGap?.(r)) nextAt = 0;
      return r;
    });
    tail = job.catch(() => undefined);
    return job;
  };
}
