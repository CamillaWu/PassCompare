import { NextResponse } from "next/server";
import { z } from "zod";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, adminForgiveTry, adminTakeTry, adminToken, checkPassword, isAdmin } from "@/lib/limits";
import { failureSummary } from "@/lib/failure-log";
import { trackSummary } from "@/lib/track";
import { latestFeedback } from "@/lib/feedback";
import { latestPasteRuns } from "@/lib/paste-monitor";
import { REGIONS } from "@/lib/regions";
import { adminMonitor } from "@/lib/monitor/verdict";
import { queueSnapshot } from "@/lib/background/queue";

/**
 * 管理者登入（資安清單「管理者不受上限」，2026-11-25 Camilla 決定乙）：
 * 密碼對了，瀏覽器記住一個記號（cookie，只有伺服器讀得到），帶著它不受每人上限；全站上限一樣有效
 */
export async function POST(request: Request) {
  const parsed = z.object({ password: z.string().max(200) }).safeParse(await request.json().catch(() => null));
  // 猜太多次先擋（程式審查 中6）：每個 IP 每小時 10 次，擋住時連對的密碼也不收，不然等於沒擋
  // 先記一次再比密碼（同時送很多個也只有前 10 個會被拿去比），密碼對了再還回去
  if (!(await adminTakeTry(request.headers))) return NextResponse.json({ ok: false, reason: "too_many" }, { status: 429 });
  // 錯的密碼慢一點回，讓亂猜變慢
  if (!parsed.success || !checkPassword(parsed.data.password)) {
    await new Promise(r => setTimeout(r, 1000));
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  await adminForgiveTry(request.headers);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, adminToken()!, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 60 * 60 * 24 * 180, path: "/" });
  return res;
}

/**
 * 管理者看最近 7 天外部服務失敗幾次（2026-12-07 Camilla 選乙）。只有登入的管理者看得到，
 * 內容只有「服務、原因、每天次數」，沒有行程或使用者資料。
 * 埋點（2026-12-08 Camilla 選甲）也一起回：最近 30 天（?days= 最多 400 天）每件事每天幾次，加上分頁紀錄（規則 7.6）。
 * 回報問題（2026-12-09 Camilla 選乙）：最近 90 天的回報內容，新的在前。
 * 貼上行程的上線監控（2026-12-11 Camilla 選乙）：最近 100 次讀行程的數字紀錄，新的在前
 * 每天比對通票官方頁（2026-12-16 Camilla 選甲）：最近一次的報告與「真的有變／誤報」判斷
 * 冷門地區排隊（2026-12-16 Camilla：每區等她同意才讀）：排隊名單，只有城市名、人數、出發日，沒有使用者資料
 */
/**
 * 讀行程紀錄取幾筆：8 週小長條（規則 1.18）要最近 56 天。原本只取 100 筆，人一多前幾週就被截掉、看起來像次數變少。
 * 每筆成功的要多讀一次 Upstash（使用者後續動作），所以不是越多越好；超過這個數時最舊的幾週會不完整
 */
const PASTE_RUNS_FOR_TRENDS = 500;

export async function GET(request: Request) {
  // 使用數字預設 30 天；按「90 天」「全部」才帶 ?days= 讀更久（規則 7.7：每讀一天用掉 Upstash 2 次指令）
  const days = Number(new URL(request.url).searchParams.get("days")) || 30;
  if (!isAdmin((await cookies()).get(ADMIN_COOKIE)?.value)) return NextResponse.json({ admin: false });
  const [failures, track, feedback, pasteRuns, monitor, coldQueue] = await Promise.all([
    failureSummary(7).catch(() => null), trackSummary(days).catch(() => null), latestFeedback().catch(() => null), latestPasteRuns(PASTE_RUNS_FOR_TRENDS).catch(() => null),
    adminMonitor().catch(() => null), queueSnapshot().catch(() => null),
  ]);
  // 地區代號換中文名給貼上行程分頁的「輸入變了嗎」（規則 1.19）。地區清單引用景點資料，不在瀏覽器載入，從這裡帶過去
  const regionNames = Object.fromEntries(REGIONS.map(r => [r.key, r.name]));
  return NextResponse.json({ admin: true, failures, track, feedback, pasteRuns, monitor, coldQueue, regionNames });
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_COOKIE);
  return res;
}
