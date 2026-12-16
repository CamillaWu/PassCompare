/**
 * 讀條款改用 Claude 時的接頭（2026-12-09 Camilla 同意加卡「讀條款可切換 Claude」）
 *
 * 為什麼要有這支：Gemini 付費額度快用完（12-09 凍結），Max 方案每月送 US$100 Claude API 額度。
 * 讓同一套 prompt、合約檢查、兩次讀取比對，可以換成 Claude 讀，評測時比的就只有「模型」這一個變因。
 *
 * 只做「翻譯」：把 lib.ts 的 Gemini 格式（contents / parts）換成 Claude 的 messages，
 * 再把 Claude 的回應換回 lib.ts 認得的形狀（text、usage、grounding）。prompt 一個字都不改。
 *
 * 跟 Gemini 不一樣、要特別處理的地方：
 * 1. Claude 沒有 responseMimeType=JSON 的開關 → prompt 本來就要求「只輸出一個 JSON 物件」，
 *    這裡再把常見的 ```json 外框剝掉，下游照樣 JSON.parse
 * 2. Google 搜尋 → Claude 自己的 web search 工具；搜到的網址與查詢詞，轉成 Gemini groundingMetadata 的形狀，
 *    search.ts、region-pages.ts 不用改
 * 3. Claude 沒有免費 key，每一次都扣額度 → 由 lib.ts 的花費上限把關，這裡負責算出這次大約多少錢
 */
import Anthropic from "@anthropic-ai/sdk";

// ───────── 跟 lib.ts 共用的形狀（放這裡是為了不互相 import 成圈） ─────────

export type Part = { text: string } | { inline_data: { mime_type: string; data: string } };
export type Content = { role: "user" | "model"; parts: Part[] };
/** json：要求輸出 JSON；search：讓 AI 自己上網搜尋 */
/**
 * maxSearches：這個請求最多搜幾次（只有 Claude 用得到；Gemini 的 Google 搜尋次數由它自己決定）。
 * 預設 5。2026-12-16 奧地利 F4 錯誤分析：找票 6 個請求每個都用滿 5 次，漏的 14 個系列有 11 個一次都沒搜過，
 * 所以找票改成依步驟給不同上限（先列營運商 6 次、每家 3 次、售票平台 5 次）
 */
export interface CallOptions { json?: boolean; search?: boolean; maxSearches?: number;
  /**
   * 讓 Claude 直接讀網頁（web_fetch，2026-12-16 Camilla 同意拿一區比「搜尋＋讀網頁」對「只搜尋」）。
   * 不另外收工具費，但整頁內容算輸入 token；也是從 Anthropic 的伺服器連，擋伺服器的官網一樣讀不到
   */
  fetch?: boolean; maxFetches?: number }

/** 跟 Gemini groundingMetadata 同形狀，下游只讀這兩個欄位 */
export interface Grounding {
  webSearchQueries?: string[];
  groundingChunks?: { web?: { uri: string; title?: string } }[];
}

/** Claude 回傳的用量，存進每次的紀錄 JSON；grade.ts、成本記帳都讀這個 */
export interface ClaudeUsage {
  provider: "claude";
  input_tokens: number;
  cache_read_input_tokens: number;
  cache_creation_input_tokens: number;
  /** Claude 的 output_tokens 已經包含思考 token（跟 Gemini 分開算不同） */
  output_tokens: number;
  web_search_requests: number;
}

/**
 * 每百萬 tokens 的美元價（來源：Anthropic 官方價目，2026-12-09 查）。
 * 不認得的模型照 Opus 價算：寧可高估，花費上限才不會被低估騙過（跟引擎「保守」同一個原則）。
 */
const PRICES: Record<string, { input: number; output: number; cacheRead: number }> = {
  "claude-opus-5-5": { input: 4, output: 20, cacheRead: 0.2 },
  "claude-sonnet-5-5": { input: 2, output: 10, cacheRead: 0.1 },
  "claude-haiku-5-5": { input: 0.1, output: 0.5, cacheRead: 0.01 },
};
/** web search 每 1,000 次 US$10 */
const SEARCH_USD = 0.01;

