#!/bin/zsh
cd -- "$(dirname -- "$0")"
if /usr/bin/curl --silent --fail http://127.0.0.1:8000/data/site.json >/dev/null; then
  open http://127.0.0.1:8000
else
  (sleep 1; open http://127.0.0.1:8000) &
  printf 'Beskabean: buka http://127.0.0.1:8000 — Ctrl+C untuk berhenti.\n'
  python3 -m http.server 8000 --bind 127.0.0.1
fi
