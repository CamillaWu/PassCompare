/**
 * 通票說明文字的共用工具：走過每一格說明、抓出製作筆記（契約 v3.46，決定 139，功能規格規則 8.24）。
 *
 * 為什麼要有：讀條款時寫的「這裡先填」「原文沒寫」是做資料的人的筆記，以前跟給旅客看的說明寫在同一格，
 * 旅客在「怎麼買」裡就看得到。每一格分開檢查容易漏，所以走法只寫一份，改寫、檢查、背景讀取都用它。
 * 引文（evidence）不在這裡改：那是官網原句，本來就是外文。只有混進引文的存檔說明要拿掉，見 withoutFileHeaders。
 */
import type { MakerNote, Pass } from "./types/schema";
import { AI_NOTE } from "./recommend/display-names";

/** field 是契約裡的位置，例 purchaseNotes.note */
type Visit = (text: string, field: string) => string;

/** 把每一格說明交給 fn，用回傳的文字取代。選填的格子變成空字串就拿掉；必填的維持原文，不然會不合格式 */
export function mapPassText(pass: Pass, fn: Visit): Pass {
  const p = structuredClone(pass);
  const opt = (o: object | undefined, k: string, field: string) => {
    const r = o as Record<string, unknown> | undefined;
    if (!r || typeof r[k] !== "string") return;
    const next = fn(r[k] as string, field);
    if (next) r[k] = next; else delete r[k];
  };
  const must = (o: object, k: string, field: string) => {
    const r = o as Record<string, unknown>;
    r[k] = fn(r[k] as string, field) || r[k];
  };
  opt(p, "description", "description");
  // 卡片上的一句話介紹。開頭「由 AI 讀官方條款產生…」是刻意給旅客看的出處，照留，只看後面
  if (p.rawTerms) {
    const from = p.rawTerms.match(AI_NOTE)?.[0] ?? "", body = p.rawTerms.slice(from.length);
    if (body) p.rawTerms = from + fn(body, "rawTerms");
  }
  opt(p.valueCap, "note", "valueCap.note");
  p.priceByDate?.forEach(x => opt(x, "note", "priceByDate.note"));
  const n = p.purchaseNotes;
  opt(n, "note", "purchaseNotes.note");
  if (n?.eligibility && typeof n.eligibility === "object") must(n.eligibility, "other", "purchaseNotes.eligibility");
  opt(n?.refund, "note", "purchaseNotes.refund.note");
  opt(n?.cardRestriction, "note", "purchaseNotes.cardRestriction.note");
  p.purchaseChannels?.forEach(c => { opt(c, "note", "purchaseChannels.note"); opt(c, "deviceRestriction", "purchaseChannels.deviceRestriction"); });
  p.perks?.forEach(k => { opt(k, "note", "perks.note"); if ("text" in k.offer) must(k.offer, "text", "perks.offer.text"); });
  p.coverage.forEach(c => c.conditions.forEach(k => { if ("text" in k) must(k, "text", "coverage.conditions"); else if ("note" in k) must(k, "note", "coverage.conditions"); }));
  p.transportCoverage?.rules.forEach(r => {
    opt(r, "certaintyNote", "transportCoverage.rules.certaintyNote");
    if ("note" in r.scope && r.scope.note) must(r.scope, "note", "transportCoverage.rules.scope.note");
  });
  p.transportCoverage?.exclusions.forEach(x => opt(x, "note", "transportCoverage.exclusions.note"));
  return p;
}

/**
 * 存官網原文時，檔案開頭會寫「來源：網址；哪天用誰的瀏覽器存的」。有些票把這行當成官網原句引用，畫面會標「官方原文」。
 * 那不是官網寫的話，還帶著人名，所以從引文拿掉。同一格的其他引文照留
 */
const FILE_HEADER = /^來源：https?:/;
export function withoutFileHeaders(pass: Pass): { pass: Pass; moved: MakerNote[] } {
  const p = structuredClone(pass), moved: MakerNote[] = [];
  const walk = (o: unknown, path: string) => {
    if (Array.isArray(o)) return o.forEach(x => walk(x, path));
    if (!o || typeof o !== "object") return;
    const r = o as Record<string, unknown>;
    if (Array.isArray(r.evidence)) r.evidence = (r.evidence as { quote: string }[]).filter(e => {
      if (!FILE_HEADER.test(e.quote)) return true;
      moved.push({ field: `${path}evidence`, text: e.quote });
      return false;
    });
    for (const [k, v] of Object.entries(r)) if (k !== "evidence" && k !== "makerNotes") walk(v, `${path}${k}.`);
  };
  walk(p, "");
  return moved.length ? { pass: p, moved } : { pass, moved };
}

