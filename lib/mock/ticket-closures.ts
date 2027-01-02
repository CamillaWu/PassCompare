import type { Attraction } from "../types/schema";
import type { PriceByDate } from "../algorithm/date-price";

// ==========================================
// 景點自己的休館日（規則 5.20、契約 v3.45、決定 138，2026-12-31）
//
// 為什麼集中放一份：這些日子以前只寫在介紹文字裡（「週二休」），或只記在通票的條件上（倫敦眼），
// 門票本身沒有，旅客把景點排在休館日、選全部單買時，網站不會提醒。放同一份好核對，也不用改每個地區的檔案。
//
// 怎麼填：
//  - 照官網，附網址和原文。官網查不到的不填，不要從旅遊網站或記憶補
//  - 每週休館寫 weekly()；0＝週日…6＝週六。遇國定假日照開的寫在說明，程式不判斷各國假日
//  - 每年固定的寫「月-日」，只有那一次的寫完整日期（復活節每年不同，2027 年是 3/28）
//  - 特定日期放在每週休館前面：同一天兩筆都符合時，說明寫第一筆
//  - 通票的「不能用的日期」不能直接搬過來：那可能只是通票不能用，景點照開
// ==========================================

type Closed = PriceByDate[number];
export interface TicketClosure { closed: Closed[]; url: string; quote: string }

const W = "日一二三四五六";
const weekly = (day: number, extra = "", from = "01-01", to = "12-31"): Closed => ({ from, to, weekdays: [day], closed: true, note: `每週${W[day]}休館${extra}` });
const range = (from: string, to: string, note: string): Closed => ({ from, to, closed: true, note });
/** 每年固定休的單日，例 days("01-01", "12-25") */
const days = (...list: string[]): Closed[] => list.map(d => range(d, d, "官網公告的固定休館日"));

const ROYAL = "https://royal.khs.go.kr/ROYAL/contents/R702000000.do";
const royal = (day: number, quote: string): TicketClosure => ({ closed: [weekly(day, "；遇國定假日照開，改休下一個平日")], url: ROYAL, quote: `${quote}；정기휴일이 공휴일 및 대체공휴일과 겹칠 경우에는 개방하며, 그 다음의 첫 번째 비공휴일이 정기휴일임` });
const PT = "https://www.museusemonumentos.pt/pt/museus-e-monumentos/";
const PT_DAYS = [...days("01-01", "05-01", "06-13", "12-25"), range("2027-03-28", "2027-03-28", "復活節休館")];
const smb = (slug: string, extra: Closed[] = []): TicketClosure => ({ closed: [...extra, weekly(1)], url: `https://www.smb.museum/en/museums-institutions/${slug}/plan-your-visit/opening-hours/`, quote: "Mon closed" });
const PINA: TicketClosure = { closed: [...days("05-01", "12-24", "12-25", "12-31"), weekly(1)], url: "https://www.pinakothek.de/en/visit", quote: "Monday closed" };
const BARGELLO: TicketClosure = { closed: [weekly(1)], url: "https://cultura.gov.it/evento/biglietti-cumulativi-e-nuovi-orari-di-apertura-di-tutti-i-musei-della-galleria-dellaccademia-e-musei-del-bargello", quote: "dal martedì alla domenica dalle 8.15 alle 18.50" };
const GULBENKIAN: TicketClosure = { closed: [...days("01-01", "05-01", "12-24", "12-25"), range("2027-03-28", "2027-03-28", "復活節休館"), weekly(2)], url: "https://gulbenkian.pt/en/useful-information/opening-hours/", quote: "Closed on Tuesday and on 1 January, Easter Sunday, 1 May, 24 and 25 December." };

