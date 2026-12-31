// 各页共用的页头与页脚。
import { apps } from './apps.js';
import { $, externalLink } from './dom.js';
import { tr } from './i18n.js';
import { appLink, homeLink, sectionLink } from './router.js';

export function renderHeader() {
  const language = $('.language');
  language.textContent = tr('English', '中文');
  language.lang = tr('en', 'zh-CN');

  const work = $('#nav-work');
  work.href = homeLink('work');
  work.textContent = tr('作品集', 'Work');

  const about = $('#nav-about');
  about.href = sectionLink('about');
  about.textContent = tr('关于', 'About');
}

export function renderFooter(current) {
  const bio = tr(
    '我是 Seren。XTASTE 是我为日常做的一套 Mac 工具。我在意一次操作能少点几下，工具闲着时占多少内存，也在意你的文件会去哪里。',
    'I’m Seren. XTASTE is a set of Mac tools I make for everyday things. I care about saving you a click, about how much memory a tool takes when it’s idle, and about where your files end up.',
  );
  const links = apps.map(
    (app) => `<a href="${appLink(app)}"${app === current ? ' aria-current="page"' : ''}>${app.name}</a>`,
  );
  const issues = current
    ? externalLink(`${current.repo}/issues`, `${tr('反馈问题', 'Report an issue')} ↗`)
    : '';

  $('footer').innerHTML = `
    <section class="foot">
      <div class="bio"><a href="${homeLink()}" aria-label="XTASTE"><svg viewBox="-2 -6 650 112" aria-hidden="true"><use href="#brand"/></svg></a><p>${bio}</p></div>
      <div><strong>${tr('作品', 'Apps')}</strong><div class="map">${links.join('')}</div></div>
      <div class="contact"><strong>${tr('联系我', 'Contact')}</strong>${externalLink('https://github.com/Serenbuild', 'GitHub · Serenbuild ↗')}${issues}</div>
    </section>
    <section class="legal"><span>© 2026 XTASTE</span><a href="${sectionLink('top')}">${tr('回到顶部', 'Back to top')} ↑</a></section>`;
}
