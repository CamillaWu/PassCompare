/**
 * 每一條規則最後「算進排名」還是「不確定（待回答）」。
 *
 * 為什麼獨立一個檔（2026-12-30）：上線流程（pipeline verify）和 F6 誤報率評分（guard-precision）要用同一個判斷，
 * 各寫一份的話，改了流程分數不會跟著變。
 */
import type { Unit } from "./autocheck";

export type Supported = "yes" | "no" | "unclear";

export function finalOf(u: Pick<Unit, "field" | "passed" | "reasons" | "evidence">, ai: Supported | undefined): "算進排名" | "不確定（待回答）" {
  return u.passed && ai === "yes" ? "算進排名" : "不確定（待回答）";
}
