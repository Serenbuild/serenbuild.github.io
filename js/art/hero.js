// 首屏的闭眼与丝绸。眼睛由两组渐隐的曲线围出，丝绸是叠在上面的半透明色带。
const LINES_PER_LID = 44;
const SILK_THREADS = 31;

// t 从 0 到 1，曲线由眼睑边缘向外散开
const upperLid = (t) =>
  `M-120 ${510 - 220 * t} C126 ${525 - 220 * t} 194 ${432 - 86 * t} 322 ${310 - 56 * t} S527 ${138 - 136 * t} 700 ${173 - 94 * t} S922 ${102 - 70 * t} 1120 ${-15 - 69 * t}`;
const lowerLid = (t) =>
  `M-120 ${390 + 260 * t} C95 ${290 + 120 * t} 183 ${258 + 65 * t} 322 ${310 + 44 * t} S577 ${475 + 186 * t} 782 ${335 + 100 * t} S950 ${178 + 129 * t} 1160 ${145 + 168 * t}`;
const silkThread = (t) =>
  `M478 333 C697 ${324 + 54 * t} 694 ${-42 + 408 * t} 912 ${14 + 221 * t} Q1046 ${48 + 106 * t} 1150 ${-40 + 140 * t}`;

const spread = (count, draw) => Array.from({ length: count }, (_, i) => draw(i / (count - 1), i)).join('');

// 每组最靠近眼睛的那条线上，另有一道流动的高光
const lid = (curve, side) =>
  spread(LINES_PER_LID, (t, i) => {
    const id = `wave${side}x${i}`;
    const highlight = i === 0 ? `<use href="#${id}" style="animation-delay:-${5 * side}s"/>` : '';
    return `<path id="${id}" opacity="${0.68 * (1 - t) ** 1.35}" d="${curve(t)}"/>${highlight}`;
  });

const silk = () => spread(SILK_THREADS, (t) => `<path opacity="${0.09 + 0.15 * t}" d="${silkThread(t)}"/>`);

export const heroArt =
  () => `<svg id="air" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
<defs>
<linearGradient id="lid"><stop stop-color="#a86239" stop-opacity=".72"/><stop offset=".27" stop-color="#a86239" stop-opacity=".52"/><stop offset=".49" stop-color="#a86239" stop-opacity="0"/></linearGradient>
<linearGradient id="liner" gradientUnits="userSpaceOnUse" x1="440" y1="330" x2="1010" y2="90"><stop offset=".1" stop-color="#db4817"/><stop offset=".34" stop-color="#de5019" stop-opacity=".34"/><stop offset=".63" stop-color="#f87828" stop-opacity=".14"/><stop offset="1" stop-color="#ffad56" stop-opacity=".03"/></linearGradient>
<linearGradient id="silk"><stop stop-color="#f48743" stop-opacity="0"/><stop offset=".55" stop-color="#f47d32" stop-opacity=".12"/><stop offset="1" stop-color="#ffbd75" stop-opacity=".05"/></linearGradient>
<linearGradient id="fold" gradientUnits="userSpaceOnUse" x1="680" y1="146" x2="781" y2="284"><stop stop-color="#ffb16a" stop-opacity=".07"/><stop offset=".24" stop-color="#f67630" stop-opacity=".2"/><stop offset=".53" stop-color="#fff7e5" stop-opacity=".46"/><stop offset=".83" stop-color="#ee6b24" stop-opacity=".21"/><stop offset="1" stop-color="#f89450" stop-opacity="0"/></linearGradient>
</defs>
<g id="wind" fill="none" stroke-width=".85"><g stroke="#967553">${lid(upperLid, 0)}</g><g stroke="#c2783c">${lid(lowerLid, 1)}</g></g>
<path fill="none" stroke="url(#lid)" stroke-width="1.7" d="M322 312 C444 158 568 211 664 214.5 S822 174 926 118"/>
<path fill="url(#silk)" d="M451 333 C715 348 646 -33 1110 18 C864 174 868 378 451 333Z"/>
<g id="plume" fill="none" stroke="#ed7027" stroke-width=".8">${silk()}</g>
<path fill="url(#liner)" d="M309 302 C389 316 426 342 509 327 C678 296 728 76 913 53 Q1075 33 1150 -24 C1024 170 957 126 828 207 C735 265 661 335 510 337 C425 338 385 319 309 302Z"/>
<path fill="url(#fold)" d="M491 331 C720 312 710 43 992 55 Q1094 60 1150 10 C1001 226 837 142 711 263 Q628 343 491 331Z"/></svg>`;

/** 首屏滚出视野后暂停动画。 */
export function pauseWhenHidden(art) {
  new IntersectionObserver(([entry]) => art.classList.toggle('paused', !entry.isIntersecting)).observe(art);
}
