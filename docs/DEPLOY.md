# 웹 배포

배포 대상: public 레포 ParkBeomMin/homerun-king, main 브랜치 루트 = GitHub Pages.
이 레포 루트의 웹 파일이 그대로 배포된다. docs/, app/, tools/, store/, promo/ 도 Pages 주소로 열리지만 공개해도 되는 자료만 둔다 (비밀값은 Doppler, 운영 문서는 옵시디언).

## 지금까지 쓴 방법 (GitHub 웹 업로드)
1. 사용자 승인을 받는다 (질문에는 제안만).
2. https://github.com/ParkBeomMin/homerun-king/upload/main 에서 바뀐 파일만 올린다. 자동화 시 파일 입력 `#upload-manifest-files-input` 에 setInputFiles, 커밋 요약 `#commit-summary-input`, Commit changes.
3. 커밋 메시지 형식: `v0.19 베타: 한 줄 요약`.
4. 그림이 많으면 폴더별로 나눠 올린다. 한 번에 수십 장은 120초 시간 초과가 났다(커밋은 됐을 수 있으니 먼저 확인).
5. 확인: `https://api.github.com/repos/ParkBeomMin/homerun-king/commits` 로 커밋 반영, 라이브 `https://parkbeommin.github.io/homerun-king/game.js?v=<임의값>` 에서 VERSION 문자열과 새 코드 확인. Pages 반영은 몇 분 걸린다.

## git push 로 할 경우
- 로컬 사본(`/Users/bmpark/.aside/u/0/repos/homerun-king`)에서 `git pull --rebase` 후 수정, commit, push. 웹 업로드로 올라간 커밋이 있을 수 있으니 push 전에 항상 pull.
- 커밋 전에 `git status` 로 키, keystore.properties, CODES.md, 빌드 결과물이 없는지 확인한다.

## 이벤트 코드만 바꿀 때
- `assets/codes.json` 한 파일만 올리면 된다. 서비스워커가 .json 은 네트워크 우선으로 받는다. 형식은 docs/ARCHITECTURE.md 의 코드 절.

## 앱에도 반영해야 할 때
- 웹 배포와 별개로 docs/APP_RELEASE.md 절차를 따른다. Play 제출은 따로 확인.
