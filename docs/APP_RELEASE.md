> 원본: /Users/bmpark/.aside/u/0/projects/homerun-king/APP_RELEASE.md (2026-12-03 복사). 버전별 작업 기록이다. 경로는 원래 맥 기준이다. 빌드 방법 요약은 맨 아래 '이 레포에서 빌드' 참고.

# 홈런왕 키우기 광고와 안드로이드 앱 (2026-11-21 시작)

## 웹 하단 배너 (v0.10)
- AdSense(club20608, pub-7426857657290789) 디스플레이 광고 단위 homerun-king-bottom, slot 6688013371. 320x50 고정 ins.
- app.js 의 banner(): parkbeommin.github.io 에서만 켜짐. ?noads=1 로 끔, ?adpreview=1 이면 로컬에서 자리 표시만.
- #adbar 는 #app 의 마지막(order 9), 타석 위/아래 배치와 상관없이 맨 아래. 간격 없음(사용자 "굳이 간격 두지말고 하단에 두자").
- 주의: adsbygoogle.js 를 불러오면 사이트 단위 자동 광고(전면 비네트, 앵커)도 이 페이지에 뜬다. 2026-11-21 라이브 확인 때 전면 광고가 타이틀 위에 떴다. 2026-11-21 사용자 결정: 자동 광고는 그대로 둔다("두자"). 제외 페이지에 넣지 않음.

## 앱 설치 안내 (웹)
- app.js 의 STORE_URL 이 비어 있으면 아무것도 안 보인다. 출시 후 플레이 스토어 주소를 넣으면 켜짐.
- 켜지면: 타이틀 아래 한 줄, 하루 1번 안내 창(30타 이상 친 사람), 구장 탭 기기 이전 위 카드. 광고 얘기는 넣지 않음(사용자 지시).
- 앱에서 처음 시작하면 한정 방망이 '앱 스타 배트'(sp_app, 영웅급, 파워+컨택) 지급. 도감 한정 4종.

## 앱 전용 보상형 광고 (웹에서는 안 보임)
- 오프라인 보상 2배, 상점: 고급 상자(하루 2), 젬 +20(하루 5), 보호권 +1(하루 3), 자동 타격 줄 '5분 코인 2배'(하루 3, st.boostUntil), 보스 패배 시 아웃 1개 더 이어하기(판마다 1번).
- 보상은 보상 이벤트 + 광고 닫힘 뒤에만. 광고가 없으면 보상 없이 안내하고 다시 불러옴(15초~2분 간격).
- 하루 횟수: core.js AD_LIMIT, st.ad = { d: 날짜, c: {종류: 횟수} }.

## AdMob
- 앱 '홈런왕 키우기' (Android, 스토어 미등록) 앱 ID ca-app-pub-7426857657290789~1480130752. 스토어 연결 전이라 게재 제한.
- 보상형 광고 단위 homerun-king-rewarded: ca-app-pub-7426857657290789/4130344828 (리워드 1 bonus).
- 디버그 빌드는 구글 샘플 보상형 ID(ca-app-pub-3940256099942544/5224354917) + 테스트 모드. 실제 단위를 직접 눌러보지 않는다.

## 빌드
- 프로젝트: /Users/bmpark/.aside/u/0/projects/homerun-king-app (Capacitor 8.6, admob 8.4.2, app·share·status-bar). appId io.github.parkbeommin.homerunking, 이름 '홈런왕 키우기', 세로 고정, minSdk 24, target 36.
- tools/build.sh debug | release. sync-web.sh 가 게임 폴더(세션 artifacts/homerun-king)의 index.html, app.js, core.js, game.js, i18n.js, assets 를 www 로 복사하고 HRK_APP/HRK_AD_UNIT/HRK_AD_TEST 를 넣는다.
- 업로드 키: 스핀 디펜스와 같은 키(SHA-256 64:B0:EA:...:E7:ED). 플레이는 앱마다 같은 업로드 키를 허용한다. 키는 Doppler (docs/SECRETS.md).
- 아이콘: assets/ui/icon-512.png, 적응형 전경 70% + 배경 #5BC4FC. 스플래시 #071629 + 아이콘.
- 2026-11-21 첫 빌드: versionCode 1 / versionName 0.10. debug APK 19,567,881 B, release AAB 14,228,905 B (jar verified). 결과물: sessions/2026-11-20_fGufMk09GWvAqQ71/artifacts/app/
- 실기기 확인, 플레이 콘솔 앱 등록, 개인정보처리방침 페이지는 아직.

