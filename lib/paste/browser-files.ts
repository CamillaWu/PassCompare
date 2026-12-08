/**
 * 行程匯入的檔案在瀏覽器裡先處理（2026-12-09 Camilla 選甲）。只能在瀏覽器跑（用到 canvas、DOMParser、DecompressionStream）。
 *
 * - 截圖、照片 → 縮小、切段、存成 JPEG（見 toJpegs）
 * - PDF → 原檔轉 base64
 * - Excel（.xlsx）、CSV → 轉成文字，放進貼上框
 *
 * Excel 自己讀、不裝套件：.xlsx 其實是一包壓縮的 XML，瀏覽器內建的 DecompressionStream 就能解。
 * 常見的 SheetJS 官方版不在 npm 上，npm 上的版本停在有安全問題的舊版；只讀儲存格文字用不到那麼多功能
 */
import type { PasteFile } from "./read";

export type Picked =
  | { kind: "text"; name: string; text: string }
  | { kind: "files"; name: string; files: PasteFile[] }
  | { kind: "error"; name: string; message: string };

/** 依副檔名／類型分流。舊版 .xls、Numbers、Word 不支援，告訴使用者怎麼轉 */
export async function pickFile(file: File): Promise<Picked> {
  const name = file.name;
  const ext = name.toLowerCase().split(".").pop() ?? "";
  try {
    if (ext === "xlsx") return { kind: "text", name, text: await xlsxToText(await file.arrayBuffer()) };
    if (ext === "csv" || file.type === "text/csv") return { kind: "text", name, text: await file.text() };
    if (ext === "pdf" || file.type === "application/pdf") return { kind: "files", name, files: [{ mime: "application/pdf", data: await toBase64(file) }] };
    if (file.type.startsWith("image/") || ["heic", "heif", "jpg", "jpeg", "png", "webp"].includes(ext)) return { kind: "files", name, files: await toJpegs(file) };
    if (ext === "xls" || ext === "numbers") return { kind: "error", name, message: `${name}：請先另存成 .xlsx 或 CSV 再上傳` };
    if (ext === "doc" || ext === "docx") return { kind: "error", name, message: `${name}：Word 檔請直接複製裡面的文字貼上` };
    return { kind: "error", name, message: `${name}：這種檔案讀不了，可以上傳截圖、照片、PDF、Excel（.xlsx）、CSV` };
  } catch {
    return { kind: "error", name, message: `${name}：讀不出來，請改傳截圖或 PDF` };
  }
}

async function toBase64(blob: Blob): Promise<string> {
  const url: string = await new Promise((ok, fail) => {
    const r = new FileReader();
    r.onload = () => ok(String(r.result));
    r.onerror = () => fail(r.error);
    r.readAsDataURL(blob);
  });
  return url.slice(url.indexOf(",") + 1);
}

/** 寬度最多幾 px：手機截圖原本約 1170，縮到 1080 字還清楚，檔案小一半 */
const MAX_WIDTH = 1080;

/**
 * 圖片轉 JPEG。長截圖（高度超過寬度 2 倍，例如小紅書、IG 整篇往下截）切成好幾段，每段約 1.5 倍寬：
 * Gemini 每張圖都縮成固定大小來看，整張長圖丟進去，字會小到讀不出來。段與段之間重疊 60px，避免一行字被切成兩半
 */
async function toJpegs(file: File): Promise<PasteFile[]> {
  const img = await loadImage(file);
  const scale = Math.min(1, MAX_WIDTH / img.width);
  const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
  const slice = h > w * 2 ? Math.round(w * 1.5) : h;
  const overlap = slice < h ? 60 : 0;
  const out: PasteFile[] = [];
  for (let top = 0; top < h; top += slice - overlap) {
    const sh = Math.min(slice, h - top);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = sh;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("no canvas");
    // 透明的 PNG 轉 JPEG 會變黑底，先鋪白
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, w, sh);
    ctx.drawImage(img, 0, top / scale, img.width, sh / scale, 0, 0, w, sh);
    const blob: Blob | null = await new Promise(ok => canvas.toBlob(ok, "image/jpeg", 0.75));
    if (!blob) throw new Error("toBlob failed");
    out.push({ mime: "image/jpeg", data: await toBase64(blob) });
    if (top + sh >= h) break;
  }
  return out;
}

/** 用 <img> 讀：iPhone 的 HEIC 在 Safari 讀得出來，其他瀏覽器讀不出來就丟錯，畫面請使用者改傳截圖 */
function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((ok, fail) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); ok(img); };
    img.onerror = () => { URL.revokeObjectURL(url); fail(new Error("image")); };
    img.src = url;
  });
}

// ---------- Excel（.xlsx）轉文字 ----------

