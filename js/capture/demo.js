// CaptureAnything 的门票演示：同一张票，四种处理方式。
import { currentApp } from '../router.js';
import { $, $$, markPressed } from '../dom.js';
import { tr } from '../i18n.js';
import { state } from '../state.js';

const MASK = 0;
const TEXT = 1;
const SCROLL = 2;
const RECORD = 3;

// 每种工具：图标、名称、首页的一句场景、详情页的操作说明
const tools = () => [
  {
    icon: 'M2 2l20 20M9.7 5.3Q16 3 22 12l-2.7 3.6M6 6.6Q3.8 8.2 2 12q7 11 16 5.6M9 9a4 4 0 0 0 6 6',
    name: tr('打码', 'Mask'),
    scenario: tr('发给朋友前，把票上的邮箱遮住。', 'Cover your email before the ticket goes to a friend.'),
    howTo: tr(
      '按 M 查找手机号、邮箱等信息。逐处检查，回车确认，漏掉的用实色遮挡补上。',
      'Press M to find phone numbers, emails and the like. Check each one, press Return, then cover anything missed with a solid block.',
    ),
  },
  {
    icon: 'M3 8V5Q3 3 5 3H8M16 3h3q2 0 2 2v3M21 16v3q0 2-2 2h-3M8 21H5q-2 0-2-2v-3M7 8h10M12 8v9m-2 0h4',
    name: tr('取字', 'Text'),
    scenario: tr('只复制地址，直接粘贴到地图里。', 'Copy just the address and paste it into Maps.'),
    howTo: tr(
      '在图里划过地址，松手就复制。要先校对整段，点「取字」再编辑。',
      'Drag across the address and let go to copy it. To check a whole passage first, choose Text and edit it there.',
    ),
  },
  {
    icon: 'M5 3v18m-3-15 3-3 3 3M2 18l3 3 3-3M11 5h10M11 10h8M11 15h10M11 20h6',
    name: tr('长图', 'Scroll'),
    scenario: tr(
      '节目单有好几屏？向下滚，接成一张图。',
      'A lineup several screens long? Scroll down and keep it as one image.',
    ),
    howTo: tr(
      '框住节目单，向下滚动，点「完成」复制长图。自动滚动需要辅助功能权限。',
      'Frame the lineup, scroll down and choose Done to copy one long image. Auto-scroll needs Accessibility permission.',
    ),
  },
  {
    icon: 'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0',
    name: tr('录屏', 'Record'),
    scenario: tr(
      '路线说不清？录下从车站到南门的走法。',
      'Hard to explain the way? Record the route from the station to the south gate.',
    ),
    howTo: tr(
      '框住操作区域，按 R 开始录屏。停止后可直接粘贴 MP4，系统声音默认关闭。',
      'Frame the area and press R to record. When you stop, the MP4 is ready to paste. System audio is off by default.',
    ),
  },
];

const hint = () => {
  const { scenario, howTo } = tools()[state.captureTool];
  return `<b>${tr('功能示意', 'Demo')}</b>  ·  ${currentApp() ? howTo : scenario}`;
};

// 海报定义为 #ca-night，截图库的缩略图也引用它
const poster = () => `<defs>
 <linearGradient id="evening" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#720937"/><stop offset=".54" stop-color="#ca2358"/><stop offset="1" stop-color="#fc96a1"/></linearGradient>
 <clipPath id="ca-window"><rect x="23" y="45" width="554" height="224"/></clipPath>
 <clipPath id="ca-print"><rect width="207" height="224"/></clipPath>
 <g id="ca-night" clip-path="url(#ca-print)">
 <path d="M0 0H207V224H0Z" fill="url(#evening)"/>
 <circle cx="105" cy="100" r="58" fill="#ffe5d5"/>
 ${Array.from({ length: 12 }, (_, i) => `<circle cx="105" cy="100" r="${64 + i * 5.4}" stroke="#fff4cf" opacity="${0.4 - 0.023 * i}" stroke-width="1" fill="none"/>`).join('')}
 <path d="M0 118L27 104 64 127 108 92 151 125 189 104 207 119V224H0" fill="#ed657b"/>
 <path d="M0 95L75 146 131 120 162 139 207 111V224H0" fill="#bd174c"/>
 <path d="M0 139L35 131 105 161 207 125V224H0" fill="#72133b"/>
 <path d="M0 155Q55 151 104 168T207 146V224H0" fill="#410e2c"/>
 ${Array.from({ length: 13 }, (_, i) => `<path d="M-8 ${153 + i * 5} Q38 ${151 + i * 3} 97 ${169 + i * 4} T225 ${136 + i * 7}" fill="none" stroke="#ffacb9" stroke-width="1.15" opacity=".55"/>`).join('')}
 <g fill="#fff5df"><path d="M32 24l2 9 9 2-9 2-2 9-2-9-9-2 9-2zM166 42l1 5 5 1-5 1-1 5-1-5-5-1 5-1z"/><circle cx="143" cy="23" r="2"/><circle cx="48" cy="64" r="1.8"/></g>
 </g></defs>`;

