#!/bin/bash
# Checks the live site right after a deployment. Ends with "Live site OK." and exits non-zero at the first failure.
# The site address is not stored in the repository: set KIOSK_URL (for example http://192.168.1.20:8090),
# or put KIOSK_URL=... in bin/local.env (ignored by git).
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
ok() { printf '  ok    %s\n' "$*"; }
ko() { printf '  FAIL  %s\n' "$*" >&2; exit 1; }
# shellcheck disable=SC1091
[ -f bin/local.env ] && . bin/local.env
BASE=${KIOSK_URL:-}
[ -n "$BASE" ] || ko "KIOSK_URL is not set (environment or bin/local.env)"

for f in / /veille.html /style.css /bundle-home.js /bundle-screensaver.js /config.js /local.js /fonts/outfit-latin-400-normal.woff2 /fonts/fraunces-latin-300-normal.woff2; do
    c=$(curl -s -m 15 -o /dev/null -w '%{http_code}' "$BASE$f")
    [ "$c" = 200 ] || ko "$f answers $c"
done
ok "home page, screensaver, their files, local.js and the fonts answer 200"
v=$(head -1 VERSION | tr -d '[:space:]')
# Read the whole file before grep -q: otherwise grep stops early, curl gets SIGPIPE and pipefail reports a false failure.
cfg=$(curl -s -m 15 "$BASE/config.js"); grep -q "version: '$v'" <<<"$cfg" || ko "config.js does not announce version $v"
ok "version $v is live"
c=$(curl -s -m 15 -D - -o /dev/null "$BASE/bundle-home.js?v=$v" | grep -i '^Cache-Control')
printf '%s' "$c" | grep -q 'immutable' || ko "bundle-home.js has no long cache lifetime (Cache-Control: $c)"
ok "static files are cached by the browser"
h=$(curl -s -m 15 -D - -o /dev/null "$BASE/")
printf '%s' "$h" | grep -qi '^X-Content-Type-Options: nosniff' || ko "X-Content-Type-Options header missing"
printf '%s' "$h" | grep -qi '^Content-Security-Policy:' || ko "Content-Security-Policy header missing on the page"
printf '%s' "$h" | grep -qi '^Strict-Transport-Security' && ko "HSTS sent on a plain HTTP local site"
ok "security headers of the local site"
c=$(curl -s -m 15 -o /dev/null -w '%{http_code}' "$BASE/.gitignore")
[ "$c" = 404 ] || [ "$c" = 403 ] || ko "/.gitignore answers $c instead of 403 or 404"
ok "nothing outside public/ is served"
echo "Live site OK."
