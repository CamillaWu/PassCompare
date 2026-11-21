import type { Attraction, CoverageMatch, Pass } from "../types/schema";

/**
 * 名稱比對：把條款上寫的設施名稱（nameInTerms）對到票券 id。
 *
 * 這是讀條款之外獨立的一步。F5 發現讀條款的 AI 在名稱對不上時會直接答
 * 「條款沒寫」（「綠色車廂」對「特等車廂」、「一般展望台」對「展望台」），
 * 所以比對不交給它順便做，而是在這裡用看得見的規則做，結果與方法都留下來。
 *
 * 5A 只做兩種：
 *  - exact：正規化後名稱相同
 *  - unmatched：對不上，引擎會標 NAME_UNMATCHED 並以原價計入
 * 別名（alias）與人工指定（manual）由資料端直接寫在 match 裡，這裡不覆蓋。
 */

/** 去掉括號內容、空白與全形差異，只留比對用的骨幹 */
export function normalizeName(name: string): string {
  return name
    .normalize("NFKC")
    .replace(/[（(][^）)]*[）)]/g, "")
    .replace(/[\s　・·]/g, "")
    .toLowerCase();
}

export function matchName(nameInTerms: string, attractions: Attraction[]): CoverageMatch {
  const target = normalizeName(nameInTerms);

  for (const attraction of attractions) {
    const attractionName = normalizeName(attraction.name);

    // 1. 景點名＋票種名，或只寫票種名
    for (const ticket of attraction.ticketOptions) {
      const ticketName = normalizeName(ticket.name);
      if (target === attractionName + ticketName || target === ticketName) {
        return { ticketId: ticket.id, method: "exact" };
      }
    }

    // 2. 只寫景點名：景點只有一種票才對得上，有好幾種就不猜
    if (target === attractionName && attraction.ticketOptions.length === 1) {
      return { ticketId: attraction.ticketOptions[0].id, method: "exact" };
    }
  }

  return { ticketId: null, method: "unmatched" };
}

/** 幫每張通票還沒有比對結果的涵蓋項目補上 match。已經有的不動 */
export function resolveCoverageMatches(passes: Pass[], attractions: Attraction[]): Pass[] {
  return passes.map(pass => ({
    ...pass,
    coverage: pass.coverage.map(c =>
      c.match ? c : { ...c, match: matchName(c.nameInTerms, attractions) }
    ),
  }));
}
