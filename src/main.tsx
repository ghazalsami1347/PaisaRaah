import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/bricolage-grotesque/index.css';
import '@fontsource-variable/plus-jakarta-sans/index.css';
import '@fontsource-variable/noto-sans-devanagari/index.css';
import './styles/site.css';
import { App } from './App';
import { currentPage, siteConfig } from './config/site';

const prefix = document.documentElement.dataset.root || '/';
const base = new URL(prefix, location.href).pathname;
const route = currentPage(location.pathname, base);
try {
  if (route.lang === 'en' && route.page === 'home' && !location.hash &&
    performance.getEntriesByType('navigation').some(entry => (entry as PerformanceNavigationTiming).type === 'navigate') &&
    localStorage.getItem('paisaraah-language') === 'hi') {
    location.replace(base + 'hi/' + location.search);
  }
} catch { /* storage can be unavailable */ }
document.documentElement.lang = route.lang + '-IN';
const root = document.getElementById('root')!;
const app = <App {...route} prefix={prefix} config={siteConfig(import.meta.env, import.meta.env.DEV)}/>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
