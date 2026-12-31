// TransToAny 主窗口示意图：极客版是双栏对照，默认版是单栏加侧边栏。
import { pick, tr } from '../i18n.js';
import { el, rect, svgDataUri, text } from '../svg.js';

export const transferModes = [
  { zh: '极客版', en: 'Geek' },
  { zh: '默认版', en: 'Default' },
];

const accent = '#d82150';
const ink = '#38232d';
const muted = '#796973';
const surface = 'white';
const rule = '#e9e2e5';
const tint = `${accent}12`;
const selection = { r: 8, stroke: '#ff96b5' };

const label = (x, y, content, size = 13, fill = ink, weight) => text(x, y, content, { size, fill, weight });
const card = (x, y, width, height) => rect(x, y, width, height, surface, { r: 13, stroke: rule });

const folderIcon = (x, y, scale) => [
  rect(x, y, 10 * scale, 10 * scale, accent, { r: 2 }),
  rect(x, y + 3 * scale, 21 * scale, 12 * scale, accent, { r: 2 }),
  rect(x, y + 5 * scale, 21 * scale, 1, surface),
];

const PHOTO = 'M0 18L9 9L15 15L20 11L28 18M20 6h1';
const VIDEO = 'M5 0V22M23 0V22M0 7H28M0 15H5M23 15H28';
const mediaIcon = (x, y, detail) => [
  rect(x, y, 46, 42, tint, { r: 10 }),
  el('path', {
    transform: `translate(${x + 9} ${y + 10})`,
    stroke: muted,
    fill: 'none',
    'stroke-width': 2.5,
    'stroke-linejoin': 'round',
    d: `M0 0H28V22H0Z${detail}`,
  }),
];

// 没有 size 的是文件夹
const phoneFiles = [
  { zh: '相机', en: 'Camera' },
  { zh: '截屏', en: 'Screenshots' },
  { zh: '视频剪辑', en: 'Clips' },
  { zh: 'IMG_20261216.jpg', en: 'IMG_20261216.jpg', size: '6.8 MB', icon: PHOTO },
  { zh: '晚霞.mp4', en: 'Sunset.mp4', size: '3.12 GB', icon: VIDEO, selected: true },
  { zh: '山谷 · 日落.jpg', en: 'Valley.jpg', size: '8.3 MB', icon: PHOTO },
  { zh: '周末露营.mp4', en: 'Camping.mp4', size: '1.25 GB', icon: VIDEO },
];
const sunset = phoneFiles.find(({ selected }) => selected);

const macFiles = [
  { zh: '设计', en: 'Design' },
  { zh: '音乐', en: 'Music', selected: true },
  { zh: '照片', en: 'Photos' },
  { zh: '沿途', en: 'Road' },
  { zh: '旅行', en: 'Travel' },
  { zh: '归档.zip', en: 'Archive.zip', size: '148 KB', selected: true },
  { zh: '笔记.pdf', en: 'Notes.pdf', size: '148 KB' },
  { zh: '说明.txt', en: 'README.txt', size: '148 KB' },
  { zh: '落日.jpg', en: 'Sunset.jpg', size: '148 KB' },
  { zh: '夏日旅行.mp4', en: 'Summer trip.mp4', size: '148 KB' },
];

/** 文件列表。decorate 画每行的底色或分隔线。 */
const fileList = (files, { x, y, width, rowHeight, decorate }) =>
  files.map((file, i) => {
    const baseline = y + i * rowHeight;
    return [
      decorate(file, baseline),
      file.size ? label(x, baseline, '▧', 18, muted) : folderIcon(x, baseline - 11, 0.86),
      label(x + 27, baseline, pick(file)),
      label(x + width - 116, baseline, file.size ?? '—', 11, muted),
      label(x + width - 53, baseline, tr('12月17日', 'Dec 17'), 11, muted),
    ];
  });

function titleBar(mode) {
  const [geek, standard] = transferModes.map(pick);
  const switcher = mode
    ? [
        label(700, 37, geek, 12, muted),
        rect(605, 16, 66, 30, accent, { r: 15 }),
        label(617, 36, standard, 12, 'white', 600),
      ]
    : [
        label(616, 37, standard, 12, muted),
        rect(683, 16, 66, 30, accent, { r: 15 }),
        label(700, 36, geek, 12, 'white', 600),
      ];
  return [
    label(37, 37, 'Trans', 17, ink, 700),
    label(82, 37, 'ToAny', 17, accent, 700),
    label(173, 36, '●', 11, '#178'),
    label(191, 37, 'Pixel 9 Pro'),
    switcher,
    label(785, 37, tr('●  玫瑰轻语  ﹀', '●  Rose Whisper  ﹀'), 12, accent),
    label(944, 37, tr('中文', 'EN'), 12, muted),
    rect(0, 60, 1000, 1, rule),
  ];
}