const ticketFront = (tool) => {
  const selection = `<rect class="ca-sweep" x="252" y="151" width="${tr(214, 253)}" height="31" fill="#007aff" opacity=".24"/><g transform="translate(${tr(461, 500)} 150)"><path class="ca-caret" d="M0 0h10M5 0v33M0 33h10" stroke="#373339" fill="none" stroke-width="2"/></g>`;
  const markup = `<rect class="ca-mask" x="253" y="217" width="181" height="25" rx="2" fill="#332c30"/><ellipse cx="353" cy="126" rx="109" ry="23" stroke-width="3" stroke="#ff3b30" fill="none" class="ca-draw" pathLength="1"/>`;
  return `<text x="255" y="95" font-size="32" font-weight="700" letter-spacing="-.9">${tr('山间音乐会', 'Mountain Echoes')}</text>
 <text x="256" y="134" fill="#a82048" font-size="22" font-weight="600">${tr('周六', 'Saturday')}  ·  19:30</text>
 ${tool === TEXT ? selection : ''}
 <text x="256" y="175" font-size="22">${tr('松林路 36 号 · 南门', '36 Pine Rd · South Gate')}</text><path d="M255 199H550" stroke="#e8d4dd" stroke-width="1.4" stroke-dasharray="5 5"/>
 <text x="256" y="236" font-size="19" fill="#806372">lee@example.org</text>
 ${tool === MASK ? markup : ''}`;
};

const lineup = () => {
  const program = [
    ['18:30', tr('开场', 'Doors open')],
    ['19:30', tr('弦乐四重奏', 'String quartet')],
    ['20:00', tr('中场休息', 'Interval')],
    ['20:15', tr('钢琴独奏', 'Piano solo')],
    ['21:00', tr('返场', 'Encore')],
    ['21:15', tr('散场', 'Close')],
  ];
  const rows = program.map(([time, name], i) => {
    const y = 133 + i * 43;
    return `<text x="254" y="${y}" font-size="20" fill="#ab1b43" font-weight="600">${time}</text><text x="347" y="${y}" font-size="20">${name}</text><path d="M255 ${y + 13}H555" stroke="#e8d4dd"/>`;
  });
  return `<g class="ca-flow"><text x="254" y="91" font-size="29" font-weight="700">${tr('演出安排', 'Tonight’s lineup')}</text>${rows.join('')}</g>`;
};

const routeMap =
  () => `<g stroke="#ddb5c6" stroke-width="9" fill="none"><path d="M227 100H580M227 183H580M263 285L305 33M402 35V282M511 271L533 35"/><path d="M302 236V183H402V100H506" class="ca-draw" stroke="#d1244f" stroke-linejoin="round" stroke-linecap="round" pathLength="1"/></g>
 <circle cx="302" cy="235" r="10" fill="#d1244f" stroke="white" stroke-width="4"/><path d="M506 107Q470 66 506 63Q542 66 506 107Z" fill="#ab1b43"/><circle cx="506" cy="79" r="5" fill="white"/>
 <rect x="417" y="114" width="144" height="37" rx="10" fill="white"/><text x="489" y="139" font-size="21" text-anchor="middle">${tr('剧场南门', 'South Gate')}</text>`;

