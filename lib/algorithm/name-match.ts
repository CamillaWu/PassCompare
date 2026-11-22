import type { Attraction, CoverageMatch, NamedTerm, Pass } from "../types/schema";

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

/**
 * 業者比對（決定 13）：Routes API 回傳的業者名，對不對得上通票條款寫的業者。
 * 先比條款原名（exact），再比別名（alias）。method 會留下來，F7 要量「不靠別名對上幾成」。
 * 一段路可能有好幾家業者（「A / B」），任何一家對上就算。
 */
export function matchOperator(
  operatorName: string,
  operators: NamedTerm[]
): "exact" | "alias" | "unmatched" {
  const names = operatorName.split(" / ").map(normalizeName).filter(Boolean);
  const same = (a: string, b: string) => a.length > 1 && b.length > 1 && (a === b || a.includes(b) || b.includes(a));
  for (const n of names) {
    if (operators.some(o => same(n, normalizeName(o.nameInTerms)))) return "exact";
  }
  for (const n of names) {
    if (operators.some(o => (o.aliases ?? []).some(al => same(n, normalizeName(al))))) return "alias";
  }
  return "unmatched";
}

/** 車站名去掉「駅、站、역、Station」字尾，「札幌駅」「札幌站」「札幌」才會是同一站 */
export function normalizeStation(name: string): string {
  return normalizeName(name).replace(/(駅|站|역|station)$/u, "");
}

/**
 * 路線、車站比對（v3.1，決定 17、18）。
 *
 * 跟業者不同，這裡**不用「包含」比對**：業者名包含關係大多是同一家（「JR北海道」對「ＪＲ北海道バス」會由交通方式擋掉），
 * 車站卻不是（「札幌」包含在「新札幌」裡，是兩個站）。對錯了會算出過度樂觀的結果，所以只認
 * 正規化後完全相同（exact）或對上別名（alias），其他都當對不上。
 */
export function matchTerm(
  name: string,
  terms: NamedTerm[],
  kind: "line" | "station"
): "exact" | "alias" | "unmatched" {
  const norm = kind === "station" ? normalizeStation : normalizeName;
  const n = norm(name);
  if (!n) return "unmatched";
  if (terms.some(t => norm(t.nameInTerms) === n)) return "exact";
  if (terms.some(t => (t.aliases ?? []).some(a => norm(a) === n))) return "alias";
  return "unmatched";
}
