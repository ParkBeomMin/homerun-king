// 언어별 주소 /ja/, /en/ 만들기: 루트 index.html을 복사해 <base href="../">로 루트 파일을 그대로 쓰고,
// 제목·설명·링크 미리보기(og)·canonical만 그 언어로 바꾼다. 게임 언어는 i18n.js가 주소(/ja/, /en/)를 보고 정한다.
// 사용: node tools/lang-pages.js  (index.html을 고칠 때마다 다시 돌린다. ?v= 도 함께 따라간다)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const B = 'https://parkbeommin.github.io/homerun-king/';
const L = {
  en: { lang: 'en', locale: 'en_US', appTitle: 'Homerun King', title: 'Homerun King - Idle Home Run Game',
    desc: 'Home runs keep coming even while idle! Buy, upgrade and swap bats to reach farther stadiums. An idle home run game.',
    ogTitle: 'Homerun King', ogDesc: 'Buy bats, upgrade them, swap them, and hit it out of the park. An idle home run game that grows while you wait.' },
  ja: { lang: 'ja', locale: 'ja_JP', appTitle: 'ホームラン王', title: 'ホームラン王育成 - 放置系ホームランゲーム',
    desc: '放置するだけでホームランが飛び出す！バットを買って、強化して、持ち替えて、もっと遠くの球場へ。放置系ホームランゲーム「ホームラン王育成」。',
    ogTitle: 'ホームラン王育成', ogDesc: 'バットを買って、強化して、持ち替えて、場外ホームランまで。放っておいても成長する放置系ホームランゲーム' },
};
const src = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
for (const [k, v] of Object.entries(L)) {
  let s = src;
  const R = (re, to) => { const n = s.replace(re, to); if (n === s) throw new Error(`${k}: not found ${re}`); s = n; };
  R('<html lang="ko">', `<html lang="${v.lang}">`);
  R('<head>', '<head>\n<base href="../">');
  R(/<meta name="apple-mobile-web-app-title" content="[^"]*">/, `<meta name="apple-mobile-web-app-title" content="${v.appTitle}">`);
  R(/<title>[^<]*<\/title>/, `<title>${v.title}</title>`);
  R(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${v.desc}">`);
  R(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${v.ogTitle}">`);
  R(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${v.ogDesc}">`);
  R(`<meta property="og:image" content="${B}og.jpg">`, `<meta property="og:image" content="${B}og-${k}.jpg">`);
  R(`<meta property="og:url" content="${B}">`, `<meta property="og:url" content="${B}${k}/">`);
  R('<meta property="og:locale" content="ko_KR">', `<meta property="og:locale" content="${v.locale}">`);
  R(`<link rel="canonical" href="${B}">`, `<link rel="canonical" href="${B}${k}/">`);
  fs.mkdirSync(path.join(ROOT, k), { recursive: true });
  fs.writeFileSync(path.join(ROOT, k, 'index.html'), s);
  console.log('wrote', k + '/index.html');
}
