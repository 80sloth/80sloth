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

- **메인 표지(`out/hyrox_01.png`):** 하이록스 싱가포르 2026에서 샌드백 런지를 하는 홍범석·김동현 선수예요.
  - 출처: 샥즈 제공 사진, [디지털포스트(PC사랑)](https://www.ilovepc.co.kr/news/articleView.html?idxno=61522)·[디지털데일리](https://ddaily.co.kr/page/view/2026120109172872252) 기사에 "샥즈 아시아 팀 홍범석, 김동현 선수 [사진=샥즈]"로 실림
  - 인물은 기사 사진 설명 기준이에요. 가로 사진이라 화면 위쪽에 원래 비율로 두고 아래를 어둡게 이었어요(`fitw` 모드, 위치는 `--top`).
- **대체 사진 (`photos/alt/`):** 쓰려면 `photos/cover.jpg`에 덮어쓰고 `cards.html`의 크레딧과 `--focus`를 고친 뒤 `node render.js`를 실행해요.

| 파일 | 장면 | 출처 |
|---|---|---|
| `sled_pull_korea.jpg` | 한국 대회 슬레드 풀 | 하이록스 코리아 제공 · [The Korea Herald](https://www.koreaherald.com/article/10932253) |
| `wallball_venue.jpg` | 월볼, AirAsia·HYROX 대회장과 관중 | 하이록스 코리아 제공 · [The Korea Herald](https://www.koreaherald.com/article/10932253) |
| `official_start_crowd.jpg` | 레드불 출발 아치, 환호하는 관중 | [하이록스 코리아 공식 대회 페이지](https://korea.hyrox.com/event/airasia-hyrox-incheon-season-25-26-h48hij) (원본 압축이 심해 표지로는 흐림) |
| `start_gate_incheon.jpg` | 2026 인천 출발 게이트 단체 | 하이록스 보도자료 · [우리일보 게재](https://wooriilbo.com/news/article.html?no=100560) |
| `start_arch_running.jpg` | 출발 아치를 달려 나오는 장면 | 사진=하이록스 제공 · [한스경제](https://www.hansbiz.co.kr/news/articleView.html?idxno=837473) |

- **그래픽 표지:** `out/hyrox_01g.png`
- **저작권:** 메인 표지는 샥즈, 대체 사진은 하이록스 측에 저작권이 있어요. 출처 표기는 사용 허락이 아니어서, 권리자가 요청하면 내려야 해요.
- **초상권:** 메인 표지는 공인(홍범석·김동현)이 나온 후원사 보도 사진이에요. 일반인 가족이 나온 사진은 쓰지 않아요. 광고·협찬 게시물에 쓰면 초상권·퍼블리시티권 문제가 될 수 있어요.

계정명·호수는 `cards.html`에서 `TREND BRIEF`, `NO.01`을 찾아 바꾸면 됩니다.
폰트는 모두 SIL OFL 라이선스(Pretendard, Anton, IBM Plex Mono)라 상업적 사용 가능.