## 2026-11-22 출시 준비
- Play Console 개발자 계정: 신원 확인 끝나 '앱 만들기' 가능(11/22 10시 확인). 스핀 디펜스 세션이 같은 계정에 스핀 디펜스 앱을 만드는 중. 계정 수준 설정(테스터 목록 등)은 서로 알리고 바꾼다.
- v0.12: 베타 테스터 보상(앱 + HRK_BETA=true 빌드에서만), 베타 개척자 배트(sp_beta), privacy.html(한·영·일), 설정에 개인정보처리방침 링크.
- sync-web.sh: privacy.html 복사, HRK_BETA 기본 true. 정식 출시 때 HRK_BETA=false.
- 빌드 versionCode 1 / 0.12: debug 19,675,613 B, release AAB 14,335,670 B (jar verified, HRK_BETA=true).
- 스토어 자료: 레포 store/ (icon-512, feature_1024x500, phone_1~6, store_listing.md)

## 2026-11-22 Play Console 등록 (사용자 "1번하고 2번 ㄱㄱ")
- 앱 생성: 홈런왕 키우기, 패키지 io.github.parkbeommin.homerunking, 기본 언어 ko-KR, 게임·무료, 카테고리 스포츠. 자동 보호 기본값(켜짐).
- 앱 콘텐츠 전부 완료: 개인정보처리방침 URL, 로그인 세부정보(제한 없음), 광고 있음, 광고 ID(애널리틱스·광고), 콘텐츠 등급 IARC(전체이용가, GRAC 전체이용가, PEGI 3), 타겟 13세 이상, 데이터 보안(대략적 위치·비정상 종료 로그·진단·앱 상호작용·기기 ID 수집+공유, 닉네임은 수집만, 전송 암호화, 계정 없음, 삭제 URL=privacy.html), 정부 아님, 금융 없음, 건강 없음, 판매자 상태 예.
- 스토어 설정: 연락처 이메일(개발자 계정), 웹사이트 parkbeommin.github.io/homerun-king/. 기본 스토어 등록정보(한국어 설명, 아이콘, 그래픽, 스크린샷 6장). AI 애셋 라벨 체크박스는 선택이 안 됐을 수 있음(확인 필요).
- 비공개 테스트 Alpha: 177개국, 테스터 = 스핀 디펜스와 같이 쓰는 공용 Google 그룹 (설정 변경 금지). 세부는 옵시디언 운영 문서.
- 버전: versionCode 2 / 0.12 (1은 portrait 필수 기능 경고로 삭제, 매니페스트에 screen.portrait required=false 추가). 11:0x 검토 제출(보통 7일 이내).
- 테스터 모집 글은 그룹 가입 링크와 테스트 참여 링크 안내가 필요했다 (운영 기록은 옵시디언).

## 2026-11-22 GA 앱 수집 (사용자 "응")
- 문제: index.html GA가 hostname==parkbeommin.github.io 일 때만 켜져서 앱(localhost)에서는 GA 꺼져 있었음.
- 수정 v0.12.1: HRK_APP이면 GA 켬. gtag set/config + 모든 track 이벤트에 app_platform(web/android), config에 app_build(web/debug/release). sync-web.sh는 앱 플래그를 <head> 맨 앞에 넣음(GA 초기화보다 먼저).
- GA 맞춤 측정기준 '플랫폼'(이벤트 범위, app_platform) 등록. 호스트 이름(localhost vs parkbeommin.github.io)으로도 구분 가능.
- 로컬 확인 때 앱 모드 game_start 1건(android, release)이 실제 GA에 들어갔음(테스트 흔적).
- 앱 versionCode 3 / 0.12.1 재빌드(debug·release, jar verified) → Alpha 새 버전으로 검토 제출(11:5x). versionCode 2는 11:28 이미 비공개 테스트에 게시됨.
- 테스트 참여 링크: Android https://play.google.com/store/apps/details?id=io.github.parkbeommin.homerunking , 웹 https://play.google.com/apps/testing/io.github.parkbeommin.homerunking (그룹 가입한 계정만)

