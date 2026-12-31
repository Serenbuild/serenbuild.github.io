// 首页：首屏与作品集。
import { apps } from './apps.js';
import { artwork, artworkControls, hasWindow } from './art/index.js';
import { heroArt, pauseWhenHidden } from './art/hero.js';
import { $, $$ } from './dom.js';
import { pick, tr } from './i18n.js';
import { appLink, homeLink, readmeLink } from './router.js';

const shell = () => `
  <div class="hero">
    ${heroArt()}
    <div>
      <div class="eyebrow"></div>
      <h1></h1>
      <p></p>
      <a class="cta" href="${homeLink('work')}"></a>
    </div>
  </div>
  <section id="work"><h2></h2><div class="grid"></div></section>`;

// 悬停时翻开的小书，通往项目说明
const guideLink = (app) => {
  const title = pick(app.guide);
  const label = tr(
    `${app.name} · ${title}（在新标签页打开项目说明）`,
    `${app.name} · ${title} (opens the README in a new tab)`,
  );
  return `<a class="guide" href="${readmeLink(app)}" hreflang="${tr('zh-CN', 'en')}" target="_blank" rel="noopener noreferrer" aria-label="${label}">
    <span class="folio" aria-hidden="true"><i></i><i class="leaf"></i><i class="front"></i><i class="leaf left"></i><i class="leaf turn"></i><i class="ribbon"></i></span>
    <span class="guide-name">${title}</span></a>`;
};

function card(app) {
  const { title, text } = pick(app.card);
  const more = tr('了解详情', 'Explore');
  // 有界面大图的应用占整行，切换按钮跟着文字走
  const controls = artworkControls(app);
  const wide = hasWindow(app);
  return `<article id="${app.slug}-card" class="${app.slug}" style="--accent:${app.accent}">
    <div class="story">
      <div class="heading"><h3><a href="${appLink(app)}">${app.name}</a></h3>${guideLink(app)}</div>
      <h4>${title[0]}<br><span>${title[1]}</span></h4>
      <p class="copy">${text}</p>
      <a href="${appLink(app)}" class="more" aria-label="${app.name} · ${more}">${more}</a>
      ${wide ? controls : ''}
    </div>
    <div class="picture">${artwork(app)}${wide ? '' : controls}</div>
  </article>`;
}

// 触屏没有悬停，改为滚动到视野内时翻开小书
const touch = matchMedia('(hover: none), (pointer: coarse)');
const readingArea = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries)
      target.closest('article')?.classList.toggle('reading', isIntersecting);
  },
  { rootMargin: '-3% 0px -15% 0px' },
);

function watchGuides() {
  readingArea.disconnect();
  for (const heading of $$('.grid .heading')) {
    heading.closest('article').classList.remove('reading');
    if (touch.matches) readingArea.observe(heading);
  }
}
touch.addEventListener('change', watchGuides);

export function renderHome() {
  // 切换语言时保留首屏图案，动画不会从头开始
  if (!$('#work')) {
    $('main').innerHTML = shell();
    pauseWhenHidden($('#air'));
  }
  $('.eyebrow').textContent = tr('为日常而做', 'Made for the everyday');
  $('h1').innerHTML = tr(
    '常做的事，少一步。<br>要紧的事，<em>慢一步。</em>',
    'One less step.<br><em>One more look.</em>',
  );
  $('.hero p').innerHTML = tr(
    '记下一串待办时，手不用离开键盘。<br>删除手机里的文件前，再看一眼文件名。',
    'Jot down a run of tasks without leaving the keyboard.<br>Read the file name again before you delete it from your phone.',
  );
  $('.cta').textContent = tr('浏览作品', 'See the work');
  $('#work h2').textContent = tr('作品集', 'Work');
  $('.grid').innerHTML = apps.map(card).join('');
  watchGuides();
}
