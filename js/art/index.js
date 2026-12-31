// 每个应用的主视觉：界面大图、门票演示或一枚图形，连同下方的切换控件。
import { $, $$, markPressed } from '../dom.js';
import { pick, tr } from '../i18n.js';
import { state } from '../state.js';
import { captureDemo } from '../capture/demo.js';
import { emblems } from './emblems.js';
import { todoThemes, todoWindow } from './todoanything.js';
import { transferModes, transferWindow } from './transtoany.js';

// 可以放大、可以切换外观的两张界面图
const windows = {
  transtoany: {
    image: () => transferWindow(state.transferMode),
    selected: () => state.transferMode,
    optionName: () => pick(transferModes[state.transferMode]),
    controls: () =>
      `<div class="switch">${transferModes
        .map((mode, i) => `<button data-action="transferMode" data-value="${i}">${pick(mode)}</button>`)
        .join('')}</div>`,
  },
  todoanything: {
    image: () => todoWindow(state.todoTheme),
    selected: () => state.todoTheme,
    optionName: () => pick(todoThemes[state.todoTheme].name),
    pageAccent: () => todoThemes[state.todoTheme].pageAccent,
    controls: () =>
      `<div class="dots">${todoThemes
        .map(({ name, swatch }, i) => {
          const label = pick(name);
          return `<button title="${label}" aria-label="${label}" style="--sw:${swatch}" data-action="todoTheme" data-value="${i}"></button>`;
        })
        .join('')}</div>`,
  },
};

export const hasWindow = ({ slug }) => slug in windows;

export function artwork(app) {
  if (app.slug === 'captureanything') return captureDemo();
  if (!hasWindow(app)) return `<div class="stage">${emblems[app.slug]}</div>`;
  return `<button class="stage big" data-action="zoom" data-value="${app.slug}" aria-label="${tr('放大查看', 'Enlarge')} ${app.name}"><img class="shot" alt="${app.name}"><span class="enlarge">${tr('放大查看', 'View full size')}</span></button>`;
}

/** 示意图的说明文字与切换按钮。门票演示自带工具栏，不需要这一行。 */
export const artworkControls = (app) =>
  app.caption
    ? `<div class="tools"><small>${pick(app.caption)}</small>${windows[app.slug]?.controls() ?? ''}</div>`
    : '';

/** 按当前选择更新界面图、按钮状态和强调色。页面渲染后与每次切换时调用。 */
export function refreshWindows() {
  for (const [slug, { image, selected, pageAccent }] of Object.entries(windows)) {
    const container = $(`.${slug}`);
    if (!container) continue;
    $('.shot', container).src = image();
    markPressed($$('.tools button', container), selected());
    if (pageAccent) container.style.setProperty('--accent', pageAccent());
  }
}

export function openZoom(app) {
  const dialog = $('dialog');
  const close = $('button', dialog);
  const image = $('img', dialog);
  close.textContent = tr('关闭', 'Close');
  $('strong', dialog).textContent = `${app.name} · ${windows[app.slug].optionName()}`;
  image.src = windows[app.slug].image();
  image.alt = pick(app.caption);
  dialog.showModal();
}
