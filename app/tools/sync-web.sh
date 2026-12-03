#!/bin/bash
# 웹게임을 앱용 www 로 복사한다. 사용: tools/sync-web.sh debug|release
# debug: 구글 샘플 보상형 광고 + 테스트 모드 / release: 실제 광고 단위
set -e
MODE=${1:-debug}
P=$(cd "$(dirname "$0")/.." && pwd)
SRC=${HRK_WEB_SRC:-$P/..}  # 레포 루트(웹 파일)가 기본. 아래 목록의 파일만 복사한다
W=$P/www
rm -rf "$W"; mkdir -p "$W"
cp "$SRC"/index.html "$SRC"/privacy.html "$SRC"/app.js "$SRC"/core.js "$SRC"/game.js "$SRC"/i18n.js "$W/"
cp -R "$SRC/assets" "$W/assets"
cp "$P/node_modules/@capacitor/core/dist/capacitor.js" "$W/capacitor.js"
BETA=${HRK_BETA:-true}  # 비공개 테스트 기간 빌드는 true. 정식 출시 빌드는 HRK_BETA=false tools/build.sh release
if [ "$MODE" = release ]; then UNIT='ca-app-pub-7426857657290789/4130344828'; BUNIT='ca-app-pub-7426857657290789/7988401619'; TEST=false; else UNIT='ca-app-pub-3940256099942544/5224354917'; BUNIT='ca-app-pub-3940256099942544/6300978111'; TEST=true; fi
INJ="<script>window.HRK_APP=true;window.HRK_AD_UNIT='$UNIT';window.HRK_AD_BANNER='$BUNIT';window.HRK_AD_TEST=$TEST;window.HRK_BETA=$BETA;window.HRK_BUILD='$MODE';</script><script src=\"capacitor.js\"></script>"
python3 - "$W/index.html" "$INJ" <<'PY'
import sys, re
p, inj = sys.argv[1], sys.argv[2]
s = open(p).read()
i = s.index('<head>') + len('<head>')  # GA 초기화보다 먼저 앱 플래그가 있어야 해서 head 맨 앞
s = s[:i] + '\n' + inj + s[i:]
s = re.sub(r'<link rel="manifest"[^>]*>', '', s)
open(p, 'w').write(s)
PY
grep -c "HRK_APP=true" "$W/index.html" >/dev/null && echo "www synced ($MODE): $(du -sh "$W" | cut -f1)"
