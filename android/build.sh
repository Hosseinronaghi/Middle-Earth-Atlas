#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
: "${SDK_JAR:?Android platform 35 android.jar}" "${TOOLS:?Android build-tools directory}" "${KEYSTORE:?Signing keystore}" "${KEYPASS:?Signing password}"
dest="${OUT:-$PWD/atlas.apk}"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir "$tmp/classes"
env -u KEYPASS -u KEYSTORE npm ci --no-audit --no-fund --ignore-scripts
env -u KEYPASS -u KEYSTORE node prepare417.cjs "$tmp/assets"
"$TOOLS/aapt2" compile --dir res -o "$tmp/res.zip"
"$TOOLS/aapt2" link -I "$SDK_JAR" --manifest AndroidManifest.xml -A "$tmp/assets" -o "$tmp/unpacked.apk" "$tmp/res.zip"
if [ -n "${ECJ:-}" ]; then
 java -jar "$ECJ" -proc:none -1.8 -nowarn -bootclasspath "$SDK_JAR:$TOOLS/core-lambda-stubs.jar" -d "$tmp/classes" AtlasActivity.java CardProvider.java
else
 javac -source 8 -target 8 -bootclasspath "$SDK_JAR:$TOOLS/core-lambda-stubs.jar" -d "$tmp/classes" AtlasActivity.java CardProvider.java
fi
"$TOOLS/d8" --lib "$SDK_JAR" --min-api 26 --output "$tmp" $(find "$tmp/classes" -name '*.class')
(cd "$tmp"; zip -q unpacked.apk classes.dex)
"$TOOLS/zipalign" -f 4 "$tmp/unpacked.apk" "$tmp/aligned.apk"
"$TOOLS/apksigner" sign --ks "$KEYSTORE" --ks-pass env:KEYPASS --out "$dest" "$tmp/aligned.apk"
"$TOOLS/apksigner" verify --verbose --print-certs "$dest"
"$TOOLS/zipalign" -c 4 "$dest"
"$TOOLS/aapt" dump badging "$dest" | head -n 12 || true
