import { getMockData } from "../mock/data";
import { REGIONS } from "../regions";

/**
 * 要盯哪些網址：網站上每個地區、每張通票的官方來源（sources 裡 tier 是 terms 或 official_other 的）。
 * 為什麼直接用 sources：讀條款時就存下來了，不用另外找、不用搜尋（Google 搜尋配額絕對不能超過，這裡完全不用）。
 * 非官方來源（Klook 這類售票平台）不盯：價格常有促銷、每天變，盯了只會誤報；通票價一律照官方原價（12-11 決定）。
 */
/** regionName 是畫面用的中文地區名（/admin 不載入整份地區資料，所以在這裡就帶上） */
export interface WatchedPass { region: string; regionName?: string; passId: string; name: string }
export interface Target { url: string; host: string; passes: WatchedPass[] }

const clean = (u: string) => { try { const x = new URL(u); x.hash = ""; return x.toString(); } catch { return null; } };

export function monitorTargets(): Target[] {
  const byUrl = new Map<string, Target>();
  for (const r of REGIONS) {
    for (const p of getMockData(r.key).passes) {
      for (const s of p.sources ?? []) {
        if (s.tier === "unofficial") continue;
        const url = clean(s.url);
        if (!url) continue;
        const t = byUrl.get(url) ?? { url, host: new URL(url).hostname, passes: [] };
        // 同一張票可能在兩個地區都出現（大範圍通票），同一張只記一次
        if (!t.passes.some(x => x.passId === p.id)) t.passes.push({ region: r.key, regionName: r.name, passId: p.id, name: p.name });
        byUrl.set(url, t);
      }
    }
  }
  return [...byUrl.values()].sort((a, b) => a.host.localeCompare(b.host) || a.url.localeCompare(b.url));
}

/** 每個網站一個首頁（找新聞頁用） */
export function monitorHosts(targets = monitorTargets()): { host: string; home: string; passes: WatchedPass[] }[] {
  const m = new Map<string, { host: string; home: string; passes: WatchedPass[] }>();
  for (const t of targets) {
    const h = m.get(t.host) ?? { host: t.host, home: `${new URL(t.url).origin}/`, passes: [] };
    for (const p of t.passes) if (!h.passes.some(x => x.passId === p.passId)) h.passes.push(p);
    m.set(t.host, h);
  }
  return [...m.values()];
}
