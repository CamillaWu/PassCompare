import { NextResponse, after } from "next/server";
import { z } from "zod";
import { recordPasteAction } from "@/lib/paste-monitor";

/**
 * 規劃頁送來「讀完行程之後使用者做了什麼」（上線監控，2026-12-11 Camilla 選乙）。
 * body 只有這次讀行程的隨機編號、固定的動作名稱、一個數字；不讀 IP、不讀 cookie、不回任何資料。
 * 編號沒建立過、名稱不在清單裡就丟掉（lib/paste-monitor.ts）。記帳放到回應之後做，不拖慢畫面
 */
const Body = z.object({ id: z.string().max(40), e: z.string().max(20), n: z.number().int().min(0).max(1000).optional() });

export async function POST(request: Request) {
  const parsed = Body.safeParse(await request.json().catch(() => (null)));
  if (parsed.success) after(() => recordPasteAction(parsed.data.id, parsed.data.e, parsed.data.n));
  return new NextResponse(null, { status: 204 });
}