export function claudePrice(model: string) {
  return { ...(PRICES[model] ?? PRICES["claude-opus-5-5"]), known: model in PRICES };
}

/** 依用量估這次多少美元。cache 寫入照輸入價 1.25 倍算 */
export function claudeCostUsd(model: string, u: ClaudeUsage): number {
  const p = claudePrice(model);
  return (u.input_tokens * p.input + u.cache_creation_input_tokens * p.input * 1.25 + u.cache_read_input_tokens * p.cacheRead + u.output_tokens * p.output) / 1e6
    + u.web_search_requests * SEARCH_USD;
}

// ───────── 格式轉換 ─────────

/** Gemini 的 part → Claude 的內容區塊。PDF 用 document、圖片用 image，跟 Gemini inline_data 一樣直接附檔 */
function toBlock(p: Part): Anthropic.ContentBlockParam {
  if ("text" in p) return { type: "text", text: p.text };
  const { mime_type, data } = p.inline_data;
  if (mime_type === "application/pdf") return { type: "document", source: { type: "base64", media_type: "application/pdf", data } };
  if (mime_type === "image/jpeg" || mime_type === "image/png" || mime_type === "image/gif" || mime_type === "image/webp") {
    return { type: "image", source: { type: "base64", media_type: mime_type, data } };
  }
  throw new Error(`Claude 不支援這種附檔：${mime_type}`);
}

export function toMessages(contents: Content[]): Anthropic.MessageParam[] {
  return contents.map(c => ({ role: c.role === "model" ? "assistant" : "user", content: c.parts.map(toBlock) }));
}

/**
 * 從回答裡取出 JSON。Claude 偶爾會包 ```json 外框或前面加一句話；
 * 取第一個 { 到最後一個 } 之間。拿不到就原樣回傳，讓下游照舊報「輸出不是合法的 JSON」並丟回去重寫。
 */
export function extractJson(text: string): string {
  const t = text.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  const a = t.indexOf("{"), b = t.lastIndexOf("}");
  return a >= 0 && b > a ? t.slice(a, b + 1) : t;
}

/** 回應 → 文字＋搜尋紀錄。有搜尋時只取最後一次搜尋結果之後的文字（前面是「我先查一下」這類過場） */
export function readResponse(content: Anthropic.ContentBlock[]): { text: string; grounding?: Grounding } {
  const queries: string[] = [];
  const chunks: { web: { uri: string; title?: string } }[] = [];
  let lastTool = -1;
  content.forEach((b, i) => {
    if (b.type === "server_tool_use" && b.name === "web_search") {
      const q = (b.input as { query?: unknown })?.query;
      if (typeof q === "string") queries.push(q);
    }
    if (b.type === "web_search_tool_result") {
      lastTool = i;
      // 成功時 content 是清單，失敗時是一個錯誤物件（不會丟例外），要先分辨
      if (Array.isArray(b.content)) for (const r of b.content) chunks.push({ web: { uri: r.url, title: r.title } });
    }
  });
  const text = content.slice(lastTool + 1).map(b => (b.type === "text" ? b.text : "")).join("");
  return { text, grounding: queries.length || chunks.length ? { webSearchQueries: queries, groundingChunks: chunks } : undefined };
}

function usageOf(u: Anthropic.Usage): ClaudeUsage {
  return {
    provider: "claude",
    input_tokens: u.input_tokens ?? 0,
    cache_read_input_tokens: u.cache_read_input_tokens ?? 0,
    cache_creation_input_tokens: u.cache_creation_input_tokens ?? 0,
    output_tokens: u.output_tokens ?? 0,
    web_search_requests: u.server_tool_use?.web_search_requests ?? 0,
  };
}

