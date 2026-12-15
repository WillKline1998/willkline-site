#!/bin/sh
# Web copies of the approved v3 films for THE BLACK BOX SUITE's Lab pages (src/components/FilmPlayer.tsx, film data in
# src/lib/black-box-suite.ts). Source: /Volumes/T7/Hermes/black-box-suite/videos-v3/<film>/<film>-v3-16x9.mp4 and
# <film>-v3-thumb.png (read only). Output: public/lab/bbs/film/<film>-film.mp4 (H.264 High, yuv420p, SAR 1:1, 1280x720,
# AAC 128k stereo, faststart) and <film>-film-poster.webp (the film's own thumbnail, 1280 wide).
# Dec 15 sizes: 3.5 (CRANK) to 10.8 MB (RETORT), 46.3 MB for all seven, -16 LUFS / -1.4 dBFS peak kept.
# WEBM=1 also writes a VP9+Opus <film>-film.webm. Off and not shipped: every current browser plays the H.264 MP4, and
# seven WebMs would push the repo past its ~60 MB budget for these films (see DECISIONS 2026-12-15, films).
# Usage: scripts/make-bbs-films.sh [film ...]   (default: all seven)
set -eu
FF=${FF:-$HOME/.hermes/tools/ffmpeg-9.0.1-darwin-arm64/ffmpeg}
SRC=${SRC:-/Volumes/T7/Hermes/black-box-suite/videos-v3}
OUT=$(cd "$(dirname "$0")/.." && pwd)/public/lab/bbs/film
mkdir -p "$OUT"
VF="scale=1280:720:flags=lanczos,setsar=1,format=yuv420p"
# film:h264 crf (RETORT's pond rings and THRESHER's grains are the densest pictures)
ALL="suite:24 crank:24 reflector:24 haywire:24 retort:25 thresher:25 roygbiv:24"
want=${*:-}
for spec in $ALL; do
  name=${spec%%:*}; crf=${spec##*:}
  if [ -n "$want" ] && ! echo " $want " | grep -q " $name "; then continue; fi
  in="$SRC/$name/$name-v3-16x9.mp4"
  nice -n 10 "$FF" -v error -y -i "$in" -map 0:v:0 -map 0:a:0 -vf "$VF" -c:v libx264 -preset slow -crf "$crf" \
    -profile:v high -level 4.0 -pix_fmt yuv420p -c:a aac -b:a 128k -ac 2 -movflags +faststart -map_metadata -1 \
    "$OUT/$name-film.mp4"
  if [ "${WEBM:-0}" = 1 ]; then
    nice -n 10 "$FF" -v error -y -i "$in" -map 0:v:0 -map 0:a:0 -vf "$VF" -c:v libvpx-vp9 -crf 38 -b:v 0 -row-mt 1 \
      -deadline good -cpu-used 2 -c:a libopus -b:a 112k -map_metadata -1 "$OUT/$name-film.webm"
  fi
  "$FF" -v error -y -i "$SRC/$name/$name-v3-thumb.png" -vf "scale=1280:720:flags=lanczos" -c:v libwebp -quality 80 \
    "$OUT/$name-film-poster.webp"
done
ls -l "$OUT"