/** 解開 zip，取出所有檔名對內容 */
async function unzip(buf: ArrayBuffer): Promise<Map<string, string>> {
  const v = new DataView(buf);
  // 找 zip 結尾的目錄位置（End of Central Directory，簽章 0x06054b50），在檔案最後 64KB 內
  let eocd = -1;
  for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 65_557); i--) {
    if (v.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error("not zip");
  const count = v.getUint16(eocd + 10, true);
  let p = v.getUint32(eocd + 16, true);
  const files = new Map<string, string>();
  const dec = new TextDecoder();
  for (let i = 0; i < count; i++) {
    if (v.getUint32(p, true) !== 0x02014b50) throw new Error("bad zip");
    const method = v.getUint16(p + 10, true);
    const size = v.getUint32(p + 20, true);
    const nameLen = v.getUint16(p + 28, true), extraLen = v.getUint16(p + 30, true), commentLen = v.getUint16(p + 32, true);
    const local = v.getUint32(p + 42, true);
    const name = dec.decode(new Uint8Array(buf, p + 46, nameLen));
    p += 46 + nameLen + extraLen + commentLen;
    // 只解需要的 XML，圖片之類的不解
    if (!/^xl\/(workbook\.xml|_rels\/workbook\.xml\.rels|sharedStrings\.xml|styles\.xml|worksheets\/[^/]+\.xml)$/.test(name)) continue;
    const start = local + 30 + v.getUint16(local + 26, true) + v.getUint16(local + 28, true);
    const raw = new Uint8Array(buf, start, size);
    if (method === 0) files.set(name, dec.decode(raw));
    else if (method === 8) files.set(name, await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text());
  }
  return files;
}

const xml = (s: string) => new DOMParser().parseFromString(s, "application/xml");
const tags = (d: Document | Element, tag: string) => Array.from(d.getElementsByTagNameNS("*", tag));

/** 欄位字母 → 第幾欄（A=0） */
const colIndex = (ref: string) => [...ref.replace(/\d+$/, "")].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1;

/** Excel 內建的日期格式編號 */
const DATE_FMT_IDS = new Set([14, 15, 16, 17, 22, 27, 30, 36, 50, 57]);

/**
 * 每個工作表一段，每列用「 | 」隔開欄位。日期儲存格轉成 MM/DD（行程常用日期分天，Excel 裡存的是數字，不轉 AI 看不懂）
 */
export async function xlsxToText(buf: ArrayBuffer): Promise<string> {
  const f = await unzip(buf);
  const wb = f.get("xl/workbook.xml");
  if (!wb) throw new Error("no workbook");
  const strings = f.has("xl/sharedStrings.xml")
    ? tags(xml(f.get("xl/sharedStrings.xml")!), "si").map(si => tags(si, "t").map(t => t.textContent ?? "").join(""))
    : [];
  // 哪些樣式是日期：cellXfs 的第 N 個 → numFmtId；自訂格式裡有 y／m／d 也算
  const dateStyles = new Set<number>();
  if (f.has("xl/styles.xml")) {
    const st = xml(f.get("xl/styles.xml")!);
    const custom = new Map(tags(st, "numFmt").map(n => [Number(n.getAttribute("numFmtId")), n.getAttribute("formatCode") ?? ""]));
    const xfs = tags(st, "cellXfs")[0];
    if (xfs) tags(xfs, "xf").forEach((xf, i) => {
      const id = Number(xf.getAttribute("numFmtId"));
      const code = custom.get(id)?.replace(/"[^"]*"|\[[^\]]*\]/g, "") ?? "";
      if (DATE_FMT_IDS.has(id) || /[dy]/i.test(code)) dateStyles.add(i);
    });
  }
  const rels = new Map(tags(xml(f.get("xl/_rels/workbook.xml.rels") ?? "<r/>"), "Relationship").map(r => [r.getAttribute("Id"), r.getAttribute("Target") ?? ""]));
  const sheets = tags(xml(wb), "sheet");
  const parts: string[] = [];
  for (const sh of sheets) {
    const rid = sh.getAttribute("r:id") ?? sh.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
    const target = (rels.get(rid) ?? "").replace(/^\/?(xl\/)?/, "");
    const body = f.get(`xl/${target}`);
    if (!body) continue;
    const lines: string[] = [];
    for (const row of tags(xml(body), "row")) {
      const cells: string[] = [];
      for (const c of tags(row, "c")) {
        const t = c.getAttribute("t");
        const v = tags(c, "v")[0]?.textContent ?? "";
        let text = t === "s" ? strings[Number(v)] ?? ""
          : t === "inlineStr" ? tags(c, "t").map(x => x.textContent ?? "").join("")
          : t === "b" ? (v === "1" ? "TRUE" : "FALSE")
          : v;
        if ((!t || t === "n") && v && dateStyles.has(Number(c.getAttribute("s") ?? -1))) text = serialToDate(Number(v));
        const i = colIndex(c.getAttribute("r") ?? "A1");
        // 儲存格裡的換行改成「 / 」：一列就是一行，AI 才分得出哪些是同一列
        cells[i] = text.trim().replace(/\s*\n\s*/g, " / ");
      }
      const line = Array.from(cells, x => x ?? "").join(" | ").replace(/( \| )+$/, "");
      if (line.replace(/[ |]/g, "")) lines.push(line);
    }
    if (!lines.length) continue;
    parts.push(sheets.length > 1 ? `【${sh.getAttribute("name") ?? ""}】\n${lines.join("\n")}` : lines.join("\n"));
  }
  return parts.join("\n\n");
}

/** Excel 的日期是「從 1899/12/30 起第幾天」，小數是時間。行程只需要月日（有時間就加上時:分） */
function serialToDate(n: number): string {
  if (!Number.isFinite(n)) return String(n);
  const d = new Date(Date.UTC(1899, 11, 30) + Math.round(n * 86_400_000));
  const pad = (x: number) => String(x).padStart(2, "0");
  const md = `${pad(d.getUTCMonth() + 1)}/${pad(d.getUTCDate())}`;
  const hm = n % 1 ? ` ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}` : "";
  // 小於 1 的只有時間（例如 09:30）
  return n < 1 ? hm.trim() : md + hm;
}