function addUsage(a: ClaudeUsage, b: ClaudeUsage): ClaudeUsage {
  return {
    provider: "claude",
    input_tokens: a.input_tokens + b.input_tokens,
    cache_read_input_tokens: a.cache_read_input_tokens + b.cache_read_input_tokens,
    cache_creation_input_tokens: a.cache_creation_input_tokens + b.cache_creation_input_tokens,
    output_tokens: a.output_tokens + b.output_tokens,
    web_search_requests: a.web_search_requests + b.web_search_requests,
  };
}

// ───────── 呼叫 ─────────

export interface ClaudeConfig {
  apiKey: string;
  model: string;
  /**
   * 思考深度（low～max）。預設 high：讀條款要逐字對引文、判斷涵蓋範圍，是講究準確的工作；
   * Opus 5.5 不指定時是 medium，評測要固定下來才能比。想省錢可在 .env.local 設 CLAUDE_EFFORT=medium
   */
  effort: "low" | "medium" | "high" | "xhigh" | "max";
}

export interface ClaudeResult { text: string; usage: ClaudeUsage; modelVersion: string; grounding?: Grounding }

let client: Anthropic | null = null;

export async function callClaude(cfg: ClaudeConfig, contents: Content[], opts: CallOptions): Promise<ClaudeResult> {
  // SDK 自己會對 429、5xx、連線中斷重試（指數退避）；設 4 次，跟 Gemini 那邊等待重試的耐心差不多
  client ??= new Anthropic({ apiKey: cfg.apiKey, maxRetries: 4 });
  const messages = toMessages(contents);
  const tools: Anthropic.ToolUnion[] = [
    ...(opts.search ? [{ type: "web_search_20260318" as const, name: "web_search" as const, max_uses: opts.maxSearches ?? 5 }] : []),
    ...(opts.fetch ? [{ type: "web_fetch_20260318" as const, name: "web_fetch" as const, max_uses: opts.maxFetches ?? 5 }] : []),
  ];
  let usage: ClaudeUsage | null = null;
  const content: Anthropic.ContentBlock[] = [];
  // 搜尋時伺服器可能回 pause_turn（工具迴圈跑太久先暫停），把目前的內容接回去再要一次；最多 3 輪
  for (let round = 0; round < 3; round++) {
    let msg: Anthropic.Message;
    try {
      // 用串流：條款 JSON 可能很長，非串流的大 max_tokens 請求會被 SDK 擋（逾時風險）
      msg = await client.messages.stream({
        model: cfg.model,
        max_tokens: 64000,
        thinking: { type: "adaptive" },
        output_config: { effort: cfg.effort },
        messages,
        ...(tools.length ? { tools } : {}),
      }).finalMessage();
    } catch (e) {
      // 轉成跟 Gemini 一樣的「HTTP 狀態碼：訊息」，lib.ts 的錯誤處理與報表不用分兩套
      if (e instanceof Anthropic.APIError) throw new Error(`HTTP ${e.status ?? "?"}: ${e.message}`);
      throw e;
    }
    const u = usageOf(msg.usage);
    usage = usage ? addUsage(usage, u) : u;
    content.push(...msg.content);
    if (msg.stop_reason === "pause_turn") {
      messages.push({ role: "assistant", content: msg.content });
      continue;
    }
    // 拒答：讀官方條款不該發生；發生就當失敗，不要把空字串當成「條款沒寫」
    if (msg.stop_reason === "refusal") throw Object.assign(new Error(`Claude 拒絕回答（${msg.stop_details?.category ?? "未說明"}）`), { usage });
    if (msg.stop_reason === "max_tokens") throw Object.assign(new Error("Claude 輸出被截斷（超過 max_tokens）"), { usage });
    const r = readResponse(content);
    return { text: opts.json ? extractJson(r.text) : r.text, usage, modelVersion: msg.model, grounding: r.grounding };
  }
  throw Object.assign(new Error("Claude 搜尋一直沒結束（pause_turn 超過 3 輪）"), { usage });
}
