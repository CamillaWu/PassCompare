/**
 * 歐洲通票的逐站清單，手寫（2026-12-31，規則 4.15）。
 * 為什麼另開一個檔：route-stations.ts 是從日本國土數值情報產生的，重跑會蓋掉；這裡的車站不在那份資料裡。
 * 站名與座標：瑞士取自 transport.opendata.ch（瑞士公共運輸開放資料），巴塞隆納取自維基百科，
 * 阿姆斯特丹取自 Trainline 開放車站資料（github.com/trainline-eu/stations，ODbL 授權）。哪些站算進來，照各票條款寫的路段。
 */
const list = (note: string, stations: [name: string, lat: number, lng: number, aliases?: string[]][]) =>
  ({ note, stations: stations.map(([nameInTerms, lat, lng, aliases]) => ({ nameInTerms, ...(aliases ? { aliases } : {}), lat, lng, radiusM: 300 })) });

export const EUROPE_STATIONS = {
  jungfrau_bob: list("BOB 因特拉肯東～勞特布魯嫩、因特拉肯東～格林德瓦", [
    ["Interlaken Ost", 46.69112, 7.87027], ["Matten b. Interlaken", 46.67414, 7.87286], ["Wilderswil", 46.6657, 7.86947], ["Zweilütschinen", 46.6327, 7.8997],
    ["Lauterbrunnen", 46.59843, 7.90809], ["Lütschental", 46.6371, 7.94899], ["Burglauenen", 46.63591, 7.97533], ["Schwendi bei Grindelwald", 46.63047, 8.00307],
    ["Grindelwald Terminal", 46.62551, 8.01711], ["Grindelwald", 46.62436, 8.03331],
  ]),
  jungfrau_wab: list("WAB 勞特布魯嫩～小夏戴克～格林德瓦", [
    ["Lauterbrunnen", 46.59843, 7.90809], ["Wengwald", 46.60919, 7.91363], ["Wengen", 46.6049, 7.921], ["Allmend", 46.59403, 7.93197], ["Wengernalp", 46.57556, 7.93894],
    ["Kleine Scheidegg", 46.58479, 7.96012], ["Alpiglen", 46.60011, 8.00191], ["Brandegg", 46.60918, 8.01118], ["Grindelwald Grund", 46.62265, 8.02333], ["Grindelwald", 46.62436, 8.03331],
  ]),
  jungfrau_blm: list("BLM 勞特布魯嫩～格呂特許阿爾卑～米倫", [
    ["Lauterbrunnen", 46.59843, 7.90809], ["Grütschalp", 46.59652, 7.89087], ["Winteregg", 46.5818, 7.89605], ["Mürren BLM", 46.56411, 7.89724, ["Mürren"]],
  ]),
  bcn_montjuic_funicular: list("蒙特惠克纜索鐵路 Paral·lel～Parc de Montjuïc", [
    ["Paral·lel", 41.37472, 2.16861], ["Parc de Montjuïc", 41.36873, 2.16318],
  ]),
  // 只列站名有 Amsterdam 的：Duivendrecht、Diemen 在市界外，條款只寫「Schiphol 與 Amsterdam 之間」
  ns_schiphol_amsterdam: list("荷蘭國鐵史基浦機場～阿姆斯特丹市內各站", [
    ["Schiphol Airport", 52.308787, 4.761487, ["Schiphol"]], ["Amsterdam Lelylaan", 52.357886, 4.833913], ["Amsterdam Sloterdijk", 52.389025, 4.838111],
    ["Amsterdam Centraal", 52.378638, 4.900825, ["阿姆斯特丹中央車站"]], ["Amsterdam Zuid", 52.338865, 4.871946], ["Amsterdam RAI", 52.336689, 4.890725],
    ["Amsterdam Amstel", 52.346389, 4.917778], ["Amsterdam Muiderpoort", 52.360554, 4.931111], ["Amsterdam Science Park", 52.353167, 4.949253],
    ["Amsterdam Bijlmer ArenA", 52.312221, 4.947141], ["Amsterdam Holendrecht", 52.298108, 4.960031],
  ]),
};
