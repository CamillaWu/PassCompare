import { NextResponse, after } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, isAdmin } from "@/lib/limits";
import { recordClientEvent } from "@/lib/track";
import { isOwnVisit, visitEnv } from "@/lib/track-own";

/**
 * 瀏覽器送埋點事件（2026-12-08 Camilla 選甲）。body 是一個固定名稱，例如 "step:result"；
 * 漏斗的步驟後面另帶分頁匿名編號，例如 "step:result|k3j9x2ab7q|n|540"（規則 7.6，2026-12-19）。
 * 只看管理者 cookie 和瀏覽器名稱來分出自己人（規則 7.11），看完就丟、不存。
 * 不讀 IP、不回任何資料；名稱不在清單裡就丟掉（lib/track-labels.ts）。
 * 記帳放到回應之後做，送埋點不拖慢畫面
 */
export async function POST(request: Request) {
  const text = (await request.text().catch(() => "")).slice(0, 80);
  const own = isOwnVisit({
    env: visitEnv(),
    admin: isAdmin((await cookies()).get(ADMIN_COOKIE)?.value),
    userAgent: request.headers.get("user-agent") ?? "",
  });
  after(() => recordClientEvent(text, own));
  return new NextResponse(null, { status: 204 });
}
