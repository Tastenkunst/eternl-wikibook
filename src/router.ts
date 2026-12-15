import type { RouteRecordRaw, RouterScrollBehavior } from 'vue-router';
import DocPage from '@/components/DocPage.vue';

// vite-ssg creates the router itself (web history in the browser, memory
// history while pre-rendering), so this file only exports its options.
export const routes: RouteRecordRaw[] = [
  {
    path: '/:pathMatch(.*)*',
    name: 'doc',
    component: DocPage
  }
];

export const scrollBehavior: RouterScrollBehavior = (to, _from, savedPosition) => {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (savedPosition) {
    return savedPosition;
  }
  if (to.hash) {
    return { el: to.hash, behavior: prefersReducedMotion ? 'auto' : 'smooth' };
  }
  return { top: 0 };
};
