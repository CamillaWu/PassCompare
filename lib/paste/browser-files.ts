/**
 * 行程匯入的檔案在瀏覽器裡先處理（2026-12-09 Camilla 選甲）。只能在瀏覽器跑（用到 canvas）。
 *
 * - 截圖、照片 → 縮小、切段、存成 JPEG（見 toJpegs）
 * - PDF → 有文字的取出文字（pdf.js，Mozilla 做的、Firefox 內建的那套）；掃描檔原檔轉 base64
 *
 * 不收 Excel、CSV（2026-12-09 Camilla：大家多用雲端試算表，改走貼連結匯入；上傳只到 PDF）
 */
import type { PasteFile } from "./read";
import { DOC_MAX_CHARS } from "./files";

export type Picked =
  | { kind: "doc"; name: string; text: string }
  | { kind: "files"; name: string; files: PasteFile[] }
  | { kind: "error"; name: string; message: string };

/** 依副檔名／類型分流。試算表、Word 不收，告訴使用者改用什麼 */
export async function pickFile(file: File): Promise<Picked> {
  const name = file.name;
  const ext = name.toLowerCase().split(".").pop() ?? "";
  try {
    if (ext === "pdf" || file.type === "application/pdf") {
      const got = await pdfText(file);
      if (got) {
        const n = [...got].length;
        if (n > DOC_MAX_CHARS) return { kind: "error", name, message: `${name}：文字太多（${n.toLocaleString()} 字，最多 ${DOC_MAX_CHARS.toLocaleString()} 字），請刪掉不需要的頁再傳` };
        return { kind: "doc", name, text: got };
      }
      // 掃描檔：沒有文字可取，送原檔給 Gemini 看（大小由畫面與伺服器的 3.2MB 上限擋）
      return { kind: "files", name, files: [{ mime: "application/pdf", data: await toBase64(file) }] };
    }
    if (file.type.startsWith("image/") || ["heic", "heif", "jpg", "jpeg", "png", "webp"].includes(ext)) return { kind: "files", name, files: await toJpegs(file) };
    if (["xlsx", "xls", "csv", "numbers"].includes(ext)) return { kind: "error", name, message: `${name}：試算表請把雲端連結（設成公開）貼進框裡，或直接複製表格文字貼上` };
    if (ext === "doc" || ext === "docx") return { kind: "error", name, message: `${name}：Word 檔請直接複製裡面的文字貼上` };
    return { kind: "error", name, message: `${name}：這種檔案讀不了，可以上傳截圖、照片、PDF` };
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

/**
 * 取出 PDF 的文字。每頁平均不到 30 個字當作掃描檔，回 null。
 * pdf.js 很大（約 1MB），只在使用者真的選了 PDF 時才載入，不拖慢首頁
 */
async function pdfText(file: File): Promise<string | null> {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const pages: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const content = await (await doc.getPage(i)).getTextContent();
    let page = "";
    for (const item of content.items) {
      if (!("str" in item)) continue;
      page += item.str + (item.hasEOL ? "\n" : " ");
    }
    pages.push(page);
  }
  await doc.cleanup();
  // 多餘的空白、空行壓掉：版面排版留下的大量空白會吃掉字數上限
  const text = pages.join("\n").replace(/[ \t\u3000]+/g, " ").replace(/ *\n[\s]*/g, "\n").trim();
  const solid = text.replace(/\s/g, "").length;
  return solid >= 30 * doc.numPages ? text : null;
}
