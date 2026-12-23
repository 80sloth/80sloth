# now.whys 릴스/카드뉴스 작업 메모

## 내레이션: 내 목소리 (ElevenLabs 복제)
- Voice ID: `9zUZQviRQecTUuHPEmVT`
- API 키는 클라우드 환경(80sloth) 네트워크 시크릿(api.elevenlabs.io, xi-api-key)에 저장됨. 코드에는 키를 넣지 말 것(헤더 값은 `proxy-injected`, 프록시가 대체).
- 사용: `python3 tools/elevenlabs_tts.py narr.txt outdir` (노트북에선 환경변수 ELEVENLABS_API_KEY 필요)
  - narr.txt 각 줄은 `(0) 대사` 형식. 결과 `outdir/n0.mp3 ...`
  - 모델 eleven_multilingual_v2, 무음 트림 후 `atempo=1.08` 권장.
  - "AI"는 "에이아이", 숫자는 한글로 풀어 쓰면 발음 안정적.

## 규칙
- 인스타에 직접 업로드하지 않음(만들기만).
- 해시태그 5개 이하, 출처는 캡션에.
- 내레이션과 영상이 장면마다 정확히 맞아야 함. 맞는 실제 영상을 못 구하는 주제는 고르지 않기(임시 대체 영상 금지).
