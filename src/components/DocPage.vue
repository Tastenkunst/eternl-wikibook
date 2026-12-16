<script setup lang="ts">
import {
  computed,
  createApp,
  nextTick,
  onMounted,
  onBeforeUnmount,
  ref,
  watch
}                             from 'vue';
import { useRoute }           from 'vue-router';
import { useHead }            from '@unhead/vue';

import mediumZoom             from 'medium-zoom';

import {
  type NavItem,
  getDocByRoute,
  getParentNavigation,
  getPrevNext,
  plainTextExcerpt,
  plainTextTitle,
  resolveNavigationLink
}                             from '@/lib/content';
import { SITE_NAME, SITE_URL } from '@/lib/site';

import Toc                    from '@/components/Toc.vue';
import NavGrid                from '@/components/NavGrid.vue';
import StepsCarousel          from '@/components/StepsCarousel.vue';
import Breadcrumbs            from '@/components/Breadcrumbs.vue';

const route = useRoute();
const routePath = computed(() => normalizePath(route.path));
const doc = computed(() => getDocByRoute(routePath.value));
const parentNavigation = computed(() => getParentNavigation(routePath.value));
const prevNext = computed(() => getPrevNext(routePath.value));
const isDark = ref(false);

// Per-page <title>, description and canonical link. These end up in the
// pre-rendered HTML, which is what search engines and link previews read.
const pageTitle = computed(() => {
  if (!doc.value) return `Page not found | ${SITE_NAME}`;
  const title = plainTextTitle(doc.value.title);
  return doc.value.routePath === '/' || !title ? SITE_NAME : `${title} | ${SITE_NAME}`;
});
const pageDescription = computed(() => {
  if (!doc.value) return '';
  return doc.value.description
    || plainTextExcerpt(doc.value.html)
    || `${plainTextTitle(doc.value.title)}: articles in the ${SITE_NAME}.`;
});
const canonicalUrl = computed(() => {
  const path = doc.value?.routePath ?? routePath.value;
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
});

useHead({
  title: pageTitle,
  meta: () => doc.value
    ? [
        { name: 'description', content: pageDescription.value },
        { property: 'og:type', content: 'article' },
        { property: 'og:site_name', content: SITE_NAME },
        { property: 'og:title', content: pageTitle.value },
        { property: 'og:description', content: pageDescription.value },
        { property: 'og:url', content: canonicalUrl.value },
        { name: 'twitter:card', content: 'summary' }
      ]
    : [{ name: 'robots', content: 'noindex' }],
  link: () => doc.value ? [{ rel: 'canonical', href: canonicalUrl.value }] : []
});

const chevronSvg = '<svg class="doc-section-chevron" viewBox="0 0 24 24" fill="none" width="25px" height="25px"><path d="M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" /></svg>'

const defaultWelcomeBanner = {
  light: '/assets/pictures/v1-light.jpg',
  dark: '/assets/pictures/v1-dark.jpg'
};

let themeObserver: MutationObserver | null = null;

const coverSrc = computed(() => {
  const cover = doc.value?.cover;
  if (!cover) {
    return undefined;
  }
  if (typeof cover === 'string') {
    if (cover.endsWith('/pictures/v1-dark.jpg')) {
      return isDark.value ? defaultWelcomeBanner.dark : defaultWelcomeBanner.light;
    }
    return cover;
  }
  return isDark.value ? cover.dark || cover.light : cover.light || cover.dark;
});

