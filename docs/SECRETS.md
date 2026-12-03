# 비밀값 (Doppler)

홈런왕 키우기의 키와 비밀값은 레포에 넣지 않고 Doppler에 둔다.

- Doppler 프로젝트: `homerun-king`, 설정(config): `prd`
- 사람이 보는 곳: https://dashboard.doppler.com/ 에서 프로젝트 `homerun-king` > `prd`
- 등록: 2026-12-03 대시보드에서 prd에만 등록, 원본과 값 일치 확인

## 들어 있는 값
- `ANDROID_KEYSTORE_B64`: 업로드 키(.jks)를 base64로 인코딩한 값
- `ANDROID_STORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`: 키 저장소 비밀번호, 별칭, 키 비밀번호
- `EVENT_CODES_MD`: 이벤트 코드 원문 문서(CODES.md 전체)

## 앱 빌드할 때
레포 루트에서:

```bash
doppler login                      # 기기마다 한 번
doppler run -p homerun-king -c prd -- bash app/tools/secrets-pull.sh   # app/keys/ 에 upload.jks, keystore.properties 생성
# ... 빌드 (docs/APP_RELEASE.md)
bash app/tools/secrets-clean.sh    # 빌드 후 키 파일 삭제
```

`app/keys/`, `google-services.json`, `.env`는 .gitignore에 있다. 그래도 커밋 전에 `git status`로 확인한다.

## 규칙
- 값을 채팅, 문서, 커밋 메시지, 로그에 출력하지 않는다. `doppler secrets get ... --plain` 결과를 화면에 찍지 말고 파이프로만 쓴다.
- 값을 바꾸면 Doppler에서 바꾸고, 원본 백업(아래)도 같이 갱신한다.
- 업로드 키를 잃으면 Play Console에 업로드 키 재설정을 요청해야 하므로, Doppler와 별도로 원본 백업을 유지한다.

## 원본 백업 (2026-12-03 기준)
- 스핀 디펜스와 같은 업로드 키. 원본 파일은 개발 맥과 개인 NAS에 따로 보관한다 (레포 밖)
