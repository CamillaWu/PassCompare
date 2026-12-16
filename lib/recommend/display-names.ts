/**
 * 畫面上顯示的票名（2026-12-07 Camilla 選甲：手機上殘留英文看不懂）。
 *
 * - 資料（合約）裡的 groupName 照官方條款原名記，不改：讀條款、名稱比對都靠原名
 * - 顯示時，有官方繁體中文名的換成中文；原名在通票卡片、「要買的通票」用小字放在下面，買票時才對得上
 * - 中文名只收官網繁中頁面寫的，不自己翻（JAPAN RAIL PASS 官網沒有中文名，照原名）
 */
const ZH_GROUP_NAME: Record<string, string> = {
  // https://www.jreast.co.jp/multi/zh-CHT/pass/easthokkaido.html
  "JR East-South Hokkaido Rail Pass": "JR東日本・南北海道鐵路周遊券",
  // https://www.jreast.co.jp/multi/zh-CHT/pass/tohokuhokkaido.html
  "JR Tohoku-South Hokkaido Rail Pass": "JR東北・南北海道鐵路周遊券",
};

/** 通票系列名：有官方中文名就用中文 */
export function zhGroupName(groupName: string): string {
  return ZH_GROUP_NAME[groupName.trim()] ?? groupName;
}

/** 換過中文名時回原名，給小字用；沒換就 undefined */
export function originalGroupName(groupName: string | undefined): string | undefined {
  if (!groupName) return undefined;
  return ZH_GROUP_NAME[groupName.trim()] ? groupName : undefined;
}

/** 名稱後面括號裡只有英文的拿掉（「定山溪 ふる川 (Jozankei Furukawa)」→「定山溪 ふる川」）；括號裡有中文的保留（「纜車來回 (成人)」） */
export function dropLatinParen(name: string): string {
  // 括號可能在中間（「藻岩山纜車 (Mt. Moiwa Ropeway)　纜車來回 (成人)」），不只結尾
  return name.replace(/\s*\([A-Za-z0-9 .,'&\-]+\)/g, "").trim() || name;
}

/**
 * 代理商自己的通票（Klook Pass）用零售價比，卡片下面提醒一句（2026-12-09 Camilla 選甲：通票卡片下面一行小字）。
 * 為什麼：零售價是 Camilla 選的保守算法（折扣常變，寧可少算省下的錢），但 Klook 平常就在打折，使用者要知道實際可能更便宜。
 * 用官網網址認：契約沒有「賣家是代理商」這個欄位，目前只有 Klook 一家，之後有第二家再進契約
 */
const AGENCY_HOSTS = ["klook.com"];
export function agencyRetailNote(pass: { provenance: { source_url: string } }): string | undefined {
  let host = "";
  try { host = new URL(pass.provenance.source_url).hostname; } catch { return undefined; }
  return AGENCY_HOSTS.some(h => host === h || host.endsWith(`.${h}`)) ? "零售價；Klook 常有折扣，實際可能更便宜" : undefined;
}

/** 通票說明（rawTerms）開頭那句 AI 讀條款的出處 */
// 寫法有好幾種：「由 AI 讀…，經程式檢查與 AI 核對…」「由對話中的 Claude 讀…（尚無 AI 獨立核對）…」「…影響金額的欄位已人工確認」。
// 以前只認第一種，對話中讀的 78 張票卡片說明開頭整句都是出處，真正的涵蓋範圍被擠掉（2026-12-16 Camilla 發現）
export const AI_NOTE = /^由(?: AI|對話中的 Claude) 讀官方條款產生（[^）]*）[^。]*。/;
export function stripAiNote(text: string | undefined): string {
  return (text ?? "").replace(AI_NOTE, "");
}
/** 出處那一句（沒有就 undefined）；空的模型括號「（）」拿掉 */
export function aiNoteOf(text: string | undefined): string | undefined {
  return (text ?? "").match(AI_NOTE)?.[0].replace("（）", "");
}
