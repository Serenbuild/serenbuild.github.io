// CaptureAnything 截图库示意图，以及它的主题切换。
import { $, $$, markPressed } from '../dom.js';
import { pick, tr } from '../i18n.js';
import { state } from '../state.js';
import { circle, el, rect, text } from '../svg.js';
import { themeNames } from '../themes.js';

const captureThemes = [
  {
    name: themeNames.rose,
    swatch: '#d1244f',
    colors: {
      window: '#fff7fa',
      panel: '#fffbfc',
      ink: '#39252e',
      muted: '#916d7d',
      rule: '#e8d4dd',
      accent: '#d1244f',
      onAccent: '#fff',
      tint: '#fff0f5',
      soft: '#f9dce7',
    },
  },
  {
    name: themeNames.fields,
    swatch: '#35728e',
    colors: {
      window: '#f2f8f9',
      panel: '#fefdf9',
      ink: '#263039',
      muted: '#4c5b66',
      rule: '#d6dee4',
      accent: '#35728e',
      onAccent: '#fff',
      tint: '#e5f3fa',
      soft: '#cde7f5',
    },
  },
  {
    name: themeNames.ink,
    swatch: '#18181b',
    colors: {
      window: '#09090b',
      panel: '#18181b',
      ink: '#fafafa',
      muted: '#b0b0ba',
      rule: '#3f3f46',
      accent: '#fafafa',
      onAccent: '#18181b',
      tint: '#27272a',
      soft: '#3f3f46',
    },
  },
  {
    name: themeNames.pine,
    swatch: '#16745c',
    colors: {
      window: '#fff',
      panel: '#f9fbfa',
      ink: '#20332d',
      muted: '#63756e',
      rule: '#e1ebe6',
      accent: '#16745c',
      onAccent: '#fff',
      tint: '#e5f5ee',
      soft: '#c5e8dc',
    },
  },
];

export function captureThemePicker() {
  const buttons = captureThemes.map(({ name, swatch }, i) => {
    const label = pick(name);
    return `<button type="button" title="${label}" aria-label="${label}" aria-pressed="${i === state.captureTheme}" style="--sw:${swatch}" data-action="captureTheme" data-value="${i}"></button>`;
  });
  return `<div class="ca-skins" role="group" aria-label="${tr('截图库外观预览', 'Library theme preview')}"><span aria-live="polite">${pick(captureThemes[state.captureTheme].name)}</span>${buttons.join('')}</div>`;
}

export function chooseCaptureTheme(index) {
  state.captureTheme = index;
  const picker = $('.ca-skins');
  markPressed($$('button', picker), index);
  $('span', picker).textContent = pick(captureThemes[index].name);
  $('#sample').innerHTML = captureLibrary(state.step, index);
}

// 三步分别停在：全部、录屏、设置
const activeSection = [0, 3, 4];

export function captureLibrary(step, themeIndex) {
  const { window, panel, ink, muted, rule, accent, onAccent, tint, soft } = captureThemes[themeIndex].colors;
  const label = (x, y, content, size = 16, fill = ink, weight = 500) =>
    text(x, y, content, { size, fill, weight });
  const box = (x, y, width, height, fill, r = 8, stroke) => rect(x, y, width, height, fill, { r, stroke });

  const sections = tr(
    ['全部', '截图', '长图', '录屏', '设置'],
    ['All', 'Screenshots', 'Scrolling', 'Recordings', 'Settings'],
  );
  const active = activeSection[step];

  const settings = () => [
    box(203, 139, 344, 157, panel, 12, rule),
    label(220, 170, tr('截图文件夹', 'Captures folder'), 17, ink, 650),
    label(220, 194, tr('按月存放', 'Filed by month'), 14, muted),
    label(473, 182, tr('打开 ›', 'Open ›'), 15, accent, 600),
    box(219, 213, 310, 1, rule, 0),
    label(220, 246, tr('存放位置', 'Save to'), 17, ink, 650),
    label(220, 272, tr('图片 / CaptureAnything', '~/Pictures/CaptureAnything'), 15, muted),
    label(461, 256, tr('更改 ›', 'Change ›'), 16, accent, 600),
  ];

  const posterThumbnail = [
    '<use href="#ca-night" transform="translate(12 11) scale(.33)"/>',
    box(89, 28, 57, 7, accent, 3),
    box(89, 47, 42, 5, rule),
    box(89, 60, 50, 5, rule),
  ];
  const chartThumbnail = [
    `<path d="M18 65L52 31L87 58L113 43L144 68" stroke="${accent}" fill="none" stroke-width="3"/>`,
    circle(52, 31, 5, accent),
  ];
  const playButton =
    '<circle cx="83" cy="48" r="18" fill="#251621aa"/><path d="M79 39L91 48L79 57Z" fill="white"/>';

  const gallery = (recordings) => {
    const items = [
      { thumbnail: posterThumbnail, backdrop: tint, detail: recordings ? '00:08' : '19:22' },
      { thumbnail: chartThumbnail, backdrop: soft, detail: recordings ? '00:06' : '19:18' },
    ];
    const contextMenu = [
      box(324, 198, 203, 110, panel, 12, rule),
      label(343, 226, tr('播放', 'Play')),
      label(343, 256, tr('复制', 'Copy')),
      box(330, 266, 191, 34, accent, 6),
      label(343, 289, tr('导出 GIF', 'Export GIF'), 17, onAccent, 650),
    ];
    return [
      box(204, 130, 342, 35, panel, 8, rule),
      `<path d="M228 151l6 6M229 146a6 6 0 1 1-12 0a6 6 0 1 1 12 0" stroke="${muted}" stroke-width="2" fill="none"/>`,
      recordings
        ? label(246, 153, tr('搜索录屏', 'Search recordings'), 16, muted)
        : label(246, 153, 'Safari'),
      items.map(({ thumbnail, backdrop, detail }, i) =>
        el(
          'g',
          { transform: `translate(${204 + 177 * i} 179)` },
          box(0, 0, 166, 121, panel, 9, rule),
          box(7, 7, 152, 82, backdrop, 6),
          thumbnail,
          recordings && playButton,
          label(11, 111, `Safari · ${detail}`, 14),
        ),
      ),
      recordings && contextMenu,
    ];
  };

  const sidebar = sections.map((name, i) => {
    const y = i === 4 ? 306 : 148 + i * 35; // 「设置」沉在底部
    return [
      i === active && box(36, y - 22, 137, 31, tint),
      i === active ? label(48, y, name, 16, accent, 700) : label(48, y, name),
    ];
  });
  const breadcrumb = step === 2 ? tr('偏好', 'Preferences') : tr('工作区', 'Workspace');

  return el(
    'svg',
    { viewBox: '0 0 600 354', 'font-family': 'Arial, PingFang SC, sans-serif' },
    box(28, 25, 544, 305, window, 15, rule),
    `<path d="M43 25H181V330H43Q28 330 28 315V40Q28 25 43 25" fill="${panel}"/>`,
    box(181, 25, 1, 305, rule, 0),
    box(182, 70, 390, 1, rule, 0),
    ['#ff6059', '#ffbd44', '#28c940'].map((color, i) => circle(48 + i * 16, 42, 5, color)),
    label(43, 82, 'Capture', 15, ink, 700),
    label(100, 82, 'Anything', 15, accent, 700),
    label(43, 115, tr('工作区', 'Workspace'), 13, muted),
    sidebar,
    label(204, 54, `${breadcrumb}    /    ${sections[active]}`, 15, muted),
    label(203, 112, sections[active], 27, ink, 700),
    step === 2 ? settings() : gallery(step === 1),
  );
}
