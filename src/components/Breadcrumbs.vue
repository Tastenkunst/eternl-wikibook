<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { NavLink } from '@/lib/content';

const props = defineProps<{ items: NavLink[] }>();
const container = ref<HTMLElement | null>(null);
const maxLength = ref(Infinity);
let observer: ResizeObserver | undefined;
let disposed = false;

function shortened(title: string, limit: number): string {
  const characters = Array.from(title);
  return characters.length <= limit ? title : characters.slice(0, limit - 1).join('') + '…';
}

function updateMaxLength() {
  const nav = container.value;
  if (!nav || !nav.clientWidth) return;

  const context = document.createElement('canvas').getContext('2d');
  if (!context) return;
  const style = getComputedStyle(nav);
  context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;

  const separatorWidth = Array.from(nav.querySelectorAll<HTMLElement>('.breadcrumbs-separator'))
    .reduce((width, separator) => {
      const separatorStyle = getComputedStyle(separator);
      return width + separator.getBoundingClientRect().width +
        parseFloat(separatorStyle.marginLeft) + parseFloat(separatorStyle.marginRight);
    }, 0);
  const availableWidth = nav.clientWidth - separatorWidth - 1;
  const fits = (limit: number) => props.items.reduce(
    (width, item) => width + context.measureText(shortened(item.title, limit)).width, 0
  ) <= availableWidth;

  let limit = Math.max(...props.items.map(item => Array.from(item.title).length), 1);
  while (limit > 1 && !fits(limit)) limit--;
  maxLength.value = limit;
}

watch(() => props.items, async () => {
  await nextTick();
  updateMaxLength();
}, { flush: 'post' });

onMounted(() => {
  observer = new ResizeObserver(updateMaxLength);
  if (container.value) observer.observe(container.value);
  updateMaxLength();
  document.fonts?.ready.then(() => { if (!disposed) updateMaxLength(); });
});

onBeforeUnmount(() => {
  disposed = true;
  observer?.disconnect();
});
</script>

<template>
  <nav ref="container" class="breadcrumbs" aria-label="Parent pages">
    <ol>
      <li v-for="(item, index) in items" :key="item.routePath">
        <span v-if="index" class="breadcrumbs-separator" aria-hidden="true">›</span>
        <RouterLink :to="item.routePath" :title="item.title" :aria-label="item.title">{{ shortened(item.title, maxLength) }}</RouterLink>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumbs {
  min-width: 0;
  margin-bottom: 0.6rem;
  overflow: hidden;
  color: color-mix(in srgb, var(--color-text) 50%, var(--color-border));
  font-size: 0.875rem;
}
.breadcrumbs ol {
  display: flex;
  align-items: center;
  width: max-content;
  margin: 0;
  padding: 0;
  list-style: none;
}
.breadcrumbs li {
  display: flex;
  align-items: center;
  white-space: nowrap;
}
.breadcrumbs-separator {
  margin: 0 0.55rem;
}
.breadcrumbs a {
  color: inherit;
  text-decoration: none;
}
.breadcrumbs a:hover {
  color: color-mix(in srgb, var(--color-text) 60%, var(--color-border));
}
:global(html.light) .breadcrumbs a:hover {
  color: color-mix(in srgb, var(--color-text) 65%, var(--color-border));
}
.breadcrumbs a:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
  border-radius: 2px;
}
@media (min-width: 769px) {
  .breadcrumbs {
    position: relative;
    top: -0.75rem;
  }
}
@media (min-width: 901px) {
  .breadcrumbs {
    margin-bottom: 0.1rem;
  }
}
</style>
