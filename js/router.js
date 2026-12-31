import { apps } from './apps.js';
import { tr } from './i18n.js';

// 地址形如 #captureanything/download；没有应用名时是首页。
const segments = () => location.hash.slice(1).split('/');

export const currentApp = () => apps.find(({ slug }) => slug === segments()[0]);

export const homeLink = (section = 'top') => `#${section}`;
export const appLink = ({ slug }, section) => `#${slug}${section ? `/${section}` : ''}`;

/** 指向当前页面内的某一节。 */
export const sectionLink = (section) => {
  const app = currentApp();
  return app ? appLink(app, section) : homeLink(section);
};

export const currentSection = () => (currentApp() ? segments()[1] : location.hash.slice(1));

export const readmeLink = ({ repo }) => `${repo}/blob/main/${tr('README.zh-CN.md', 'README.md')}`;
