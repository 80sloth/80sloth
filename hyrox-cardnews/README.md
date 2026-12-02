# TREND BRIEF No.01 — HYROX 카드뉴스

인스타그램 캐러셀용 카드 10장 (1080×1350, 4:5).

- `out/hyrox_01.png` ~ `out/hyrox_10.png` — 업로드용 이미지
- `out/contact-sheet.png` — 전체 미리보기
- `caption.md` — 캡션·해시태그·팩트체크 메모
- `cards.html` — 원본 디자인 (문구 수정은 여기서)
- `render.js` — PNG 다시 뽑기: `node render.js` (Playwright 필요)

## 디자인 시스템 (다음 호에도 그대로 재사용)

| 요소 | 규칙 |
|---|---|
| 컬러 | 블랙 `#0E0E0E` · 페이퍼 `#F1EFE8` · 형광 라임 `#D4FF3F` 한 가지만 강조색 |
| 리듬 | 표지(블랙) → 정보 카드는 블랙/페이퍼 교차 → 마지막 요약은 라임 |
| 헤드라인 | Pretendard 800, 자간 -4.5%, 2~3줄 / 키워드 1개만 라임 강조 |
| 숫자 | Anton (크게, 한 카드에 핵심 숫자 1개) |
| 라벨 | IBM Plex Mono 대문자 (섹션 번호·출처·페이지) |
| 프레임 | 상단: 매체명 + 페이지 / 하단: 출처 + NEXT — 모든 카드 공통 |

## 표지 사진

- 메인 표지(`out/hyrox_01.png`)는 실제 HYROX 경기 사진이에요.
  - 사진: "Stockholm HYROX lunges"
  - 작가: HybridFitty / Wikimedia Commons
  - 라이선스: CC BY 4.0, 크롭·텍스트 추가
  - 원본: https://commons.wikimedia.org/wiki/File:Stockholm_HYROX_lunges.jpg
- 같은 크레딧이 표지 상단과 `caption.md`에 들어가 있어요.
- 그래픽 표지는 `out/hyrox_01g.png`로 함께 남겨뒀어요.
- 다른 사진으로 바꾸려면 `photos/cover.jpg`를 덮어쓰고 `cards.html`의 크레딧과 `--focus` 위치를 고친 뒤 `node render.js`를 실행해요.

계정명·호수는 `cards.html`에서 `TREND BRIEF`, `NO.01`을 찾아 바꾸면 됩니다.
폰트는 모두 SIL OFL 라이선스(Pretendard, Anton, IBM Plex Mono)라 상업적 사용 가능.
