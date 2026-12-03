# 홈런왕 키우기 Play 스토어 자료 (2026-11-22)

- 패키지: io.github.parkbeommin.homerunking / 앱 이름: 홈런왕 키우기 / 게임 / 무료 / 기본 언어 ko-KR (번역 en-US, ja-JP)
- 카테고리: 게임 > 스포츠 (또는 캐주얼) · 태그: 야구, 방치형, 캐주얼
- 개인정보처리방침: https://parkbeommin.github.io/homerun-king/privacy.html
- 연락처 이메일: 개발자 계정 이메일 (Play Console 스토어 설정)
- 그래픽: icon-512.png, feature_1024x500.jpg, phone_1~6.jpg (1080x1920)

## 한국어
짧은 설명(80자): 탭 한 번에 홈런! 방망이를 모으고 강화해서 달 기지, 대기권 너머까지 날려 보세요
자세한 설명:
타이밍 맞춰 탭하면 시원한 홈런! 손을 놓아도 타자가 혼자 연습해서 코인이 쌓이는 방치형 야구 게임이에요.

⚾ 타이밍 탭 + 선구안: 존에 들어온 공은 치고, 볼은 참으면 보너스
🏟 동네 공터에서 시작해 프로 구장, 달 기지, 대기권 너머 1,000km 장외까지 15개 구장
🏏 방망이 23종: 일반부터 신화까지 6등급, 신화·한정 방망이는 홈런 효과가 달라요
🔥 강화 +20, 같은 등급 3개 합성, 보호권으로 파괴 막기
👊 보스 투수 15명, 매주 홈런 더비 랭킹
💤 꺼 둬도 최대 8시간 동안 코인이 쌓여요
📱 한 손 플레이: 타석 화면을 엄지 쪽으로 옮길 수 있어요
웹에서 하던 기록은 기기 이전 코드로 그대로 옮겨 와요.

## English
Short: Tap for home runs! Collect and upgrade bats and blast balls past the Moon and beyond the sky.
Full:
Tap at the right moment for a monster homer. Even when you step away, your batter keeps practicing and earning coins.
- Timing taps + batting eye: swing at strikes, lay off balls for bonuses
- 15 stadiums: from a neighborhood lot to a Moon base and 1,000 km out of the park
- 23 bats across 6 grades, Mythic and limited bats have their own home run effects
- Upgrade to +20, merge three into the next grade, shields stop breaks
- 15 boss pitchers and a weekly Home Run Derby ranking
- Up to 8 hours of idle coins
- One-handed layout: move the batting view next to your thumb

## 日本語
短い説明: タップでホームラン！バットを集めて強化して、月面基地や大気圏の向こうまでかっ飛ばそう
詳しい説明:
タイミングよくタップすれば豪快なホームラン。放っておいてもバッターがひとりで練習してコインがたまる放置系野球ゲームです。
・タイミングタップ＋選球眼：ストライクは打って、ボール球は見送るとボーナス
・近所の空き地から月面基地、1,000km先の場外まで15ステージ
・バット23種（ノーマルから神話まで6等級）、神話・限定バットはホームラン演出が違います
・強化+20、同じ等級3本で合成、保護券で破壊を防止
・ボス投手15人、毎週のホームランダービーランキング
・最大8時間の放置報酬
・片手プレイ：打席の画面を親指側に移せます

## 앱 콘텐츠 답안 (초안)
- 광고 포함: 예 (AdMob 보상형 광고, 사용자가 원할 때만)
- 인앱 구매: 없음 (실제 결제 없음)
- 대상 연령: 13세 이상 (13–15, 16–17, 18+). 아동 대상 아님
- 콘텐츠 등급(IARC): 폭력·성·도박·약물 없음. 사용자 간 소통 없음(랭킹 닉네임만 표시). 위치 공유 없음. 디지털 구매 없음
- 광고 ID: 사용함 (광고, 분석)
- 데이터 보안:
  - 수집: 기기 또는 기타 ID(광고 ID, 무작위 기기 식별값), 앱 활동(앱 상호작용, 게임 내 닉네임), 앱 정보 및 성능(비정상 종료 없음, 진단 아님)
  - 목적: 광고 또는 마케팅, 분석, 앱 기능(랭킹)
  - 전송 중 암호화: 예 (HTTPS)
  - 삭제 요청 방법: 게임 내 '처음부터 하기' + 이메일 요청 (개인정보처리방침 4항)
  - 공유: 광고(AdMob), 분석(Google Analytics)은 Google에 전송
- 정부 앱 아님, 금융 기능 없음, 건강 앱 아님

## 비공개 테스트 (테스터 12명 이상, 14일 연속)
- 베타 빌드(HRK_BETA=true)는 앱에서 처음 열면 '베타 개척자 배트'(전설급, 파워+행운, 한정)를 주고, 미션 탭에 '베타 테스터 보상' 14일 트랙이 생겨요.
  1일 ◆100 · 3일 고급 상자+◆50 · 7일 ◆300 · 10일 보호권 5 · 14일 고급 상자+◆500 (앱을 연 날 수 기준, 정식 출시 후에도 유지)
- 정식 출시 빌드는 HRK_BETA=false tools/build.sh release (새 참가자에게는 베타 보상 없음)

### 테스터 모집 글 초안 (범스 쓰레드, 게시 전 사용자 확인)
홈런왕 키우기 안드로이드 앱 베타 테스터 12명 모집해요 ⚾
2주 동안 하루 한 번만 켜 주시면 돼요
참여하면 한정 '베타 개척자 배트' + 14일 출석 보상 드려요
댓글이나 DM으로 구글 계정 이메일 알려주세요!
