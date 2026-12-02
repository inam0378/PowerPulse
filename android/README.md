# DoodhPulse Android app (APK)

A thin native WebView shell around `public/doodhpulse`. The web files are copied into the APK at build time and served from `https://appassets.androidplatform.net`, so the app runs fully offline and keeps data in the app's own storage. A small `DPNative` bridge handles WhatsApp links, sharing backup files and printing receipts.

Build (needs Android SDK at /opt/android/sdk with platform 34 and build-tools 35):

    KS=/path/to/doodhpulse-release.jks KS_PASS=... ./build.sh   # -> build/DoodhPulse.apk

Bump `versionCode` in AndroidManifest.xml for every release. Always sign with the same keystore, or installed apps cannot update.
