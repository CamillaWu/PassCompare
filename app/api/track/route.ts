import { NextResponse, after } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, isAdmin, personKey, trackTake } from "@/lib/limits";
import { recordClientEvent } from "@/lib/track";
import { isOwnVisit, visitEnv } from "@/lib/track-own";

/**
 * 瀏覽器送埋點事件（2026-12-08 Camilla 選甲）。body 是一個固定名稱，例如 "step:result"；
 * 漏斗的步驟後面另帶分頁匿名編號，例如 "step:result|k3j9x2ab7q|n|540"（規則 7.6，2026-12-19）。
 * 只看管理者 cookie 和瀏覽器名稱來分出自己人（規則 7.11），看完就丟、不存。
 * 不回任何資料；名稱不在清單裡就丟掉（lib/track-labels.ts）。
 * 同一個來源一天最多收 2,000 筆（規則 7.13，2027-01-02）：用次數上限那種暫時識別資訊數筆數（IP 的雜湊、每天換、留 2 天），
 * 只拿來數，不跟事件存在一起，事件紀錄本身仍然沒有 IP。超過就不記，照樣回 204，畫面不受影響。
 * 記帳放到回應之後做，送埋點不拖慢畫面
 */
export async function POST(request: Request) {
  const text = (await request.text().catch(() => "")).slice(0, 80);
  const admin = isAdmin((await cookies()).get(ADMIN_COOKIE)?.value);
  const own = isOwnVisit({ env: visitEnv(), admin, userAgent: request.headers.get("user-agent") ?? "" });
  const who = personKey(request.headers);
  // 只有管理者登入不受限；「自己人」是看瀏覽器名稱認的，外人可以假裝，不能拿來跳過上限
  after(async () => { if (admin || (await trackTake(who))) await recordClientEvent(text, own); });
  return new NextResponse(null, { status: 204 });
}
