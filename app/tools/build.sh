#!/bin/bash
# 사용: tools/build.sh debug  → $HRK_OUT(기본 레포/dist)/homerun-king-debug.apk (샘플 광고, 테스트 모드)
#       tools/build.sh release → $HRK_OUT/homerun-king-release.aab (실제 광고 단위, 업로드 키 서명)
# 릴리스 전에 android/app/build.gradle 의 versionCode 를 1 올리고 versionName 을 게임 버전에 맞춘다.
set -e
MODE=${1:-debug}
P=$(cd "$(dirname "$0")/.." && pwd); O=${HRK_OUT:-$P/../dist}
# JDK 21, Android SDK 경로. 원래 맥에서는 /Users/bmpark/.aside/u/0/tools/env.sh. 다른 기기는 HRK_ENV 로 지정하거나 JAVA_HOME/ANDROID_HOME 을 미리 설정
ENVF=${HRK_ENV:-/Users/bmpark/.aside/u/0/tools/env.sh}; [ -f "$ENVF" ] && source "$ENVF"; mkdir -p "$O"
cd "$P" && bash tools/sync-web.sh "$MODE" && npx cap sync android >/dev/null  # 새로 받은 사본은 cordova 플러그인 폴더가 없어 copy가 아니라 sync
cd android
if [ "$MODE" = release ]; then ./gradlew bundleRelease --no-daemon -q; cp app/build/outputs/bundle/release/app-release.aab "$O/homerun-king-release.aab";
else ./gradlew assembleDebug --no-daemon -q; cp app/build/outputs/apk/debug/app-debug.apk "$O/homerun-king-debug.apk"; fi
ls -la "$O"
