# AGENTS.md: 홈런왕 키우기 (homerun-king)

세로형 방치형 야구 웹게임. 방망이를 사고, 강화하고, 바꿔 끼우며 홈런을 친다. 바닐라 JS, 빌드 도구 없음. 안드로이드 앱은 같은 웹을 Capacitor로 감싼다.

이 문서를 먼저 읽고, 작업 종류에 맞는 docs/ 문서를 이어서 읽는다.

## 기본 정보 (2026-12-03 기준)
- 현재 버전: 웹 `v0.19 베타` (game.js `VERSION`), 앱 versionCode 23 / versionName 0.19
- 라이브: https://parkbeommin.github.io/homerun-king/ (GitHub Pages, public 레포 ParkBeomMin/homerun-king 의 main 루트)
- 이 public 레포가 원본이다. 루트가 배포되는 웹 게임(GitHub Pages)이고, 개발용 문서와 원본(docs/, app/, tools/, store/, promo/)도 함께 들어 있다.
- 로컬 작업 사본: `/Users/bmpark/.aside/u/0/repos/homerun-king` (세션 폴더 artifacts/homerun-king 와 projects/homerun-king-app 은 예전 작업 위치)
- 안드로이드 패키지: `io.github.parkbeommin.homerunking` (Play 비공개 테스트 Alpha)
- GA4: 속성 "홈런왕 키우기" (565185424), 측정 ID G-MD8F2RFFG0
- Firebase: 프로젝트 ID `howlexample01-85afa` (표시 이름 HomerunKing). Firestore REST만 사용

## 폴더 지도
| 경로 | 내용 |
|-|-|
| 루트 (index.html, *.js, assets/, sw.js, privacy.html) | 배포되는 게임. 루트의 `app.js` 는 웹 파일이고 `app/` 폴더(Capacitor)와 별개다 |
| core.js | 순수 로직(방망이, 강화, 구장, 경제, 광고 횟수). 브라우저와 node 공용, `window.HR` |
| game.js | 화면, 입력, 그리기, 모드(더비, 보스), 저장, 랭킹, 코드, 튜토리얼, 루프 |
| app.js | 웹 하단 배너(AdSense), 앱 전용 AdMob 보상형과 배너, 인앱 업데이트, 뒤로 가기 |
| i18n.js | 한국어 원문 D 배열과 영어, 일본어(JA) 번역 |
| assets/ | bats, bg, sprites(+sprites.json), ui, voice(mp3), codes.json |
| sw.js | 서비스워커. 코드는 네트워크 우선, assets 그림은 캐시 우선 |
| app/ | Capacitor 8.6 안드로이드 프로젝트 (node_modules, 빌드 결과, 키 제외) |
| app/tools/ | build.sh(debug/release), sync-web.sh(web → www 복사 + 앱 플래그 주입) |
| tools/voice/ | 심판, 캐스터 음성 제작 스크립트와 원본 wav |
| store/ | Play 스토어 그래픽과 store_listing.md |
| promo/ | note 글 자료, 일본어 홍보 캡처 |
| docs/ | 아래 문서 목록 |

## 로컬 실행
- 레포 루트에서 `python3 -m http.server 8000` 후 http://localhost:8000/ (폰 너비로 확인).
- 쿼리: `?noads=1` 광고 끔, `?adpreview=1` 로컬에서 배너 자리만 표시, `?lang=ja|en` 언어 강제.
- GA는 hostname 이 parkbeommin.github.io 이거나 앱(HRK_APP)일 때만 켜진다.

## 버전 올리는 법
1. game.js `VERSION = 'vX.Y 베타'`
2. 앱도 내면 app/android/app/build.gradle versionCode +1, versionName 맞춤
3. docs/CHANGELOG.md 에 한 줄, 앱이면 docs/APP_RELEASE.md 에 기록
4. index.html 의 스크립트 `?v=` 쿼리를 새 버전으로 바꾼다
4-1. `node tools/lang-pages.js` 로 `/ja/`, `/en/` 페이지를 다시 만든다 (index.html 을 고칠 때마다)
5. sw.js `CACHE` 이름은 그림 캐시를 비워야 할 때만 바꾼다 (현재 hrk-v0.8.6)

## 반드시 지킬 규칙
- 사용자가 "~하면 어때?", "되어 있지?"처럼 물으면 답과 제안만 한다. 라이브 배포, Play 제출은 분명한 승인 뒤에만.
- 기능 승인과 Play 검토 제출 승인은 별개다. 제출은 따로 확인한다.
- 배포 후 라이브 파일을 캐시 우회 쿼리로 다시 읽어 VERSION 문자열과 새 함수가 들어갔는지 확인한다.
- 버그 제보는 보통 삼성 브라우저 폰 캡처다. 고쳤다고 말하기 전에 같은 화면을 폰 너비(약 360~430px)에서 확인한다.
- 테스트가 라이브 Firestore(hrk_rank, hrk_transfers)에 쓰지 않게 한다. window.fetch 를 가로채 가짜 응답을 주고, localStorage setItem 을 막은 임시 복사본으로 확인한다.
- 새 번역 문구는 i18n.js D 배열에 항상 3칸(한, 영, 일)으로 넣는다. 2칸 항목을 앞에 끼우면 일본어가 밀린다(v0.18.3 사고).
- 닉네임 같은 사용자 입력은 `data-notr` 로 번역에서 뺀다.
- AdMob 배너 margin 에 safe-area 를 더하지 않는다(플러그인이 이미 더함). #adbar 높이 = 50px + 내비게이션 바 여백.
- 웹 앱 유도 문구에 "광고 보고" 같은 말을 넣지 않는다. 보상형 광고는 앱에서만 보인다.
- 디버그 빌드는 구글 샘플 광고 ID만 쓴다. 실제 광고 단위를 직접 누르지 않는다.
- 이벤트 코드 원문은 레포에 넣지 않는다. codes.json 에는 해시만.
- 큰 에셋을 GitHub 웹 업로드로 올릴 때는 폴더별로 나눠 올린다(한 번에 수십 장은 시간 초과). 반영은 api.github.com/repos/ParkBeomMin/homerun-king/commits 로 확인.
- 서명 키, keystore.properties, 토큰은 절대 커밋하지 않는다. 비밀값은 Doppler `homerun-king/prd`에 있다 (docs/SECRETS.md). 빌드 전 `doppler run -p homerun-king -c prd -- bash app/tools/secrets-pull.sh`.
- 화면에 보이는 문구에 em dash 를 쓰지 않는다.

## 문서
- docs/ARCHITECTURE.md: 코드 구조, 저장, 서버, 광고 흐름
- docs/DEPLOY.md: 웹 배포 절차
- docs/APP_RELEASE.md: 앱 빌드, AdMob, Play Console 기록 (버전별)
- docs/DECISIONS.md: 사용자가 정한 것들과 이유
- docs/CHANGELOG.md: 버전 요약
- docs/SECRETS.md: Doppler 비밀값 사용법
- 운영 문서(홍보, 테스터, 지표, 코드 운영): 옵시디언 `범민/Projects/homerun-king/운영/` (레포 밖, 사람용)
- docs/OPEN_ISSUES.md: 남은 일과 확인 안 된 것

## 비밀값
- 키와 비밀값은 Doppler 프로젝트 `homerun-king` (config `prd`). 사용법과 규칙은 `docs/SECRETS.md`.
