#!/bin/bash
# Usage: process-images.sh <raw-dir> <out-dir>
# Resizes each source photo to 1800px and 900px WebP with a light sharpen and contrast lift.
RAW="$1"
OUT="$2"
mkdir -p "$OUT"

conv() {
  for w in 1800 900; do
    magick "$RAW/$1" -auto-orient -resize "${w}x${w}>" \
      -unsharp 0x0.75+0.55+0.008 -modulate 100,104 -sigmoidal-contrast 2x50% \
      -strip -quality 80 -define webp:method=6 "$OUT/$2-$w.webp"
  done
}

while read -r src name; do
  [ -z "$src" ] && continue
  conv "$src" "$name" &
done <<'EOF'
Hero-Image-Main-1.webp bar-chandelier
Edited-19-1.jpg bar-night
DSC09958.jpg bar-day
BB3A9322.webp greenhouse-terrace
BB3A9326.webp garden-banquettes
BB3A9329.webp ballroom-drapes
BB3A9330.webp ballroom-lounge
BB3A9834-scaled.webp terrace-palms
BB3A9838-scaled.webp lantern
BB3A9238-scaled.webp disco-ball
BB3A2304-scaled.webp back-bar
BB3A0100-scaled.webp martini-skyline
BB3A0030-scaled.webp menu-reserved
BB3A9919-scaled.webp menu-cocktail
BB3A0081-scaled.webp orchid-highball
BB3A6929-scaled.webp basil-coupe
BB3A2352.webp sliders-martini
BB3A2371.webp crudo-wine
BB3A4467-scaled.webp wine-banquette
BB3A4491-scaled.webp deviled-eggs
BB3A9213-scaled.webp kabobs
cocktails-with-view-img.webp martini-view
host-unforgettable.webp party-bar
something-happening.webp friends-terrace
elsie-vibe.webp golden-hour-crowd
food-39.jpg courtyard
food1.jpg flatbread
food5.jpg hummus
drink1.jpg paloma
12.jpg chandelier-detail
2.jpg glass-roof-lounge
3.jpg palm-lounge
5.jpg banquette-row
7.jpg ballroom-wide
Broadway-Terrace.jpg space-broadway-terrace
Empire-State-Terrace.jpg space-empire-terrace
Times-Square-Terrace2.jpg space-times-square-terrace
39th-Street-Terrace.jpg space-39th-terrace
Bar-Room.jpg space-bar-room
main-img.jpg ph-lounge
b-16.webp ph-dinner-warm
b-21.webp ph-table-drapes
b-22.webp ph-columns
b-24.webp ph-wide-amber
b-27.webp ph-dancefloor
b-31.webp ph-violet
b-33.webp ph-violet-deep
b-38.webp ph-blue
b-40.webp ph-blue-floor
b-43.webp ph-mixed-light
b-49.webp ph-bar-wide
b-53.webp ph-tables-day
b-54.webp ph-windows
b-56.webp ph-round-table
b-6.webp ph-powder-room
b-7.webp ph-foyer
b-9.webp ph-empty-floor
EOF
wait
cp "$RAW/elsie-logo-email2.png" "$OUT/elsie-logo.png"
cp "$RAW/cropped-favicon.png" "$OUT/favicon.png"