const navigationItems = computed<NavItem[]>(() => {
  if (!doc.value) return [];

  // Fall A: Icons/Daten kommen fix und fertig als NavItem[] aus der content.ts
  if (doc.value.html.includes('[[child-nav]]')) {
    return doc.value.children || [];
  }

  // Fall B: Manuelle Kacheln via [[custom-nav]]
  const customNavRegex = /\[\[custom-nav\]\]([\s\S]*?)\[\[\/custom-nav\]\]/;
  const match = doc.value.html.match(customNavRegex);

  if (match) {
    const parser = new DOMParser();
    const tempDoc = parser.parseFromString(`<div>${match[1]}</div>`, 'text/html');
    const links = tempDoc.querySelectorAll('a');

    return Array.from(links).map((link, idx) => {
      const nextNode = link.nextSibling;
      const trailingText = (nextNode && nextNode.nodeType === Node.TEXT_NODE)
          ? nextNode.textContent
          : undefined;

      const resolved = resolveNavigationLink(
          link.textContent || '',
          link.getAttribute('href') || '',
          trailingText
      );

      // Wir bauen ein vollständiges NavItem Objekt zusammen
      return {
        id: `custom-nav-${idx}`,
        title: resolved.title,
        href: link.getAttribute('href') || '',
        routePath: resolved.routePath,
        external: resolved.external,
        icon: resolved.icon,
        children: [] // Pflichtfeld laut Interface
      };
    });
  }

  return [];
});

const processedDocHtml = computed(() => {
  if (!doc.value?.html) {
    return '';
  }

  // automatische navigation für child elemente (aus summary)
  if (doc.value.html.includes('[[child-nav]]')) {
    const childHtml = renderChildNavigation(doc.value.children);
    doc.value.html = doc.value.html.replace('[[child-nav]]', childHtml);
  }

  // manuelle navigation für im markdown übergebene elemente
  const customNavRegex = /\[\[custom-nav\]\]([\s\S]*?)\[\[\/custom-nav\]\]/g;

  doc.value.html = doc.value.html.replace(customNavRegex, (_, innerContent) => {
    // Wir suchen nach allen Links im inneren Bereich
    const linkRegex = /<a\s+(?:[^>]*?\s+)?href="([^"]*)"[^>]*>(.*?)<\/a>/g;
    const manualItems = [];
    let match;

    while ((match = linkRegex.exec(innerContent)) !== null) {
      const title = match[2].replace(/<[^>]*>?/gm, '').trim();
      let routePath = match[1];

      routePath = routePath.replace(/\.md$/, '');
      // Sicherstellen, dass der Pfad mit / beginnt, wenn es kein externer Link ist
      if (!routePath.startsWith('http') && !routePath.startsWith('/')) {
        routePath = '/' + routePath;
      }

      manualItems.push({ title, routePath });
    }

    return manualItems.length > 0 ? renderChildNavigation(manualItems) : '';
  });

  if (typeof document === 'undefined') {
    return doc.value.html;
  }

  // wenn frontmatter disableH2Collapse === true, dann h2 nicht in summary/detail-tags gewrappt
  if (doc.value.disableH2Collapse) {
    return stripSectionOpenMarkers(doc.value.html);
  }

  return wrapSections(doc.value.html);
});

const processedDocHtmlParts = computed(() => {
  if (!doc.value?.html) return { before: '', after: '' };

  let html = doc.value.html;

  // 1. H2-Wrapping (Einklapp-Logik)
  if (!doc.value.disableH2Collapse && typeof document !== 'undefined') {
    html = wrapSections(html);
  } else if (doc.value.disableH2Collapse) {
    html = stripSectionOpenMarkers(html);
  }

  // 2. Platzhalter finden (regex deckt beides ab)
  const navPlaceholderRegex = /\[\[child-nav\]\]|\[\[custom-nav\]\][\s\S]*?\[\[\/custom-nav\]\]/;

  // Wir splitten das HTML in zwei Teile
  const parts = html.split(navPlaceholderRegex);

  return {
    before: parts[0] || '',
    after: parts[1] || ''
  };
});

function stripSectionOpenMarkers(html: string): string {
  return html.replace(/\sdata-section-open="true"/g, '');
}

// hilfsfunktion für das erstellen von navigations kacheln
function renderChildNavigation(items?: Array<{ title: string; routePath: string; icon?: string }>) {
  if (!items || items.length === 0) return '';

  const links = items.map(item => `
    <a href="${item.routePath}" class="child-nav-card group no-underline">
      <div class="child-nav-title">${item.title}</div>
      <span class="child-nav-arrow">→</span>
    </a>
  `).join('');

  return `<div class="child-nav-grid">${links}</div>`;
}

function normalizePath(path: string): string {
  if (path.length > 1 && path.endsWith('/')) {
    return path.slice(0, -1);
  }
  return path;
}

