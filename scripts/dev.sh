#!/bin/sh

set -eu

port_in_use() {
  if command -v ss >/dev/null 2>&1; then
    ss -ltn | grep -q ':3000 '
    return $?
  fi

  if command -v lsof >/dev/null 2>&1; then
    lsof -iTCP:3000 -sTCP:LISTEN >/dev/null 2>&1
    return $?
  fi

  return 1
}

backend_pid=''

if port_in_use; then
  printf '%s\n' '[dev] Port 3000 is already in use. Reusing the existing backend.'
else
  npm run dev:backend &
  backend_pid=$!
fi

unset ELECTRON_RUN_AS_NODE

cleanup() {
  if [ -n "$backend_pid" ]; then
    kill "$backend_pid" 2>/dev/null || true
  fi
}

trap cleanup EXIT INT TERM

electron-vite dev
