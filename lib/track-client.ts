import { LINKS, SID_RE, type LinkKind, type Step } from "./track-labels";
import { OWN_PREFIX, browserIsOwn } from "./track-own";

/**
 * 瀏覽器端送埋點（2026-12-08）。用 sendBeacon：關分頁、點外部連結離開時也送得出去。
 * 漏斗每步「同一個分頁只算一次」（sessionStorage）：重新整理、來回切分頁不會重複算，
 * 這樣「第 3 步有 5 次、第 4 步有 2 次」才讀得成「5 個人排到 3 個以上，2 個人看到結果」
 */
function send(event: string) {
  try {
    // 自己人照送、只是加記號，不是不送：伺服器才算得出排除了幾次（規則 7.11）
    const name = browserIsOwn(window) ? OWN_PREFIX + event : event;
    const body = new Blob([name], { type: "text/plain" });
    if (!navigator.sendBeacon?.("/api/track", body)) fetch("/api/track", { method: "POST", body: name, keepalive: true }).catch(() => undefined);
  } catch { /* 埋點失敗不影響使用 */ }
}

function once(key: string): boolean {
  try {
    if (sessionStorage.getItem(`pc-track:${key}`)) return false;
    sessionStorage.setItem(`pc-track:${key}`, "1");
    return true;
  } catch { return true; }
}

/**
 * 分頁匿名編號（規則 7.6，2026-12-19 Camilla 選乙）：「|編號|n或w|秒數」接在漏斗事件後面。
 * 編號放 sessionStorage：只活在這個分頁，關掉就沒了，所以認得出同一個分頁走到哪一步，認不出同一個人隔天回來。
 * 窄螢幕＝寬度小於 1024px（跟規劃頁一樣，結果放在分頁裡）。秒數從這個分頁第一次送埋點算起。
 * 存不進 sessionStorage（例如無痕模式擋掉）就不帶編號：once 也存不了，同一步會重送，帶編號會把位元加錯
 */
function tabInfo(): string {
  try {
    let sid = sessionStorage.getItem("pc-track:sid");
    let t0 = Number(sessionStorage.getItem("pc-track:t0"));
    if (!sid || !SID_RE.test(sid) || !t0) {
      const bytes = crypto.getRandomValues(new Uint8Array(10));
      sid = Array.from(bytes, b => "abcdefghijklmnopqrstuvwxyz0123456789"[b % 36]).join("");
      t0 = Date.now();
      sessionStorage.setItem("pc-track:sid", sid);
      sessionStorage.setItem("pc-track:t0", String(t0));
    }
    const dev = window.matchMedia("(min-width: 1024px)").matches ? "w" : "n";
    return `|${sid}|${dev}|${Math.max(0, Math.round((Date.now() - t0) / 1000))}`;
  } catch { return ""; }
}

export function trackStep(step: Step | "result_sample", extra: string[] = []) {
  if (!once(step)) return;
  send(`step:${step}${tabInfo()}`);
  extra.forEach(send);
}

/**
 * 從被點的連結認出是哪一種。先看標記（data-track），沒有標記才看連結上的字與網址：
 * 連結散在十幾個元件裡，大多用字認就不會漏；但比價收據的來源寫的是網站名稱（例如「Jungfrau Travel Pass（少女峰鐵路官網）」），
 * 用字認不出來，T1、T3「會不會去點來源」因此少算最重要的地方（2027-01-01 對照程式發現）。
 * 認不出來的（例如麵包屑、回首頁）就不記
 */
export function linkKind(a: HTMLAnchorElement): LinkKind | undefined {
  const mark = a.dataset.track;
  // 標記寫錯（不在清單裡）就當沒標，不送出亂的種類
  if (mark && Object.keys(LINKS).includes(mark)) return mark as LinkKind;
  const text = (a.textContent ?? "").trim();
  if (text.startsWith("來源")) return "source";
  if (text.startsWith("前往")) return "buy";
  if (text.startsWith("官網")) return "official";
  if (/google\.[^/]+\/maps|maps\.google\./.test(a.href)) return "maps";
  return undefined;
}

export function trackLink(kind: LinkKind) {
  if (kind in LINKS) send(`link:${kind}`);
}
