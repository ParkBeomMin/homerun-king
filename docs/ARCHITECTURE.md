# 구조

## 파일과 역할
- `index.html`: 화면 뼈대, CSS, GA 초기화. 스크립트 순서 i18n.js → app.js → core.js → game.js, 각 파일에 `?v=0.19` 같은 버전 쿼리(배포 때 같이 올린다).
- `core.js` (약 690줄): 순수 로직. `window.HR` 로 노출. 방망이 6등급(일반, 고급, 희귀, 영웅, 전설, 신화)과 특성(파워, 컨택, 행운), 강화와 파괴, 구장 단계, 코인 배율, 은퇴(명예) 보너스, 출석, 미션, 업적, 더비 점수, ISO 주차 키(`weekKey`), 광고 하루 횟수(`AD_LIMIT`), 더비 도전권(`DERBY_FREE` 3, `DERBY_AD` 1). node 시뮬에서도 돌릴 수 있게 DOM 을 쓰지 않는다.
- `game.js` (약 2,400줄): IIFE 하나. 섹션 주석 `// ---------- 이름 ----------` 으로 나뉜다. 저장, 사운드, 음성, 방망이 SVG, 필드, 홈런 더비 전용 화면, 1인칭 투영과 그리기, 옆 시점(타구 비행), HUD, 패널(탭), 앱 황금 공, 모달, 기록 공유 카드(QR), 기기 이전 코드, 랭킹, 이벤트 코드, 단계 튜토리얼, 배경음악(WebAudio 합성), PWA, 루프, 시작.
- `app.js`: 웹 AdSense 하단 배너(parkbeommin.github.io 에서만), 앱 전용 Capacitor 플러그인(AdMob 보상형, 배너, 인앱 업데이트, 뒤로 가기). `APPX` 객체로 game.js 에 기능을 넘긴다.
- `i18n.js`: D 배열(한국어 원문 기준 매칭). 2칸 항목 [한, 영] 의 일본어는 JA 배열에서 2칸 항목만 세는 카운터로 짝짓는다. 3칸 항목 [한, 영, 일] 은 위치와 상관없다. 새 문구는 항상 3칸.
- `sw.js`: 캐시 이름 `hrk-v0.8.6`. assets(.json 제외)는 캐시 우선, 나머지는 네트워크 우선.

## 저장
- localStorage `hrk_save_v1` 에 상태 JSON 전체. 초기 상태는 core.js `newState()`.
- 주요 필드: coins, gems, tickets, stats, bats[], equip, stadium, honor, retires, att(출석), daily(미션), ach(업적), dex(도감), codes(사용한 코드), devId(기기 ID, 랭킹 문서 키), nick, ad(광고 하루 횟수), dt(더비 도전권), derbyBest, derbyBestT, weekRew, champ.
- 오프라인 보상: lastSave 기준. 앱 보상형 광고로 2배.

## 서버 (Firebase 프로젝트 howlexample01-85afa, REST 직접 호출, SDK 없음)
- 랭킹: `hrk_rank/{ISO 주차}/scores/{devId}` PATCH. 규칙상 이번 주 더 높은 기록이 있으면 403 (= 'lower'). 조회는 `hrk_rank/{주차}:runQuery` score 내림차순.
- 더비 방식: ISO 주차 짝수 = 10구(classic), 홀수 = 60초(time). 같은 주는 한 방식만이라 컬렉션을 나누지 않는다.
- 주간 보상: 타이틀 탭 때 지난주 상위 300 조회 후 1회 정산(`st.weekRew`).
- 기기 이전: `hrk_transfers/{8자리 코드}`, 24시간 만료, 불러오면 삭제. 규칙은 개별 get, create 만 허용(목록 조회 막음).
- 같은 Firebase 프로젝트에 옛 데이터(2023년 급식 투표 등)와 다른 안드로이드 앱이 있다. 건드리지 않는다. 규칙은 홈런왕 경로만 추가했다.

## 앱 빌드 차이
- `app/tools/sync-web.sh` 가 web 파일을 `app/www` 로 복사하고 `<head>` 맨 앞에 `window.HRK_APP=true`, 광고 단위, `HRK_AD_TEST`, `HRK_BETA`, `HRK_BUILD` 를 넣는다. manifest 링크는 뺀다.
- 웹에서는 보상형 광고 진입점이 모두 숨겨진다(`APPX.adOn`). 베타 보상은 앱 + HRK_BETA 빌드에서만.
- GA 이벤트에는 `app_platform`(web/android), config 에 `app_build`(web/debug/release).

## 이벤트 코드
- `assets/codes.json`: `{ id, h, start, end, gems }`. h = SHA-256("hrk:" + 대문자 코드). 기기당 id 1회, 한국 날짜 기준 시작과 끝 포함.

## 음성
- `assets/voice/*.mp3` 10개(strike, ball, strikeout, walk, hr1~3, outhr, sphr, nice). 파일이 있으면 재생. 제작은 tools/voice/README.md.
