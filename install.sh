#!/bin/sh
# Installerer eller oppdaterer Frase på Mac:
#   curl -fsSL https://raw.githubusercontent.com/BTho008/frase/main/install.sh | sh
set -eu
REPO="BTho008/frase"
[ "$(uname -s)" = "Darwin" ] || { echo "Dette skriptet er for Mac. På Windows: se README."; exit 1; }
TMP=$(mktemp -d)
MNT="$TMP/dmg"
rydd() { hdiutil detach "$MNT" -quiet >/dev/null 2>&1 || true; rm -rf "$TMP"; }
trap rydd EXIT INT TERM

if [ -n "${FRASE_FIL:-}" ]; then
  cp "$FRASE_FIL" "$TMP/Frase-Mac.dmg"          # brukes av den automatiske testen
else
  BASE="https://github.com/$REPO/releases/latest/download"
  echo "Laster ned Frase (ca. 230 MB) …"
  curl -fL --progress-bar -o "$TMP/Frase-Mac.dmg" "$BASE/Frase-Mac.dmg"
  curl -fsSL -o "$TMP/SHA256SUMS.txt" "$BASE/SHA256SUMS.txt"
  FASIT=$(awk '$2 == "Frase-Mac.dmg" { print $1 }' "$TMP/SHA256SUMS.txt")
  FIKK=$(shasum -a 256 "$TMP/Frase-Mac.dmg" | awk '{ print $1 }')
  [ -n "$FASIT" ] && [ "$FASIT" = "$FIKK" ] || { echo "Nedlastingen ble skadet (feil sjekksum). Prøv igjen."; exit 1; }
fi

MAAL="/Applications"
[ -w "$MAAL" ] || { MAAL="$HOME/Applications"; mkdir -p "$MAAL"; }
APP="$MAAL/Frase.app"
if [ -e "$APP" ]; then
  ID=$(defaults read "$APP/Contents/Info" CFBundleIdentifier 2>/dev/null || true)
  [ "$ID" = "no.frase.ordbok" ] || { echo "Det ligger allerede et annet program på $APP. Flytt det først."; exit 1; }
  osascript -e 'if application id "no.frase.ordbok" is running then tell application id "no.frase.ordbok" to quit' >/dev/null 2>&1 || true
  sleep 1
fi
echo "Installerer i $MAAL …"
mkdir -p "$MNT"
hdiutil attach "$TMP/Frase-Mac.dmg" -nobrowse -readonly -quiet -mountpoint "$MNT"
codesign --verify --deep --strict "$MNT/Frase.app"
ditto "$MNT/Frase.app" "$APP.ny"
rm -rf "$APP"
mv "$APP.ny" "$APP"
echo "Ferdig! Frase ligger i $MAAL."
[ -n "${FRASE_FIL:-}" ] || open "$APP"
