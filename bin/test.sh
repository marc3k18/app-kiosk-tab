#!/bin/bash
# Offline checks of the code, run before every commit (and by CI). Includes a browser smoke test when Chromium is installed.
# Rules: only test the files of this repository; never call the live site; exit non-zero at the first failure.
# Pitfall: node --check rejects module syntax (import, export) in a .js file. Write classic scripts, or name modules .mjs.
# Usage: bash bin/test.sh   (ends with "All tests passed.")
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
ok() { printf '  ok    %s\n' "$*"; }
ko() { printf '  FAIL  %s\n' "$*" >&2; exit 1; }

n=0
while IFS= read -r -d '' f; do
    node --check "$f" 2>/dev/null || ko "JavaScript syntax: $f"
    n=$((n + 1))
done < <(find . -path ./.git -prune -o -path ./node_modules -prune -o -name '*.js' -print0)
ok "node --check on $n files"
out=$(node tests/unit.js 2>&1) || ko "unit tests: $out"
ok "$(printf '%s\n' "$out" | tail -1)"
out=$(bash bin/bundle.sh --check 2>&1) || ko "$out"
ok "JavaScript bundles up to date"
# Smoke test in headless Chromium against a fake Home Assistant (skipped where there is no Chromium).
out=$(node tests/smoke.js 2>&1) || ko "$out"
ok "$(printf '%s\n' "$out" | tail -1)"
echo "All tests passed."
