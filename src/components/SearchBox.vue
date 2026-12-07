<script setup lang="ts">
import {
  computed,
  nextTick,
  ref,
  onMounted,
  onUnmounted,
  watch
}                             from 'vue';
import { useRouter }          from 'vue-router';
import {
  searchIndex,
  type SearchEntry
}                             from '@/lib/content';

const router                  = useRouter();
const query                   = ref('');
const searchContainer         = ref<HTMLElement | null>(null);
const resultsContainer        = ref<HTMLElement | null>(null);
const selectedIndex           = ref(-1);
const canScrollUp             = ref(false);
const canScrollDown           = ref(false);
let resultsResizeObserver: ResizeObserver | null = null;

function updateScrollHints(): void {
  const container = resultsContainer.value;
  canScrollUp.value = !!container && container.scrollTop > 1;
  canScrollDown.value = !!container && container.scrollHeight - container.scrollTop - container.clientHeight > 1;
}

const results = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (q.length < 2) return [] as SearchEntry[];
  const titleMatches: SearchEntry[] = [];
  const contentMatches: SearchEntry[] = [];
  for (const entry of searchIndex) {
    if (entry.title.toLowerCase().includes(q)) titleMatches.push(entry);
    else if (entry.text.toLowerCase().includes(q)) contentMatches.push(entry);
  }
  return [...titleMatches, ...contentMatches];
});

watch(results, async () => {
  selectedIndex.value = -1;
  await nextTick();
  if (resultsContainer.value) resultsContainer.value.scrollTop = 0;
  updateScrollHints();
});

watch(resultsContainer, (container, previous) => {
  if (previous) resultsResizeObserver?.unobserve(previous);
  if (container) resultsResizeObserver?.observe(container);
  updateScrollHints();
}, { flush: 'post' });

const showDropdown = computed(() => query.value.trim().length >= 2);

function closeSearch() {
  query.value = '';
  selectedIndex.value = -1;
}

function goTo(entry: SearchEntry): void {
  closeSearch();
  router.push(entry.routePath);
}

function scrollToSelectedResult(): void {
  nextTick(() => {
    resultsContainer.value?.querySelectorAll('button')[selectedIndex.value]
      ?.scrollIntoView({ block: 'nearest' });
  });
}

function handleClickOutside(event: MouseEvent) {
  if (searchContainer.value && !searchContainer.value.contains(event.target as Node)) {
    closeSearch();
  }
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    closeSearch();
    return;
  }

  if (event.key === 'ArrowDown') {
    event.preventDefault(); // Verhindert Cursor-Bewegung im Input
    if (selectedIndex.value < results.value.length - 1) {
      selectedIndex.value++;
      scrollToSelectedResult();
    }
  }
  else if (event.key === 'ArrowUp') {
    event.preventDefault();
    if (selectedIndex.value > 0) {
      selectedIndex.value--;
      scrollToSelectedResult();
    }
  }
  else if (event.key === 'Enter') {
    if (results.value.length > 0) {
      // Wenn nichts selektiert ist (-1), nimm den ersten Eintrag (0)
      const indexToOpen = selectedIndex.value >= 0 ? selectedIndex.value : 0;
      goTo(results.value[indexToOpen]);
    }
  }
}

onMounted(() => {
  resultsResizeObserver = new ResizeObserver(updateScrollHints);
  if (resultsContainer.value) resultsResizeObserver.observe(resultsContainer.value);
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  resultsResizeObserver?.disconnect();
  document.removeEventListener('click', handleClickOutside);
});

const formatPath = (path: string) => path.replaceAll('/content/', '');
</script>

<template>
  <form
      ref="searchContainer"
      class="relative w-full sm:w-64"
      role="search"
      @submit.prevent
  >
    <label class="sr-only" for="doc-search">Search documentation</label>

<!--    <input-->
<!--        id="doc-search"-->
<!--        v-model="query"-->
<!--        type="search"-->
<!--        placeholder="Search docs"-->
<!--        class="w-full rounded-full border border-ink-40 px-4 py-2 text-sm text-ink shadow-sm outline-none transition focus:border-ink-40"-->
<!--        @keydown="onKeydown"-->
<!--    />-->

    <input
        id="doc-search"
        :value="query"
        type="search"
        placeholder="Search docs"
        class="w-full rounded-full border border-ink-40 px-4 py-2 text-sm text-ink shadow-sm outline-none transition focus:border-ink-40"
        @input="query = ($event.target as HTMLInputElement).value"
        @keydown="onKeydown"
    />

    <div
        v-if="showDropdown"
        class="absolute right-0 top-full z-20 mt-2 w-full overflow-hidden rounded-2xl border border-ink-10 bg-ivory-95 shadow-soft"
    >
      <div v-if="results.length" class="search-results-frame" :class="{ 'can-scroll-up': canScrollUp, 'can-scroll-down': canScrollDown }">
        <div ref="resultsContainer" class="search-results p-2" @scroll.passive="updateScrollHints">
          <button
            v-for="(entry, index) in results"
            :key="entry.routePath"
            type="button"
            class="w-full rounded-xl px-3 py-2 text-left text-sm transition"
            :class="{ 'bg-active-selection': selectedIndex === index, 'text-ink-80': selectedIndex !== index }"
            @click="goTo(entry)"
            @mouseenter="selectedIndex = index"
        >
            <span class="font-medium text-ink">{{ entry.title }}</span>
            <p class="text-xs text-ink-60">{{ formatPath(entry.routePath) }}</p>
          </button>
        </div>
      </div>
      <p v-else class="px-3 py-3 text-xs text-ink-60">No results yet.</p>
    </div>
  </form>
</template>

<style scoped>

#doc-search {
  background: var(--color-bg-search);
}

.search-results-frame {
  position: relative;
}
.search-results-frame::before,
.search-results-frame::after {
  position: absolute;
  left: 0;
  right: 0.5rem;
  height: 1.5rem;
  z-index: 1;
  content: '';
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s ease;
}
.search-results-frame::before {
  top: 0;
  background: linear-gradient(to bottom, var(--color-panel), transparent);
}
.search-results-frame::after {
  bottom: 0;
  background: linear-gradient(to top, var(--color-panel), transparent);
}
.search-results-frame.can-scroll-up::before,
.search-results-frame.can-scroll-down::after {
  opacity: 1;
}
.search-results {
  max-height: min(32rem, calc(100dvh - 5.5rem));
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--color-text) 28%, transparent) transparent;
  overscroll-behavior: contain;
}
.search-results::-webkit-scrollbar {
  width: 5px;
}
.search-results::-webkit-scrollbar-track {
  background: transparent;
}
.search-results::-webkit-scrollbar-thumb {
  border-radius: 999px;
  background: color-mix(in srgb, var(--color-text) 28%, transparent);
}
.search-results::-webkit-scrollbar-thumb:hover {
  background: color-mix(in srgb, var(--color-text) 45%, transparent);
}
.search-results button {
  overflow-wrap: anywhere;
}

.bg-active-selection,
button:hover {
  background: var(--color-link-hover);
  cursor: pointer;
}

input[type="search"]::-webkit-search-cancel-button {
  -webkit-appearance: none;
  height: 0.75rem;
  width: 0.75rem;
  background-color: currentColor;
  -webkit-mask-image: url("/assets/icons/Cancel01.svg");
  mask-image: url("/assets/icons/Cancel01.svg");
  -webkit-mask-size: contain;
  mask-size: contain;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  cursor: pointer;
}
</style>
