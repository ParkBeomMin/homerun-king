# 홈런왕 키우기 음성 (심판·캐스터)
- tts.mjs: Gemini TTS 무료 등급 1회 요청(심야 라디오 .env.gemini 키 공유, 하루 10회 한도, 한국시간 17시쯤 리셋)으로 대사 10개를 한 번에 생성 -> all.wav
- split.mjs: 침묵 기준으로 10개로 잘라 out/*.mp3 (strike, ball, strikeout, walk, hr1~3, outhr, sphr, nice)
- 배포: GitHub ParkBeomMin/homerun-king 의 assets/voice/ 에 업로드. 게임(v0.7+)은 파일이 있으면 자동 재생.
- 2026-11-20 사용자 승인("오케 좋아"): 남자 심판(Algenib) + 흥분한 남자 캐스터(Fenrir).

## 2026-11-20 실제 제작 기록
- API 키 무료 한도(라디오와 공유)가 소진돼, 사용자 지시대로 사용자 구글 계정의 AI Studio Playground(gemini-2.5-flash-preview-tts, API 키 없음)에서 2번 실행.
  - umpire.wav: Algenib, 페르소나 "strict, loud male baseball umpire" -> strike, ball, strikeout, walk
  - caster.wav: Fenrir, 페르소나 "wildly excited male Korean baseball TV broadcaster" -> hr1, hr2, hr3, outhr, sphr, nice
- 자르기: `node split2.mjs umpire.wav strike ball strikeout walk`, `node split2.mjs caster.wav hr1 hr2 hr3 outhr sphr nice` (ffmpeg 출력 시킹, loudnorm -14 LUFS, mp3 64k)
- 배포: ParkBeomMin/homerun-king assets/voice/ 10개 (커밋 "v0.7 음성: 심판·캐스터 10종 (Gemini TTS)")
