// 语言：默认英文。网址里的 ?zh / ?en 优先于上次的选择。
const STORAGE_KEY = 'xtaste-language';

function initialLanguage() {
  if (location.search === '?zh') return 'zh';
  if (location.search === '?en') return 'en';
  try {
    return localStorage.getItem(STORAGE_KEY) === 'zh' ? 'zh' : 'en';
  } catch {
    return 'en'; // 浏览器禁用存储时照常显示
  }
}

let language = initialLanguage();

/** 就近写在代码里的短文案。 */
export const tr = (zh, en) => (language === 'zh' ? zh : en);

/** 从 { zh, en } 中取当前语言的内容。 */
export const pick = (copy) => copy[language];

export function toggleLanguage() {
  language = tr('en', 'zh');
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // 记不住选择也不影响本次浏览
  }
}
