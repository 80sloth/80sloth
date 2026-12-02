# TREND BRIEF 12월 카드뉴스 16편

인스타그램 캐러셀(1080×1350, 4:5) 109장과, 같은 카드를 넘기고 눌러보는 웹 뷰어.

| 주제 | 장수 | 인터랙션 (웹) | PNG |
|---|---|---|---|
| 하이록스 | 10 | 이미지 카드 (원본 덱: `hyrox-cardnews/`) | `hyrox-cardnews/out/` |
| 서울 등산 | 7 | 대여 바구니 합계, "나도 빌릴 수 있을까" 퀴즈, 체크리스트 | `out/hiking/` |
| 잠실 크리스마스 마켓 | 7 | 오늘 기준 운영 기간 바, 예약 오픈 카운트다운, 입장 방법 선택 | `out/market/` |
| 멜론 1위 AI 노래 | 7 | 1위까지 타임라인, 사람/AI 역할 펼치기, 저작권 아코디언 | `out/aisong/` |
| 와플대학 모찌시트 | 5 | 단면 비교 슬라이더 | `out/waffle/` |
| 크리스마스 케이크 예약 | 6 | 예약가/할인율 정렬 막대, 마감 D-day, 예산 슬라이더 | `out/cake/` |
| 붕어빵 | 6 | 개당 가격 계산기, 내 첫 붕어빵 인증 카드 만들기 | `out/boong/` |
| 연말정산 | 8 | 12/31 실시간 카운트다운, 연금저축·IRP 환급 계산기, 카드 공제 시작점 계산기, 체크리스트 | `out/tax/` |
| GTA 6 | 7 | 13년 타임라인 펼치기, "GTA 5 때 나는 몇 살" 계산기 | `out/gta/` |
| 개운 소비 | 7 | 물건별 의미 펼치기, 내년에 필요한 운 고르기 | `out/luck/` |
| 근본이즘 | 7 | 요즘 폰 vs 올드 아이폰 느낌 비교 슬라이더, 중고 6S 체크리스트 | `out/retro/` |
| 2027 연차 | 7 | 연휴를 눌러 연차·쉬는 날 합계를 내는 플래너 | `out/leave/` |
| 시급 환산 | 6 | 내 시급으로 점심값·간식 시간 환산 계산기 | `out/wage/` |
| 여행 입국비 | 6 | 출국 전 체크리스트 | `out/travel/` |
| 새해 습관 | 6 | 목표를 적고 66칸을 채우는 트래커 | `out/habit/` |
| 2026 결산 | 6 | 숫자 퀴즈 (문제 → 다음 장 정답) | `out/recap/` |

- 업로드용 이미지: `out/<주제>/01.png ~` (PNG는 2026.12.02 기준으로 날짜·D-day가 고정돼 있어요)
- 캡션·해시태그: `out/<주제>/caption.txt`
- 한눈에 보기: `out/sheets/<주제>.png`
- 레퍼런스 분석: `STYLE_GUIDE.md`, 사실 확인 메모: `RESEARCH.md`

## 파일 구조

- `index.html` 웹 뷰어 (Artifact 게시용이라 `<html>` 골격 없이 본문만 있어요)
- `css/cards.css` 카드 디자인 시스템과 주제별 색
- `js/issues.js` 모든 카드 문구·데이터·캡션·출처 (문구 수정은 여기서)
- `js/scenes.js` 표지 일러스트 (SVG)
- `js/app.js` 뷰어와 인터랙션, `?export=<주제>` 출력 모드
- `render.js` PNG 다시 뽑기: `node render.js` 또는 `node render.js cake boong`
- `build_hyrox.js` 하이록스 편을 뷰어에 넣기: `hyrox-cardnews`에서 다시 뽑은 뒤 `node build_hyrox.js`

## 표지 사진

표지는 모두 주제와 맞는 실사예요(하이록스 포함 16장). 잠실·AI 노래·케이크·GTA 6·개운 소비는 브랜드·게임사 공식 이미지이고, 나머지는 위키미디어 공용 CC0 / CC BY / CC BY-SA 사진이에요. 출처와 사용 시 주의점은 `photos/CREDITS.md`에 있어요.

다른 사진으로 바꾸려면 이렇게 해요.
1. 저작권자에게 허락받은 사진(또는 직접 찍은 사진)을 `photos/<주제>/cover.jpg`에 덮어써요.
2. `js/issues.js`의 `PHOTOS`에서 해당 주제의 `credit`, `page`, `what`을 고쳐요.
   - `pos`: 잘리는 위치 (예: '36% 50%')
   - `zoom`: 확대 배율
   - `labels`: 데이터 칩 위치
3. `node render.js <주제>`로 다시 뽑아요.

`PHOTOS`에서 해당 주제를 지우면 일러스트 표지로 돌아가요.

## 폰트

Pretendard, Anton, IBM Plex Mono 모두 SIL OFL 라이선스라 상업적으로 써도 돼요.