/** 第幾個星期幾休館（例：每月第一個和最後一個週一）。契約沒有「第幾週」的欄位，所以把一年的日期直接算出來；n＝-1 是最後一個 */
const nthWeekday = (year: number, day: number, ns: number[], note: string): Closed[] =>
  Array.from({ length: 12 }, (_, m) => ns.map(n => {
    const first = new Date(Date.UTC(year, m, 1)).getUTCDay();
    const len = new Date(Date.UTC(year, m + 1, 0)).getUTCDate();
    const d1 = 1 + ((day - first + 7) % 7);
    const d = n > 0 ? d1 + (n - 1) * 7 : d1 + Math.floor((len - d1) / 7) * 7;
    const iso = `${year}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    return range(iso, iso, note);
  })).flat();
/** 一年裡每個星期幾，扣掉 skip 說照開的那幾天。用在「週日休、但最後一個週日照開」這種每週休館寫不出來的規則 */
const everyExcept = (year: number, day: number, skip: (iso: string, isLastOfMonth: boolean) => boolean, note: string): Closed[] => {
  const out: Closed[] = [];
  for (let t = Date.UTC(year, 0, 1); new Date(t).getUTCFullYear() === year; t += 86400000) {
    const d = new Date(t);
    if (d.getUTCDay() !== day) continue;
    const iso = d.toISOString().slice(0, 10);
    if (!skip(iso, new Date(t + 7 * 86400000).getUTCMonth() !== d.getUTCMonth())) out.push(range(iso, iso, note));
  }
  return out;
};
/** 日本公立館最常見的寫法：每週休一天、遇假日改休下一個平日、年底年初也休 */
const HOLIDAY_SHIFT = "；遇國定假日改休下一個平日";
const jp = (day: number, from: string, to: string, label: string, extra: Closed[] = []): Closed[] => [...extra, range(from, to, `${label} 休館`), weekly(day, HOLIDAY_SHIFT)];
const KNZ = "https://www.kanazawa-museum.jp/";
const KAGA = "https://www.kaga-canbus.jp/";
const VK = "https://visitkanazawa.jp/tw/attractions/detail_";
const knz = (day: number, path: string, quote: string, extra: Closed[] = []): TicketClosure => ({ closed: jp(day, "12-29", "01-03", "12/29～1/3", extra), url: KNZ + path, quote });

/** NEMO 官網只列 2027 年照開的週一，其他週一休館 */
const NEMO_OPEN = ["01-04", "02-08", "02-15", "02-22", "03-22", "03-29", "04-05", "04-12", "04-19", "04-26", "05-03", "05-10", "05-17", "05-24", "05-31", "06-07", "06-14", "06-21", "06-28", "07-05", "07-12", "07-19", "07-26", "08-02", "08-09", "08-16", "08-23", "08-30", "10-18", "10-25", "11-01", "12-27"].map(d => `2027-${d}`);
/** 慕尼黑王宮、寧芬堡宮同一個管理單位，休館日一樣 */
const MUC_PALACE = [...days("01-01", "12-24", "12-25", "12-31"), range("2027-02-09", "2027-02-09", "懺悔星期二休館")];
const MUC_RES: TicketClosure = { closed: MUC_PALACE, url: "https://www.residenz-muenchen.de/englisch/tourist/opening.htm", quote: "closed only on the following days: 1 January, Shrove Tuesday and 24 / 25 / 31 December" };
const MUC_NYM: TicketClosure = { closed: MUC_PALACE, url: "https://www.schloss-nymphenburg.de/englisch/tourist/opening.htm", quote: "All objects are closed on 1 January, Shrove Tuesday and 24 / 25 / 31 December." };
const SALZWELTEN: TicketClosure = { closed: [range("2027-01-07", "2027-01-29", "1/7～1/29 停開"), ...days("12-24", "12-31")], url: "https://www.salzwelten.at/en/hallstatt/prices-opening-hours", quote: "7.1.2027 - 29.1.2027 | closed；closed on 24.12 & 31.12" };
/** 小樽運河遊船日間、夜間同一個碼頭，搬遷期間都停 */
const OTARU_CRUISE: TicketClosure = { closed: [range("2027-04-10", "2027-04-15", "4/10～4/15 碼頭搬遷停駛")], url: "https://otaru.cc/", quote: "尚、2027年4月10日から15日は移転作業の為、休業致します。" };

/** 鑰匙是門票 id */
export const TICKET_CLOSURES: Record<string, TicketClosure> = {
  // 首爾、釜山
  tkt_GYEONGBOK: royal(2, "경복궁 화요일"),
  tkt_JONGMYO: royal(2, "종묘 화요일"),
  tkt_CHANGDEOK: royal(1, "창덕궁 월요일"),
  tkt_DEOKSU: royal(1, "덕수궁 월요일"),
  tkt_CHANGGYEONG: royal(1, "창경궁 월요일"),
  tkt_SEODAEMUN: { closed: [...days("01-01"), weekly(1, "；遇國定假日改休隔天。農曆新年、中秋也休")], url: "https://sphh.sscmc.or.kr/", quote: "매주 월요일(공유일인 경우 그 다음날)；1월 1일 · 설날 · 추석" },
  tkt_BOTANIC: { closed: [weekly(1, "；遇國定假日改休隔天。戶外公園照開")], url: "https://botanicpark.seoul.go.kr/front/introduce/useInfo.do", quote: "매주 월요일 휴관 (월요일이 공휴일인 경우 그 다음날 휴관)" },
  tkt_MUSEUM_OF_MOVIES: { closed: [weekly(1, "；農曆新年、中秋當天也休")], url: "https://www.mcst.go.kr/kor/s_culture/culture/cultureView.jsp?pSeq=41510", quote: "매주 월요일, 설·추석 당일 휴관" },
  // 日本
  tkt_KGC_ARTMUSEUM: { closed: [weekly(2, "；元旦前三天和部分國定假日照開")], url: "https://fkchannel.jp/facility-01", quote: "火曜日　※正月三ヶ日は開館、2月23日（火・祝）は開館と入館無料" },
  tkt_KGC_GEM: { closed: [weekly(3, "；遇國定假日、黃金週照開", "01-01", "06-30"), weekly(3, "；遇國定假日照開", "09-01", "12-31")], url: "https://www.gemmuseum.jp/visit/", quote: "毎週水曜日（祝日の場合は開館）※GW期間中、7・8月は無休" },
  tkt_KGC_FUJISAN_MUSEUM: { closed: [weekly(2, "；遇國定假日照開。年底年初也休")], url: "https://www.fujisan-net.jp/post_detail/2000538", quote: "火曜日(祝日を除く)、年末年始、臨時休館日" },
  tkt_OSACASTLE: { closed: [range("12-28", "01-01", "12/28～1/1 休館")], url: "https://www.osakacastle.net/guide/", quote: "12月28日～1月1日" },
  tkt_KYOTO_RAILWAY_MUSEUM: { closed: [range("12-30", "01-01", "12/30～1/1 休館"), weekly(3, "；遇國定假日、學校放假期間照開")], url: "https://www.kyotorailwaymuseum.jp/about/info/", quote: "毎週水曜日（祝日、学休期間は開館）；年末年始（12/30〜1/1）ほか" },
  tkt_SCMAGLEV: { closed: [range("12-28", "01-01", "12/28～1/1 休館"), weekly(2, "；遇國定假日改休隔天")], url: "https://museum.jr-central.co.jp/facilities/index.html", quote: "毎週火曜日（祝日の場合は翌日）；年末年始 12月28日～1月1日" },
  tkt_HIGASHIYAMA_ZOO: { closed: [range("12-29", "01-01", "12/29～1/1 休園"), weekly(1, "；遇國定假日改休下一個平日")], url: "https://www.higashiyama.city.nagoya.jp/01_annai/01_01kaien", quote: "毎週月曜日；年末年始（12月29日～1月1日）" },
  tkt_TOKUGAWA_ART: { closed: [range("2026-12-14", "2027-01-04", "2026/12/14～2027/1/4 休館"), weekly(1, "；遇國定假日改休下一個平日")], url: "https://www.tokugawa-art-museum.jp/visit/", quote: "月曜日（祝日・振替休日の場合は直後の平日）；2026年12月14日（月）～2027年1月4日（月）" },
  tkt_KYUHAKU: { closed: [weekly(1, "；遇國定假日改休隔天。年底也休")], url: "https://www.kyuhaku.jp/visit/visit_top.html", quote: "月曜日（月曜日が祝日・振替休日の場合は翌日）、年末" },
  // 倫敦、紐約
  tkt_LONDON_EYE: { closed: [range("2027-01-11", "2027-01-24", "1/11～1/24 休館維修")], url: "https://gocity.com/en/london/attractions/london-eye", quote: "The London Eye will be closed for maintenance from January 11–24, 2027." },
  tkt_WHITNEY: { closed: [weekly(2)], url: "https://whitney.org/visit", quote: "Tues: Closed" },
  // 巴黎
  tkt_LOUVRE: { closed: [...days("01-01", "05-01", "12-25"), weekly(2)], url: "https://www.louvre.fr/en/visit/hours-admission", quote: "Tuesday: Closed；1 January, 1 May and 25 December" },
  tkt_ORSAY: { closed: [...days("05-01", "12-25"), weekly(1)], url: "https://ticket.parisjetaime.com/en/museums-c1/musee-dorsay-8", quote: "Open every day except Monday；Exceptionally closed on May 1st and December 25th." },
  tkt_ORANGERIE: { closed: [...days("05-01", "12-25"), weekly(2)], url: "https://ticket.parisjetaime.com/musees-c1/musee-de-lorangerie-28", quote: "sauf le mardi et les jours fériés suivants : le 25/12, le 01/05 et le 14/07 (le matin)" },
  tkt_VERSAILLES_PASSPORT: { closed: [...days("01-01", "05-01", "12-25"), weekly(1, "；花園和公園照開")], url: "https://en.chateauversailles.fr/pricing", quote: "Closed on Mondays and Décember 25th, January 1st and May 1st." },
  tkt_RODIN: { closed: [...days("01-01", "05-01", "12-25"), weekly(1)], url: "https://www.musee-rodin.fr/en", quote: "Open Tuesday to Sunday；Closed on May 1, January 1 and December 25." },
  tkt_QUAI_BRANLY: { closed: [weekly(1, "；法國學校放假期間照開（7、8 月除外）")], url: "https://quaibranly.fr/en/useful-information/come/schedules-rates-and-access/opening-times", quote: "Monday Closed；Open every Monday during school holidays in all areas (except July and August)" },
  // 義大利
  tkt_UFFIZI: { closed: [...days("01-01", "12-25"), weekly(1)], url: "https://www.uffizi.it/en/the-uffizi", quote: "Closed on: Mondays, 1 January, 25 December" },
  tkt_PITTI: { closed: [...days("01-01", "12-25"), weekly(1)], url: "https://www.uffizi.it/en/pitti-palace", quote: "Closed on: Mondays, 1 January, 25 December" },
  tkt_ACCADEMIA_FI: { closed: [weekly(1)], url: "https://cultura.gov.it/luogo/galleria-dell-accademia-di-firenze-1", quote: "Lun (Lunedì) Chiuso" },
  tkt_BARGELLO: BARGELLO,
  tkt_MEDICI_CHAPELS: BARGELLO,
  tkt_CASTEL_SANTANGELO: { closed: [...days("01-01", "12-25"), weekly(1)], url: "https://cultura.gov.it/luogo/castel-santangelo", quote: "Chiuso il lunedì, il 1° gennaio e il 25 dicembre" },
  tkt_BORGHESE: { closed: [...days("12-25"), weekly(1)], url: "https://galleriaborghese.cultura.gov.it/en/visita/info-biglietti/", quote: "open from Tuesday to Sunday；closed on 25 December" },
  tkt_CARACALLA: { closed: [...days("12-25"), weekly(1)], url: "https://cultura.gov.it/luogo/terme-di-caracalla", quote: "Lun (Lunedì) Chiuso" },
  // 德國、奧地利
  tkt_MUC_ALTE_PINAKOTHEK: PINA,
  tkt_MUC_PINAKOTHEK_MODERNE: PINA,
  tkt_BER_NEUES_MUSEUM: smb("neues-museum", [range("2027-03-15", "2027-03-17", "3/15～3/17 休館維修")]),
  tkt_BER_ALTES_MUSEUM: smb("altes-museum"),
  tkt_BER_ALTE_NATIONALGALERIE: smb("alte-nationalgalerie"),
  tkt_BER_BODE: smb("bode-museum"),
  tkt_BER_NATURKUNDE: { closed: [...days("12-24", "12-25", "12-31"), weekly(1)], url: "https://www.museumfuernaturkunde.berlin/en/plan-your-visit/", quote: "Monday closed；closed on 24, 25 and 31 December" },
  // 7、8 月和 12/1～1/6 每天開
  tkt_DOMQUARTIER: { closed: [...days("12-24"), weekly(2, "", "01-07", "06-30"), weekly(2, "", "09-01", "11-30")], url: "https://www.domquartier.at/en/visit/ticket-prices-hours", quote: "Daily, except Tuesday；July and August daily；December till January 6 daily；24 December: closed" },
  // 巴塞隆納
  tkt_PICASSO: { closed: [...days("01-01", "05-01", "06-24", "12-25"), weekly(1)], url: "https://museupicassobcn.cat/en/plan-your-visit/buy-tickets-and-opening-hours", quote: "Every Monday of the year；1st January；1st May；24th June；25th December" },
  tkt_MNAC: { closed: [...days("01-01", "05-01", "12-25"), weekly(1, "；遇國定假日照開")], url: "https://www.museunacional.cat/en/opening-hours-and-prices", quote: "Mondays closed, except public holidays.；Annual closing: January 1st, May 1st and December 25th." },
  tkt_MIRO: { closed: [weekly(1, "；少數國定假日照開")], url: "https://fmirobcn.org/en/accessibility", quote: "Monday closed." },
  // 里斯本
  tkt_JERONIMOS: { closed: [...PT_DAYS, weekly(1)], url: `${PT}mosteiro-dos-jeronimos-e-capela-de-sao-jeronimo`, quote: "Encerrado: Segundas-feiras, 1 de janeiro, domingo de Páscoa, 1 de maio, 13 de junho, 25 de dezembro" },
  tkt_BELEM_TOWER: { closed: [...PT_DAYS, weekly(1)], url: `${PT}torre-de-belem`, quote: "Encerrado: Segundas-feiras, 1 de janeiro, domingo de Páscoa, 1 de maio, 13 de junho, 25 de dezembro" },
  tkt_COCHES: { closed: [...PT_DAYS, weekly(1)], url: `${PT}museu-nacional-dos-coches`, quote: "Terça-feira a domingo 10h00-18h00；Encerrado: 1 de janeiro, 1 de maio, domingo de Páscoa, 13 de junho, 25 de dezembro" },
  tkt_AJUDA: { closed: [...PT_DAYS, weekly(3)], url: `${PT}palacio-nacional-da-ajuda`, quote: "Encerrado: quarta-feira, 1 de janeiro, domingo de Páscoa, 1 de maio, 13 de junho, 25 de dezembro" },
  tkt_PANTEAO: { closed: [...PT_DAYS, ...days("12-24"), weekly(1)], url: `${PT}panteao-nacional`, quote: "Terça-feira a domingo；Encerrado: 1 de Janeiro, domingo de Páscoa, 1 de maio, 13 de junho, 24 e 25 de dezembro" },
  tkt_CARMO: { closed: [...days("01-01", "05-01", "12-25"), weekly(0)], url: "https://museuarqueologicodocarmo.pt/info_en.html", quote: "Sundays, 1st January, 1st May and 25th December." },
  tkt_FADO: { closed: [...days("01-01", "05-01", "12-24", "12-25", "12-31"), weekly(1)], url: "https://museudofado.pt/en/visit", quote: "Tuesday to Sunday；Closed on 1st of january, 1st of may, 24th, 25th and 31st of December." },
  tkt_GULBENKIAN: GULBENKIAN,
  tkt_CAM: GULBENKIAN,
  // 布達佩斯、布拉格
  tkt_BUD_MNG: { closed: [...days("12-24", "12-25"), weekly(1)], url: "https://en.mng.hu/?p=566", quote: "Tuesday – Sunday: open 10 am – 6 pm；24-25 December: CLOSED" },
  tkt_BUD_MFAB: { closed: [weekly(1)], url: "https://www.mfab.hu/tickets/", quote: "Monday: CLOSED" },
  tkt_BUD_MNM: { closed: [weekly(1)], url: "https://mnm.hu/en", quote: "Monday: Closed" },
  tkt_PRG_JEWISH: { closed: [weekly(6, "；猶太節日也休")], url: "https://www.jewishmuseum.cz/en/info/visit/admission/", quote: "open daily throughout the year, except on Saturdays and Jewish holidays." },
  // 東京：第二批（2026-12-31 補查）。只有特定日期的，是官網首頁只公布了那段日期，每週休哪天還沒查到
  tkt_TYO_G010: { closed: [range("12-29", "01-01", "12/29～1/1 休園")], url: "https://www.tokyo-park.or.jp/park/kyu-iwasaki-tei/", quote: "年末・年始(12月29日～翌年1月1日まで)" },
  tkt_TYO_G008: { closed: [weekly(1, "；遇國定假日可能改天，去之前看官網")], url: "https://www.tokyo-zoo.net/ueno/", quote: "月曜休" },
  tkt_TYO_G078: { closed: [weekly(3, "；遇國定假日可能改天，去之前看官網")], url: "https://www.tokyo-zoo.net/zoo/kasai/", quote: "水曜休" },
  tkt_TYO_G082: { closed: [weekly(1, "；遇國定假日可能改天，去之前看官網")], url: "https://www.tokyo-zoo.net/inokashira/", quote: "月曜休" },
  tkt_TYO_G095: { closed: [weekly(3, "；遇國定假日可能改天，去之前看官網")], url: "https://www.tokyo-zoo.net/tama/", quote: "水曜休" },
  tkt_TYO_G011: { closed: [range("2026-12-28", "2027-02-12", "2026/12/28～2027/2/12 休館整修"), weekly(1, HOLIDAY_SHIFT), weekly(4, HOLIDAY_SHIFT)], url: "https://www.taitogeibun.net/asakura/guidance/nyukanryo/", quote: "2026年12月28日（月）より2027年2月12日（金）まで LED化工事等に伴い休館いたします。；月・木曜日(祝休日と重なる場合は翌平日)" },
  tkt_TYO_G012: { closed: [range("2026-12-14", "2027-01-04", "2026/12/14～2027/1/4 休館"), ...["2027-01-12", "2027-01-18", "2027-01-25"].map(x => range(x, x, "官網公告的休館日")), range("12-29", "01-03", "12/29～1/3 休館"), weekly(1, HOLIDAY_SHIFT)], url: "https://www.taitogeibun.net/shodou/riyou/", quote: "14日(月)～31日(木)（展示替え及び年末休館）；1日(金)～3日(日)(年始休館)；4日(月)・12日(火)・18日(月)・25日(月)；月曜日(祝休日と重なる場合は翌平日)；年末年始 12月29日~1月3日" },
  tkt_TYO_G014: { closed: [range("2026-12-21", "2027-01-22", "2026/12/21～2027/1/22 換展休館")], url: "https://sekido-museum.jp/", quote: "12月21日(月)から1月22日(金)は展示替えのため休館致します。" },
  tkt_TYO_G015: { closed: [range("12-29", "01-03", "12/29～1/3 休館"), range("2027-01-12", "2027-01-16", "1/12～1/16 換展休館"), range("2027-01-25", "2027-01-28", "1/25～1/28 休館"), range("2027-02-24", "2027-02-26", "2/24～2/26 休館"), range("2027-03-23", "2027-03-24", "3/23～3/24 休館")], url: "https://moriogai-kinenkan.jp/modules/contents/index.php?content_id=43", quote: "12月29日（火）～1月3日（日）は全館休館です；1月12日（火）～1月16日（土）、1月25日（月）～28日（木）、2月24日（水）～26日（金）、3月23日（火）、24日（水）" },
  tkt_TYO_G017: { closed: [range("2026-12-07", "2027-01-15", "2026/12/7～2027/1/15 換展休館"), ...["2027-01-18", "2027-01-25", "2027-02-01", "2027-02-08", "2027-02-15", "2027-02-22"].map(x => range(x, x, "官網公告的休館日")), weekly(1, HOLIDAY_SHIFT)], url: "https://www.yamasa.com/musee/info/", quote: "7日（月）～展示替休館となります。＊2027年1月は16日（土）から；1月 18日（月）、25日（月）；2月 1日（月）、8日（月）、15日（月）、22日（月）；毎週月曜日（祝日の場合は翌日）年末年始、夏期、展示替え及び特別整理期間" },
  tkt_TYO_G019: { closed: [range("2026-12-30", "2027-01-03", "12/30～1/3 休館"), weekly(1)], url: "https://www.nfaj.go.jp/visit/goriyou/", quote: "12/30(水)休館 12/31(木)休館 1/1(金)休館 1/2(土)休館 1/3(日)休館；月曜日、上映準備・展示替期間、年末年始" },
  tkt_TYO_G025: { closed: [range("2027-02-21", "2027-02-21", "2/21 臨時休館"), range("12-28", "01-04", "12/28～1/4 休館"), weekly(1, HOLIDAY_SHIFT)], url: "https://www.showakan.go.jp/information/", quote: "臨時休館について／令和9年2月21日（日）；月曜日（祝日または振替休日の場合開館、翌日休館）；年末年始（12月28日から1月4日）" },
  tkt_TYO_G026: { closed: [range("2026-12-28", "2027-01-03", "12/28～1/3 休館"), ...["2027-01-13", "2027-01-20", "2027-02-24", "2027-03-03", "2027-03-10", "2027-03-17"].map(x => range(x, x, "官網公告的休館日"))], url: "https://www.jsf.or.jp/guide/index.html", quote: "2026年12月28日(月)～2027年1月3日(日)は休館しています。；水曜不定休；1月 13日(水)、20日(水)；2月 24日(水)；3月 3日(水)、10日(水)、17日(水)" },
  tkt_TYO_G029: { closed: [range("2026-12-28", "2027-01-04", "12/28～1/4 休館")], url: "https://www.ochamuseum.jp/", quote: "2026年12月28日（月）～ 2027年1月4日（月）" },
  tkt_TYO_G044: { closed: [range("2026-12-27", "2027-01-04", "12/27～1/4 休館"), weekly(1, HOLIDAY_SHIFT)], url: "https://www.teien-art-museum.ne.jp/visit/", quote: "年末年始の休館（12月27日～2027年1月4日）について；毎週月曜日（祝日の場合は開館、翌日休館）、年末年始" },
  tkt_TYO_G046: { closed: [range("2026-12-28", "2027-01-04", "12/28～1/4 休館"), weekly(1, HOLIDAY_SHIFT)], url: "https://www.satosakura.jp/?page_id=22", quote: "12/28 (月) ～ 1/4 (月) までの期間は休館いたします。；月曜日（祝日/振替休日の場合は翌日・又は直後の平日）" },
  tkt_TYO_G048: { closed: [range("2026-12-26", "2027-01-07", "12/26～1/7 換展休館"), weekly(1, HOLIDAY_SHIFT)], url: "https://www.gotoh-museum.or.jp/", quote: "毎月曜日（祝日の場合は翌平日）、展示替期間、夏期整備期間、年末年始など；2026年12月26日［土］―2027年01月07日［木］" },
  tkt_TYO_G049: { closed: [weekly(1, "；遇國定假日改休隔天。換展、年底年初也休")], url: "https://www.hasegawamachiko.jp/", quote: "月曜日(祝日の場合は、その翌日)、展示替期間、年末年始" },
  tkt_TYO_G060: { closed: [range("2027-02-01", "2027-02-28", "2/1～2/28 休館")], url: "https://www.rekibun.or.jp/grutto/facilities/04/", quote: "※2月1日～2月28日は休館します。" },
  tkt_TYO_G080: { closed: [range("2026-10-01", "2027-04-15", "到 2027 年 4 月中旬都休館")], url: "https://www.rekibun.or.jp/grutto/facilities/05/", quote: "※10月1日～2027年4月中旬は休館します。" },
  tkt_TYO_G101: { closed: [range("2027-01-28", "2027-02-04", "1/28～2/4 休館，帆船日本丸休到 3/1"), weekly(1, HOLIDAY_SHIFT)], url: "https://www.nippon-maru.or.jp/userguide/", quote: "※帆船日本丸：1月28日～3月1日は休館予定です。 ※横浜みなと博物館：1月28日～2月4日は休館予定です。；月曜日（祝日の場合は開館、翌平日休館）" },
  // 北海道
  tkt_TOKEIDAI: { closed: [range("01-01", "01-03", "1/1～1/3 休館")], url: "https://sapporoshi-tokeidai.jp/", quote: "【休館日】 年始 （1月1日〜1月3日）" },
  tkt_HAKODATE_MUSEUM: { closed: [range("2027-01-01", "2027-01-04", "1/1～1/4 休館"), ...["2027-01-12", "2027-01-18", "2027-01-25"].map(x => range(x, x, "官網公告的休館日")), range("12-29", "01-03", "12/29～1/3 休館"), weekly(1, HOLIDAY_SHIFT)], url: "https://artmuseum.pref.hokkaido.lg.jp/hbj/guide/about", quote: "1/ 1 金: 休館日 … 1/ 4 月: 休館日；1/12 火: 休館日；1/18 月: 休館日；1/25 月: 休館日；月曜日(月曜日が祝日または振替休日のときは開館、翌火曜日は休館)、年末年始(12.29-1.3)" },
  tkt_KOKAIDO: { closed: [range("12-31", "01-03", "12/31～1/3 休館"), range("2027-01-26", "2027-01-26", "1/26 臨時休館")], url: "https://hakodate-kokaido.jp/", quote: "令和8年12月31日（木）～令和9年1月3日（日）；令和9年1月26日（火）" },
  // 金澤、加賀
  tkt_KNZ_SUZUKI_DAISETZ: knz(1, "daisetz/access.html", "月曜日 （休日の場合はその直後の平日） 年末年始 （12月29日から1月3日）"),
  tkt_KNZ_KYOKA: knz(2, "kyoka/usage/index.html", "火曜日（休日の場合はその直後の平日） 年末年始（12月29日～1月3日）"),
  tkt_KNZ_KENCHIKU: knz(1, "architecture/guide/index.html", "毎週月曜日＊月曜日が休日の場合はその直後の平日 /年末年始 ＊12月29日から1月3日"),
  tkt_KNZ_BUNGEI: knz(2, "bungei/info/index.html", "火曜日、年末年始（12月29日～1月3日） ※火曜日が休日の場合はその直後の平日が休館となります"),
  tkt_KNZ_TERASHIMA: knz(2, "terashima/info/index.html", "火曜日(休日の場合はその直後の平日） 年末年始 （12月29日～1月3日）"),
  tkt_KNZ_SHINISE: knz(1, "shinise/info/index.html", "月曜日（休日の場合はその直後の平日） 展示替え休館 年末年始(12/29～1/3)"),
  tkt_KNZ_SHUSEI: knz(2, "shusei/", "火曜定休、12月29日～１月３日までは年末年始休館です"),
  tkt_KNZ_SAISEI: knz(2, "saisei/", "火曜日（休日の場合はその直後の平日） 年末年始（12/29～1/3） 展示替期間"),
  tkt_KNZ_EDOMURA: knz(2, "edomura/guide/index.html", "毎週火曜日（火曜日が休日の場合はその翌平日） 年末年始（１２／２９～１／３）"),
  tkt_KNZ_NAKAMURA: knz(1, "nakamura/", "月曜日 (休日の場合はその直後の平日) ■展示替え期間 ■年末年始（12/29～1/3）"),
  tkt_KNZ_KURASHI: knz(1, "minzoku/", "月曜日 （休日の場合はその直後の平日）展示替え期間 12/29～1/3；令和8年12月28日（月）～令和9年1月4日（月）", [range("2026-12-28", "2027-01-04", "12/28～1/4 休館")]),
  tkt_KNZ_CHIKUONKI: knz(2, "chikuonki/", "火曜日（休日の場合はその直後の平日） ※年末年始休館：12/29（火）～1/3（日） ※臨時休館：1/19（火）～1/21（木）", [range("2027-01-19", "2027-01-21", "1/19～1/21 臨時休館")]),
  tkt_KNZ_KINPAKU: knz(2, "kinpaku/", "毎週火曜日（火曜日が祝日の場合は、その直後の平日）／年末年始:12月29日（火）～1月3日（日）／臨時休館：1月4日（月）", [range("2027-01-04", "2027-01-04", "1/4 臨時休館")]),
  tkt_KNZ_IJINKAN: { closed: jp(1, "12-29", "01-03", "12/29～1/3"), url: VK + "10070.html", quote: "週一（若逢假日則順延至下一個工作日）、年終及新年（12 月 29 日至 1 月 3 日）" },
  tkt_KNZ_NOH: { closed: jp(1, "12-29", "01-03", "12/29～1/3"), url: VK + "10067.html", quote: "每週一(若遇假日則改休隔天)、年末年始（12/29 ～1/3）、展示替換期間" },
  tkt_KNZ_KAGA_YUZEN: { closed: jp(3, "12-28", "01-05", "12/28～1/5"), url: VK + "50034.html", quote: "週三(遇例假日順延一天)、12/28～1/5" },
  tkt_KNZ_NOMURA: { closed: [...days("12-26", "12-27", "01-01", "01-02")], url: VK + "50073.html", quote: "12/26 - 27, 1/1 - 1/2" },
  tkt_KNZ_MYORYUJI: { closed: [range("01-01", "01-02", "1/1、1/2 不開放，辦法會的日子也不開放")], url: VK + "50022.html", quote: "1月1日、2日及佛教追思法會日" },
  tkt_KNZ_ISHIKAWA_ART: { closed: [range("12-29", "01-03", "12/29～1/3 休館")], url: VK + "50039.html", quote: "展出更換期間・12/29～1/3" },
  tkt_KNZ_KUTANI_ART: { closed: [weekly(1, "；遇國定假日照開")], url: KAGA, quote: "石川県九谷焼美術館 休館日：月曜日（祝日除く）、展示入替による臨時休館日あり" },
  tkt_KNZ_KUTANI_KILN: { closed: [...days("12-31", "01-01"), weekly(2, "；遇國定假日照開")], url: KAGA, quote: "九谷焼窯跡展示館 休館日 火曜日・12/31・1/1（火曜日が祝日は開館）" },
  tkt_KNZ_FUKADA: { closed: [range("12-30", "01-01", "12/30～1/1 休館"), weekly(2, "；遇國定假日照開")], url: KAGA, quote: "休館日 火曜日（祝日除く）、年末年始12/30〜1/1要問い合わせ" },
  tkt_KNZ_IROHA: { closed: [weekly(3, "；遇國定假日照開")], url: KAGA, quote: "魯山人寓居跡 いろは草庵 休館日：水曜日（祝日と年末年始は開館）" },
  tkt_KNZ_YUNOKUNI: { closed: [weekly(4, "；遇國定假日照開")], url: KAGA, quote: "ゆのくにの森 休村日：木曜日（祝日は営業）" },
  tkt_KNZ_MOTORCAR: { closed: [range("12-26", "12-31", "12/26～12/31 休館"), weekly(3, "；遇國定假日可能改天", "01-01", "07-31"), weekly(3, "；遇國定假日可能改天", "09-01", "12-31")], url: KAGA, quote: "日本自動車博物館 休館日：水曜日・8月無休・12/26～12/31" },
  tkt_KNZ_KIKUNOYU: { closed: [...nthWeekday(2027, 2, [2, 4], "每月第 2、4 個週二休館；遇國定假日改休隔天")], url: KAGA, quote: "山中温泉 菊の湯 休館日：第2・第4火曜日（祝日の場合は翌日）" },
  // 義大利
  tkt_COLOSSEO_24H: { closed: [...days("12-25")], url: "https://colosseo.it/en/opening-times-and-tickets/", quote: "Closed: 25 December 2026. Open 1 January 2027" },
  tkt_PANTHEON: { closed: [...days("12-25", "01-01")], url: "https://cultura.gov.it/luogo/pantheon", quote: "Chiusura: 25 dicembre e 1 gennaio salvo aperture straordinarie su progetto MiC" },
  tkt_CAPITOLINI: { closed: [...days("05-01", "12-25")], url: "https://www.museicapitolini.org/en/informazioni_pratiche/orari_e_indirizzi", quote: "Closed: 1 May and 25 December" },
  tkt_BOBOLI: { closed: [...days("12-25"), ...nthWeekday(2027, 1, [1, -1], "每月第一個和最後一個週一休園")], url: "https://www.uffizi.it/en/boboli-garden", quote: "First and last Monday of each month, 25 December" },
  // 倫敦、紐約：第二批
  tkt_TOWER_OF_LONDON: { closed: [range("2027-01-01", "2027-01-01", "1/1 休館")], url: "https://www.hrp.org.uk/tower-of-london/visit/opening-and-closing-times/", quote: "Friday 1st Closed" },
  tkt_HAMPTON_COURT: { closed: [range("2027-01-25", "2027-02-14", "1/25～2/14 辦大型活動，宮殿和花園都不開放"), range("2027-02-24", "2027-02-24", "2/24 整天不開放"), range("2027-03-11", "2027-03-11", "3/11 整天不開放")], url: "https://www.hrp.org.uk/hampton-court-palace/visit/opening-and-closing-times/", quote: "The Palace and gardens will be closed for a large scale event." },
  tkt_HMS_BELFAST: { closed: [range("12-24", "12-26", "12/24～12/26 休館")], url: "https://www.iwm.org.uk/visits/hms-belfast", quote: "Open every day except 24 to 26 December" },
  tkt_AMNH: { closed: [range("2027-11-25", "2027-11-25", "感恩節休館"), range("12-25", "12-25", "聖誕節休館")], url: "https://www.amnh.org/plan-your-visit", quote: "Closed Thanksgiving Day and Christmas Day." },
  tkt_MOMA: { closed: [range("2027-11-25", "2027-11-25", "感恩節休館"), range("12-25", "12-25", "聖誕節休館")], url: "https://www.moma.org/visit/", quote: "MoMA is open every day except Thanksgiving and Christmas." },
  // 德國：第二批
  tkt_FUS_HOHENSCHWANGAU: { closed: [...days("12-24", "12-25", "12-31", "01-01")], url: "https://www.hohenschwangau.de/", quote: "24. Dezember, 25. Dezember, 31. Dezember und 01. Januar" },
  tkt_FUS_NEUSCHWANSTEIN: { closed: [...days("12-24", "12-25", "12-31", "01-01")], url: "https://www.hohenschwangau.de/", quote: "24. Dezember, 25. Dezember, 31. Dezember und 01. Januar" },
  tkt_MUC_DEUTSCHES_MUSEUM: { closed: [...days("01-01", "05-01", "11-01", "12-24", "12-25", "12-31"), range("2027-02-09", "2027-02-09", "懺悔星期二休館"), range("2027-03-26", "2027-03-26", "耶穌受難日休館"), range("2027-11-10", "2027-11-10", "員工大會，展覽不開放")], url: "https://www.deutsches-museum.de/en/museum-island/visit/opening-hours", quote: "官網逐日列出，這裡只記日期，沒有逐字原文" },
  tkt_SAINTE_CHAPELLE: { closed: [...days("01-01", "05-01", "12-25")], url: "https://www.sainte-chapelle.fr/en/visit/practical-information", quote: "Closed on 1 January, 1 May and 25 December." },
  tkt_NAGOYA_CASTLE: { closed: [range("12-29", "01-01", "12/29～1/1 休園")], url: "https://www.nagoyajo.city.nagoya.jp/", quote: "12月29日～31日、1月1日（4日間）" },
  // 第二批（2026-12-31 補查）
  tkt_NIJO: { closed: [range("12-29", "12-31", "12/29～12/31 休城")], url: "https://nijo-jocastle.city.kyoto.lg.jp/", quote: "休城日 12月29日～12月31日" },
  tkt_NIJO_NINOMARU: { closed: [range("12-29", "12-31", "12/29～12/31 休城"), range("12-26", "12-28", "12/26～12/28 二之丸御殿不開"), range("01-01", "01-03", "1/1～1/3 二之丸御殿不開"), weekly(2, "，只有二之丸御殿不開；遇國定假日改休隔天", "01-01", "01-31"), weekly(2, "，只有二之丸御殿不開；遇國定假日改休隔天", "07-01", "07-31"), weekly(2, "，只有二之丸御殿不開；遇國定假日改休隔天", "08-01", "08-31"), weekly(2, "，只有二之丸御殿不開；遇國定假日改休隔天", "12-01", "12-31")], url: "https://nijo-jocastle.city.kyoto.lg.jp/", quote: "二の丸御殿 観覧休止日 12月26日～28日 1月1日～3日。毎年1月・7月・8月・12月の毎週火曜日" },
  tkt_TAKAYAMA_JINYA: { closed: [range("12-29", "01-03", "12/29～1/3 休館"), range("2027-01-26", "2027-01-26", "1/26 臨時休館")], url: "https://jinya.gifu.jp/", quote: "年末年始（12月29日～1月3日）に休館とするほか、荒天時や施設管理の都合により臨時閉館する場合があります。" },
  tkt_ASO_VOLCANO_MUSEUM: { closed: [range("2027-01-13", "2027-01-13", "1/13 臨時休館")], url: "https://asomuse.jp/", quote: "臨時休館のお知らせ 2027年1月13日(水)館内メンテナンスを行います" },
  tkt_FUKUOKA_CITY_MUSEUM: { closed: [range("2026-12-28", "2027-01-04", "12/28～1/4 休館"), weekly(1, HOLIDAY_SHIFT)], url: "https://museum.city.fukuoka.jp/", quote: "毎週月曜日（月曜が祝休日にあたる場合は翌平日）※年末年始の休館日は12月28日（月）～1月4日（月）まで" },
  tkt_FUKUOKA_ASIAN_ART: { closed: [range("12-26", "01-01", "12/26～1/1 休館"), weekly(3, HOLIDAY_SHIFT)], url: "https://faam.city.fukuoka.lg.jp/", quote: "毎週水曜日（水曜が休日の場合はその翌平日）；年末・年始（12月26日〜1月1日）" },
  tkt_KYUSHU_RAILWAY_MUSEUM: { closed: [range("2027-01-13", "2027-01-13", "1/13 休館")], url: "https://www.k-rhm.jp/", quote: "次の休館日は 1月13日(水)です" },
  tkt_HK_MARITIME: { closed: [range("2027-02-06", "2027-02-07", "農曆初一、初二休館")], url: "https://www.hkmaritimemuseum.org/", quote: "*Closes on the first two days of the Chinese New Year." },
  tkt_VATICAN_MUSEUMS: { closed: [...["01-01", "01-06", "02-11", "03-19", "03-29", "05-01", "06-29", "08-14", "08-16", "11-01", "12-08", "12-25"].map(x => range(`2027-${x}`, `2027-${x}`, "官網公告的休館日")), ...everyExcept(2027, 0, (_, last) => last, "週日休館，只有每月最後一個週日照開")], url: "https://www.museivaticani.va/content/museivaticani/en/info/orari-musei-vaticani.html", quote: "Sunday (except the last Sunday of each month, if not in conjunction with the Feast of 29* June, Saints Peter and Paul)" },
  tkt_CA_REZZONICO: { closed: [weekly(2)], url: "https://carezzonico.visitmuve.it/en/pianifica-la-tua-visita/opening-times/", quote: "Close: Tuesday" },
  tkt_MOCENIGO: { closed: [weekly(1)], url: "https://mocenigo.visitmuve.it/en/pianifica-la-tua-visita/opening-times/", quote: "Close: Monday" },
  tkt_GOLDONI: { closed: [weekly(3)], url: "https://carlogoldoni.visitmuve.it/en/visitor-information/", quote: "Close: Wednesday" },
  tkt_MERLETTO: { closed: [weekly(1)], url: "https://museomerletto.visitmuve.it/en/visitor-information/", quote: "Close: Monday" },
  tkt_TORCELLO: { closed: [weekly(1)], url: "https://torcello.visitmuve.it/en/?p=1196", quote: "Close: Monday" },
  tkt_ACCADEMIA_VE: { closed: [weekly(1)], url: "https://www.gallerieaccademia.it/en/visit/opening-hours-and-tickets/", quote: "Tuesday to Sunday: 9:00 AM to 7:00 PM." },
  tkt_ST_PAULS: { closed: [weekly(0, "；週一到週六才開放參觀")], url: "https://www.stpauls.co.uk/", quote: "We're open from 8.30am Monday to Saturday for sightseeing." },
  tkt_KEW_GARDENS: { closed: [...days("12-24", "12-25")], url: "https://www.kew.org/kew-gardens/visit-kew-gardens/opening-and-closing-times", quote: "Closed 24 and 25 December (daytime)" },
  tkt_ARC: { closed: [...days("05-01")], url: "https://www.paris-arc-de-triomphe.fr/en/visit/practical-information", quote: "Annual closures on 1st May, 8 May, 14 July, 11 November (morning)." },
  tkt_PANTHEON_PAR: { closed: [...days("01-01", "05-01", "12-25")], url: "https://www.paris-pantheon.fr/en/visit/practical-information", quote: "1 January, 1 May, 25 December" },
  // 2027-01-01 起中世紀大廳整修；官網只說革命監獄展「這個月稍後」重開，沒給日期，先標到 1 月底，重開日公布後要改
  tkt_CONCIERGERIE: { closed: [range("2027-01-01", "2027-01-31", "整修中，官網說 1 月稍後才重開，日期還沒公布"), ...days("05-01", "12-25")], url: "https://www.paris-conciergerie.fr/en/visit/practical-information", quote: "Closed on 1 May and 25 December" },
  tkt_NOTRE_DAME_TOWERS: { closed: [...days("01-01", "05-01", "12-25")], url: "https://www.tours-notre-dame-de-paris.fr/en/visit/practical-information", quote: "Closed on 1 January, 1 May and 25 December." },
  tkt_ARMEE: { closed: [...days("01-01", "05-01", "12-25")], url: "https://www.musee-armee.fr/votre-visite/horaires-et-tarifs.html", quote: "Fermeture annuelle les 1er janvier, 1er mai et 25 décembre." },
  tkt_ANNEFRANK: { closed: [range("2027-10-11", "2027-10-11", "猶太贖罪日休館")], url: "https://www.annefrank.org/en/museum/tickets/", quote: "11 October 2027 - Yom Kippur: closed" },
  tkt_REMBRANDTHUIS: { closed: [...days("04-27", "12-25")], url: "https://www.rembrandthuis.nl/en/", quote: "open every day from 10 a.m except King's Day and December 25th" },
  tkt_SCHEEPVAART: { closed: [...days("01-01", "04-27", "12-25")], url: "https://www.hetscheepvaartmuseum.com/visit/opening-hours-and-admission", quote: "King’s Day – 27 April；Christmas Day – 25 December；New Year’s Day – 1 January" },
  tkt_NEMO: { closed: [...everyExcept(2027, 1, iso => NEMO_OPEN.includes(iso), "這個週一休館")], url: "https://www.nemosciencemuseum.nl/en/plan-your-visit", quote: "Open on Mondays: Monday 4 January 2027 …" },
  tkt_MUC_RESIDENZ: MUC_RES,
  tkt_MUC_TREASURY: MUC_RES,
  tkt_MUC_CUVILLIES: MUC_RES,
  tkt_MUC_NYMPHENBURG: MUC_NYM,
  tkt_MUC_MARSTALL: MUC_NYM,
  tkt_BER_PERGAMON_PANORAMA: { closed: [weekly(1)], url: "https://www.smb.museum/en/plan-your-visit/opening-hours/", quote: "Mon closed" },
  tkt_BER_DHM: { closed: [...days("12-24")], url: "https://www.dhm.de/en/", quote: "closed on 24 December" },
  tkt_SALZWELTEN_COMBO: SALZWELTEN,
  tkt_SALZBERGBAHN: SALZWELTEN,
  tkt_UNTERSBERG: { closed: [range("2027-03-30", "2027-04-16", "3/30～4/16 春季檢修停駛")], url: "https://www.untersbergbahn.at/en/operating-hours", quote: "2027 Spring Inspection: March 30 through April 16, 2027." },
  tkt_PADRAO: { closed: [...days("01-01", "05-01", "12-24", "12-25", "12-31")], url: "https://padraodosdescobrimentos.pt/en/", quote: "January 1st, May 1st, December 24th, 25th and 31st" },
  tkt_SAO_JORGE: { closed: [...days("01-01", "05-01", "12-24", "12-25", "12-31")], url: "https://castelodesaojorge.pt/en/plan-your-visit/schedules/", quote: "January 1st, May 1st, December 24th, 25th, and 31st." },
  tkt_PEDRERA: { closed: [range("2027-01-11", "2027-01-17", "1/11～1/17 休館"), ...days("12-25")], url: "https://www.lapedrera.com/en/plan-your-visit/opening-hours", quote: "Closed on 6 July, 7 September and 25 December 2026, as well as from 11 to 17 January 2027." },
  tkt_SANTPAU: { closed: [...days("12-25")], url: "https://santpaubarcelona.org/en/prepara-la-teva-visita", quote: "Closing day: 25th of December." },
  tkt_BUD_SIKLO: { closed: [range("2027-01-04", "2027-01-22", "1/4～1/22 檢修停駛"), range("2027-04-12", "2027-04-16", "4/12～4/16 年度檢修"), range("2027-09-27", "2027-10-08", "9/27～10/8 年度檢修"), ...["02-01", "02-15", "03-01", "03-16", "03-30", "04-26", "05-10", "05-24", "06-07", "06-21", "07-19", "08-02", "08-16", "08-30", "09-13", "10-25", "11-08", "11-22", "12-06", "12-20"].map(x => range(`2027-${x}`, `2027-${x}`, "定期檢修停駛"))], url: "https://bkv.hu/en/content/buda_castle_funicular", quote: "Technical reasons 4-22. January；planned annual maintenance 12-16. April, 27. September - 8. October" },
  tkt_PRG_NM: { closed: [...days("12-24", "01-01")], url: "https://www.nm.cz/en", quote: "The museum is closed on Christmas Eve and New Year's Day." },
  // 熱門景點：第三批（2026-12-31 補查）
  tkt_WINDSOR_CASTLE: { closed: [range("2027-01-05", "2027-01-13", "1/5～1/13 整座城堡不開放"), range("2027-12-24", "2027-12-26", "12/24～12/26 整座城堡不開放"), weekly(2), weekly(3)], url: "https://media.rct.uk/sites/default/files/2026-11/11-11-2026%20Opening%20times%20and%20closure%20list_0.pdf", quote: "Windsor Castle is open Thursday to Monday；Castle completely closed: 5-13 January 2027, 24-26 December 2027" },
  // 自由女神、艾利斯島：感恩節是 11 月第四個週四，2027 年是 11/25
  tkt_STATUE_FERRY: { closed: [...days("12-25"), range("2027-11-25", "2027-11-25", "感恩節休館")], url: "https://www.nps.gov/stli/planyourvisit/frequently-asked-questions.htm", quote: "We are closed on the holidays of Thanksgiving Day and on Christmas Day; December 25th." },
  tkt_MUC_BAVARIA: { closed: [range("10-18", "03-31", "10/18～3 月底冬季不開放")], url: "https://www.schloesser.bayern.de/englisch/palace/objects/mu_ruhm.htm", quote: "From 18 October to the end of March the Hall of Fame and the Statue of Bavaria are closed for safety reasons." },
  tkt_MONTJUIC_CASTLE: { closed: days("01-01", "12-25"), url: "https://ajuntament.barcelona.cat/castelldemontjuic/en", quote: "Closing days: December 25 and January 1." },
  tkt_COSMOCAIXA: { closed: days("01-01", "01-06", "12-25"), url: "https://cosmocaixa.org/es/info-centro", quote: "Cerrado el 25 de diciembre, y 1 y 6 de enero" },
  tkt_PAULA_REGO: { closed: [...days("01-01", "05-01", "12-25"), range("2027-03-28", "2027-03-28", "復活節休館"), weekly(1)], url: "https://360.cascais.pt/en/visit/casa-das-historias-paula-rego-paula-rego-house-stories", quote: "Closed: Monday | Easter Sunday | May 1st | Christmas Day | New Year's Day" },
  tkt_NP360_STANDARD: { closed: [range("2027-01-12", "2027-01-15", "1/12～1/15 纜車保養停駛，昂坪市集照開")], url: "https://www.np360.com.hk/tc/visitor-information/tourist-guide", quote: "2027年1月12日至15日。纜車服務會於已編定之保養及維修日期間暫停服務" },
  tkt_USUZAN: { closed: [range("2027-01-12", "2027-03-07", "1/12～3/7 整修停駛，日期可能變動")], url: "https://usuzan.hokkaido.jp/ja/", quote: "ロープウェイ運休期間　2027年1月12日（火）～3月7日（日）" },
  tkt_BEARPARK: { closed: [range("2027-04-05", "2027-04-23", "4/5～4/23 纜車檢修休園")], url: "https://bearpark.jp/", quote: "2027年4月5日（月）～2027年4月23日（金）までの期間、ロープウェイ法定点検および施設保守のため休園" },
  tkt_MOIWA: { closed: [...days("12-31", "01-01"), range("2027-03-29", "2027-04-28", "3/29～4/28 年度檢修停駛")], url: "https://mt-moiwa.jp/guide/", quote: "2027年3月29日(月)～4月28日(水) ※年次整備点検による休業期間；12月31日および1月1日は休業" },
  // 天狗山官網只公布冬季和夏季的營業期間，中間這段沒有營業
  tkt_TENGUYAMA: { closed: [range("2027-03-29", "2027-04-21", "3/29～4/21 不在營業期間")], url: "https://tenguyama.ckk.chuo-bus.co.jp/hours-and-fees/", quote: "【冬期】2026年11月28日（土）〜 2027年3月28日（日）；【夏期】2027年4月22日（木）〜 2027年11月3日（水・祝）" },
  tkt_ONUMACRUISE: { closed: [range("2026-12-01", "2027-04-09", "冬季停駛，2027/4/10 起開船")], url: "https://www.onuma-parks.com/", quote: "11月30日（月）で遊覧船の運航は終了いたしました。令和9年4月10日（土）より運航開始いたします" },
  tkt_OTARUCRUISE_DAY: OTARU_CRUISE,
  tkt_OTARUCRUISE_NIGHT: OTARU_CRUISE,
  tkt_ASAHIYAMA: { closed: [range("2026-12-30", "2027-01-01", "12/30～1/1 休園")], url: "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/news-blog/osirase/d082799.html", quote: "※令和8年12月30日（水曜日）から令和9年1月1日（金曜日）まで休園" },
  tkt_TROPICAL: { closed: [range("2026-12-29", "2027-01-01", "12/29～1/1 休園")], url: "https://hako-eco.com/", quote: "2026年12月29日（火）～2027年1月1日（金）までの4日間は休園日" },
  tkt_KUMAMOTO_CASTLE: { closed: days("12-29"), url: "https://castle.kumamoto-guide.jp/info/", quote: "休園日 12月29日" },
  tkt_MARINE_WORLD: { closed: [range("2027-01-18", "2027-01-21", "1/18～1/21 休館")], url: "https://marine-world.jp/general-guide/hours/", quote: "2027年は1月18(月)～1月21日(木)" },
  // 7～9 月每天開，所以只標 10 月到 6 月；黃金週、春假、年末年始也照開但官網沒寫日期，寫在說明
  tkt_NAGOYA_AQUARIUM: { closed: [weekly(1, "；遇國定假日改休隔天，黃金週、春假、年末年始照開", "10-01", "06-30")], url: "https://nagoyaaqua.jp/faq/", quote: "休館日は、毎週月曜日です。ただし、祝日の場合は翌日が休館日となります。" },
  tkt_OKZM: { closed: [weekly(2)], url: "https://www.okzm.jp/fee/", quote: "休園日 毎週　火曜日" },
  tkt_KGC_FUJIQ: { closed: ["2027-01-13", "2027-01-14", "2027-01-20", "2027-01-21", "2027-01-27", "2027-01-28", "2027-02-04"].map(x => range(x, x, "官網公告的休園日")), url: "https://www.fujiq.jp/schedule/highland/202702/index.html", quote: "2027年1月の休園日は、13日(水)・14日(木)、20日(水)・21日(木)、27日(水)・28日(木)；2月 04(木) 休園日" },
  tkt_KGC_WHC: { closed: nthWeekday(2027, 2, [4], "每月第四個週二南館休館，北館照開"), url: "https://www.fujisan-whc.jp/", quote: "※南館は毎月第4火曜日が休館になります。富士山世界遺産センター北館は年中無休" },
  tkt_TYO_G021: { closed: [range("12-29", "01-01", "12/29～1/1 休園")], url: "https://www.tokyo-park.or.jp/park/koishikawakorakuen/index.html", quote: "年末・年始(12月29日～翌年1月1日まで)" },
  tkt_TYO_G030: { closed: [range("12-29", "01-01", "12/29～1/1 休園")], url: "https://www.tokyo-park.or.jp/park/hama-rikyu/index.html", quote: "年末・年始 （12月29日～翌年1月1日まで）" },
  tkt_TYO_G091: { closed: [weekly(1, HOLIDAY_SHIFT)], url: "https://www.tatemonoen.jp/about/faq.php", quote: "毎週月曜日（月曜日が祝日または振替休日の場合は、その翌日）、年末年始です。" },
  tkt_TYO_G067: { closed: [range("12-29", "01-01", "12/29～1/1 休園")], url: "https://www.tokyo-park.or.jp/park/rikugien/index.html", quote: "年末・年始 (12月29日～翌年1月1日まで)" },
  tkt_TYO_G073: { closed: [range("12-29", "01-01", "12/29～1/1 休園")], url: "https://www.tokyo-park.or.jp/park/kiyosumi/index.html", quote: "年末・年始 (12月29日～翌年1月1日まで)" },
  // 官網寫明 2027/1/2、1/3、1/11 照開，1/1 仍休
  tkt_TYO_G070: { closed: [range("12-27", "01-01", "12/27～1/1 休館"), weekly(1, HOLIDAY_SHIFT)], url: "https://hokusai-museum.jp/modules/Page/pages/view/1111", quote: "毎週月曜日（月曜が祝日または振替休日の場合はその翌平日）、年末年始（12月27日～1月1日）" },
  tkt_TYO_G074: { closed: [range("12-28", "01-01", "12/28～1/1 休館"), weekly(1, HOLIDAY_SHIFT)], url: "https://www.mot-art-museum.jp/guide/", quote: "月曜日（祝日の場合は翌平日）、展示替え期間、年末年始（12/28-1/1）" },
};

/** 把休館日接到門票的價格表後面。門票自己已經寫的（海爾布倫宮冬季休館）放前面，照留 */
export const withTicketClosures = (attractions: Attraction[]): Attraction[] => attractions.map(a =>
  a.ticketOptions.some(t => TICKET_CLOSURES[t.id])
    ? { ...a, ticketOptions: a.ticketOptions.map(t => TICKET_CLOSURES[t.id] ? { ...t, priceByDate: [...(t.priceByDate ?? []), ...TICKET_CLOSURES[t.id].closed] } : t) }
    : a);
