/**
 * 用 Chrome 打開官網頁，把「看更多」按到底，再拿整頁內容（規則 8.27，2027-01-01）。
 *
 * 為什麼不用 renderWithChrome：它用 --dump-dom，只能拿到剛打開的樣子，不能按按鈕。
 * 為什麼不裝 Puppeteer：只要「打開、按、拿內容」三件事，用 Chrome 內建的遠端控制（CDP）加 Node 內建的 WebSocket 就夠，
 * 少一個要在她 Mac 上維護的套件。
 * 安全：只按字面就是「看更多」的按鈕；每按一次就看有沒有離開原本的網站，離開就停。呼叫端先用 isPublic 擋內部位址
 */
import { spawn } from "child_process";
import { existsSync, mkdtempSync, rmSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { isLoadMore } from "../../lib/background/completeness";

const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
/** 最多按幾次：正常網站幾次就到底；一直有的多半是無限捲動 */
const MAX_CLICKS = 20;
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

type Reply = { id?: number; result?: Record<string, unknown>; error?: { message: string } };

/** moreLeft＝按完還有「看更多」，或按了沒反應。Chrome 打不開回 null */
export async function expandPage(url: string): Promise<{ html: string; clicks: number; moreLeft: boolean } | null> {
  if (!existsSync(CHROME)) return null;
  const profile = mkdtempSync(join(tmpdir(), "expand-page-chrome-"));
  const p = spawn(CHROME, ["--headless=new", "--disable-gpu", "--no-first-run", "--lang=zh-TW", ...(process.getuid?.() === 0 ? ["--no-sandbox"] : []),
    `--user-data-dir=${profile}`, "--remote-debugging-port=0", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const exited = new Promise<void>(r => p.once("exit", () => r()));
  let ws: WebSocket | undefined;
  try {
    const endpoint = await new Promise<string>((res, rej) => {
      let buf = "";
      const t = setTimeout(() => rej(new Error("Chrome 沒啟動")), 15000);
      p.once("error", e => { clearTimeout(t); rej(e); });
      p.stderr!.on("data", d => { buf += d; const m = buf.match(/DevTools listening on (ws:\S+)/); if (m) { clearTimeout(t); res(m[1]); } });
    });
    const sock = ws = new WebSocket(endpoint);
    await new Promise<void>((res, rej) => { sock.onopen = () => res(); sock.onerror = () => rej(new Error("連不上 Chrome")); });
    let id = 0;
    const waiting = new Map<number, (r: Reply) => void>();
    sock.onmessage = e => { const m = JSON.parse(String(e.data)) as Reply; if (m.id) { waiting.get(m.id)?.(m); waiting.delete(m.id); } };
    const send = (method: string, params: object, sessionId?: string) => new Promise<Record<string, unknown>>((res, rej) => {
      const n = ++id;
      const t = setTimeout(() => { waiting.delete(n); rej(new Error(`${method} 逾時`)); }, 20000);
      waiting.set(n, r => { clearTimeout(t); if (r.error) rej(new Error(r.error.message)); else res(r.result ?? {}); });
      sock.send(JSON.stringify({ id: n, method, params, sessionId }));
    });
    const { targetId } = await send("Target.createTarget", { url: "about:blank" }) as { targetId: string };
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true }) as { sessionId: string };
    const js = async <T>(expression: string): Promise<T> => ((await send("Runtime.evaluate", { expression, returnByValue: true }, sessionId)).result as { value: T }).value;

    await send("Page.navigate", { url }, sessionId);
    for (let i = 0; i < 30; i++) { await sleep(500); if (await js<string>("document.readyState") === "complete" && await js<string>("location.href") !== "about:blank") break; }
    await sleep(1500); // 按鈕的程式多半在載入完才掛上去
    const host = await js<string>("location.hostname");

    // 看得到的按鈕的字；判斷留在 Node 做，跟驗收題考的是同一個函式。編號記在元素上，下一步才知道要按哪一個
    const LABELS = `[...document.querySelectorAll('button,[role=button],input[type=submit],input[type=button]')].map((e,i)=>{e.dataset.pcI=i;return {i,t:(e.innerText||e.value||'').trim(),v:!!e.getClientRects().length&&!e.disabled}}).filter(x=>x.v&&x.t.length<60)`;
    const SIZE = "document.body.innerText.length";
    const next = async () => (await js<{ i: number; t: string }[]>(LABELS)).find(b => isLoadMore(b.t));
    let clicks = 0;
    let stuck = false;
    for (let b = await next(); b && clicks < MAX_CLICKS; b = await next()) {
      const before = await js<number>(SIZE);
      await js(`document.querySelector('[data-pc-i="${b.i}"]').click()`);
      clicks++;
      // 等內容變多，或按鈕不見；6 秒都沒動靜就當按不動
      let moved = false;
      for (let k = 0; k < 12 && !moved; k++) { await sleep(500); moved = await js<number>(SIZE) > before + 20 || !(await next()); }
      if (await js<string>("location.hostname") !== host) return null;
      if (!moved) { stuck = true; break; }
    }
    return { html: await js<string>("document.documentElement.outerHTML"), clicks, moreLeft: stuck || !!(await next()) };
  } catch (e) {
    console.log(`  「看更多」展開失敗：${(e as Error).message}`);
    return null;
  } finally {
    ws?.close();
    p.kill();
    await Promise.race([exited, sleep(3000)]);
    try { rmSync(profile, { recursive: true, force: true }); } catch { /* 刪不掉就留在暫存資料夾，系統會清 */ }
  }
}
