#!/bin/bash
# Bumps the project to a new version in one go: VERSION, config.js, a CHANGELOG.md entry, and the number appended
# to each file address in the pages (style.css?v=0.14.0). That number forces the tablet to fetch the new files:
# without it, the Fully Kiosk screensaver kept an old copy in memory. Then rebuilds the bundles.
# Usage: bin/version.sh 0.14.0 "what changes, in one sentence"
set -e
cd "$(dirname "$0")/.."
n="${1:-}"; note="${2:-}"
if [ -z "$n" ] || [ -z "$note" ]; then echo "usage: bin/version.sh 0.14.0 \"what changes\""; exit 1; fi
a=$(head -1 VERSION | tr -d '[:space:]')
echo "$n" > VERSION
sed -i "s/version: '$a'/version: '$n'/" public/config.js
sed -i -E "s/(href|src)=\"([a-z-]+\.(css|js))(\?v=[0-9.]+)?\"/\1=\"\2?v=$n\"/g" public/index.html public/veille.html
# New entries go right under the marker line, newest first.
sed -i "/^<!-- new entries below -->$/a - $(date +%Y-%m-%d): $n. $note" CHANGELOG.md
bash bin/bundle.sh
grep -q "version: '$n'" public/config.js || { echo "FAIL: config.js did not take version $n"; exit 1; }
grep -q "style.css?v=$n" public/index.html && grep -q "style.css?v=$n" public/veille.html || { echo "FAIL: the pages did not take number $n"; exit 1; }
echo "Version $a -> $n"
