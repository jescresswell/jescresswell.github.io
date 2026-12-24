#!/usr/bin/env bash
# Run from the repository with ImageMagick 6 or 7. GitHub Pages serves the
# checked-in previews, so visitors and Jekyll don't need ImageMagick.
set -euo pipefail
cd "$(dirname "$0")/.."
if command -v magick >/dev/null; then
  convert_image=magick
else
  convert_image=convert
fi

mkdir -p images/bird-previews/{320,640}
for source in images/birds/*.webp; do
  name=${source##*/}
  small=images/bird-previews/320/$name
  large=images/bird-previews/640/$name
  if [[ $small -nt $source && $large -nt $source ]]; then continue; fi
  "$convert_image" "$source" -strip -quality 86 \
    \( +clone -resize 320x -write "$small" +delete \) -resize 640x "$large"
done

if [[ images/profile.png -nt images/profile.webp ]]; then
  "$convert_image" images/profile.png -resize '400x400>' -strip -quality 88 images/profile.webp
fi
