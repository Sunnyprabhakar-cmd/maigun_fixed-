#!/usr/bin/env bash
set -euo pipefail

if [[ "${OSTYPE:-}" != darwin* ]]; then
  echo "Run this on macOS. It uses sips and iconutil." >&2
  exit 1
fi

if [[ ! -f "build/icon.png" ]]; then
  echo "Missing build/icon.png. Add a 1024x1024 PNG first, then rerun this script." >&2
  exit 1
fi

ICONSET_DIR="build/icon.iconset"
rm -rf "$ICONSET_DIR"
mkdir -p "$ICONSET_DIR"

sips -z 16 16     build/icon.png --out "$ICONSET_DIR/icon_16x16.png" >/dev/null
sips -z 32 32     build/icon.png --out "$ICONSET_DIR/icon_16x16@2x.png" >/dev/null
sips -z 32 32     build/icon.png --out "$ICONSET_DIR/icon_32x32.png" >/dev/null
sips -z 64 64     build/icon.png --out "$ICONSET_DIR/icon_32x32@2x.png" >/dev/null
sips -z 128 128   build/icon.png --out "$ICONSET_DIR/icon_128x128.png" >/dev/null
sips -z 256 256   build/icon.png --out "$ICONSET_DIR/icon_128x128@2x.png" >/dev/null
sips -z 256 256   build/icon.png --out "$ICONSET_DIR/icon_256x256.png" >/dev/null
sips -z 512 512   build/icon.png --out "$ICONSET_DIR/icon_256x256@2x.png" >/dev/null
sips -z 512 512   build/icon.png --out "$ICONSET_DIR/icon_512x512.png" >/dev/null
sips -z 1024 1024 build/icon.png --out "$ICONSET_DIR/icon_512x512@2x.png" >/dev/null

iconutil -c icns "$ICONSET_DIR" -o build/icon.icns
echo "Created build/icon.icns"
