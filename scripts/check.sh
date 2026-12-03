#!/bin/sh
# Project checks for the Glacier Bank training replica.
# Portable POSIX sh (works on macOS and Linux). Run via `make check`.
#
# These checks are not cosmetic: they enforce the safety properties that keep
# this public page from being an actual phishing kit.

set -eu

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

fail=0
note() { printf '  %s\n' "$1"; }
err()  { printf 'FAIL: %s\n' "$1"; fail=1; }
ok()   { printf 'ok:   %s\n' "$1"; }

html_files=$(find . -name '*.html' -not -path './.git/*')

if [ -z "$html_files" ]; then
  err "no HTML files found"
fi

for f in $html_files; do
  # 1. Every page must carry the training banner so it can never pass as real.
  if grep -q "CYBERSECURITY TRAINING DEMO" "$f"; then
    ok "$f has training banner"
  else
    err "$f is missing the 'CYBERSECURITY TRAINING DEMO' banner"
  fi

  # 2. Every page must be noindex so search engines do not surface it.
  if grep -qi 'name="robots"' "$f" && grep -qi 'noindex' "$f"; then
    ok "$f has noindex robots meta"
  else
    err "$f is missing a <meta name=\"robots\" ... noindex> tag"
  fi

  # 3. No form may post to an external/real destination. A form action that
  #    points at http(s) means credentials could actually be exfiltrated.
  if grep -Eiq 'action[[:space:]]*=[[:space:]]*"[^"]*https?:' "$f"; then
    err "$f has a form action pointing at an external URL"
  else
    ok "$f has no external form action"
  fi
done

# 4. The JavaScript must not transmit anything off the page. Flag common
#    exfiltration primitives so a future edit cannot quietly add one.
for js in $(find . -name '*.js' -not -path './.git/*'); do
  if grep -Eq 'fetch\(|XMLHttpRequest|navigator\.sendBeacon|new WebSocket|\.submit\(\)' "$js"; then
    err "$js contains a network/exfiltration call (fetch/XHR/sendBeacon/WebSocket/.submit)"
  else
    ok "$js has no network/exfiltration calls"
  fi
done

echo
if [ "$fail" -ne 0 ]; then
  echo "checks FAILED"
  exit 1
fi
echo "all checks passed"