function syncThemeState() {
  if (typeof document === 'undefined') {
    return;
  }
  const root = document.documentElement;
  const body = document.body;
  isDark.value = root.classList.contains('dark') || body.classList.contains('dark');
}

// für ausklappen eingeklappter h2, bei auswahl über toc
function handleHashChange() {
  const hash = window.location.hash.slice(1);
  if (!hash) return;

  const targetElement = document.getElementById(hash);
  if (targetElement) {
    // Suche das nächste Eltern-Element vom Typ <details>
    const parentDetails = targetElement.closest('details');
    if (parentDetails) {
      parentDetails.open = true;

      setTimeout(() => {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  }
}

let zoomInstance: any = null;
const mountedStepsCarousels: Array<{
  host: HTMLElement;
  app: ReturnType<typeof createApp>;
}> = [];

function cleanupStepsCarousels() {
  mountedStepsCarousels.forEach(({ app }) => app.unmount());
  mountedStepsCarousels.length = 0;
}

async function initStepsCarousels() {
  cleanupStepsCarousels();

  if (typeof document === 'undefined') {
    return;
  }

  await nextTick();

  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((host) => {
    try {
      const config = JSON.parse(host.dataset.carousel || '{}');
      const app = createApp(StepsCarousel, config);
      app.mount(host);
      mountedStepsCarousels.push({ host, app });
    } catch (error) {
      console.warn('Could not initialize a carousel.', error);
    }
  });
}

const initZoom = async () => {
  // 1. Aufräumen: Alte Zoom-Verbindungen lösen
  if (zoomInstance) {
    zoomInstance.detach();
  }

  const images = document.querySelectorAll('.doc-content img');

  images.forEach((img: any) => {
    if (img.closest('.steps-carousel')) {
      return;
    }

    const checkAndAttach = () => {
      // Nur zoomen, wenn das Originalbild breiter ist als die Anzeige im Browser
      // (Wir geben 10px Puffer für Rundungsdifferenzen)
      if (img.naturalWidth > img.clientWidth + 50) {
        if (!zoomInstance) {
          zoomInstance = mediumZoom({
            margin: 24,
            background: 'rgba(0, 0, 0, 0.8)'
          });
        }
        zoomInstance.attach(img);
        img.style.cursor = 'zoom-in';
      } else {
        img.style.cursor = 'default';
      }
    };

    if (img.complete) {
      checkAndAttach();
    } else {
      img.onload = checkAndAttach;
    }
  });
};

onMounted(() => {
  syncThemeState();
  if (typeof document === 'undefined') {
    return;
  }
  themeObserver = new MutationObserver(syncThemeState);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class']
  });

  // Reagiere auf Klicks im TOC (URL Hash ändert sich)
  window.addEventListener('hashchange', handleHashChange);
  // Prüfe beim ersten Laden, falls die URL bereits einen Hash hat
  if (window.location.hash) {
    handleHashChange();
  }
});

onBeforeUnmount(() => {
  themeObserver?.disconnect();
  cleanupStepsCarousels();

  window.removeEventListener('hashchange', handleHashChange);

  if (zoomInstance) zoomInstance.detach();
});

watch(() => doc.value?.html, async () => {
  // Carousels and image zoom only exist in the browser.
  if (import.meta.env.SSR) return;
  await nextTick();
  await initStepsCarousels();
  initZoom();
}, { immediate: true });

function wrapSections(html: string): string {
  const container = document.createElement('div');
  container.innerHTML = html;
  const serializer = new XMLSerializer();
  const nodes = Array.from(container.childNodes);
  let intro = '';
  const sections: Array<{ headingHtml: string; content: string; open: boolean }> = [];
  let current: { headingHtml: string; content: string; open: boolean } | null = null;

  nodes.forEach((node) => {
    if (node.nodeType === Node.ELEMENT_NODE && (node as Element).tagName === 'H2') {
      if (current) {
        sections.push(current);
      }
      const heading = node as HTMLElement;
      const open = heading.dataset.sectionOpen === 'true';
      heading.removeAttribute('data-section-open');
      current = {
        headingHtml: heading.outerHTML,
        content: '',
        open,
      };
    } else if (current) {
      current.content += serializer.serializeToString(node);
    } else {
      intro += serializer.serializeToString(node);
    }
  });

  if (current) {
    sections.push(current);
  }

  if (!sections.length) {
    return html;
  }

  // wenn length gleich 1 keine ein-/ausklapp funktionalität für h2
  if (sections.length <= 1) {
    return html;
  }

  let result = intro;
  sections.forEach((section) => {
    result += `
<details class="doc-section"${section.open ? ' open' : ''}>
  <summary class="doc-section-summary">
<!--    <img-->
<!--      class="doc-section-chevron"-->
<!--      src="/assets/icons/ChevronDown.svg"-->
<!--      alt=""-->
<!--      role="presentation"-->
<!--      aria-hidden="true"-->
<!--    />-->
    ${chevronSvg}
    ${section.headingHtml}
  </summary>
  <div class="doc-section-content">
    ${section.content}
  </div>
</details>`;
  });

  return result;
}
</script>

<template>
  <section v-if="doc" class="doc-main-grid grid gap-8 lg:grid-cols-[minmax(0,1fr)_220px]">
    <article class="doc-card flex flex-col">
      <div v-if="coverSrc" class="mb-6 overflow-hidden rounded-2xl border border-ink-10">
        <img :src="coverSrc" alt="" class="banner-image h-48 w-full object-cover" />
      </div>

      <Breadcrumbs v-if="parentNavigation.length" :items="parentNavigation" />

      <header class="mb-1.5">
<!--        <p v-if="doc.description" class="text-sm text-ink-70">{{ doc.description }}</p>-->
<!--        <h1 class="font-display text-3xl color-primary sm:text-4xl mb-0">{{ doc.title }}</h1>-->
        <h1 v-html="doc.title" class="font-display text-3xl color-primary sm:text-4xl mb-0"></h1>
        <p v-if="doc.description" class="text-s text-ink-70 italic mb-0">{{ doc.description }}</p>
      </header>

<!--      <div class="mb-8 lg:hidden" v-if="doc.toc.length">-->
<!--        <Toc :items="doc.toc" />-->
<!--      </div>-->

<!--      <div class="doc-content flex-grow" v-html="processedDocHtml"></div>-->
      <div class="doc-content flex-grow">
        <div v-html="processedDocHtmlParts.before"></div>

        <NavGrid
          v-if="navigationItems.length > 0"
          :items="navigationItems"
          :show-section-heading="doc.html.includes('[[child-nav]]')"
        />

        <div v-html="processedDocHtmlParts.after"></div>

        <footer v-if="doc.footnotesHtml" class="doc-footer" v-html="doc.footnotesHtml"></footer>
      </div>

      <div class="mt-12 flex items-center justify-between gap-4 border-t border-ink-10 pt-6 text-sm">
        <RouterLink
          v-if="prevNext.prev"
          :to="prevNext.prev.routePath"
          class="bottom-nav rounded-full border text-ink-50 border-ink-40 px-4 py-2 transition hover:border-ink-80"
        >
          ← {{ prevNext.prev.title }}
        </RouterLink>
        <span v-else></span>
        <RouterLink
          v-if="prevNext.next"
          :to="prevNext.next.routePath"
          class="bottom-nav rounded-full border text-ink-50 border-ink-40 px-4 py-2 text-right transition hover:border-ink-80"
        >
          {{ prevNext.next.title }} →
        </RouterLink>
      </div>
    </article>

    <aside class="hidden lg:block">
      <Toc v-if="doc.toc.length" :items="doc.toc" />
    </aside>
  </section>

  <section v-else class="doc-card">
    <h1 class="font-display text-2xl">Page not found</h1>
    <p class="mt-2 text-sm text-ink-70">The requested page is not in SUMMARY.md.</p>
  </section>
</template>
<style scoped>
.bottom-nav{
  color: color-mix(var(--color-text) 40%, transparent);
}
.bottom-nav:hover{
  color: color-mix(var(--color-text) 45%, transparent);
}
</style>
