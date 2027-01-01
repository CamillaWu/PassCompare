import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const reactHooks = nextVitals.find(c => c.plugins?.["react-hooks"])?.plugins["react-hooks"];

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
  // React 編譯器的三條新規則先降成警告（2027-01-02）：eslint-config-next 升到 16.5 後才開始報，
  // 報的 11 處都在行程工作區的既有寫法（effect 裡 setState、render 時寫 ref），畫面行為是對的。
  // 要改等於重寫那幾段的狀態管理，得連手機流程一起重測，不該夾在升級裡順手改。
  // 降成警告讓 lint 先能進 CI 擋新的錯；這 11 處之後改到那個檔案再一起收（看板有卡）
  {
    // 外掛要跟規則寫在同一個設定物件裡 ESLint 才認得，這裡借用 eslint-config-next 已經載入的那一份
    plugins: { "react-hooks": reactHooks },
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/immutability": "warn",
    },
  },
  // scripts/extract/ 是開發時讓 AI 讀條款、評分的腳本，不會上線。裡面的 any 多半在讀 AI 回傳的 JSON，
  // 形狀本來就不固定，真正擋壞資料的是進引擎前的契約檢查（lib/types/schema.ts）。
  // 所以只在這個資料夾放寬 any（2026-12-09 Camilla 選甲）；驗收題 scripts/acceptance.ts 不放寬，照樣要補型別。
  // 這是刻意留下的債：之後改到哪支 extract 腳本，就順手把那支的 any 補掉（看板有卡）
  // API 整合測試的兩支 .cjs 是用 node --require 在伺服器啟動前載入的，這種載入方式只吃 require 寫法
  {
    files: ["scripts/api-test/**/*.cjs"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  {
    files: ["scripts/extract/**/*.ts"],
    rules: { "@typescript-eslint/no-explicit-any": "off" },
  },
]);

export default eslintConfig;
