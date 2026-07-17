#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SOURCE="$ROOT/public/library-source"
OUT="$ROOT/public/resources"
OCR="$ROOT/.resource-ocr"

mkdir -p "$OUT/activities" "$OUT/bonuses" "$OCR"

for block in "$SOURCE"/Bloco-*.pdf; do
  base="$(basename "$block" .pdf)"
  number="$(printf '%s' "$base" | sed -E 's/Bloco-([0-9]+)-.*/\1/')"
  folder="$OUT/activities/bloco-$number"
  mkdir -p "$folder"
  pdftoppm -jpeg -scale-to-x 1200 -scale-to-y -1 -jpegopt quality=82,progressive=y \
    "$block" "$folder/page" >/dev/null 2>&1
done

for bonus in "$SOURCE"/Bonus-*.pdf; do
  base="$(basename "$bonus" .pdf)"
  number="$(printf '%s' "$base" | sed -E 's/Bonus-([0-9]+)-.*/\1/')"
  folder="$OUT/bonuses/bonus-$number"
  mkdir -p "$folder"
  pdftoppm -jpeg -scale-to-x 1200 -scale-to-y -1 -jpegopt quality=82,progressive=y \
    "$bonus" "$folder/page" >/dev/null 2>&1
done

find "$OUT" -type f -name '*.jpg' -print0 | while IFS= read -r -d '' image; do
  relative="${image#"$OUT/"}"
  target="$OCR/${relative//\//__}"
  tesseract "$image" "${target%.jpg}" -l eng --psm 6 >/dev/null 2>&1 || true
done

echo "Assets processed in $OUT"