/** 照句號、換行切；句號留在句子上，接回去才會跟原文一樣 */
export const splitSentences = (t: string) => t.split(/(?<=[。\n])/).map(s => s.trim()).filter(Boolean);

/**
 * 只有做資料的人才會寫的話。只收不會出現在旅客說明裡的寫法：
 * 「這裡」「網站」「只顯示」旅客也會看到正常用法（例「在官方網站買」），收進來會誤擋。
 */
const MAKER_WORDS = [
  /沒讀|未讀|只讀|不讀|另外讀|讀的是|讀過/, /這裡(填|用|不用|記|照|只列|沒有收錄|不放|當作|保守)/, /沒放進|保守(?!一點)|這頁|上線前|先當不/, /先填|先當|先照/, /本表|契約|引擎|欄位|程式檢查|AI 核對|讀條款/, /原文(?!書)|條款沒/, /不算錢|不計算|只記錄|記在/,
  /沒存|存檔|存下/, /沒查|待確認|第二次讀|對話中/, /Google 路線名|WebFetch|evidence|focus|price 欄|nameInTerms|certainty/i,
  /Camilla/i, /\b[a-z]{2,6}_[a-z0-9_]{2,}\b/, // 檔案代號，例 sc_intro
];
/**
 * 整段外文：看不懂的旅客等於沒有說明。站名、店名、菜名照原文是對的，所以要像「句子」才算：
 * 歐美語言看連著寫、小寫開頭的字有 5 個以上（專名多半大寫開頭）；日文看平假名（引號裡的是名稱，不看）；
 * 其他文字（韓文、泰文、阿拉伯文……）沒有大小寫可看，就看佔整句的比例，不逐國列，新地區才不用再補。
 * 簡體中文抓不到：跟繁體共用大部分的字，硬抓會誤擋
 */
const isForeign = (s: string) => {
  const t = s.replace(/「[^」]*」/g, "");
  if (t.split(/[\p{Script=Han}、；／]/u).some(run => (run.match(/(?<![\p{L}\d.])\p{Ll}[\p{L}'’]*/gu)?.length ?? 0) >= 5)) return true;
  const letters = t.replace(/[\s\d\p{P}\p{S}]/gu, "");
  if (letters.length <= 10) return false;
  const share = (re: RegExp) => (letters.match(re)?.length ?? 0) / letters.length;
  return share(/[ぁ-ん]/g) > 0.15 || share(/[^\p{Script=Han}\p{Script=Latin}\p{Script=Hiragana}\p{Script=Katakana}ー]/gu) > 0.5;
};

export const isMakerNote = (sentence: string) => MAKER_WORDS.some(w => w.test(sentence)) || isForeign(sentence);

/** 這張票的說明裡還有哪幾句是製作筆記。空的＝可以上線 */
export function makerNoteIssues(pass: Pass): MakerNote[] {
  const found: MakerNote[] = withoutFileHeaders(pass).moved;
  mapPassText(pass, (text, field) => { for (const s of splitSentences(text)) if (isMakerNote(s)) found.push({ field, text: s }); return text; });
  return found;
}

/**
 * 把抓到的句子移到製作筆記，其他句子留著。給沒有人先看過的背景讀取用：寧可少一句，也不要讓旅客看到筆記。
 * 必填的格子（例：限制的說明）整格都是筆記時，換成一句旅客看得懂的話，因為那條限制本身還在
 */
export function moveMakerNotes(pass: Pass): Pass {
  const { pass: clean, moved } = withoutFileHeaders(pass);
  const required = new Set(["purchaseNotes.eligibility", "perks.offer.text", "coverage.conditions", "transportCoverage.rules.scope.note"]);
  const p = mapPassText(clean, (text, field) => {
    const all = splitSentences(text), keep = all.filter(s => !isMakerNote(s));
    if (keep.length === all.length) return text;
    all.filter(isMakerNote).forEach(s => moved.push({ field, text: s }));
    return keep.join("") || (required.has(field) ? "有附帶條件，請看官網" : "");
  });
  return moved.length ? { ...p, makerNotes: [...(pass.makerNotes ?? []), ...moved] } : p;
}

/** 送到旅客瀏覽器前拿掉。畫面不顯示還不夠：打開開發者工具就看得到 */
export function withoutMakerNotes(pass: Pass): Pass {
  const { makerNotes: _m, ...rest } = pass;
  return rest as Pass;
}
