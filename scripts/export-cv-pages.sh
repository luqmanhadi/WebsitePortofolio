#!/usr/bin/env bash
# Re-renders CV preview pages (public/cv/pages/*.png) from the PDF in
# public/cv/. Requires poppler: brew install poppler
set -euo pipefail

cd "$(dirname "$0")/.."

PDF="$(ls public/cv/*.pdf | head -1)"
PAGES_DIR="public/cv/pages"

echo "Rendering pages from $PDF ..."
rm -rf "$PAGES_DIR"
mkdir -p "$PAGES_DIR"
pdftoppm -png -r 130 "$PDF" "$PAGES_DIR/cv"

echo "Done:"
ls -la "$PAGES_DIR"
