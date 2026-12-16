#!/usr/bin/env bash
# Doppler에서 서명 키(와 google-services.json)를 받아 app/keys/ 에 만든다.
# 사용(레포 루트에서): doppler run -p <프로젝트> -c prd -- bash app/tools/secrets-pull.sh
# 빌드가 끝나면: bash app/tools/secrets-clean.sh
set -euo pipefail
cd "$(dirname "$0")/.."
: "${ANDROID_KEYSTORE_B64:?Doppler 값이 없다. doppler run -p <프로젝트> -c prd -- 로 실행할 것}"
: "${ANDROID_STORE_PASSWORD:?}" "${ANDROID_KEY_ALIAS:?}" "${ANDROID_KEY_PASSWORD:?}"
umask 077
mkdir -p keys
printf '%s' "$ANDROID_KEYSTORE_B64" | base64 --decode > keys/upload.jks
{
  echo "storeFile=upload.jks"
  echo "storePassword=$ANDROID_STORE_PASSWORD"
  echo "keyAlias=$ANDROID_KEY_ALIAS"
  echo "keyPassword=$ANDROID_KEY_PASSWORD"
} > keys/keystore.properties
if [ -n "${GOOGLE_SERVICES_JSON:-}" ]; then
  printf '%s' "$GOOGLE_SERVICES_JSON" > android/app/google-services.json
  echo "google-services.json 작성"
fi
echo "app/keys/ 준비 완료 (upload.jks, keystore.properties). 커밋 금지."
