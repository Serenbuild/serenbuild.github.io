// 不展示界面的三个应用，各用一枚图形代表。

const shortcutKeys = `<div class="keys"><kbd>⌃</kbd><kbd>⌥</kbd><kbd>V</kbd></div>`;

const proxyRoutes = `<svg class="route" viewBox="0 0 500 230" role="img" aria-label="HTTP / SOCKS5"><path fill="none" stroke="#2f5866" stroke-width="4" d="M32 115H110C180 115 130 55 210 55H456M110 115C180 115 130 175 210 175H456"/><g fill="#2b5563"><circle cx="34" cy="115" r="13"/><circle cx="110" cy="115" r="7"/><circle cx="456" cy="55" r="8"/><circle cx="456" cy="175" r="8"/></g><g stroke="#71b4df" stroke-width="6" stroke-linecap="round" fill="none"><path class="trace" d="M32 115H110C180 115 130 55 210 55H456"/><path class="trace" d="M32 115H110C180 115 130 175 210 175H456"/></g><rect x="192" y="14" rx="20" width="220" height="82" fill="#e2eef6"/><rect x="192" y="134" rx="20" width="220" height="82" fill="#2f5866"/><g font-family="monospace" font-size="38" text-anchor="middle"><text x="302" y="68" fill="#2f5866">HTTP</text><text x="302" y="188" fill="#e2eef6">SOCKS5</text></g></svg>`;

const whiteboard = `<div class="board"><svg viewBox="0 0 460 255"><g stroke="#383530" stroke-width="3.1" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="287" cy="75" r="38" fill="#ffca72" stroke="none"/><path fill="#cce0d8" stroke="none" d="M41 151Q85 136 144 77L222 136L282 129L334 91L409 151Z"/><path class="pen" d="M44 150Q105 123 145 66Q190 114 229 132Q266 123 332 86Q365 109 410 145"/><path d="M70 151Q181 146 381 152M144 62l27 26M166 170l117 -1M269 27L260 12M315 31l14 -13M337 55l22 -6"/><path d="M85 64Q99 58 107 73Q111 58 126 56M194 53Q210 53 211 66Q219 54 232 56"/></g><text x="230" y="218" font-family="monospace" font-size="28" text-anchor="middle" fill="#423c34">.excalidraw</text></svg></div>`;

export const emblems = {
  pasteanything: shortcutKeys,
  viaanything: proxyRoutes,
  'excalidraw-mac': whiteboard,
};
