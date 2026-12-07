import { LINKS, type LinkKind, type Step } from "./track-labels";

/**
 * 瀏覽器端送埋點（2026-12-08）。用 sendBeacon：關分頁、點外部連結離開時也送得出去。
 * 漏斗每步「同一個分頁只算一次」（sessionStorage）：重新整理、來回切分頁不會重複算，
 * 這樣「第 3 步有 5 次、第 4 步有 2 次」才讀得成「5 個人排到 3 個以上，2 個人看到結果」
 */
function send(name: string) {
  try {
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

export function trackStep(step: Step | "result_sample", extra: string[] = []) {
  if (!once(step)) return;
  send(`step:${step}`);
  extra.forEach(send);
}

/**
 * 從被點的連結認出是哪一種。看連結上的字與網址，不另外在每個連結上加標記：
 * 連結散在十幾個元件裡，用字認比較不會漏；認不出來的（例如麵包屑、回首頁）就不記
 */
export function linkKind(a: HTMLAnchorElement): LinkKind | undefined {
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
