export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/** 把一组按钮中的第 index 个标为按下。 */
export const markPressed = (buttons, index) =>
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index));

export const externalLink = (href, label, className) =>
  `<a${className ? ` class="${className}"` : ''} href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
