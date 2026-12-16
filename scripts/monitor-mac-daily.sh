#!/bin/zsh -l
# Mac 每天補抓通票官方頁（launchd 叫這支，2026-12-16 Camilla 選乙）。
# 在獨立的 worktree 跑、每次先跟上 main：主資料夾常被別的對話切到別的分支，不能在那裡跑
set -e
WT="$HOME/my_projects/pass_compare-monitor"
LOG="$HOME/my_projects/pass_compare/scripts/private/monitor-mac.log"
cd "$WT"
echo "=== $(date '+%Y-%m-%d %H:%M') ===" >> "$LOG"
OLD_LOCK=$(git rev-parse HEAD:pnpm-lock.yaml 2>/dev/null || echo none)
git fetch -q origin main
git checkout -q --detach origin/main
# 套件有變才重裝（平常不用，省時間）
if [ "$OLD_LOCK" != "$(git rev-parse HEAD:pnpm-lock.yaml)" ] || [ ! -d node_modules ]; then
  npx -y pnpm@10 install --frozen-lockfile >> "$LOG" 2>&1
fi
npm run -s monitor-mac >> "$LOG" 2>&1
