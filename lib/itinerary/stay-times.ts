/**
 * 站上景點的建議停留分鐘（規則 3.5 第 1 層，決定 120，2026-12-30 Camilla 選乙：逐一上網查）。
 * 每個景點的原始範圍與出處在 vault《【對照表】比價王：景點建議停留時間》；來源寫範圍的取中間，進位到半小時。
 * 沒列在這裡的＝查不到，不硬填，交給 stay.ts 的下一層（看名稱，再不行 90 分鐘）。
 */
export const SITE_STAY_MINUTES: Record<string, number> = {
  // italy
  attr_ROM_001: 180, // 羅馬競技場
  attr_ROM_002: 180, // 梵蒂岡博物館
  attr_ROM_003: 90, // 聖天使堡
  attr_ROM_005: 60, // 萬神殿
  attr_FLR_001: 150, // 烏菲茲美術館
  attr_FLR_002: 120, // 學院美術館
  attr_FLR_003: 240, // 碧提宮
  attr_FLR_004: 120, // 波波里花園
  attr_FLR_005: 120, // 舊宮博物館
  attr_FLR_006: 150, // 巴傑羅美術館
  attr_FLR_008: 120, // 聖母百花大教堂建築群
  attr_VCE_001: 120, // 總督宮
  attr_VCE_002: 60, // 聖馬可大教堂
  // paris
  attr_PAR_001: 210, // 羅浮宮
  attr_PAR_002: 150, // 奧賽美術館
  attr_PAR_003: 90, // 橘園美術館
  attr_PAR_004: 150, // 凡爾賽宮
  attr_PAR_005: 60, // 凱旋門
  attr_PAR_006: 60, // 聖禮拜堂
  attr_PAR_007: 60, // 古監獄
  attr_PAR_010: 120, // 傷兵院軍事博物館
  attr_PAR_011: 60, // 羅丹美術館
  attr_PAR_012: 150, // 布朗利河岸博物館
  attr_PAR_013: 120, // 艾菲爾鐵塔
  // germany
  attr_MUC_001: 120, // 慕尼黑王宮博物館
  attr_MUC_002: 90, // 王宮寶物館
  attr_MUC_003: 30, // 屈維利埃劇院
  attr_MUC_004: 210, // 寧芬堡宮
  attr_MUC_007: 240, // 德意志博物館
  attr_MUC_008: 150, // 老繪畫陳列館
  attr_MUC_009: 120, // 現代藝術陳列館
  attr_FUS_001: 120, // 新天鵝堡
  attr_FUS_002: 120, // 高天鵝堡
  attr_BER_003: 90, // 新博物館
  attr_BER_004: 60, // 舊博物館
  attr_BER_005: 90, // 舊國家美術館
  attr_BER_006: 60, // 博德博物館
  attr_BER_007: 60, // 佩加蒙全景館
  attr_BER_009: 120, // 自然史博物館
  // lisbon
  attr_LIS_003: 90, // 聖若熱城堡
  attr_LIS_011: 30, // 國家先賢祠
  attr_LIS_018: 180, // 佩納宮
  attr_LIS_020: 60, // 辛特拉宮
  attr_LIS_021: 120, // 摩爾人城堡
  attr_LIS_022: 150, // 雷加萊拉莊園
  // prague
  attr_PRG_001: 240, // 布拉格城堡
  attr_PRG_012: 240, // 布拉格動物園
  // budapest
  attr_BUD_002: 150, // 匈牙利國家美術館
  attr_BUD_003: 150, // 匈牙利國家博物館
  attr_BUD_004: 210, // 布達佩斯美術館
  attr_BUD_005: 150, // 塞切尼溫泉
  attr_BUD_006: 150, // 盧卡奇溫泉
  attr_BUD_008: 60, // 紀念公園
  attr_BUD_009: 120, // 恐怖之屋
  // kansai
  attr_OSA_001: 480, // 日本環球影城
  attr_OSA_002: 90, // 大阪城天守閣
  attr_OSA_003: 90, // 梅田藍天大廈
  attr_OSA_004: 90, // 通天閣
  attr_OSA_005: 90, // 阿倍野 HARUKAS 300 展望台
  attr_OSA_006: 90, // 四天王寺
  attr_KYO_001: 90, // 二條城
  attr_KYO_002: 60, // 三十三間堂
  attr_KYO_003: 60, // 金閣寺
  attr_KYO_004: 60, // 銀閣寺
  attr_KYO_005: 60, // 天龍寺
  // seoul
  attr_SEL_001: 120, // 景福宮
  attr_SEL_002: 150, // 昌德宮
  attr_SEL_003: 120, // N首爾塔
  attr_SEL_006: 120, // 德壽宮
  attr_SEL_007: 120, // 昌慶宮
  // okinawa
  attr_OKA_001: 120, // 沖繩美麗海水族館
  attr_OKA_002: 120, // 首里城公園
  attr_OKA_003: 240, // 沖繩世界・玉泉洞
  attr_OKA_008: 120, // 琉球村
  // hongkong
  attr_HKG_001: 180, // 昂坪 360 纜車
  attr_HKG_002: 120, // 山頂纜車＋凌霄閣摩天台 428
  attr_HKG_003: 360, // 海洋公園
  // nagoya
  attr_NGO_001: 120, // 名古屋城
  attr_NGO_002: 120, // 名古屋港水族館
  attr_NGO_003: 150, // 磁浮鐵道館
  attr_NGO_005: 60, // 中部電力 MIRAI TOWER
  attr_NGO_006: 90, // 德川美術館
  // kumamoto
  attr_KMJ_001: 120, // 熊本城
  attr_KMJ_002: 90, // 水前寺成趣園
  // austria
  attr_VIE_001: 210, // 美泉宮
  attr_VIE_002: 60, // 霍夫堡 茜茜博物館
  attr_VIE_003: 180, // 上美景宮
  attr_VIE_004: 150, // 藝術史博物館
  attr_VIE_006: 60, // 聖史蒂芬大教堂
  attr_VIE_007: 30, // 普拉特摩天輪
  attr_VIE_008: 60, // 維也納國家歌劇院導覽
  attr_HAL_001: 240, // 哈修塔特鹽礦
  attr_SZG_001: 150, // 薩爾斯堡要塞
  attr_SZG_002: 90, // 莫札特出生地
  attr_SZG_003: 90, // 主教宮博物館群
  attr_SZG_004: 120, // 海爾布倫宮
  attr_SZG_005: 360, // 溫特山纜車
  // barcelona
  attr_BCN_001: 150, // 聖家堂
  attr_BCN_002: 120, // 奎爾公園
  attr_BCN_003: 120, // 巴特略之家
  attr_BCN_004: 90, // 米拉之家
  attr_BCN_005: 150, // 畢卡索美術館
  attr_BCN_006: 90, // 加泰隆尼亞國家藝術博物館
  attr_BCN_007: 90, // 米羅基金會
  attr_BCN_008: 90, // 蒙特惠奇城堡
  attr_BCN_013: 90, // 聖保羅醫院
  // amsterdam
  attr_AMS_001: 210, // 國家博物館
  attr_AMS_002: 150, // 梵谷美術館
  attr_AMS_003: 90, // 安妮之家
  attr_AMS_004: 60, // 市立博物館
  attr_AMS_005: 90, // 林布蘭故居
  attr_AMS_006: 150, // NEMO 科學博物館
  attr_AMS_007: 150, // 國家海事博物館
  attr_AMS_008: 150, // ARTIS 動物園
  attr_AMS_009: 120, // 海尼根體驗館
  // tokyo（河口湖）
  attr_KGC_001: 60, // 富士山全景纜車：fujisan.ne.jp 寫含來回約 1 小時
  attr_KGC_002: 30, // 天晴：官網寫一圈約 20 分鐘，加上船時間
  // tokyo
  attr_TYO_001: 90, // 東京晴空塔
  attr_TYO_002: 90, // 東京鐵塔
  attr_TYO_003: 120, // teamLab Planets TOKYO
};
