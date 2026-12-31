// 拼接 SVG 字符串的小工具。值为 undefined 的属性会被省略。
const attributes = (values) =>
  Object.entries(values)
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => ` ${name}="${value}"`)
    .join('');

// 子元素可以嵌套数组，也可以写成「条件 && 元素」；数字 0 要保留
const isContent = (child) => child !== false && child !== undefined;

export const el = (tag, values = {}, ...children) =>
  `<${tag}${attributes(values)}>${children.flat(Infinity).filter(isContent).join('')}</${tag}>`;

export const rect = (x, y, width, height, fill = 'white', { r, stroke } = {}) =>
  el('rect', { x, y, width, height, fill, rx: r, stroke });

export const circle = (cx, cy, r, fill) => el('circle', { cx, cy, r, fill });

export const text = (x, y, content, { size, fill, weight, anchor } = {}) =>
  el('text', { x, y, 'font-size': size, fill, 'font-weight': weight, 'text-anchor': anchor }, content);

/** 圆头圆角的线条。 */
export const line = (d, stroke, width = 2) =>
  el('path', {
    d,
    fill: 'none',
    stroke,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'stroke-width': width,
  });

/** 可直接放进 <img src> 的独立 SVG。 */
export const svgDataUri = (width, height, ...children) =>
  `data:image/svg+xml,${encodeURIComponent(
    el(
      'svg',
      {
        xmlns: 'http://www.w3.org/2000/svg',
        viewBox: `0 0 ${width} ${height}`,
        'font-family': 'Arial,PingFang SC,sans-serif',
      },
      ...children,
    ),
  ).replaceAll("'", '%27')}`;
