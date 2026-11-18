#!/bin/bash
# Usage: process-extra.sh <uploads-dir> <penthouse-site-dir> <out-dir>
# Adds the photos from the uploaded "Elsie" folder and from elsiepenthouse.com (no floor renders).
UP="$1"
PH="$2"
OUT="$3"

conv() {
  for w in 1800 900; do
    magick "$1" -auto-orient -resize "${w}x${w}>" \
      -unsharp 0x0.75+0.55+0.008 -modulate 100,104 -sigmoidal-contrast 2x50% \
      -strip -quality 80 -define webp:method=6 "$OUT/$2-$w.webp"
  done
}

while read -r src name; do
  [ -z "$src" ] && continue
  conv "$UP/$src" "$name" &
done <<'EOF'
BB3A9322.jpg greenhouse-terrace
BB3A9326.jpg garden-banquettes
BB3A9246.jpg terrace-doors
BB3A0040.jpeg guest-cocktail
BB3A0089.jpeg martini-menu
BB3A0119.jpeg citrus-sour
BB3A0131.jpeg old-fashioned
BB3A2277.jpg pink-coupe
BB3A7084.jpg rose-coupe
BB3A6912.jpg red-highball
BB3A4376.jpg watermelon-salad
BB3A4455.jpg octopus
BB3A9197.jpg tuna-plate
b-1.jpg bartender-pour
b-30.jpg crudo-plate
b-36.jpg toast-bites
b-51.jpg sliders-spread
b-57.jpg table-spread
b-61.jpg berry-coupe
b-73.jpg cheers-table
EOF
wait

while read -r src name; do
  [ -z "$src" ] && continue
  conv "$PH/$src" "$name" &
done <<'EOF'
social2.jpg ph-party
drinks-wolfes2.jpg ph-cocktails
hallway.jpg ph-hallway
EOF
wait
