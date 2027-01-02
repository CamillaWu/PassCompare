import { NextResponse } from "next/server";
import { REGION_INDEX } from "@/lib/region-index";
import { isRegionKey, regionData } from "@/lib/region-source";

/**
 * 一個地區的資料包，給瀏覽器在行程跨區時拿（lib/region-loader.ts）。
 * 部署時就先做好成靜態檔：同一版網站的資料不會變，不用每次算；沒列到的代號一律 404，不會被拿來讓伺服器空轉
 */
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => REGION_INDEX.map(r => ({ key: r.key }));

export async function GET(_request: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  if (!isRegionKey(key)) return NextResponse.json({ error: "沒有這個地區" }, { status: 404 });
  return NextResponse.json(regionData(key));
}
