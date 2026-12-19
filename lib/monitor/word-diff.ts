/**
 * 「之前 → 現在」對照用的小工具（2026-12-18 Camilla 選乙：卡片前後對照，改到的字標黃）。
 * 放在獨立檔案、不碰 node:crypto，/admin 畫面才能直接用。
 */

export interface Seg { text: string; changed: boolean }

/** 切成字詞：拉丁字母與數字連在一起算一個（€ 9,30 的 9,30 整個標黃），中日韓文和符號一個字一個 */
function tokens(s: string): string[] {
  return s.match(/[\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}\p{N}](?:[\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}\p{N}.,:'’\-]*[\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}\p{N}])?|\s+|[\s\S]/gu) ?? [];
}

/**
 * 兩句逐字詞比對（最長共同子序列），回傳兩邊各自哪幾段不一樣。
 * 句子最多 160 字，字詞數不多，用最簡單的動態規劃就夠
 */
export function wordDiff(before: string, after: string): { before: Seg[]; after: Seg[] } {
  const a = tokens(before), b = tokens(after);
  const dp: number[][] = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
    dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ra: Seg[] = [], rb: Seg[] = [];
  const push = (r: Seg[], text: string, changed: boolean) => {
    // 空白不單獨標黃：跟前一段合併，畫面才不會一格一格亮
    const c = changed && text.trim() !== "";
    const last = r[r.length - 1];
    if (last && last.changed === c) last.text += text; else r.push({ text, changed: c });
  };
  let i = 0, j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) { push(ra, a[i], false); push(rb, b[j], false); i++; j++; }
    else if (j < b.length && (i >= a.length || dp[i][j + 1] >= dp[i + 1][j])) { push(rb, b[j], true); j++; }
    else { push(ra, a[i], true); i++; }
  }
  return { before: ra, after: rb };
}

/** 兩句像不像：共同字詞佔比。用來把「少掉的句子」和「新增的句子」配成一對 */
export function similarity(a: string, b: string): number {
  const ta = new Set(tokens(a).filter(t => t.trim())), tb = new Set(tokens(b).filter(t => t.trim()));
  if (!ta.size || !tb.size) return 0;
  let same = 0;
  for (const t of ta) if (tb.has(t)) same++;
  return same / Math.max(ta.size, tb.size);
}

export interface ChangePair { before?: string; after?: string }

/**
 * 把少掉的句子和新增的句子配對：最像的先配（至少三成字詞一樣），配不到的單獨列（之前有、現在沒有，或反過來）。
 * 最多 5 組，卡片才不會太長
 */
export function pairChanges(removed: string[], added: string[], max = 5): ChangePair[] {
  const cand: { i: number; j: number; s: number }[] = [];
  removed.forEach((r, i) => added.forEach((a, j) => { const s = similarity(r, a); if (s >= 0.3) cand.push({ i, j, s }); }));
  cand.sort((x, y) => y.s - x.s);
  const ui = new Set<number>(), uj = new Set<number>(), out: ChangePair[] = [];
  for (const c of cand) if (!ui.has(c.i) && !uj.has(c.j)) { ui.add(c.i); uj.add(c.j); out.push({ before: removed[c.i], after: added[c.j] }); }
  added.forEach((a, j) => { if (!uj.has(j)) out.push({ after: a }); });
  removed.forEach((r, i) => { if (!ui.has(i)) out.push({ before: r }); });
  return out.slice(0, max);
}
