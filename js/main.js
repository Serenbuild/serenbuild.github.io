// 入口：按地址渲染页面，并统一处理点击。
import { apps } from './apps.js';
import { openZoom, refreshWindows } from './art/index.js';
import { chooseCaptureTool, watchCaptureDemo } from './capture/demo.js';
import { chooseCaptureTheme } from './capture/library.js';
import { $ } from './dom.js';
import { renderHome } from './home.js';
import { toggleLanguage, tr } from './i18n.js';
import { renderFooter, renderHeader } from './layout.js';
import { renderProduct, showStep, turnStep } from './product.js';
import { currentApp, currentSection } from './router.js';
import { state } from './state.js';

let shownApp;

function render() {
  const app = currentApp();
  shownApp = app;
  document.documentElement.lang = tr('zh-CN', 'en');
  document.title = app ? `${app.name} · XTASTE` : `XTASTE · ${tr('日常工具的分寸', 'Everyday Mac tools')}`;
  renderHeader();
  if (app) renderProduct(app);
  else renderHome();
  renderFooter(app);
  refreshWindows();
  watchCaptureDemo();
}

function navigate() {
  const changed = currentApp() !== shownApp;
  if (changed) {
    state.step = 0;
    $('dialog').close();
    render();
  }
  const target = document.getElementById(currentSection()) ?? $('#top');
  target.scrollIntoView({ behavior: changed ? 'instant' : 'auto' });
}

// 按钮用 data-action 声明动作，data-value 传参数
const actions = {
  language: () => {
    toggleLanguage();
    render();
  },
  transferMode: (value) => {
    state.transferMode = Number(value);
    refreshWindows();
  },
  todoTheme: (value) => {
    state.todoTheme = Number(value);
    refreshWindows();
  },
  captureTool: (value) => chooseCaptureTool(Number(value)),
  captureTheme: (value) => chooseCaptureTheme(Number(value)),
  step: (value) => showStep(Number(value)),
  turnStep: (value) => turnStep(Number(value)),
  zoom: (slug) => openZoom(apps.find((app) => app.slug === slug)),
  closeDialog: () => $('dialog').close(),
};

document.addEventListener('click', ({ target }) => {
  const button = target.closest('[data-action]');
  if (button) return actions[button.dataset.action](button.dataset.value);

  if (target === $('dialog')) return target.close(); // 点在图片以外的遮罩上

  // 再次点击当前地址的链接不会触发 hashchange，仍要滚回去
  const link = target.closest('a');
  if (link?.hash && link.href === location.href) navigate();
});
addEventListener('hashchange', navigate);

render();
if (location.hash) navigate();
