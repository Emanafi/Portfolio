// Build-time only: vite.config.js calls these to bake the page into dist/.
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export { headTags, llmsTxt, robotsTxt, sitemapXml } from './lib/seo';

export const render = () => renderToString(<App />);
