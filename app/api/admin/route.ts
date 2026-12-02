import { NextResponse } from "next/server";
import { z } from "zod";
import { ADMIN_COOKIE, adminToken, checkPassword } from "@/lib/limits";

/**
 * 管理者登入（資安清單「管理者不受上限」，2026-11-25 Camilla 決定乙）：
 * 密碼對了，瀏覽器記住一個記號（cookie，只有伺服器讀得到），帶著它不受每人上限；全站上限一樣有效
 */
export async function POST(request: Request) {
  const parsed = z.object({ password: z.string().max(200) }).safeParse(await request.json().catch(() => null));
  // 錯的密碼慢一點回，讓亂猜變慢
  if (!parsed.success || !checkPassword(parsed.data.password)) {
    await new Promise(r => setTimeout(r, 1000));
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, adminToken()!, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 60 * 60 * 24 * 180, path: "/" });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_COOKIE);
  return res;
}
