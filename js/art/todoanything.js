// ToDoAnything 主窗口示意图。
import { pick, tr } from '../i18n.js';
import { rect, svgDataUri, text } from '../svg.js';
import { themeNames } from '../themes.js';

const light = { ink: '#20272a', muted: '#796973', surface: 'white', rule: '#e9e2e5' };

// swatch 是切换按钮的颜色，pageAccent 是选中后页面文字的强调色
export const todoThemes = [
  {
    name: themeNames.pine,
    swatch: '#16735a',
    pageAccent: '#26634e',
    colors: { ...light, accent: '#16735a', window: 'white', sidebar: '#f7faf9' },
  },
  {
    name: themeNames.rose,
    swatch: '#cf2049',
    pageAccent: '#ac2847',
    colors: { ...light, accent: '#cf2049', window: '#fff7fa', sidebar: '#fffafb' },
  },
  {
    name: themeNames.fields,
    swatch: '#387b99',
    pageAccent: '#245e7e',
    colors: { ...light, accent: '#387b99', window: '#f1faf9', sidebar: '#fffdf9' },
  },
  {
    name: themeNames.ink,
    swatch: '#222',
    pageAccent: '#48444f',
    colors: {
      ink: 'white',
      muted: '#bbb',
      surface: '#19191c',
      rule: '#414145',
      accent: '#ffffff',
      window: '#09090b',
      sidebar: '#19191c',
    },
  },
];

const views = () => [
  [tr('☷   全部待办', '☷   All tasks'), 6],
  [tr('☼   今天', '☼   Today'), 2],
  [tr('☆   重要', '☆   Important'), 2],
  [tr('◎   已完成', '◎   Completed'), ''],
];

const lists = {
  inbox: { zh: '收件箱', en: 'Inbox', color: '#418bfa', count: 1 },
  work: { zh: '工作', en: 'Work', color: '#ff8f32', count: 2 },
  personal: { zh: '生活', en: 'Personal', color: '#3aad83', count: 1 },
  fitness: { zh: '运动', en: 'Fitness', color: '#e55', count: 1 },
  reading: { zh: '阅读', en: 'Reading', color: '#a36bdd', count: 1 },
};

// width 是到期标签的宽度，按两种语言的字宽分别设定
const today = { zh: '今天', en: 'Today', width: { zh: 42, en: 49 } };
const tomorrow = { zh: '明天', en: 'Tomorrow', width: { zh: 42, en: 72 } };

const tasks = [
  {
    zh: '整理本周会议纪要',
    en: 'Write up this week’s meeting notes',
    list: lists.work,
    due: today,
    starred: true,
  },
  { zh: '给阳台的薄荷浇水', en: 'Water the mint on the balcony', list: lists.personal, due: today },
  {
    zh: '预约周六的羽毛球场',
    en: 'Book a badminton court for Saturday',
    list: lists.fitness,
    due: tomorrow,
    starred: true,
  },
  { zh: '校对产品发布说明', en: 'Proofread the release notes', list: lists.work },
  { zh: '读完《看不见的城市》', en: 'Finish reading Invisible Cities', list: lists.reading },
  { zh: '整理旅行照片', en: 'Sort the photos from the trip', list: lists.inbox },
];

export function todoWindow(themeIndex) {
  const { ink, muted, surface, rule, accent, window, sidebar } = todoThemes[themeIndex].colors;
  const tint = `${accent}12`;

  const label = (x, y, content, size = 13, fill = ink, weight) => text(x, y, content, { size, fill, weight });
  const card = (x, y, width, height) => rect(x, y, width, height, surface, { r: 13, stroke: rule });
  const badge = (x, y, glyph) => [
    rect(x, y, 32, 32, accent, { r: 9 }),
    label(x + 7, y + 23, glyph, 19, surface, 700),
  ];

  const sidebarContent = [
    badge(23, 37, '✓'),
    label(64, 59, 'todo', 16, ink, 700),
    label(99, 59, 'anything', 16, accent, 700),
    label(25, 98, tr('工作区', 'Workspace'), 11, muted),
    rect(13, 109, 172, 35, tint, { r: 9 }),
    views().map(([name, count], i) => [
      label(23, 132 + 36 * i, name, 14, i ? ink : accent, 600),
      label(165, 132 + 36 * i, count, 12),
    ]),
    label(25, 279, tr('我的清单', 'My lists'), 11),
    label(155, 281, '＋', 18, accent),
    Object.values(lists).map((list, i) => {
      const y = 313 + 33 * i;
      return [label(26, y, '●', 12, list.color), label(51, y, pick(list)), label(165, y, list.count, 11)];
    }),
    rect(23, 525, 152, 1, rule),
    label(25, 558, tr('☷   设置', '☷   Settings')),
    label(150, 558, '⌘ ,', 12, muted),
  ];

  const header = [
    label(228, 44, tr('工作区　›　全部待办', 'Workspace  ›  All tasks'), 12),
    label(625, 44, '●', 10, '#26b480'),
    label(641, 44, tr('仅此 Mac　│　⚲　⋯', 'On my Mac　│　⚲　⋯'), 12),
    label(228, 104, `${tr('全部待办', 'All tasks')}<tspan fill="${accent}">.</tspan>`, 26, ink, 700),
    label(638, 100, tr('12 月 20 日 周日 · 6 项', 'Sun, Dec 20 · 6 tasks'), 12),
  ];

  const dueTag = (due, y) => {
    const width = pick(due.width);
    return [
      rect(732 - width, y - 8, width, 22, tint, { r: 7 }),
      text(732 - width / 2, y + 7, pick(due), { fill: accent, size: 11, anchor: 'middle' }),
    ];
  };

  const taskRow = (task, i) => {
    const y = 151 + 56 * i;
    return [
      i > 0 && rect(245, y - 25, 520, 1, rule),
      rect(245, y - 5, 16, 16, 'none', { r: 8, stroke: muted }),
      label(276, y, pick(task), 14, ink, 600),
      label(276, y + 20, pick(task.list), 11, muted),
      task.due && dueTag(task.due, y),
      label(747, y + 10, task.starred ? '★' : '☆', 20, task.starred ? '#cf9934' : muted),
    ];
  };

  const quickEntry = [
    card(228, 518, 554, 45),
    label(240, 546, '＋', 18, accent),
    label(267, 546, tr('添加任务，按回车创建', 'Add a task and press Return'), 13, muted),
    rect(645, 526, 90, 29, tint, { r: 8 }),
    label(654, 545, `●  ${pick(lists.inbox)}  ﹀`, 12),
    badge(743, 525, '↵'),
  ];

  return svgDataUri(
    812,
    588,
    rect(0, 0, 812, 588, window),
    rect(0, 0, 198, 588, sidebar),
    rect(197, 0, 1, 588, rule),
    rect(198, 61, 620, 1, rule),
    sidebarContent,
    header,
    card(228, 126, 554, 336),
    tasks.map(taskRow),
    quickEntry,
  );
}
