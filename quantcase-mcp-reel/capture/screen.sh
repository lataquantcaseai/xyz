#!/usr/bin/env bash
# Records the maximised Firefox (default) or Chrome window with ffmpeg x11grab (lossless).
# Nothing touches the browser, so no bot checks and no connector differences: you drive claude.ai by hand.
#   capture/screen.sh start <name> [firefox|chrome]   → capture/raw/<name>-screen.mkv  (auto-stops after 15 min)
#   capture/screen.sh stop
# Keep Firefox in front while recording: x11grab records whatever is visible in that region.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p raw
case "${1:-}" in
  start)
    name=${2:?name}
    case "${3:-firefox}" in chrome) pat='Google-chrome';; *) pat='Navigator.firefox';; esac
    id=$(wmctrl -lx | awk -v p="$pat" '$3 ~ p {print $1; exit}')
    [ -n "$id" ] || { echo "no ${3:-firefox} window"; exit 1; }
    x=$(xwininfo -id "$id" | awk '/Absolute upper-left X/{print $4}')
    y=$(xwininfo -id "$id" | awk '/Absolute upper-left Y/{print $4}')
    w=$(xwininfo -id "$id" | awk '/Width:/{print $2}'); h=$(xwininfo -id "$id" | awk '/Height:/{print $2}')
    w=$((w / 2 * 2)); h=$((h / 2 * 2))
    echo "$name $x $y $w $h $(date -Is)" > raw/screen.current
    nohup ffmpeg -hide_banner -v error -y -f x11grab -framerate 30 -draw_mouse 1 -video_size "${w}x${h}" -i "${DISPLAY:-:1}+$x,$y" \
      -t 900 -c:v libx264 -qp 0 -preset ultrafast "raw/$name-screen.mkv" > "raw/$name-screen.log" 2>&1 &
    echo $! > raw/screen.pid
    echo "recording $name: ${w}x${h} at +$x,+$y (pid $(cat raw/screen.pid))";;
  stop)
    pid=$(cat raw/screen.pid); kill -INT "$pid" 2>/dev/null || true
    while kill -0 "$pid" 2>/dev/null; do sleep 0.3; done
    read -r name _ < raw/screen.current
    ffprobe -v error -show_entries format=duration -of csv=p=0 "raw/$name-screen.mkv" | xargs echo "stopped $name, seconds:";;
  *) echo "usage: screen.sh start <name> | stop"; exit 1;;
esac
