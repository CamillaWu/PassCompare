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
};

/** 把休館日接到門票的價格表後面。門票自己已經寫的（海爾布倫宮冬季休館）放前面，照留 */
export const withTicketClosures = (attractions: Attraction[]): Attraction[] => attractions.map(a =>
  a.ticketOptions.some(t => TICKET_CLOSURES[t.id])
    ? { ...a, ticketOptions: a.ticketOptions.map(t => TICKET_CLOSURES[t.id] ? { ...t, priceByDate: [...(t.priceByDate ?? []), ...TICKET_CLOSURES[t.id].closed] } : t) }
    : a);
