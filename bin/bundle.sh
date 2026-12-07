#!/bin/bash
# Concatenates the JavaScript files of each page into a single file: the tablet makes one request instead of ten.
# Always edit the source files (public/*.js), never the bundles: they are rebuilt here.
#   public/bundle-home.js        : loaded by index.html
#   public/bundle-screensaver.js : loaded by veille.html (the Fully Kiosk screensaver page)
# Usage: bash bin/bundle.sh            rebuild the bundles
#        bash bin/bundle.sh --check    fail if a bundle is out of date (run by bin/test.sh)
set -euo pipefail
cd "$(dirname "$0")/../public"
HOME_FILES=(config.js pages.js ha.js scene.js scenery.js common.js plan-svg.js plan-lights.js plan-heating.js page.js home.js voice.js)
SCREENSAVER_FILES=(config.js ha.js scene.js scenery.js common.js screensaver.js)
build() {
    local f
    printf '// Bundle built by bin/bundle.sh: do not edit here, edit the source files.\n'
    for f in "$@"; do printf '\n// ===== %s =====\n' "$f"; cat "$f"; printf '\n'; done
}
if [ "${1:-}" = "--check" ]; then
    cmp -s <(build "${HOME_FILES[@]}") bundle-home.js || { echo "bundle-home.js is out of date: run bin/bundle.sh"; exit 1; }
    cmp -s <(build "${SCREENSAVER_FILES[@]}") bundle-screensaver.js || { echo "bundle-screensaver.js is out of date: run bin/bundle.sh"; exit 1; }
    exit 0
fi
build "${HOME_FILES[@]}" > bundle-home.js
build "${SCREENSAVER_FILES[@]}" > bundle-screensaver.js
