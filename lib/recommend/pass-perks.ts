import type { Pass } from "../types/schema";
import { formatMoney } from "../money";

type Perk = NonNullable<Pass["perks"]>[number];

/** 超過幾項就不全列，改列重點加官網連結（2026-12-30 Camilla：全列太多，以後可能有幾百個；先說 20，改成 10） */
export const PERKS_LIST_ALL = 10;
/** 不全列時列幾項重點 */
export const PERKS_HIGHLIGHTS = 5;

/**
 * 通票卡片點開看的折扣與優惠（規則 5.18，決定 106，2026-12-30 Camilla 看過甲乙丙草圖選丙）。
 *
 * 為什麼：出示票券才有的打折、贈品只顯示不算錢（決定 24、25），原本只有比價結果的明細看得到，
 * 探索頁一個字都沒提。
 */
export interface PerkLine {
  name: string;
  /** 「9 折」「折抵 €5」「送明信片」 */
  offer: string;
  /** 使用條件；列出來的每一項都一樣時移到 PerkList.sharedNote，這裡留空 */
  note?: string;
  /** 只有部分版本有時寫哪幾個版本（例：「只有 72 小時」）；每個版本都有就不寫 */
  versions?: string;
}

export interface PerkList {
  /** 總共幾項；lines 可能只是其中的重點 */
  total: number;
  lines: PerkLine[];
  /** 列出來的每一項條件都一樣時只寫一次：Lisboa Card 逐項重複同一句會很難讀 */
  sharedNote?: string;
  /** 沒有全列時才有：官網列出折扣的那一頁 */
  moreUrl?: string;
}

/** currency 是這張票的標價貨幣：折抵金額照原文貨幣寫，不換算 */
export function perkOfferText(o: Perk["offer"], currency: string): string {
  if (o.kind === "percent") {
    // 資料記的是「折掉幾 %」。折掉 100 % 不能寫成「0 折」
    if (o.value >= 100) return "免費";
    return `${Number(((100 - o.value) / 10).toFixed(2))} 折`;
  }
  if (o.kind === "amount") return `折抵 ${formatMoney(o.value, currency)}`;
  return o.text;
}

const KIND_ORDER: Record<Perk["offer"]["kind"], number> = { percent: 0, amount: 1, gift: 2, other: 3 };

/**
 * 重點順序：本站有門票的景點最前（旅客最可能去），再來打折、折抵、贈品、沒寫清楚的；同一種折越多越前。
 * 純規則、不請 AI 挑，同一份資料永遠是同一個順序
 */
function byImportance(a: Perk, b: Perk): number {
  const known = Number(!!b.match?.ticketId) - Number(!!a.match?.ticketId);
  if (known) return known;
  const kind = KIND_ORDER[a.offer.kind] - KIND_ORDER[b.offer.kind];
  if (kind) return kind;
  return "value" in a.offer && "value" in b.offer ? b.offer.value - a.offer.value : 0;
}

/** 哪幾個版本有。版本多時不逐一列（紐約 Go City 18 個）：少數沒有的寫「沒有」，連續的寫頭尾 */
export function versionText(passes: Pass[], from: Set<Pass>): string | undefined {
  const has = passes.filter(p => from.has(p)), lacks = passes.filter(p => !from.has(p));
  if (!lacks.length) return undefined;
  if (has.length > 3 && lacks.length <= 3) return `${lacks.map(p => p.name).join("、")}沒有`;
  const start = passes.indexOf(has[0]);
  if (has.length > 3 && has.every((p, i) => passes[start + i] === p)) return `只有 ${has[0].name}～${has[has.length - 1].name}`;
  return `只有 ${has.map(p => p.name).join("、")}`;
}

/** 列出折扣的那一頁：看最多項引用哪個來源。通票首頁常常沒有折扣清單（箱根是另一份 PDF） */
function perksUrl(passes: Pass[]): string {
  const count = new Map<string, number>();
  for (const p of passes) {
    for (const k of p.perks ?? []) {
      for (const e of k.evidence ?? []) {
        const url = p.sources?.find(s => s.id === e.sourceId)?.url;
        if (url) count.set(url, (count.get(url) ?? 0) + 1);
      }
    }
  }
  const top = [...count].sort((a, b) => b[1] - a[1])[0];
  return top?.[0] ?? passes[0].provenance.source_url;
}

/** currency 是地區貨幣；票自己標了別的貨幣（Klook 港幣票）就用票的。同系列各版本的折扣與優惠合成一份。都沒有就回 undefined，卡片不出現這一行 */
export function perkList(passes: Pass[], currency: string): PerkList | undefined {
  const byKey = new Map<string, { perk: Perk; from: Set<Pass> }>();
  for (const p of passes) {
    for (const k of p.perks ?? []) {
      // 名稱、優惠、條件都一樣才算同一項：同一家店在不同版本折數不同，要分開列
      const key = JSON.stringify([k.nameInTerms, k.offer, k.note ?? ""]);
      const seen = byKey.get(key);
      if (seen) seen.from.add(p);
      else byKey.set(key, { perk: k, from: new Set([p]) });
    }
  }
  const total = byKey.size;
  if (!total) return undefined;
  const all = total <= PERKS_LIST_ALL;
  const shown = [...byKey.values()].sort((a, b) => byImportance(a.perk, b.perk)).slice(0, all ? total : PERKS_HIGHLIGHTS);
  const note = shown[0].perk.note;
  const sharedNote = shown.length > 1 && shown.every(x => x.perk.note === note) ? note : undefined;
  return {
    total,
    lines: shown.map(({ perk, from }) => ({
      name: perk.nameInTerms,
      offer: perkOfferText(perk.offer, passes.find(p => from.has(p))?.currency ?? currency),
      note: sharedNote ? undefined : perk.note,
      versions: versionText(passes, from),
    })),
    sharedNote,
    moreUrl: all ? undefined : perksUrl(passes),
  };
}
