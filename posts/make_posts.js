// 게시물별 업로드 폴더 만들기: node posts/make_posts.js
// posts/<순번>_<주제>/ 안에 01.png~ (올리는 순서 그대로) + caption.txt (그대로 붙여넣기)
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const OUT = __dirname;
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'cardnews/js/issues.js'), 'utf8'), ctx);
const issues = ctx.window.TB.issues;

const hyroxCaption = fs.readFileSync(path.join(ROOT, 'hyrox-cardnews/caption.md'), 'utf8')
  .split('\n---')[0].replace(/^# .*\n+/, '').trim();

const strip = (h) => h.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
// 이미지별 대체 텍스트(인스타 '고급 설정 → 접근성 → 대체 텍스트 쓰기'): 검색에 걸리는 키워드를 문장으로 넣어요
const altOf = (x) => x.cards.map((c, i) => {
  if (c.img) return c.alt || `${x.label} ${i + 1}번 카드`;
  if (c.t === 'cover') return `${x.label} 카드뉴스 표지. ${strip(c.h)}. ${strip(c.sub)}`;
  const h = (c.html.match(/<h2 class="h1">([\s\S]*?)<\/h2>/) || [])[1];
  const k = (c.html.match(/<span class="kt">([\s\S]*?)<\/span>/) || [])[1];
  return `${x.label} ${i + 1}번 카드${k ? ` (${strip(k)})` : ''}. ${h ? strip(h) : ''}`;
});
const HYROX_ALT = ['하이록스 카드뉴스 표지. 러닝 다음 유행, 하이록스가 뭐길래. 하이록스 인천 2026 결승선의 민호와 김동현', '하이록스란? 1km 달리고 운동 하나, 이걸 8번 반복하는 피트니스 레이스', '하이록스 8개 종목과 순서', '하이록스 참가자 수 변화, 8년 만에 약 2,300배', '왜 다들 하이록스를 할까', '한국 하이록스 참가자, 인천 1만5천 명에서 서울 1만9천 명', '하이록스 완주 시간, 보통 사람은 얼마나 걸릴까', '하이록스 싱글·더블스·릴레이 차이', '첫 하이록스 준비 방법 4단계', '하이록스 3줄 요약'];

const posts = [
  { slug: '01_hyrox', alt: HYROX_ALT, title: '러닝 다음 유행, 하이록스가 뭐길래', dir: 'hyrox-cardnews/out', files: Array.from({ length: 10 }, (_, i) => `hyrox_${String(i + 1).padStart(2, '0')}.png`), caption: hyroxCaption,
    checks: ['참가자 수는 출처마다 달라요(지난 시즌 130만~150만 명). 카드에 "주최 측 발표 기준"으로 적어뒀어요.', '일반인 완주 시간은 추정치예요.', '표지는 하이록스 인천 2026 결승선 보도 사진에서 민호·김동현만 잘라낸 거예요. 제공처 표기가 없어 권리자는 확인되지 않았어요.'] },
  ...['hiking', 'market', 'aisong', 'waffle', 'cake', 'boong', 'tax', 'gta', 'luck', 'retro', 'leave', 'wage', 'travel', 'habit', 'recap', 'wrap', 'lego', 'olive', 'glass', 'tesla', 'dunesday', 'popmap'].map((id, k) => {
    const x = issues.find((i) => i.id === id);
    const dir = `cardnews/out/${id}`;
    return { slug: `${String(k + 2).padStart(2, '0')}_${id}`, title: x.title, dir, files: fs.readdirSync(path.join(ROOT, dir)).filter((f) => /^\d+\.png$/.test(f)).sort(), caption: x.caption, checks: x.checks, alt: altOf(x) };
  }),
];

let index = '# 게시물 업로드 목록\n\n각 폴더의 이미지를 **01.png부터 순서대로** 캐러셀에 올리고, `caption.txt` 내용을 그대로 붙여넣으면 돼요. `alt.txt`는 이미지별 대체 텍스트예요(아래 팁 참고).\n\n';
index += '| 순서 | 폴더 | 제목 | 장수 |\n|---|---|---|---|\n';
for (const p of posts) {
  const dst = path.join(OUT, p.slug);
  fs.rmSync(dst, { recursive: true, force: true });
  fs.mkdirSync(dst, { recursive: true });
  p.files.forEach((f, i) => fs.copyFileSync(path.join(ROOT, p.dir, f), path.join(dst, `${String(i + 1).padStart(2, '0')}.png`)));
  // 다른 버전 표지(out/<id>/표지_*.png)가 있으면 같이 넣어요
  fs.readdirSync(path.join(ROOT, p.dir)).filter((f) => /^표지_.+\.png$/.test(f)).forEach((f) => fs.copyFileSync(path.join(ROOT, p.dir, f), path.join(dst, f)));
  fs.writeFileSync(path.join(dst, 'caption.txt'), p.caption.trim() + '\n');
  fs.writeFileSync(path.join(dst, 'alt.txt'), p.alt.map((a, i) => `${String(i + 1).padStart(2, '0')}.png  ${a}`).join('\n') + '\n');
  const tags = (p.caption.match(/#[^\s#]+/g) || []).length;
  if (tags > 5) console.warn(`⚠ ${p.slug}: 해시태그 ${tags}개 (인스타는 게시물당 5개까지)`);
  index += `| ${p.slug.slice(0, 2)} | \`${p.slug}/\` | ${p.title} | ${p.files.length}장 |\n`;
}
index += '\n## 올리기 전 확인할 것\n';
for (const p of posts) index += `\n**${p.slug} · ${p.title}**\n${p.checks.map((c) => `- ${c}`).join('\n')}\n`;
index += `
## 노출·저장을 늘리고 저품질을 피하는 업로드 팁

**만들 때 이미 반영한 것**
- 해시태그는 게시물당 5개 이하로 줄였어요. 인스타그램이 2025년 12월부터 게시물·릴스 해시태그를 5개까지로 제한했어요. 주제와 딱 맞는 것만 남기고, 게시물마다 다르게 썼어요.
- 캡션 첫 줄은 사람들이 검색할 단어(연말정산, GTA6, 액막이, 아이폰6s…)가 들어간 한 문장이에요. 인스타 검색은 캡션 키워드도 읽어요.
- 1장(표지)은 숫자로 훅을 걸고, 2장도 그것만 봐도 이해되게 만들었어요. 1장에서 안 넘긴 사람에게 2장부터 다시 보여주는 경우가 있어서예요.
- 마지막 장은 3줄 요약 + "언제 다시 꺼내볼지"를 적은 저장 카드예요. 체크리스트·계산기 카드는 저장할 이유가 돼요.
- "좋아요 누르면…", "친구 3명 태그" 같은 문구는 쓰지 않았어요. 반응을 억지로 끌어내는 문구(engagement bait)는 추천에서 덜 노출될 수 있어요. 대신 "몇 살이었나요?"처럼 답하고 싶은 질문과 "맞벌이 동료에게"처럼 보낼 사람을 콕 집는 문장을 넣었어요(DM 공유는 추천에 크게 반영되는 신호예요).
- 직접 만든 카드에 출처와 사진 크레딧을 모두 적었어요. 남의 게시물을 그대로 다시 올린 계정은 추천에서 거의 사라질 수 있어요.

**올릴 때 할 것**
- 이미지마다 대체 텍스트를 넣어요: 사진 선택 → 다음 → 맨 아래 '고급 설정' → '대체 텍스트 쓰기' → \`alt.txt\`의 같은 번호 줄 붙여넣기.
- 위치·주제 태그는 실제 관련 있을 때만(예: 잠실 마켓 → 롯데월드몰). 관련 없는 계정 태그는 하지 않아요.
- 캐러셀에 음악을 붙이면 릴스 탭에도 노출될 수 있어요. 저작권 걱정 없는 인스타 기본 음원만 쓰세요.
- 올린 뒤 첫 1시간 안에 달린 댓글에 답글을 달아요. 대화가 이어지면 더 많이 보여줘요.
- 스토리에 게시물 공유하기 + 스티커(질문·투표)로 다시 한 번 알려요.

**저품질(노출 제한)을 피하려면**
- 같은 해시태그 묶음을 매번 복붙하지 않기, 해시태그를 댓글에 몰아 달지 않기.
- 올리고 바로 삭제·재업로드 반복하지 않기. 캡션 오타는 수정 버튼으로 고치기.
- 맞팔·좋아요 자동화 앱, 팔로워 구매, 단시간 대량 팔로우/언팔 하지 않기.
- 하루에 여러 편을 몰아 올리기보다 하루 1편씩 같은 시간대에.
- 설정 → 계정 상태(Account Status)에서 '추천 가능' 상태인지 가끔 확인하기.

## 올리는 순서 제안 (하루 1편, 같은 시간대)
1. 가장 급한 것: 올영세일(19)은 12월 5일(토) 마감 전, 스포티파이 랩드(17)는 공개 직후인 지금, AI 안경(20)은 12월 10일 출시 전.
2. 지금 바로: 연말정산(08) · GTA 6(09) · 여행 입국비(14) · 레고 고질라(18). 연말정산은 12월 중순 전에, GTA는 화제가 식기 전에.
3. 크리스마스 전: 케이크(06) · 잠실 마켓(03).
4. 12월 넷째 주: 2027 연차(12), 액막이(10).
5. 12월 마지막 주: 2026 결산 퀴즈(16). 다른 편을 먼저 올린 뒤에 올려야 "이 숫자 기억나?"가 살아나요.
6. 12월 31일~1월 1일: 66일 습관(15), 최저시급 환산(13, 1월 1일 시행).
7. 시기를 덜 타는 편: 근본이즘(11), 붕어빵, 등산, AI 노래, 모찌시트, 하이록스.
`;
index += '\n## 참고\n- 카드 속 D-day·"오늘" 표시는 만든 날 기준이에요(01~16편 12.02, 17~20편 12.03). 다른 날 올리면 그 날짜로 다시 뽑는 게 좋아요(잠실 2·5번, 케이크 4번, 연말정산 2번, 올영세일 2번, AI 안경 2번 카드).\n- 마지막 장에 다음 편 예고가 없어서 올리는 순서는 자유롭게 바꿔도 돼요.\n- 표지 사진 출처: `cardnews/photos/CREDITS.md`, `hyrox-cardnews/README.md`\n';
fs.writeFileSync(path.join(OUT, 'README.md'), index);
console.log(posts.map((p) => `${p.slug}: ${p.files.length} images`).join('\n'));
