#!/bin/sh
# Web loops for THE BLACK BOX SUITE's plug-in pages (src/components/LoopClip.tsx, clip data in src/lib/black-box-suite.ts).
# Source: the approved 6 s v3 loops, /Volumes/T7/Hermes/black-box-suite/videos-v3/<film>/<film>-v3-loop-16x9.mp4 (read
# only). Output: public/lab/bbs/video/<name>-loop.mp4 (H.264 High, yuv420p, SAR 1:1, faststart), <name>-loop.webm (VP9)
# and <name>-poster.webp (the frame at the clip's `start`, where playback begins). 1280x720, NO audio track.
# Sizes aimed at <= 1.2 MB per file: CRF 26 (RETORT 27, its pond is dense), VP9 CRF 37 (RETORT/THRESHER 42).
# The suite loop (videos-v3/suite) is NOT used: every frame carries "All six: $20" and new Lab elements carry no prices.
set -eu
FF=${FF:-$HOME/.hermes/tools/ffmpeg-9.0.1-darwin-arm64/ffmpeg}
SRC=${SRC:-/Volumes/T7/Hermes/black-box-suite/videos-v3}
OUT=$(cd "$(dirname "$0")/.." && pwd)/public/lab/bbs/video
mkdir -p "$OUT"
VF="scale=1280:-2:flags=lanczos,setsar=1,format=yuv420p"
# name:poster-second (keep in step with `start` in src/lib/black-box-suite.ts):h264 crf:vp9 crf
for spec in crank:3.6:26:37 reflector:2:26:37 haywire:2:26:37 retort:2.5:27:42 thresher:2.5:26:42 roygbiv:0.1:26:37; do
  IFS=: read -r name t crf vcrf <<EOF
$spec
EOF
  in="$SRC/$name/$name-v3-loop-16x9.mp4"
  nice -n 10 "$FF" -v error -y -i "$in" -an -vf "$VF" -c:v libx264 -preset slow -crf "$crf" -profile:v high \
    -movflags +faststart -map_metadata -1 "$OUT/$name-loop.mp4"
  nice -n 10 "$FF" -v error -y -i "$in" -an -vf "$VF" -c:v libvpx-vp9 -crf "$vcrf" -b:v 0 -row-mt 1 -deadline good \
    -cpu-used 2 -map_metadata -1 "$OUT/$name-loop.webm"
  "$FF" -v error -y -ss "$t" -i "$in" -frames:v 1 -vf "scale=1280:-2:flags=lanczos" -c:v libwebp -quality 80 \
    "$OUT/$name-poster.webp"
done
ls -l "$OUT"
