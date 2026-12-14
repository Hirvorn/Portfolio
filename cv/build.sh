#!/bin/sh
# Renders cv/cv.html to public/cv.pdf with headless Chrome (text-based, tagged PDF).
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless --disable-gpu --no-pdf-header-footer --generate-pdf-document-outline \
  --print-to-pdf="$PWD/public/cv.pdf" "file://$PWD/cv/cv.html" 2>/dev/null
echo "Wrote public/cv.pdf"