const selectionHandles = [
  [23, 45],
  [300, 45],
  [577, 45],
  [577, 157],
  [577, 269],
  [300, 269],
  [23, 269],
  [23, 157],
]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.7" fill="#d1244f" stroke="white" stroke-width="2"/>`)
  .join('');

function capturedFrame() {
  const tool = state.captureTool;
  const recording = tool === RECORD;
  const content = tool === SCROLL ? lineup() : recording ? routeMap() : ticketFront(tool);
  return `<svg viewBox="0 0 600 290" font-family="Arial,PingFang SC,sans-serif" fill="#39252e">${poster()}
 <g clip-path="url(#ca-window)"><path d="M23 45H577V269H23Z" fill="#fff"/>
 <use href="#ca-night" x="23" y="45"/>
 ${content}</g>
 <rect x="23" y="45" width="554" height="224" fill="none" stroke="#000" stroke-opacity=".24" stroke-width="4"/>
 <rect x="23" y="45" width="554" height="224" fill="none" stroke="#d1244f" stroke-width="2.2"/>
 ${selectionHandles}
 <rect x="25" y="2" width="124" height="32" rx="8" fill="#f7f0f3"/>
 ${recording ? '<circle class="ca-pulse" cx="48" cy="18" r="6" fill="#ff4653"/>' : ''}
 <text x="${recording ? 95 : 87}" y="24" font-size="18" font-weight="600" fill="#70535e" text-anchor="middle">${recording ? '00:08' : '1108 × 448'}</text>
 </svg>`;
}

export function captureDemo() {
  const buttons = tools().map(
    ({ icon, name }, i) =>
      `<button type="button" aria-pressed="${i === state.captureTool}" data-action="captureTool" data-value="${i}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icon}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>${name}</button>`,
  );
  return `<div class="ca-demo">
    <div class="ca-art" aria-hidden="true">${capturedFrame()}</div>
    <div class="ca-bar" role="group" aria-label="${tr('切换功能示意', 'Choose a demo')}">${buttons.join('')}</div>
    <span class="ca-note" aria-live="polite">${hint()}</span>
  </div>`;
}

export function chooseCaptureTool(tool) {
  state.captureTool = tool;
  const demo = $('.ca-demo');
  markPressed($$('button', demo), tool);
  $('.ca-art', demo).innerHTML = capturedFrame();
  $('.ca-note', demo).innerHTML = hint();
  playDemo(demo);
}

// ---- 动效：滑过文字、盖上遮挡、画出圈线或路线 ----

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function playDemo(demo) {
  if (reducedMotion.matches) return;
  const [sweep, caret, mask, stroke] = ['.ca-sweep', '.ca-caret', '.ca-mask', '.ca-draw'].map((selector) =>
    $(selector, demo),
  );
  const play = (node, frames, duration, delay = 0) =>
    node.animate(frames, { duration, delay, easing: 'cubic-bezier(.35,0,.2,1)', fill: 'backwards' });
  const unfold = { transform: ['scaleX(0)', 'scaleX(1)'] };

  if (sweep) {
    const width = sweep.width.baseVal.value;
    play(sweep, unfold, 910);
    play(caret, { transform: [`translateX(-${width}px)`, 'translateX(0)'] }, 910);
  }
  if (mask) play(mask, unfold, 480);
  // 打码时先遮挡，再画圈
  if (stroke) play(stroke, { strokeDashoffset: [1, 0] }, mask ? 620 : 1500, mask ? 430 : 0);
}

const firstView = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || !target.isConnected) continue;
      playDemo(target);
      firstView.unobserve(target);
    }
  },
  { threshold: 0.4 },
);

/** 每次渲染后调用：首次进入视野时播放，鼠标移入或键盘聚焦时重播。 */
export function watchCaptureDemo() {
  firstView.disconnect();
  const demo = $('.ca-demo');
  if (!demo) return;
  firstView.observe(demo);

  const replay = () => {
    const playing = $('.ca-art svg', demo).getAnimations({ subtree: true }).length > 0;
    if (!playing) playDemo(demo);
  };
  const host = demo.closest('article, .visual');
  host.addEventListener('pointerenter', ({ pointerType }) => pointerType === 'mouse' && replay());
  host.addEventListener('focusin', ({ relatedTarget }) => !host.contains(relatedTarget) && replay());
}
