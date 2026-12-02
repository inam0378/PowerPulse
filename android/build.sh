#!/bin/bash
# Builds DoodhPulse.apk without Gradle: aapt2 -> javac -> d8 -> zipalign -> apksigner.
set -euo pipefail
cd "$(dirname "$0")"
SDK=/opt/android/sdk; BT=$SDK/build-tools/35.0.0; JAR=$SDK/platforms/android-34/android.jar
WEB="$(cd ../public/doodhpulse && pwd)"
KS=${KS:?set KS to the path of doodhpulse-release.jks}
rm -rf build && mkdir -p build/res build/gen build/classes build/apk assets/www
rm -rf assets/www/* && cp "$WEB"/app.html "$WEB"/dp.js "$WEB"/nacl.min.js "$WEB"/manifest.webmanifest "$WEB"/icon-*.png "$WEB"/apple-touch-icon.png assets/www/
$BT/aapt2 compile --dir res -o build/res/res.zip
$BT/aapt2 link -I "$JAR" --manifest AndroidManifest.xml -A assets -o build/apk/base.apk --java build/gen build/res/res.zip
javac --release 8 -encoding UTF-8 -classpath "$JAR" -d build/classes $(find src build/gen -name '*.java') 2>&1 | grep -v "bootstrap class path\|^warning\|^1 warning" || true
(cd build/classes && jar cf ../classes.jar .)
$BT/d8 --min-api 24 --lib "$JAR" --output build/apk build/classes.jar
(cd build/apk && zip -qj base.apk classes.dex)
$BT/zipalign -f -p 4 build/apk/base.apk build/DoodhPulse-aligned.apk
$BT/apksigner sign --ks "$KS" --ks-pass env:KS_PASS --key-pass env:KS_PASS --out build/DoodhPulse.apk build/DoodhPulse-aligned.apk
$BT/apksigner verify --print-certs build/DoodhPulse.apk | head -3
ls -la build/DoodhPulse.apk
