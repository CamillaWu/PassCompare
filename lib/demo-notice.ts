import type { SearchResults } from "./types/schema";

/**
 * 示範資料警告要說什麼（2026-12-07 Camilla 選甲）。
 *
 * 為什麼不再一律說「全部是編造的」：北海道的通票已經是讀官方條款產生的真資料（有 review 欄位），
 * 只有景點門票價格還是手寫。警告說錯，跟沒有警告一樣會誤導；而且整頁都喊「請勿依此購票」，
 * 使用者會連真的那部分也不信。
 *
 * 景點門票換成真資料後（北海道 2026-12-07、奧地利 2026-12-08 已換），那個地區就不帶 MOCK_DATA，這裡自然回 null。
 * 回 null＝不用顯示警告
 */
export function demoNotice(data: Pick<SearchResults, "meta" | "passes"> & Partial<Pick<SearchResults, "attractions" | "manualRoutes">>): { title: string; body: string } | null {
  if (!data.meta?.flags?.includes("MOCK_DATA")) return null;
  const readFromTerms = data.passes.some(p => p.review);
  // 門票都是官網價、只剩手寫路線的車資沒對過官方（奧地利，2026-12-08 Camilla 選甲）：
  // 警告要說出真正沒查證的是什麼，使用者才知道該去哪裡確認；說「門票沒對過」是錯的
  const tickets = (data.attractions ?? []).flatMap(a => a.ticketOptions);
  const unofficialRoutes = (data.manualRoutes ?? []).filter(r => !r.provenance.is_official);
  if (readFromTerms && tickets.length > 0 && tickets.every(t => t.provenance.is_official) && unofficialRoutes.length > 0) {
    const names = unofficialRoutes.map(r => `${r.from.name.replace(/中央車站$/, "")}到${r.to.name}`).join("、");
    return {
      title: `${names}的火車票價是估計值。`,
      body: "通票讀自官方條款，景點門票是官網價；這幾段火車沒對過鐵路公司官網，購買前請看官網。",
    };
  }
  // 門票都是官網價，但城市之間的長途火車還沒手寫官方票價（瑞士，2026-12-09，SBB 全價等 Camilla 查）：
  // 照奧地利同一個決定（警告要說真正沒查證的部分），點名火車，不說門票沒對過
  if (readFromTerms && tickets.length > 0 && tickets.every(t => t.provenance.is_official)) {
    return {
      title: "城市之間的火車票價還沒加進來。",
      body: "通票讀自官方條款，景點門票是官網價；長途火車查不到票價時用市內單程估，會少算，交通通票看起來會比實際不划算。購買前請看官網。",
    };
  }
  // 門票換成官網價、通票還是手寫（東京、大阪，2026-12-09 Camilla 選甲）：說清楚假的是通票那一半。
  // 舊說法「票價、來源都沒查證」會連真的門票也一起否定。價格還沒查證的門票（provenance 不是官方）列為例外
  if (!readFromTerms && tickets.some(t => t.provenance.is_official)) {
    const unchecked = (data.attractions ?? []).filter(a => a.ticketOptions.some(t => !t.provenance.is_official)).map(a => a.name.replace(/\s*\(.*\)$/, ""));
    return {
      title: "通票是示範資料，請勿依此購票。",
      body: `景點門票是官網價${unchecked.length ? `（${unchecked.join("、")}除外）` : ""}；通票的價格與規則是人工整理的，沒有經過查證。`,
    };
  }
  if (readFromTerms) {
    return {
      title: "景點門票價格還沒對過官網。",
      body: "通票的價格與規則讀自官方條款；景點門票價格是人工整理的，購買前請看官網。",
    };
  }
  return {
    title: "示範資料，請勿依此購票。",
    body: "這個地區的票價、來源連結與更新時間都是人工整理的，沒有經過查證。",
  };
}