## 2026-11-22 v0.13 홈런 더비 전용 화면 (사용자 "홈런더비 랭킹 하는거는 새로운 화면으로 이동해서 하면 좋겠는데")
- 구장 탭 '⚾ 홈런 더비 입장' → 대기실(#derbyLobby: 오늘 랭킹 도전 여부, 내 최고, 이번 주 순위, 주간 랭킹 목록, 랭킹 도전/연습 버튼).
- 경기 중 body.derby-on: 탭·패널·자동타격 줄 숨기고 필드 전체 화면, 아래 HUD(홈런 수, 남은 구, 최장, 10칸 결과 막대), 그만하기(랭킹 도전은 지금 기록으로 종료).
- 결과 창 → '더비 대기실로'/'한 번 더 연습', 랭킹 등록 후 대기실로 복귀.
- 더비 타구는 구장 진행·코인·젬에 반영 안 함(연습 무제한 파밍 방지). 보상은 랭킹 도전 끝 derbyReward만.
- 앱 versionCode 4 / 0.13 Alpha 검토 제출.

## 2026-11-22 v0.13.1 기본 닉네임 (사용자 "닉네임은 앱이니까 디폴트로 생성시키자")
- 처음 실행 때 st.nick 없으면 genNick(): 언어별 형용사+명사(6자 이내)+4자리 숫자 (예: 무적슬러거9271, SwiftBat1234, ゴールド打者1234). 대기실 '✏️ 바꾸기'로 변경(nickModal). 결과 창 입력칸에도 미리 채워짐.
- 닉네임은 번역하지 않음: i18n walk가 data-notr 요소를 건너뜀(영어·일본어 화면에서 한글 닉네임이 지워지던 문제).
- 앱 versionCode 5 / 0.13.1 빌드 완료(jar verified). Play에는 아직 안 올림: versionCode 4(0.13)가 검토 중이라 통과 후 올릴 것.

## 2026-11-22 v0.14 홈런 더비 도전권 (사용자 "도전권 괜찮다")
- core.js: DERBY_FREE 3(하루, 기기 날짜), DERBY_AD 1(앱 광고로 +1). st.dt={d,used,ad}. 랭킹 도전 시작 때 1장 사용(그만해도 환불 없음). 매 도전 끝에 derbyReward, 랭킹은 서버 규칙상 이번 주 최고 점수만 남음.
- 대기실: 도전권 N장, '🏆 랭킹 도전 (도전권 1장)', 앱 '📺 광고 보고 도전권 +1', '연습하기 (기록·보상 없음)'. 결과 창에 '한 번 더 도전 (남은 도전권 N장)'.
- 구장 탭 버튼 '⚾ 홈런 더비 입장 🎟N'. 이전 st.derby(하루 1번) 사용 안 함.
- 앱 versionCode 6 / 0.14 검토 제출(5는 건너뜀). versionCode 4(0.13)는 게시 완료.

## 2026-11-22 v0.14.1 보스 투구 동작 (사용자 "학교랑 사회인 보스전에서 투수 던지는 폼이 없는 듯")
- 원인: 보스 그림(boss_0~4)이 한 장짜리라 위아래로 흔들리기만 했음. 보스 5명 모두 해당.
- 이미지 생성(참조: 일반 투수 4동작 + 보스 그림)으로 보스별 4동작(세트, 다리 들기, 팔 뒤로, 릴리스) 생성 → assets/sprites/bossw_{spr}_{0..3}.webp(높이 360, 발 아래 정렬). 원본 시트 tmp/bossanim/gen_*.png.
- game.js: ART.bossW 로드, 1인칭 보스 그리기에서 일반 투수와 같은 프레임 타이밍. 옆 시점(타구 비행)은 기존 한 장 그대로.
- 앱 versionCode 7 / 0.14.1 검토 제출(6=0.14 게시 완료).

## 2026-11-22 v0.15 강화 보조 (사용자 "다 ㄱㄱㄱㄱ": 천장·광고 되돌리기·확률 부스트·무료 강화 전부)
- 강화 기운(웹·앱): 방망이별 b.p 실패 횟수. pityNeed = max(2, round(150/기본 성공률)) → 50%:3, 25%:6, 10%:15. 가득 차면 다음 강화 100%, 성공하면 0. 하락해도 게이지 유지(내려간 단계 기준 필요치로 비교).
- 앱 광고(AD_LIMIT): eundo 3/일(하락·보호권 사용·파괴 되돌리기, 파괴는 edestroy 1/일), eboost 2/일(10분 +10%p, st.enhBoostUntil), efree 3/일(코인 없이 1회).
- 되돌리기: 강화 전 방망이 스냅샷 복원(파괴면 다시 추가, 보호권 사용분 환원, 장착 복원). 게이지는 실패로 쳐서 유지.
- 앱 versionCode 8 / 0.15 Alpha 검토 제출(7=0.14.1 검토는 철회 후 8에 포함).

## 2026-11-23 v0.15.1 공유 카드 QR (사용자 "응 좋아")
- assets/ui/qr_share.png (segno, 버전 5, 오류 정정 M, 남색 #0b2140): https://parkbeommin.github.io/homerun-king/?utm_source=sharecard&utm_medium=qr
- makeCard(): 아래쪽 왼쪽 방망이·이름, 오른쪽 흰 바탕 QR 210px + '📱 찍으면 바로 플레이'. 브라우저 BarcodeDetector로 카드에서 QR 해독 확인.
- 앱 출시 후 할 일: QR 주소는 그대로 두고, 웹에서 안드로이드면 스토어로 안내하는 식으로 처리(카드 다시 안 만들어도 됨).
- 앱 versionCode 9 / 0.15.1 검토 제출(8=0.15 게시 완료).

## 2026-11-23 v0.15.2 (사용자 "웅": 스핀 디펜스가 전한 테스터 의견 반영)
- 첫 실행 팝업 통합: 앱 설치 선물·베타 선물이 있으면 welcomeModal 하나(방망이 카드 2장 + 출석 1일차, "모두 받기" → 출석 수령 + 더 강한 선물 방망이 자동 장착). 선물 없을 때는 기존 출석 창. 튜토리얼 끝나자마자 레이아웃 질문 안 함(다음 실행 때).
- 의견·버그 보내기: 세 게임 공용 폼(스핀 디펜스 제작) 미리 채움 링크. entry.1189017881='홈런왕 키우기 (Homerun King)', entry.1950440059='버전 / android app|web / 기기(Android N; 모델) / 언어'. 설정 카드와 🧪 베타 섹션에 버튼.
- 앱 versionCode 10 / 0.15.2 검토 제출(9=0.15.1 게시 완료).

## 2026-11-23 v0.15.3 (사용자 "응 고쳐놔줘")
- 베타 참여 일수 표시를 언어별로 직접 만듦(data-notr): en 'Day N / 14', ja '参加N日目 / 14日', ko '참여 N일째 / 14일'. 기존 'Joined 1 days' 문법 오류 수정.
- 0.15/0.15.1/0.15.2 새 문구 영어·일본어 화면 확인 완료(환영 선물, 강화 기운, 광고 버튼, 의견 버튼, 카드 QR 문구).
- 앱: 10(0.15.2) 검토 철회 → 11(0.15.3) 검토 제출(0.15.2 내용 포함).

## 2026-11-23 v0.16 앱 광고 확장 (사용자 "다 해보자")
- AdMob 배너 단위 homerun-king-banner = ca-app-pub-7426857657290789/7988401619 (club20608 AdMob, 앱 1480130752). sync-web.sh가 HRK_AD_BANNER 주입(debug는 구글 샘플 6300978111).
- app.js appBanner(): BANNER 320x50, BOTTOM_CENTER, margin=시스템 바 높이(dp). #adbar 50px 자리 확보. bannerShow(false)로 더비 대기실·더비·보스전에서 숨김(game.js 1초 간격 확인).
- 보상형 추가(AD_LIMIT): gold 5/일(황금 공, 첫 90초 뒤, 이후 3~5분 간격, 9초 동안 날아감, 코인 10분치), att2 1(출석 2배), mis2 3(일일 미션 2배), boxagain 2(젬으로 연 고급 상자 결과창에서 한 번 더). 은퇴 명예 +50%는 은퇴마다(횟수 제한 없음, retire(st, 1.5)).
- 웹에는 보이지 않음(APPX.adOn). 앱 12(0.16) Alpha 검토 제출(11=0.15.3 게시 완료).

## 2026-11-23 v0.16.1 더비 랭킹 자동 등록 (사용자 "홈런더비는 랭킹 등록 그냥 바로 되어야할 거 같은데")
- 랭킹 도전 결과창이 열리면 바로 submitRank (닉네임 입력칸·'랭킹 등록' 버튼 제거, 닉네임은 대기실 ✏️ 바꾸기). 결과: ok=초록 "OO 이름으로 이번 주 랭킹에 등록", 403=이번 주 더 좋은 기록 있음, 실패=다시 등록 버튼.
- 홈런 0개면 등록 안 함("홈런을 1개 이상 치면 랭킹에 올라가요"), 자동 등록으로 0개 기록이 쌓이는 것 방지.
- 앱 13(0.16.1) 검토 제출(12=0.16 게시 완료).

## 2026-11-23 v0.16.2 베타 배트 위치 이동 (사용자 "베타테스터 방망이 보상 ... 매일 출석하면 주는거 ... 거기에 넣자")
- 첫 실행 선물에서 베타 개척자 배트(sp_beta) 제거. 베타 보상 트랙 7일차를 { t:'bat', sp:'beta', gems:300 }로 변경(기존 ◆300 → 배트 + ◆300). 7일 칸 분홍 테두리, 안내 문구 "7일째엔 한정 방망이".
- grant()에 'bat' 타입 추가: 이미 가진 사람(0.12~0.16.1 설치자)은 고급 상자 + ◆300으로 대체.
- 해석: "매일 출석" = 베타 보상(참여 일수) 트랙, 7일차로 결정(내 판단, 14일차로 바꿀 수 있음).
- 앱 13(0.16.1) 검토 철회 → 14(0.16.2) 제출(0.16.1 포함).

## 2026-11-23 v0.16.3 베타 배트 14일차로 (사용자 "14일째로 하자")
- BETA_REW: 7일 = ◆300(원래대로), 14일 = { t:'bat', sp:'beta', gems:500 } (기존 고급 상자 + ◆500 대신). 이미 가진 사람은 고급 상자 + ◆500. 안내 문구·LIMITED how '14일 참여'.
- 0.16.2(7일차 버전, versionCode 14)는 테스터에게 이미 게시됨. 0.16.2 설치 후 7일차를 받은 사람은 없음(오늘 게시).
- 앱 15(0.16.3) 검토 제출.

## 2026-11-23 v0.17 홈런 더비 주간 순위 보상 (사용자 "주간 랭킹 1등한테 주고 순위별로 보석이나 돈" → 제안표 "좋아")
- 더비 챔피언 배트: 7개 이상 조건 삭제 → 주간 랭킹 1위 보상(이미 있으면 ◆1,000 추가). 기존 보유자는 그대로.
- WEEK_REW: 1위 배트+◆500+코인 2시간, 2위 ◆300+1시간, 3위 ◆200+1시간, 4~10위 ◆100+30분, 그 외(홈런 1개 이상 기록) ◆30+10분. 코인 = expectedCPS × 초.
- weeklySettle(): 타이틀 탭 때 지난주(prevWeekKey) 상위 300개 조회 → 내 순위 계산, st.weekRew=주키로 1회만(조회 실패 시 다음 실행에 재시도). 300위 밖이면 내 문서 직접 조회. st.champ={wk,id}로 이번 주 대기실에서 지난주 1위 닉네임에 👑.
- 대기실 하단에 보상표. 2026-W47에는 기록이 없어 첫 정산은 W48 끝난 뒤(11/30 이후 첫 실행).
- 앱 16(0.17) 제출(15=0.16.3 게시 완료).

## 2026-11-23 AdMob '참여도가 높은 광고' 유지 (사용자 "아냐 냅두자")
- 보상형 광고가 한 번에 3개씩 나오는 원인은 AdMob 앱 설정 '참여도가 높은 광고' 켜짐(묶음 광고). 끄자고 제안했으나 사용자가 그대로 두기로 결정. 다시 끄자고 제안하지 않기.

## 2026-11-24 v0.18 홈런 더비 격주 방식 (사용자 "매주마다 다르게 ... 일단 격주로 지금처럼이랑 60초 보너스시간 포함")
- derbyMode(): ISO 주차 짝수 = 'classic'(10구), 홀수 = 'time'(60초). W48(지금) 10구, W49(11/30~) 60초. 같은 주 랭킹 컬렉션 그대로(주마다 한 방식이라 섞이지 않음).
- 60초 모드: 홈런 3연속마다 +3초, 한 판 보너스 최대 +15초(내 판단, 무한 연장 방지). 투구 외 연출 3.5배 빠르게 → 약 2.2초/구. 마지막 10초 빨간 타이머·째깍 소리. 시간이 끝나면 공이 없는 순간 종료(날아가는 공은 집계).
- 테스트: 퍼펙트 타이밍 85%로 75초 동안 홈런 30개. 판 보상 = 홈런당 ◆1(최대 30), 코인 홈런당 30초치(10구는 ◆3, 60초치 그대로).
- 기록 분리: st.derbyBest(10구), st.derbyBestT(60초). 업적 추가 derbyT15(◆50), derbyT30(◆300).
- 앱 17(0.18) 제출(16=0.17 게시 완료).

## 2026-11-24 v0.18.1 앱 배너가 탭과 겹침 수정 (사용자 스크린샷 "하단 배너겹치게 들어갓네")
- 원인: @capacitor-community/admob 8.4.2 BannerExecutor가 BOTTOM_CENTER일 때 margin + safeArea.bottom(내비게이션 바)을 스스로 더함. app.js가 margin=safeBottom()을 넘겨서 내비게이션 바 높이가 두 번 들어가 배너가 위로 떠 탭을 가림.
- 수정: showBanner margin 0. #adbar(50px + 내비게이션 바 여백) 자리와 배너 위치가 맞아야 함. 실기기 재확인 필요.
- 앱 18(0.18.1) 제출(17=0.18 게시 완료). 다른 게임에서 AdMob 배너를 쓸 때도 margin에 safe-area를 넣지 말 것.

## 2026-11-25 앱 이름 현지화 (앱 테스터 모집 에이전트 요청, 레딧 테스터 4seti 의견)
- res/values/strings.xml app_name·title_activity_main = "Homerun King"(기본), values-ko = "홈런왕 키우기", values-ja = "ホームラン王育成"(내가 추가).
- versionCode 19 / 0.18.2 빌드만 함(웹 코드 변경 없음). Play 업로드는 사용자 확인 후.
- 11/25 사용자 "셋다 업로드"(앱 테스터 모집 에이전트 전달)로 19(0.18.2) Alpha 검토 제출. 18(0.18.1)은 이미 게시 완료 상태였음.

## 2026-11-25 v0.18.3 일본어 번역 밀림 수정 (홍보 캡처 중 발견)
- 원인: i18n.js가 JA[i]를 D의 전체 인덱스로 짝지었는데, v0.17(11/23)에 '주간 홈런 더비 랭킹 1위' 3칸 항목을 D 앞쪽(14번)에 끼워 넣어 그 뒤 2칸 항목 전부가 한 칸씩 밀림. 일본어 화면에서 탭·구장 이름 등이 엉뚱한 말로 보였음(0.17~0.18.2, 11/23 밤~11/25 오전).
- 수정: 2칸 항목만 세는 jk 카운터로 JA 매칭. 3칸(일본어 직접 포함) 항목은 어디에 넣어도 됨. 앞으로 새 문구는 항상 3칸으로.
- 웹 배포 확인(일본어 탭: バッター/バット/ショップ/球場/ミッション). 앱 20(0.18.3) 제출(19=0.18.2 게시 완료).
- 홍보 캡처(앱 테스터 모집 요청): artifacts/promo_ja/a_welcome_gift_ja.png, b_derby_60s_ja.png, c_beta_rewards_ja.png (430x932 세로).
- 덤: 60초 더비 '+3초!' 글자가 HOMERUN!과 겹쳐서 조금 늦게 작게 뜨게 바꿈.

## 2026-11-25 v0.18.4 배너가 탭을 가리는 문제 2차 수정 (사용자 스크린샷 22:17 "앱 업뎃햇는데 아직도")
- 0.18.1 이후 배너는 내려왔지만 #adbar가 min-height 50px에 padding-bottom(내비게이션 바)을 포함(border-box)해서 실제 높이가 50px뿐. 배너는 바닥에서 내비게이션 바만큼 떠 있으니 그만큼(약 15dp) 탭을 가림.
- 수정: #adbar min-height = calc(50px + 내비게이션 바 여백)(앱은 env와 --safe-area-inset-bottom 중 큰 값). 로컬에서 여백 15px로 재현: 탭 아래 끝 896 = 배너 위치 896~946.
- 앱 21(0.18.4) 제출(20=0.18.3 게시 완료). 실기기 재확인 필요.

## 2026-11-25 v0.18.5 앱 업데이트 알림 (히어로 레인 에이전트가 범민님 요청 전달)
- @capawesome/capacitor-app-update@8.1.1 설치 + cap sync. AAB capacitor.plugins.json에 AppUpdatePlugin 확인.
- app.js updateInfo()/doUpdate(): updateAvailability===2일 때만, 즉시 업데이트 가능하면 performImmediateUpdate, 아니면 openAppStore. 실패는 조용히 무시(Play 외 설치본).
- game.js checkAppUpdate(): 타이틀 탭 2.5초 뒤, 경기·대기실·다른 창이 있으면 8초 뒤 재시도(최대 5번). 팝업 "🆕 새 버전이 있어요 / 진행 상황은 그대로" [나중에][업데이트]. 웹은 동작 안 함.
- 앱 22(0.18.5) 빌드만, Play 업로드는 사용자 확인 후(요청 조건). 이 버전이 깔린 다음 업데이트부터 알림이 뜸.
- 11/25 사용자 '응'으로 22(0.18.5) Alpha 검토 제출. 21(0.18.4)은 이미 게시 완료 상태였음(검토 중 교체 없음).

## 2026-11-26 v0.19 랭킹 잘 보이게 (사용자 "랭킹 더 잘보이게 하자", 스레드 @betadan_kr 반응 참고)
- 구장 탭 맨 위로 홈런 더비 카드 이동(은퇴보다 위). 카드 안에 이번 주 TOP 3(👑 지난주 1위 표시), 참가 인원(50명+), 내 순위(4위 밖이면 내 줄 추가, 기록 없으면 안내, 1위면 '이대로면 다음 주 한정 방망이').
- 랭킹은 구장 탭 열 때 불러오고 1분 재사용(RK 캐시, 상위 50).
- 랭킹 도전 결과창: 자동 등록 뒤 '이번 주 N위' 크게 표시. 언어별 순위 표기 rkTxt(ko N위, en #N, ja N位).
- 앱 23(0.19) 제출(22=0.18.5 게시 완료).

## 2026-12-16 앱 24 (0.19.4) (회장님 "웹에 반영하면 앱에도 바로", 베르 지시)
- 웹 0.19.1~0.19.4(튜토리얼 손질, 신규 안내, 기한 지난 이벤트 배트 '이벤트 종료', 도감 한정 보너스 #18)를 앱에 반영. HRK_BETA=true.
- 처음으로 NAS(Linux x86_64, 프랑키 작업 공간)에서 빌드: Temurin JDK 21.0.13, Android SDK(platform 36, build-tools 36.0.0, 빌드 중 35.0.0 자동 설치). `npx cap sync android` 먼저 필요(capacitor-cordova-android-plugins 생성). 레포의 tools/*.sh·gradlew에 실행 권한이 없어 로컬에서 chmod 후 빌드(커밋 안 함). gradle.properties의 맥 경로는 GRADLE_USER_HOME/gradle.properties로 덮어씀.
- release AAB 14.9MB, jar verified, 업로드 키 SHA-256 64:B0:EA... 확인. secrets-clean.sh로 키 삭제.
- Alpha 새 버전 '24 (0.19.4)', 출시 노트 ko/en/ja. 경고 2개(가독화 파일, 네이티브 디버그 기호)는 기존과 같은 종류.
- 프로덕션 액세스: 12/12(토) 신청 검토 결과 '추가 테스트 필요'. 검토일부터 테스터 12명 이상으로 14일 더 비공개 테스트해야 재신청 가능(12/16 기준 4일째).

## 2026-12-16 앱 25 (0.19.5) - 앱/웹 구분 계측 app_shell (베르 승인, 앱 반영 상시 승인)
- 웹 v0.19.5: Capacitor 앱 셸 감지(`Capacitor.isNativePlatform()` → `getPlatform()`, 없으면 `HRK_APP`) → `window.HRK_SHELL`, GA4 사용자 속성·전역 매개변수·config·track 이벤트에 `app_shell`(android/web). 기존 `app_platform` 유지.
- 같은 작업 폴더에서 다른 세션이 0.19.6(언어별 주소)을 커밋 없이 고치고 있어서, 커밋 ee3f58b를 `git archive`로 깨끗하게 풀어 빌드했다(`workspace/tools/android/build-hrk-clean.sh`). AAB 안 웹 파일이 ee3f58b와 같음을 대조(index.html은 sync-web 주입분만 다름), VERSION v0.19.5, hreflang(0.19.6) 없음.
- release AAB 14,896,598 B, jar verified, 업로드 키 SHA-256 64:B0:EA…E7:ED. 키 삭제 확인.
- Play: 24 (0.19.4)는 제출 전이었으므로 Alpha 새 버전 '25 (0.19.5)'로 대체(24는 대체됨 표시). 출시 노트 ko/en/ja(0.19.1~0.19.5 묶음). 경고 2개(기존과 같은 종류). 검토 제출은 Comet 탭을 앞으로 띄워야 해서 회장님 허락 대기.
- 0.19.6 앱 반영은 versionCode 26부터.

## 2026-12-17 앱 26 (0.19.6) - 언어별 주소 반영 (베르 지시, 상시 승인 범위)
- 웹 v0.19.6(e25c651): `/ja/`·`/en/` 주소, og·hreflang, 일본어 화면 언어 버튼 글자(data-notr), 기록 카드 공유 문구 언어별. 저장 키·광고·밸런스 그대로. 앱 www에는 언어 폴더가 없고 setLang은 같은 주소를 다시 연다.
- `build-hrk-clean.sh e25c651 26 0.19.6`로 깨끗한 사본 빌드. AAB 안 game.js·i18n.js·core.js가 커밋과 같음, index.html은 sync-web 주입분(HRK_APP, 실 광고 단위, HRK_AD_TEST=false)만 다름.
- release AAB 14,897,184 B, jar verified, 업로드 키 SHA-256 64:B0:EA…E7:ED. 키 삭제 확인.
- Play: 25 (0.19.5)는 검토 제출 전이었으므로 Alpha 새 버전 '26 (0.19.6)'로 대체. 출시 노트 ko/en/ja. 경고 2개(기존과 같은 종류). 업데이트 크기 489KB.
- 12/17 회장님 "검토제출해"로 탭을 앞으로 띄워 검토 제출. publishing '검토 중인 변경사항', Alpha 트랙 '26 (0.19.6) 검토 중'(25 초안은 대체돼 목록에 없음).

## 2026-12-21 앱 27 (0.19.7) - 크리스마스 이벤트 (베르 지시, 회장님 배포 OK 12/21 21:55)
- 웹 v0.19.7(e91cadb): 한정 크리스마스 배트(출석 3회, 12/22~12/31 KST), sp_xmas 연출, 12/24~25 코인 2배, 타이틀 눈과 안내. 저장 형식·광고·밸런스 그대로.
- `build-hrk-clean.sh 0875f05 27 0.19.7`로 깨끗한 사본 빌드. AAB 안 game.js VERSION 'v0.19.7 베타' 확인.
- release AAB 14,916,244 B, 업로드 키 SHA-256 64:B0:EA…E7:ED. 보관 `/shared/게임/media/homerun-king/builds/homerun-king-0.19.7-vc27.aab`.
- Play: 26 (0.19.6)은 검토 끝나 Alpha 활성(검토 중 변경 없음) 확인 후 Alpha 새 버전 '27 (0.19.7)' 저장. 출시 노트 ko/en/ja. 경고 2개(기존과 같은 종류). 업데이트 크기 695KB.
- 12/21 22:1x 검토 제출(베르 지시 4번). publishing '변경사항 삭제' 버튼 + "검사가 성공적으로 완료되는 즉시 변경사항이 검토를 위해 전송됩니다" = 사전 검사 중, 끝나면 자동 검토 전송.

## 이 레포에서 빌드 (2026-12-03 정리)
- 준비: JDK 21, Android SDK(compile/target 36, minSdk 24), Node. `cd app && npm ci` (node_modules는 레포에 없음). 처음이면 `npx cap sync android`.
- 환경: 원래 맥은 build.sh가 /Users/bmpark/.aside/u/0/tools/env.sh 를 읽는다. 다른 기기는 `HRK_ENV=/경로/env.sh` 또는 JAVA_HOME, ANDROID_HOME 을 미리 설정.
- 웹 원본: sync-web.sh 는 기본으로 레포 루트의 웹 파일(index.html, privacy.html, app.js, core.js, game.js, i18n.js, assets/)만 복사한다(`HRK_WEB_SRC` 로 바꿀 수 있음). 원래 맥의 projects/homerun-king-app 은 예전 작업 위치다.
- 서명: release 는 업로드 키가 있어야 서명된다. 기본 위치는 `app/keys/` 이고 Doppler에서 만든다: `doppler run -p homerun-king -c prd -- bash app/tools/secrets-pull.sh` (docs/SECRETS.md), 빌드 후 `bash app/tools/secrets-clean.sh`. 다른 폴더를 쓰려면 `HRK_KEYSTORE_DIR=/키폴더/` (끝에 / 포함).
- 순서: android/app/build.gradle 의 versionCode +1, versionName 을 game.js VERSION 에 맞춤 → `tools/build.sh debug` → `tools/build.sh release` → `jarsigner -verify` → Play Console 비공개 테스트(Alpha) 트랙에 업로드.
- 결과물은 `dist/` (gitignore). AAB, APK 는 커밋하지 않는다.
- Play 검토 제출은 사용자 확인을 따로 받은 뒤에만 한다.
