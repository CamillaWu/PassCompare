import type { LegInput, LegOption, LegSupport, Pass, SearchResults, TransportMode } from "../types/schema";
import { guardSearchResults } from "../algorithm/data-guard";
import { versionText } from "./pass-perks";

/** 超過幾段就先收起來，只列前幾段（跟折扣與優惠同一個門檻，2026-12-30 Camilla：長清單不要全列） */
export const RIDES_LIST_ALL = 10;
export const RIDES_FIRST = 5;

/** 一次比價裡跟路段有關的部分。行程分好幾個地區比價時有好幾份 */
export interface RideSource {
  name: string;
  legs: LegInput[];
  support: LegSupport[];
  data: SearchResults;
  /** 每一段正在看的方案搭第幾種走法 */
  selected: (number | undefined)[];
  /** 資料有明顯錯誤、引擎沒拿來比的票（blockedPasses）。算一次給所有卡片用 */
  blocked: Set<string>;
}

/** 引擎因為資料錯誤而沒拿來比的票：不能說成「都不能搭」，整行不出現 */
export function blockedPasses(data: SearchResults): Set<string> {
  return new Set([...guardSearchResults(data)].filter(([, issues]) => issues.some(i => i.level === "block")).map(([id]) => id));
}

export interface RideLine {
  dayIndex: number;
  from: string;
  to: string;
  /** 搭什麼車（「U4」「RJX → S3」） */
  label: string;
  mode: TransportMode;
  state: "covered" | "discounted" | "uncertain";
  /** 同系列只有部分版本能搭時，寫哪幾個版本 */
  versions?: string;
}

export interface PassRides {
  /** 查得到路線、要搭車的路段總數 */
  total: number;
  covered: number;
  discounted: number;
  uncertain: number;
  /** 還沒查到路線、沒算進 total 的路段數 */
  unknown: number;
  lines: RideLine[];
  /** 行程分好幾個地區比價、只算其中幾區時才有 */
  regions?: string;
}

const STATES = ["covered", "discounted", "uncertain"] as const;

const labelOf = (o: LegOption) => o.steps.map(s => (s.lineName || s.operatorName).replace(/（.+）$/, "")).join(" → ");

/**
 * 通票卡片的「你行程的 N 段車，能搭 M 段」（規則 5.19，決定 137，2026-12-31 Camilla 看過甲乙丙草圖選乙）。
 *
 * 為什麼：說明文字寫了能搭哪些車，旅客還是看不出跟自己的行程有沒有關係。
 * 只整理引擎算好的 legSupport，不另外判斷涵蓋；回 undefined 就是卡片不出現這一行
 */
export function passRides(passes: Pass[], sources: RideSource[]): PassRides | undefined {
  const riding = passes.filter(p => p.transportCoverage);
  const out: PassRides = { total: 0, covered: 0, discounted: 0, uncertain: 0, unknown: 0, lines: [] };
  const names: string[] = [];
  for (const src of sources) {
    const own = riding.filter(p => src.data.passes.some(x => x.id === p.id) && !src.blocked.has(p.id));
    if (!own.length) continue;
    names.push(src.name);
    src.legs.forEach((leg, i) => {
      if (leg.drive) return;
      const s = src.support.find(x => x.leg === i);
      // 拿兩端車站猜出來的路線（estimatedFrom）不知道實際搭什麼車，跟沒查到一樣
      if (leg.status !== "ok" || !leg.options.length || leg.estimatedFrom || !s) { out.unknown++; return; }
      const now = src.selected[i];
      // 正在看的方案用走的，行程欄寫「步行」，這裡就不能算成一段車
      if (now === undefined ? leg.options.every(o => !o.steps.length) : !leg.options[now]?.steps.length) return;
      out.total++;
      // 先看正在搭的那種，再照原本順序看其他種；同一種確定程度才比順序：能搭的永遠贏過打折、不確定
      const order = leg.options.map((_, k) => k).sort((a, b) => Number(b === now) - Number(a === now));
      for (const state of STATES) {
        const k = order.find(x => own.some(p => s.options[x]?.[state].includes(p.id)));
        if (k === undefined) continue;
        const from = new Set(own.filter(p => s.options[k][state].includes(p.id)));
        out[state]++;
        out.lines.push({
          dayIndex: leg.dayIndex, from: leg.fromName, to: leg.toName, label: labelOf(leg.options[k]), mode: leg.options[k].steps[0].mode, state,
          versions: versionText(own, from),
        });
        break;
      }
    });
  }
  if (!out.total) return undefined;
  out.lines.sort((a, b) => a.dayIndex - b.dayIndex);
  return names.length < sources.length ? { ...out, regions: names.join("、") } : out;
}

/** 卡片上那一行 */
export function ridesText(r: PassRides): string {
  const head = `你${r.regions ? `在${r.regions}` : "行程"}的 ${r.total} 段車，`;
  const parts = [
    r.covered ? `能搭 ${r.covered} 段` : "",
    r.discounted ? `${r.discounted} 段有折扣` : "",
    r.uncertain ? `${r.uncertain} 段不確定` : "",
  ].filter(Boolean);
  return head + (parts.length ? parts.join("、") : "這張都不能搭");
}