function geekMode() {
  const pane = (x, { icon, title, location, selected, action }) => [
    card(x, 77, 446, 562),
    rect(x + 14, 94, 36, 36, tint, { r: 9 }),
    label(x + 22, 118, icon, 21, accent),
    label(x + 60, 108, title, 16, ink, 700),
    label(x + 60, 129, location, 12, muted),
    label(x + 379, 117, '☷   ▦', 16, accent),
    label(x + 19, 166, '↑      ↻      ⊞'),
    rect(x + 101, 145, 329, 28, '#fff9fb', { r: 8, stroke: rule }),
    label(x + 114, 164, tr('⚲   搜索当前文件夹', '⚲   Search this folder'), 12, muted),
    rect(x, 184, 446, 1, rule),
    rect(x, 600, 446, 1, rule),
    label(x + 16, 624, tr('全选     已选 ', 'All     Selected ') + selected, 12, accent),
    label(x + 366, 624, action, 12, accent),
  ];

  const phoneGrid = phoneFiles.map((file, i) => {
    const x = 550 + (i % 4) * 106;
    const y = i < 4 ? 211 : 306;
    return [
      file.selected && rect(x - 4, y - 13, 105, 93, tint, selection),
      file.size ? mediaIcon(x + 25, y - 6, file.icon) : folderIcon(x + 27, y, 1.75),
      text(x + 50, y + 54, pick(file), {
        size: file.size ? 10 : 12,
        fill: ink,
        weight: 500,
        anchor: 'middle',
      }),
    ];
  });

  const arrow = (y, glyph) => [
    rect(484, y, 32, 32, accent, { r: 9 }),
    label(491, y + 23, glyph, 19, surface, 700),
  ];

  return [
    pane(18, {
      icon: '▱',
      title: tr('我的 Mac', 'My Mac'),
      location: tr('… / Mac / 下载', '… / Mac / Downloads'),
      selected: '2 / 10',
      action: tr('访达', 'Finder'),
    }),
    pane(536, {
      icon: '▯',
      title: 'Pixel 9 Pro',
      location: tr('内部存储 / DCIM', 'Internal storage / DCIM'),
      selected: '1 / 7',
      action: tr('文件操作', 'Actions'),
    }),
    label(35, 205, tr('名称', 'Name'), 11, muted),
    label(328, 205, tr('大小', 'Size'), 11, muted),
    label(390, 205, tr('修改日期', 'Modified'), 11, muted),
    fileList(macFiles, {
      x: 37,
      y: 243,
      width: 407,
      rowHeight: 36,
      decorate: ({ selected }, y) => selected && rect(27, y - 21, 427, 34, tint, selection),
    }),
    phoneGrid,
    arrow(292, '→'),
    arrow(368, '←'),
    label(tr(489, 487), 347, tr('发送', 'Send'), 11, accent),
    label(tr(489, 480), 420, tr('接收', 'Receive'), 11, accent),
  ];
}

function defaultMode() {
  // 每项占一行，row 是所在行号
  const small = { size: 11 };
  const sidebar = [
    { row: 0, text: tr('工作区', 'WORKSPACE'), ...small },
    { row: 1, text: tr('▣   手机文件', '▣   Phone files'), fill: accent },
    { row: 2, text: tr('◷   传输记录', '◷   Transfers') },
    { row: 4, text: tr('存储空间', 'STORAGE'), ...small },
    { row: 5, text: tr('▤   内部存储', '▤   Internal storage') },
    { row: 7, text: tr('快速访问', 'QUICK ACCESS') },
    { row: 8, text: tr('       相机', '       Camera'), ...small },
    { row: 9, text: tr('       下载', '       Downloads') },
    { row: 10, text: tr('       图片', '       Pictures') },
    { row: 11, text: tr('       影片', '       Movies') },
    { row: 14, text: tr('▱    存到 Mac', '▱    Save to Mac') },
    { row: 15, text: '/Users/Shared/Downloads', ...small },
  ];

  return [
    rect(204, 60, 1, 595, rule),
    rect(13, 117, 176, 35, tint, { r: 7 }),
    sidebar.map(({ row, text: content, size, fill = muted }) =>
      label(24, 101 + 34 * row, content, size, fill),
    ),
    label(234, 93, 'ANDROID    /    USB', 10, accent, 700),
    label(234, 130, tr('手机文件', 'Phone files'), 28, ink, 700),
    label(712, 118, tr('↓  存到 Mac', '↓  Save to Mac'), 13, accent),
    label(836, 118, tr('↑  发到手机', '↑  Send to phone'), 13, accent),
    card(234, 151, 738, 372),
    label(252, 186, '←     →    ↻       DCIM   ﹀'),
    label(790, 186, tr('⚲   搜索文件夹', '⚲   Search folder'), 13, muted),
    fileList(phoneFiles, {
      x: 252,
      y: 254,
      width: 700,
      rowHeight: 34,
      decorate: (_, y) => rect(252, y + 10, 700, 1, rule),
    }),
    label(252, 508, tr('共 7 项', '7 items'), 11, muted),
    label(745, 508, tr('从访达拖入文件或文件夹', 'Drop files or folders here from Finder'), 11, muted),
    card(234, 540, 738, 91),
    label(252, 572, `↓    ${pick(sunset)}    2 / 3`, 13, ink, 600),
    label(836, 572, tr('64%　取消', '64%　Cancel'), 13, accent),
    rect(252, 588, 700, 5, rule, { r: 3 }),
    rect(252, 588, 448, 5, accent, { r: 3 }),
    label(252, 614, '3.84 GB / 6 GB    ·    48 MB/s', 11, muted),
    label(836, 614, tr('约剩 45 秒　15:32', '~45s left　3:32 PM'), 11, accent),
  ];
}

export const transferWindow = (mode) =>
  svgDataUri(1000, 655, rect(0, 0, 1000, 655, '#fff7fa'), titleBar(mode), mode ? defaultMode() : geekMode());
