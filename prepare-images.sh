#!/usr/bin/env bash
# Переименовывает загруженные фото в lena-1.jpg … lena-N.jpg (по алфавиту/времени в имени)
set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)/assets/images"
cd "$DIR"

shopt -s nullglob
sources=()
while IFS= read -r -d '' f; do
  base="$(basename "$f")"
  [[ "$base" =~ ^lena-[0-9]+\.jpg$ ]] && continue
  sources+=("$f")
done < <(find . -maxdepth 1 -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.webp' -o -iname '*.heic' \) -print0 | sort -z)

if [ "${#sources[@]}" -eq 0 ]; then
  echo "Нет новых фото в assets/images/. Положите файлы (jpeg, jpg, png…) и запустите снова."
  exit 1
fi

rm -f lena-[0-9]*.jpg
i=1
for src in "${sources[@]}"; do
  src="${src#./}"
  echo "→ lena-${i}.jpg  (${src})"
  sips -s format jpeg -s formatOptions 85 -Z 1400 "$src" --out "lena-${i}.jpg" >/dev/null
  if [[ "$src" != "lena-${i}.jpg" ]]; then
    rm -f "$src"
  fi
  i=$((i + 1))
done

echo "Готово: $((i - 1)) фото в assets/images/"
