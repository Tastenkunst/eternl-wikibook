import { ViteSSG }            from 'vite-ssg';
import App                    from './App.vue';
import { routes, scrollBehavior } from './router';
import { initWiki, flatNav }  from './lib/content'
import './styles.css';

// In the browser this hydrates the pre-rendered page. During `npm run build`
// vite-ssg calls it once per page to render the static HTML.
export const createApp = ViteSSG(
  App,
  { routes, scrollBehavior },
  async () => {
    await initWiki();
  }
);

// The router only has a catch-all route, so tell vite-ssg which pages exist:
// every page listed in content/SUMMARY.md, plus the "Page not found" page.
export async function includedRoutes(): Promise<string[]> {
  await initWiki();

  const paths = new Set(flatNav.map((item) => item.routePath));
  paths.add('/404');

  return [...paths];
}
