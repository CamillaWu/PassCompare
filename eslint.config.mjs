import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // 驗收、讀條款、車站測試編譯出來的 JS（npm run acceptance 等會產生），不是原始碼，不檢查
    ".acceptance-build/**",
    ".prompt-check-build/**",
    ".extract-build/**",
    ".station-build/**",
  ]),
  // scripts/extract/ 是開發時讓 AI 讀條款、評分的腳本，不會上線。裡面的 any 多半在讀 AI 回傳的 JSON，
  // 形狀本來就不固定，真正擋壞資料的是進引擎前的契約檢查（lib/types/schema.ts）。
  // 所以只在這個資料夾放寬 any（2026-12-09 Camilla 選甲）；驗收題 scripts/acceptance.ts 不放寬，照樣要補型別。
  // 這是刻意留下的債：之後改到哪支 extract 腳本，就順手把那支的 any 補掉（看板有卡）
  {
    files: ["scripts/extract/**/*.ts"],
    rules: { "@typescript-eslint/no-explicit-any": "off" },
  },
]);

export default eslintConfig;
