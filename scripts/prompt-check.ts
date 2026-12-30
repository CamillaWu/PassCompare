/**
 * npm run prompt-check：三份有考題的提示詞，現在這版考過沒、跟上次差幾分（規則 1.20、8.23）。不叫 AI、不花錢。
 *
 * 這支只提醒，結束碼一律 0；擋下的是驗收題。分開是為了 CI 裡就算驗收題紅了，也看得到提醒寫了什麼、怎麼重考。
 * 在 GitHub 上跑時多做兩件事：PR 頁面跳黃色提醒，檢查摘要列出分數差
 */
import { appendFileSync } from "fs";
import { allStatus } from "./prompt-exams";

const TITLE = { examined: "✓ 這一版考過", waiting: "△ 還沒重考，先上線中", changed: "✗ 改了提示詞，還沒重考" };
const md: string[] = ["## 提示詞考過沒", ""];
for (const s of allStatus()) {
  const head = `${s.exam.name}：${TITLE[s.state]}${s.state === "examined" ? `（${s.run!.date}，${s.run!.passed ? "過" : "沒過"}）` : ""}，版本 ${s.now}`;
  console.log(`\n${head}\n${s.lines.map(l => `  ${l}`).join("\n")}`);
  md.push(`**${head}**`, "", ...s.lines.map(l => `- ${l}`), "");
  // GitHub 的提醒格式只吃一行，換行要寫成 %0A
  if (process.env.GITHUB_ACTIONS && s.state !== "examined") console.log(`::warning title=${s.exam.name}的提示詞還沒重考::${s.lines.join("%0A")}`);
}
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, md.join("\n") + "\n");
