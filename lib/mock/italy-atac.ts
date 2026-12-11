import { PassSchema, type Pass } from "../types/schema";

// ==========================================
// 羅馬 ATAC 交通票（手寫，不讀條款）
//
// 2026-12-09 Camilla 選甲＝手寫：ROMA 24H／48H／72H／CIS 7 天四張規則一樣（羅馬市範圍公車、電車、地鐵無限搭），
// 只差時數和價格；官網 48H 以後的頁面會跳機器人驗證，AI 讀條款也拿不到原文。
// 原文：vault 3 Resources/PDFs/【F8 羅馬】ATAC ROMA 24H（英文官網原文）（24H 逐字；48H、72H、CIS 用 WebFetch 摘錄，句子與 24H 相同）。
//
// 只收 ATAC 自己的公車、電車、地鐵（all_lines）。條款另外寫市區段的 Trenitalia 區域車、Roma-Lido 等、Cotral 市區線，
// 但「市區段」的站界我們沒有清單，收進來引擎只能當不確定；寧可不收（少算，CLAUDE.md 規則 3）。
// 機場：Leonardo Express、Fiumicino 直達不含，本來就不會被 ATAC 規則對到。
// ==========================================

const CHECKED = "2026-12-09T11:40:00Z";
const WHERE = "Within the territory of Rome: on buses, trams and trolleybuses; on Cotral buses (urban route); on Metro lines;";

function atac(key: string, name: string, slug: string, price: number, validity: Pass["validity"], validityQuote: string): Pass {
  const url = `https://www.atac.roma.it/en/tickets-and-passes/${slug}`;
  return PassSchema.parse({
    id: `pass_TRN_ROM_${key}`,
    name,
    category: "transport",
    price,
    validity,
    startTrigger: "first_use",
    coverage: [],
    transportCoverage: {
      rules: [{
        operators: [{ nameInTerms: "ATAC" }],
        modes: ["subway", "tram", "bus"],
        scope: { kind: "all_lines" },
        certainty: "stated",
        evidence: [{ sourceId: "atac", quote: WHERE }, { sourceId: "atac", quote: validityQuote }],
      }],
      exclusions: [],
    },
    purchaseNotes: {
      note: "上車（或進地鐵閘門）第一次刷票才開始算，搭乘全程要帶著票與身分證件備查。不含往 Fiumicino 機場的 Cotral 直達車與 Trenitalia 直達車。",
      evidence: [{ sourceId: "atac", quote: "Not valid for: Cotral special connection Roma Tiburtina/Termini-Fiumicino Airport; Trenitalia \"no stop\" connection Roma Termini-Fiumicino Airport." }],
    },
    provenance: { source_name: "ATAC 官網票種頁（英文）", source_url: url, fetched_at: CHECKED, is_official: true },
    sources: [{ id: "atac", tier: "terms", name: `ATAC ${name}（英文官網）`, url, fetched_at: CHECKED }],
    flags: [],
    groupName: "ATAC 羅馬交通票",
    applicableArea: { cities: ["羅馬"] },
    rawTerms: "手寫（Camilla 2026-12-09 選甲）：羅馬市範圍 ATAC 公車、電車、地鐵無限搭，第一次刷票起算。條款另含市區段國鐵與 Cotral 市區線，沒收（站界沒有清單）。",
  });
}

export const ATAC_24H = atac("24H", "ROMA 24H", "roma24h", 8.5, { type: "continuous_hours", hours: 24 }, "Validity 24 hours from first validation");
export const ATAC_48H = atac("48H", "ROMA 48H", "roma48h", 15, { type: "continuous_hours", hours: 48 }, "Validity 48 hours from first validation");
export const ATAC_72H = atac("72H", "ROMA 72H", "roma72h", 22, { type: "continuous_hours", hours: 72 }, "Validity 72 hours from first validation");
// 官網寫「7 days from first validation」，沒說到第 7 天午夜還是滿 168 小時；用 168 小時（較短，保守）
export const ATAC_CIS = atac("CIS", "CIS 7 天", "cis", 29, { type: "continuous_hours", hours: 168 }, "Validity 7 days from first validation");
