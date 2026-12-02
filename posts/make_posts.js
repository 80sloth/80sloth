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

const posts = [
  { slug: '01_hyrox', title: '러닝 다음 유행, 하이록스가 뭐길래', dir: 'hyrox-cardnews/out', files: Array.from({ length: 10 }, (_, i) => `hyrox_${String(i + 1).padStart(2, '0')}.png`), caption: hyroxCaption,
    checks: ['참가자 수는 출처마다 달라요(지난 시즌 130만~150만 명). 카드에 "주최 측 발표 기준"으로 적어뒀어요.', '일반인 완주 시간은 추정치예요.', '표지는 하이록스 인천 2026 결승선 보도 사진에서 민호·김동현만 잘라낸 거예요. 제공처 표기가 없어 권리자는 확인되지 않았어요.'] },
  ...['hiking', 'market', 'aisong', 'waffle', 'cake', 'boong'].map((id, k) => {
    const x = issues.find((i) => i.id === id);
    const dir = `cardnews/out/${id}`;
    return { slug: `${String(k + 2).padStart(2, '0')}_${id}`, title: x.title, dir, files: fs.readdirSync(path.join(ROOT, dir)).filter((f) => /^\d+\.png$/.test(f)).sort(), caption: x.caption, checks: x.checks };
  }),
];

let index = '# 게시물 업로드 목록\n\n각 폴더의 이미지를 **01.png부터 순서대로** 캐러셀에 올리고, `caption.txt` 내용을 그대로 붙여넣으면 돼요.\n\n';
index += '| 순서 | 폴더 | 제목 | 장수 |\n|---|---|---|---|\n';
for (const p of posts) {
  const dst = path.join(OUT, p.slug);
  fs.rmSync(dst, { recursive: true, force: true });
  fs.mkdirSync(dst, { recursive: true });
  p.files.forEach((f, i) => fs.copyFileSync(path.join(ROOT, p.dir, f), path.join(dst, `${String(i + 1).padStart(2, '0')}.png`)));
  fs.writeFileSync(path.join(dst, 'caption.txt'), p.caption.trim() + '\n');
  index += `| ${p.slug.slice(0, 2)} | \`${p.slug}/\` | ${p.title} | ${p.files.length}장 |\n`;
}
index += '\n## 올리기 전 확인할 것\n';
for (const p of posts) index += `\n**${p.slug} · ${p.title}**\n${p.checks.map((c) => `- ${c}`).join('\n')}\n`;
index += '\n## 참고\n- 카드 속 D-day·"오늘" 표시는 2026.12.02 기준이에요. 다른 날 올리면 그 날짜로 다시 뽑는 게 좋아요(잠실 2·5번, 케이크 3번 카드).\n- 각 편 마지막 장의 NEXT ISSUE 예고는 위 순서를 기준으로 적혀 있어요.\n- 표지 사진 출처: `cardnews/photos/CREDITS.md`, `hyrox-cardnews/README.md`\n';
fs.writeFileSync(path.join(OUT, 'README.md'), index);
console.log(posts.map((p) => `${p.slug}: ${p.files.length} images`).join('\n'));
