/**
 * NAVITIME（RapidAPI）回 429 有兩種意思，要分開處理（規則 6.2、6.17）。
 *
 * 為什麼：以前收到 429 一律當「本月 500 次用完」，停 12 小時。2026-12-28 Camilla 的額度只用了 0.2%，
 * 網站卻整個停查：其實只是同一秒送太多段，被速度限制擋下。
 */

/** quota＝這一期次數用完；busy＝查太快，額度還有 */
export type Navitime429 = "quota" | "busy";

/**
 * 先看對方寫的話，再看剩餘次數（RapidAPI 的 x-ratelimit-requests-remaining）。
 * 都看不出來就當 busy：被擋不扣額度，多試沒有損失；誤判成 quota 會讓所有日本路線白白停 12 小時
 */
export function classify429(remaining: string | null, body: string): Navitime429 {
  if (/rate limit/i.test(body)) return "busy";
  if (/quota/i.test(body)) return "quota";
  return remaining !== null && remaining.trim() !== "" && Number(remaining) <= 0 ? "quota" : "busy";
}

/** 查太快被擋：等這麼久再試（毫秒）。一次比一次久；加上兩次等待仍遠低於 Vercel 的 60 秒 */
export const BUSY_WAITS_MS = [1200, 2500] as const;

const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));

export type NavitimeReply = { kind: "response"; res: Response } | { kind: "quota" } | { kind: "busy" };

/** 打一次；只是太快就等一下再打。send 每次都要是新的請求（逾時要重新計） */
export async function sendNavitime(send: () => Promise<Response>, wait: (ms: number) => Promise<void> = sleep): Promise<NavitimeReply> {
  for (let i = 0; ; i++) {
    const res = await send();
    if (res.status !== 429) return { kind: "response", res };
    const kind = classify429(res.headers.get("x-ratelimit-requests-remaining"), await res.text().catch(() => ""));
    if (kind === "quota" || i >= BUSY_WAITS_MS.length) return { kind };
    await wait(BUSY_WAITS_MS[i]);
  }
}
