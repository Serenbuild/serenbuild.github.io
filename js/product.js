// 详情页：封面、分步说明、下载。
import { artwork, artworkControls } from './art/index.js';
import { sceneFor } from './art/scenes.js';
import { captureThemePicker } from './capture/library.js';
import { $, $$, externalLink, markPressed } from './dom.js';
import { pick, tr } from './i18n.js';
import { currentApp, readmeLink, sectionLink } from './router.js';
import { state } from './state.js';

const cover = (app, { title, intro }) => `
  <div class="cover"><section>
    <div class="blurb">
      <div class="eyebrow">${app.name}</div>
      <p class="what">${pick(app.what)}</p>
      <h1>${title[0]}<br><em>${title[1]}</em></h1>
      <p>${intro}</p>
      <a class="cta" href="${sectionLink('download')}">${tr('获取 Mac 版', 'Get the app')}</a>
    </div>
    <div class="visual">${artwork(app)}${artworkControls(app)}</div>
  </section></div>`;

const stepButton = ([title, text], i) =>
  `<button aria-controls="sample" data-action="step" data-value="${i}"><small>0${i + 1}</small><strong>${title}</strong><span>${text}</span></button>`;

const walkthrough = (app, { heading, steps }) => `
  <section class="walk">
    <h2>${heading}</h2>
    <div class="lesson">
      <div class="canvas">
        ${app.slug === 'captureanything' ? captureThemePicker() : ''}
        <div id="sample" aria-hidden="true"></div>
        <div class="rail">
          <button aria-label="${tr('上一步', 'Previous step')}" data-action="turnStep" data-value="-1">←</button>
          <span aria-live="polite" id="count"></span>
          <button aria-label="${tr('下一步', 'Next step')}" data-action="turnStep" data-value="1">→</button>
        </div>
      </div>
      <div class="steps">${steps.map(stepButton).join('')}</div>
    </div>
  </section>`;

function releaseNote({ preview, untestedOnIntel }) {
  const notes = [
    preview
      ? tr(
          '预览版，未经 Apple 公证，首次打开时可能会被 macOS 拦下。',
          'Preview build. It isn’t notarized by Apple, so macOS may block the first launch.',
        )
      : tr(
          '未经 Apple 公证，首次打开时可能会被 macOS 拦下。',
          'It isn’t notarized by Apple, so macOS may block the first launch.',
        ),
    untestedOnIntel &&
      tr('Intel 版暂未在真机验证。', 'The Intel build hasn’t been tried on Intel hardware yet.'),
  ];
  return notes.filter(Boolean).join(tr('', ' '));
}

const download = (app) => `
  <section id="download">
    <div><small>${app.requires}</small><h2>${app.name}</h2><p>${releaseNote(app)}</p></div>
    <div class="files">
      <div>${externalLink(`${app.repo}/releases`, tr('查看发行版本', 'View releases'), 'dmg')}</div>
      <div>${externalLink(readmeLink(app), tr('使用说明', 'User guide'))}${externalLink(app.repo, 'GitHub ↗')}</div>
    </div>
  </section>`;

export function renderProduct(app) {
  const story = pick(app.story);
  $('main').innerHTML =
    `<div class="product ${app.slug}" style="--accent:${app.accent}">${cover(app, story)}${walkthrough(app, story)}${download(app)}</div>`;
  showStep(state.step);
}

export function showStep(step) {
  state.step = step;
  markPressed($$('.steps button'), step);
  $('#sample').innerHTML = sceneFor(currentApp());
  $('#count').textContent = `${tr('场景示意', 'Example')}　0${step + 1} / 03`;
}

export const turnStep = (offset) => showStep((state.step + offset + 3) % 3);
