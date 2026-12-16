#!/usr/bin/env bash
# secrets-pull.sh 로 만든 비밀 파일을 지운다.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -f keys/upload.jks keys/keystore.properties
echo "app/keys/ 비움"
