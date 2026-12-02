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

## 사진 표지 버전 (`out/hyrox_01b.png`)

1. **저작권자에게 사용 허락 먼저.** 선수 사진도 저작권은 보통 촬영자에게 있어요. 태그만으로는 사용 허락이 되지 않아요.
2. 사진을 `photos/cover.jpg`로 저장해요. 세로 사진이 좋고, 인물은 위쪽 절반에 오게 해주세요.
3. `cards.html`에서 `@선수_계정`을 실제 크레딧으로 바꾸고, 인물 위치는 `--focus: 50% 30%`로 조절해요.
4. `node render.js`를 실행한 뒤, 업로드할 때 `hyrox_01.png` 대신 `hyrox_01b.png`를 쓰면 돼요.

계정명·호수는 `cards.html`에서 `TREND BRIEF`, `NO.01`을 찾아 바꾸면 됩니다.
폰트는 모두 SIL OFL 라이선스(Pretendard, Anton, IBM Plex Mono)라 상업적 사용 가능.
