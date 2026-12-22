#!/usr/bin/env bash
# Regenerate the web film derivative, muted clips and posters from the promo master.
# Master: OpenPE promotion/v0.3.0/video/original-cut/out/OpenPE.mp4
# SHA-256: c7005de8d5a43b9b7bc3efba9c8838e91cbfd2e5c74767971f7c3529c56f24d5
# Crops use W:H:X:Y on the 1920x1080 composition canvas. Align clip dimensions to 16px to avoid visible decoder padding.
set -euo pipefail

if [[ $# -ne 1 ]]; then
  echo "usage: scripts/cut-clips.sh <master-video-path>" >&2
  exit 1
fi

master=$1
if [[ ! -f "$master" ]]; then
  echo "master video not found: $master" >&2
  exit 1
fi

if ! command -v ffmpeg >/dev/null 2>&1; then
  echo "ffmpeg is required" >&2
  exit 1
fi

if ! command -v ffprobe >/dev/null 2>&1; then
  echo "ffprobe is required" >&2
  exit 1
fi

encoders=$(ffmpeg -hide_banner -encoders)
for encoder in libx264 libvpx-vp9 libwebp; do
  if [[ "$encoders" != *"$encoder"* ]]; then
    echo "ffmpeg is missing $encoder" >&2
    exit 1
  fi
done

video_dimensions() {
  local size
  size=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$1")
  printf '%s\n' "${size%$'\r'}"
}

master_size=$(video_dimensions "$master")
IFS=, read -r master_width master_height <<< "$master_size"
if [[ -z "$master_width" || -z "$master_height" ]] ||
   (( master_width < 1920 || master_height < 1080 || master_width * 9 != master_height * 16 )); then
  echo "expected a 16:9 promotional master of at least 1920x1080, got $master_size" >&2
  exit 1
fi
web_scale="scale=1920:1080:flags=lanczos"

root=$(cd "$(dirname "$0")/.." && pwd)
clips_dir="$root/public/media/clips"
film_dir="$root/public/media"
mkdir -p "$clips_dir"

encode_clip() {
  local name=$1
  local start=$2
  local end=$3
  local crop=$4
  local poster_time=$5
  local mp4="$clips_dir/$name.mp4"
  local webm="$clips_dir/$name.webm"
  local poster="$clips_dir/$name.jpg"
  local cw ch cx cy
  IFS=: read -r cw ch cx cy <<<"$crop"
  if [[ -z "$cw" || -z "$ch" || -z "$cx" || -z "$cy" ]]; then
    echo "invalid crop: $crop" >&2
    exit 1
  fi
  if (( cw % 16 != 0 || ch % 16 != 0 || cx % 2 != 0 || cy % 2 != 0 )); then
    echo "clip dimensions must be multiples of 16 and crop offsets must be even: $crop" >&2
    exit 1
  fi
  if (( cw <= 0 || ch <= 0 || cx < 0 || cy < 0 || cx + cw > 1920 || cy + ch > 1080 )); then
    echo "crop is out of range: $crop" >&2
    exit 1
  fi

  local vf="${web_scale},crop=${crop}"

  ffmpeg -y -nostdin -hide_banner -loglevel error -i "$master" -ss "$start" -to "$end" \
    -an -vf "$vf" -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p \
    -movflags +faststart "$mp4"

  ffmpeg -y -nostdin -hide_banner -loglevel error -i "$master" -ss "$start" -to "$end" \
    -an -vf "$vf" -c:v libvpx-vp9 -b:v 0 -crf 32 -deadline good -cpu-used 3 \
    -row-mt 1 -pix_fmt yuv420p "$webm"

  ffmpeg -y -nostdin -hide_banner -loglevel error -ss "$poster_time" -i "$master" \
    -vf "$vf" -frames:v 1 -q:v 2 -update 1 "$poster"

  local file dimensions
  for file in "$mp4" "$webm" "$poster"; do
    dimensions=$(video_dimensions "$file")
    if [[ "$dimensions" != "$cw,$ch" ]]; then
      echo "expected ${cw}x${ch} for $file, got $dimensions" >&2
      exit 1
    fi
  done
}

# Keep the editors and analysis panels inside the film's card interior.
# At 58.2 s the board and both queued annotation thumbnails are visible.
# The five-second plugin catalog ends at 86 s. The analysis shots start at 86 and 90 s.
encode_clip spice 36.6 44.9 1360:768:520:168 44.4
encode_clip layout 45.7 65.8 1360:768:520:168 58.2
encode_clip case 66.8 80.9 1360:768:520:168 79.8
encode_clip thermal 86.666667 89.9 1264:720:568:192 89.4
parasitics_still=93.5
encode_clip parasitics 90.7 93.9 1264:720:568:192 "$parasitics_still"

# Convert the master's BT.601 matrix to explicit HD video colour metadata.
# Browsers can otherwise assume BT.709 for the film and BT.601 for the JPEG.
ffmpeg -y -nostdin -hide_banner -loglevel error -i "$master" -map 0:v:0 -map 0:a:0 \
  -vf "${web_scale}:in_color_matrix=bt601:out_color_matrix=bt709" \
  -colorspace bt709 -color_trc bt709 -color_primaries bt709 -color_range tv \
  -c:v libx264 -preset medium -crf 22 -pix_fmt yuv420p -c:a copy \
  -movflags +faststart "$film_dir/openpe-workflow-demo.mp4"
# Use the first decoded frame of the white Assembly opening as the poster.
ffmpeg -y -nostdin -hide_banner -loglevel error -i "$film_dir/openpe-workflow-demo.mp4" \
  -vf "scale=in_color_matrix=bt709:out_color_matrix=bt601:out_range=full,format=yuvj420p" \
  -frames:v 1 -q:v 1 -update 1 "$film_dir/openpe-workflow-demo.jpg"

ffmpeg -y -nostdin -hide_banner -loglevel error -ss "$parasitics_still" -i "$master" -frames:v 1 \
  -vf "${web_scale},crop=1212:638:594:224" -c:v libwebp -quality 91 -compression_level 6 \
  "$film_dir/layout-parasitics.webp"

names=(
  spice
  layout
  case
  thermal
  parasitics
)

for name in "${names[@]}"; do
  for ext in webm mp4 jpg; do
    file="$clips_dir/$name.$ext"
    if [[ ! -s "$file" ]]; then
      echo "missing or empty output: $file" >&2
      exit 1
    fi
  done
done

for asset in openpe-workflow-demo.mp4 openpe-workflow-demo.jpg layout-parasitics.webp; do
  if [[ ! -s "$film_dir/$asset" ]]; then
    echo "missing or empty output: $asset" >&2
    exit 1
  fi
done
