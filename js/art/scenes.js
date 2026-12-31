// 详情页分步说明旁的场景小图。每个应用三步，step 为 0、1、2。
import { tr } from '../i18n.js';
import { state } from '../state.js';
import { circle, el, line, rect, text } from '../svg.js';
import { captureLibrary } from '../capture/library.js';

const ink = '#292828';
const muted = '#706b68';
const accent = 'var(--accent)';
const tint = 'var(--tint)';

const label = (x, y, content, size = 18, fill = ink, weight = 500) =>
  text(x, y, content, { size, fill, weight });
const centered = (x, y, content, size, fill = ink, weight = 500) =>
  text(x, y, content, { size, fill, weight, anchor: 'middle' });
const card = (x, y, width, height) => rect(x, y, width, height, 'white', { r: 14, stroke: '#31201212' });
const checkmark = (x, y) => [circle(x, y, 13, accent), line(`M${x - 6} ${y}l4 4 8-9`, 'white', 2.7)];

const fileRow = (x, y, name) => [
  rect(x, y, 34, 41, tint, { r: 5 }),
  line(`M${x + 9} ${y + 14}h16m-16 7h16m-16 7h10`, accent),
  label(x + 49, y + 27, name, 19),
];

const duskGradient = `<defs><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#ad8eae"/><stop offset=".65" stop-color="#ffb77c"/></linearGradient></defs>`;
const sunsetVideo = (x, y, width) =>
  `<g transform="translate(${x} ${y}) scale(${width / 200})"><rect width="200" height="116" rx="8" fill="url(#dusk)"/><circle cx="138" cy="39" r="17" fill="#fff2bf"/><path d="M0 71L38 43L90 79L118 60L200 93V110H0" fill="#936973"/><path d="M0 87L38 71L85 97L166 54L200 74V110Q200 116 193 116H7Q0 116 0 110" fill="#463c58"/><circle cx="100" cy="58" r="18" fill="#fff" opacity=".9"/><path d="M96 50L107 58L96 66Z" fill="#503745"/></g>`;

const transferSteps = [
  // 数据线连起 Mac 和手机
  () => [
    card(58, 79, 292, 191),
    rect(40, 271, 328, 9, '#acaba9', { r: 5 }),
    centered(204, 182, 'Mac', 29, ink, 650),
    line('M350 216H382Q406 216 406 240V280Q406 308 434 308H467Q488 308 488 290V273', accent, 4),
    rect(426, 51, 124, 229, ink, { r: 19 }),
    rect(432, 57, 112, 217, 'white', { r: 15 }),
    rect(466, 63, 44, 8, ink, { r: 12 }),
    centered(488, 127, 'USB', 23, ink, 650),
    checkmark(488, 168),
    centered(488, 221, tr('文件传输', 'File transfer'), 16, accent, 600),
  ],
  // 视频从右边的手机拷到左边的文件夹
  () => [
    card(35, 69, 237, 228),
    card(328, 69, 237, 228),
    label(54, 106, 'Mac', 18, accent, 600),
    label(349, 106, 'DCIM', 18, accent, 600),
    fileRow(54, 142, tr('旅行', 'Trip')),
    sunsetVideo(350, 122, 192),
    centered(446, 263, tr('晚霞.mp4', 'Sunset.mp4'), 17),
    line('M317 185H282m10-10-10 10 10 10', accent, 3),
  ],
  // 在 Mac 上回看
  () => [
    card(101, 41, 398, 285),
    sunsetVideo(121, 60, 358),
    label(124, 303, tr('Mac  /  晚霞.mp4', 'Mac  /  Sunset.mp4'), 19, ink, 600),
    checkmark(462, 295),
  ],
];

function todoScene(step) {
  const tasks = tr(
    ['发会议纪要', '改预算', '订会议室'],
    ['Send minutes', 'Revise the budget', 'Book a room'],
  );
  const saved = [0, 2, 3][step];
  const finished = step === 2;
  return [
    card(62, 41, 476, 285),
    label(90, 84, tr('工作', 'Work'), 25, ink, 700),
    label(496, 84, saved, 20, accent),
    tasks.slice(0, saved).map((task, i) => {
      const y = 126 + 46 * i;
      return [
        circle(100, y - 5, 10, '#b1bcb9'),
        circle(100, y - 5, 8, 'white'),
        label(125, y, task, 19),
        finished && i === 0 && label(480, y + 2, '★', 25, '#d3932b'),
        line(`M88 ${y + 14}H507`, '#efefef', 1),
      ];
    }),
    rect(80, 256, 440, 51, tint, { r: 10 }),
    label(96, 289, '+', 24, accent),
    finished
      ? label(130, 288, tr('添加任务', 'Add task'), 18, muted)
      : label(130, 288, `${tasks[2 * step]}│`, 18),
    label(416, 288, tr('工作 ﹀', 'Work ﹀'), 16, accent),
    centered(490, 289, '↵', 24, accent, 600),
  ];
}

