import type { Pass } from "../types/schema";

/**
 * 通票清單：同系列（同一個 groupName）的通票合併成一張卡（2026-12-16 Camilla 選丙，看過甲乙丙草圖）。
 *
 * 為什麼：Salzburg Card 24／48／72 小時原本排成三張幾乎一樣的卡，她以為是同一種票卻沒合併；
 * 紐約、香港 Go City、London Pass 有 8～18 個版本，左欄會變成一長串。
 * 只改顯示：引擎照樣把每個版本當一張票分開算，這裡不碰比價。
 */
export interface PassSeries {
  /** 系列名（groupName）；沒有系列名的票自己一組，這時是 undefined */
  groupName?: string;
  /** 照資料原本的順序 */
  passes: Pass[];
  /**
   * 整組共用的說明：各版本的說明只差在數字時，把不同的數字換成「N」寫一次（「開始後 N 小時」）。
   * 說明不只差數字（例：Go City 全包與 Explorer、首爾 72 小時與 Pick 3）就是 undefined，改成每一行寫自己的說明，
   * 免得一句共用說明蓋掉版本之間真正的差別（例：Pick 3 不含主題樂園）
   */
  sharedDescription?: string;
  /**
   * 卡片裡的小段：相鄰、說明只差數字的版本併成一段，說明寫一次（例：Go City 紐約「全包 1～10 天」一段、
   * 「Explorer 選 N 個」一段）。只有一段時跟 sharedDescription 同一句。
   * 為什麼：紐約 18 個版本如果每行都寫自己的說明，卡片比合併前還長
   */
  blocks: { passes: Pass[]; description?: string }[];
}

/** 同系列合併。順序照每個系列第一次出現的位置，單張票原地不動 */
export function groupPassSeries(passes: Pass[], describe: (p: Pass) => string): PassSeries[] {
  const out: PassSeries[] = [];
  const byName = new Map<string, PassSeries>();
  for (const p of passes) {
    const key = p.groupName?.trim();
    if (!key) { out.push({ passes: [p], blocks: [] }); continue; }
    const s = byName.get(key);
    if (s) { s.passes.push(p); continue; }
    const fresh: PassSeries = { groupName: p.groupName, passes: [p], blocks: [] };
    byName.set(key, fresh);
    out.push(fresh);
  }
  for (const s of out) {
    s.sharedDescription = s.passes.length === 1
      ? describe(s.passes[0])
      : mergeByNumbers(s.passes.map(describe));
    // 相鄰的版本能併就併：加進來之後整段還是「只差數字」才放同一段，否則開新的一段
    for (const p of s.passes) {
      const last = s.blocks[s.blocks.length - 1];
      const merged = last && mergeByNumbers([...last.passes, p].map(describe));
      if (last && merged !== undefined) { last.passes.push(p); last.description = merged; }
      else s.blocks.push({ passes: [p], description: describe(p) });
    }
  }
  return out;
}

/** 數字（含小數點、千分位逗號）切開；奇數位置是數字 */
const NUM = /(\d+(?:[.,]\d+)*)/;

/**
 * 幾句話只差在數字時，回傳把「各句不同的數字」換成 N 的那一句；不只差數字就回 undefined。
 * 各句一樣的數字照留（「34 個合作景點」不會變成「N 個」）
 */
export function mergeByNumbers(texts: string[]): string | undefined {
  if (texts.length === 0) return undefined;
  if (texts.every(t => t === texts[0])) return texts[0];
  const parts = texts.map(t => t.split(NUM));
  const len = parts[0].length;
  if (parts.some(p => p.length !== len)) return undefined;
  const merged: string[] = [];
  for (let i = 0; i < len; i++) {
    const vals = parts.map(p => p[i]);
    const same = vals.every(v => v === vals[0]);
    if (i % 2 === 0) {
      // 文字部分不一樣，代表版本之間不只差數字
      if (!same) return undefined;
      merged.push(vals[0]);
    } else {
      merged.push(same ? vals[0] : "N");
    }
  }
  return merged.join("");
}
