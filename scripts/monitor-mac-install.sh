#!/bin/zsh
# 安裝 Mac 每天補抓通票官方頁（2026-12-16 Camilla 選乙）。只要跑一次：
#   zsh ~/my_projects/pass_compare/scripts/monitor-mac-install.sh
# 做三件事：開一個只給它用的 worktree（跟 main）、裝套件、登記 launchd 每天 09:30 跑（Mac 那時睡著的話，醒來補跑）。
# 移除：launchctl bootout gui/$(id -u)/com.passcompare.monitor-mac && rm ~/Library/LaunchAgents/com.passcompare.monitor-mac.plist
set -e
MAIN="$HOME/my_projects/pass_compare"
WT="$HOME/my_projects/pass_compare-monitor"
PLIST="$HOME/Library/LaunchAgents/com.passcompare.monitor-mac.plist"
git -C "$MAIN" fetch -q origin main
[ -d "$WT" ] || git -C "$MAIN" worktree add -q --detach "$WT" origin/main
ln -sf "$MAIN/.env.local" "$WT/.env.local"
(cd "$WT" && git checkout -q --detach origin/main && npx -y pnpm@10 install --frozen-lockfile)
mkdir -p "$HOME/Library/LaunchAgents"
cat > "$PLIST" <<PL
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>com.passcompare.monitor-mac</string>
  <key>ProgramArguments</key><array><string>/bin/zsh</string><string>-l</string><string>$WT/scripts/monitor-mac-daily.sh</string></array>
  <key>StartCalendarInterval</key><dict><key>Hour</key><integer>9</integer><key>Minute</key><integer>30</integer></dict>
</dict></plist>
PL
launchctl bootout "gui/$(id -u)/com.passcompare.monitor-mac" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$PLIST"
echo "裝好了：每天 09:30 自動跑。現在先試跑一次（只列要補抓哪幾頁，不抓）："
(cd "$WT" && npm run -s monitor-mac -- --dry)