function pasteScene(step) {
  const address = tr('梧桐路 36 号，南门', '36 Willow Lane, south gate');
  const dinner = tr('周五晚餐', 'Friday dinner');

  if (step === 2)
    return [
      card(62, 62, 476, 236),
      centered(300, 104, dinner, 20, ink, 600),
      rect(86, 132, 233, 46, '#f4f4f5', { r: 12 }),
      label(102, 162, tr('餐厅在哪儿？', 'Where is it?'), 18),
      rect(84, 218, 428, 55, 'white', { r: 13, stroke: accent }),
      label(100, 253, `${address}│`, 18),
      label(450, 253, '⌘V', 19, accent, 600),
    ];

  const searching = step === 1;
  const entries = searching ? [address] : [tr('七点半', '7:30 pm'), address, dinner];
  return [
    card(62, 57, 476, 252),
    rect(85, 80, 430, 50, '#f5f4f7', { r: 12 }),
    line('M117 112l9 9M119 103a9 9 0 1 1-18 0a9 9 0 1 1 18 0', accent),
    searching
      ? label(142, 112, tr('梧桐│', 'Willow│'), 19)
      : label(142, 112, tr('搜索剪贴板', 'Search clipboard'), 19, muted),
    // 第一条是当前选中项
    entries.map((entry, i) => [
      i === 0 && rect(85, 139, 430, 47, tint, { r: 9 }),
      label(104, 169 + 50 * i, entry, 19, i ? ink : accent, 600),
      i === 0 && label(471, 169, '↵', 21, accent),
    ]),
  ];
}

function proxyScene(step) {
  if (step === 0)
    return [
      card(71, 66, 458, 230),
      label(99, 111, tr('本地代理', 'Local proxy'), 21, ink, 600),
      rect(98, 139, 404, 63, tint, { r: 12 }),
      label(116, 179, 'HTTP     127.0.0.1  :  7890', 22, accent, 600),
      circle(113, 248, 6, '#288164'),
      label(132, 255, tr('端口已连通', 'Port reachable'), 18),
    ];

  const lane = (y, { app, target, stroke, targetFill, targetInk, requests = [] }) => [
    card(35, y - 36, 168, 74),
    centered(119, y + 7, app, 19, ink, 600),
    line(`M203 ${y}H373m-9-8 9 8-9 8`, stroke),
    requests.map((x) => circle(x, y, 6, accent)),
    rect(389, y - 36, 177, 74, targetFill, { r: 12 }),
    centered(477, y + 7, target, 19, targetInk, 600),
  ];
  return [
    lane(108, {
      app: tr('测试浏览器', 'Test browser'),
      target: 'HTTP',
      stroke: accent,
      targetFill: accent,
      targetInk: 'white',
      requests: step === 2 ? [231, 280, 329] : [],
    }),
    lane(242, {
      app: tr('视频会议', 'Video call'),
      target: tr('原有设置', 'Unchanged'),
      stroke: '#adaaa5',
      targetFill: 'white',
      targetInk: ink,
    }),
  ];
}

function whiteboardScene(step) {
  const boxes = [
    [tr('选时段', 'Pick time'), '#f8e4c3'],
    [tr('确认', 'Confirm'), '#e2edec'],
    [tr('预约成功', 'Booked'), '#e1ecdb'],
  ];
  return [
    card(35, 46, 530, 265),
    boxes.map(([name, fill], i) => {
      const x = 57 + 174 * i;
      return [
        rect(x, 103, 137, 56, fill, { r: 9, stroke: '#62554d' }),
        centered(x + 68, 138, name, 18, ink, 600),
        i < 2 && line(`M${x + 137} 131h33l-6-6m6 6-6 6`, ink),
      ];
    }),
    step > 0 && [
      line('M299 159v59H123v-51l-6 7m6-7 6 7', accent),
      rect(172, 198, 90, 39, 'white', { r: 2 }),
      centered(218, 224, tr('改期', 'Reschedule'), 16, accent, 600),
    ],
    centered(
      300,
      282,
      step === 2 ? 'PNG      /      SVG' : tr('预约流程.excalidraw', 'Booking.excalidraw'),
      18,
      muted,
    ),
  ];
}

const scenes = {
  transtoany: (step) => transferSteps[step](),
  todoanything: todoScene,
  pasteanything: pasteScene,
  viaanything: proxyScene,
  'excalidraw-mac': whiteboardScene,
};

export function sceneFor({ slug }) {
  if (slug === 'captureanything') return captureLibrary(state.step, state.captureTheme);
  return el('svg', { viewBox: '0 0 600 362' }, duskGradient, scenes[slug](state.step));
}
