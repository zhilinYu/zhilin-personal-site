#!/bin/zsh
cd "$(dirname "$0")" || exit 1
preview_url='http://127.0.0.1:8795/'
function lingji_preview_ready() {
  /usr/bin/curl -fsS --max-time 1 "$preview_url" 2>/dev/null | /usr/bin/grep -F '<title>灵机派 OS' >/dev/null
}
if lingji_preview_ready; then
  /usr/bin/open "$preview_url"
  exit 0
fi
# Finder sessions do not always inherit the terminal's Node path.
typeset -a candidates
candidates=("$(command -v node)" /opt/homebrew/bin/node /usr/local/bin/node
  "$HOME"/.workbuddy/binaries/node/versions/*/bin/node(N)
  "$HOME"/.nvm/versions/node/*/bin/node(N)
  "$HOME"/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node)
for runtime in "${candidates[@]}"; do
  [[ -x "$runtime" && -f "$runtime" ]] || continue
  "$runtime" -e 'process.exit(Number(process.versions.node.split(".")[0])>=22?0:1)' || continue
  "$runtime" tools/preview.mjs --download &
  child=$!
  for attempt in {1..40}; do
    if lingji_preview_ready; then
      /usr/bin/open "$preview_url"
      print '灵机派 OS 已打开。保持此窗口运行，按 Control+C 停止预览。'
      trap 'kill "$child" 2>/dev/null; exit' INT TERM HUP
      wait "$child"
      exit
    fi
    kill -0 "$child" 2>/dev/null || break
    sleep 0.25
  done
  kill "$child" 2>/dev/null
  break
done
print '已打开本地文件版。使用完整游戏画廊需要 Node.js 22 或更高版本。'
/usr/bin/open "$PWD/index.html"
