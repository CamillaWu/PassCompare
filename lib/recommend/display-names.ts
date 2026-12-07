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
