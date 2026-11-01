<script setup lang="ts">
import { withBase } from "vitepress";
import { computed, onMounted, onUnmounted, ref } from "vue";
import ShowcaseLink from "./ShowcaseLink.vue";
import type { ShowcaseBrand, ShowcaseHeaderContent } from "./types";

const props = defineProps<{
  brand: ShowcaseBrand;
  content: ShowcaseHeaderContent;
  paused: boolean;
}>();
defineEmits<{ togglePause: [] }>();

const navigation = ref<HTMLElement>();
const measurements = ref<HTMLElement>();
const overflow = ref<HTMLDetailsElement>();
const visibleCount = ref(props.content.links.length + 1);
const visibleLinks = computed(() =>
  props.content.links.slice(0, Math.max(0, visibleCount.value - 1)),
);
const overflowLinks = computed(() =>
  props.content.links.slice(Math.max(0, visibleCount.value - 1)),
);
const hasOverflow = computed(
  () => visibleCount.value < props.content.links.length + 1,
);
let observer: ResizeObserver | undefined;

function updateOverflow() {
  const nav = navigation.value;
  const measure = measurements.value;
  const download = nav?.querySelector<HTMLElement>(".header-download");
  if (!nav || !measure || !download) return;

  const widths = [...measure.children].map(
    (element) => element.getBoundingClientRect().width,
  );
  const gap = parseFloat(getComputedStyle(nav).columnGap) || 0;
  const downloadWidth = download.getBoundingClientRect().width;
  const total = widths.reduce((sum, width) => sum + width + gap, downloadWidth);
  if (total <= nav.clientWidth) {
    visibleCount.value = widths.length;
    if (overflow.value) overflow.value.open = false;
    return;
  }

  // Reserve the icon button and its gap before filling the remaining space.
  let used = downloadWidth + 40 + gap;
  let count = 0;
  for (const width of widths) {
    if (used + width + gap > nav.clientWidth) break;
    used += width + gap;
    count++;
  }
  visibleCount.value = count;
}

function closeMenu(restoreFocus = false) {
  if (!overflow.value) return;
  overflow.value.open = false;
  if (restoreFocus) overflow.value.querySelector("summary")?.focus();
}

function onOutsideClick(event: PointerEvent) {
  if (event.target instanceof Node && !overflow.value?.contains(event.target))
    closeMenu();
}

onMounted(() => {
  observer = new ResizeObserver(updateOverflow);
  if (navigation.value) observer.observe(navigation.value);
  if (measurements.value) observer.observe(measurements.value);
  document.addEventListener("pointerdown", onOutsideClick);
  updateOverflow();
});
onUnmounted(() => {
  observer?.disconnect();
  document.removeEventListener("pointerdown", onOutsideClick);
});
</script>

<template>
  <header class="showcase-header">
    <a class="brand" :href="withBase(brand.href)" :aria-label="brand.linkLabel">
      <img :src="withBase(brand.logo)" alt="" width="36" height="36" />
      <span
        ><strong>{{ brand.name }}</strong
        ><small>{{ brand.tagline }}</small></span
      >
    </a>
    <nav
      ref="navigation"
      class="header-links"
      :aria-label="content.navigationLabel"
    >
      <button
        v-if="visibleCount > 0"
        type="button"
        class="motion-toggle"
        :aria-pressed="paused"
        @click="$emit('togglePause')"
      >
        {{ paused ? content.resumeLabel : content.pauseLabel }}
      </button>
      <ShowcaseLink
        v-for="link in visibleLinks"
        :key="link.href"
        :link="link"
      />
      <details
        v-if="hasOverflow"
        ref="overflow"
        class="header-overflow"
        @keydown.esc.prevent.stop="closeMenu(true)"
      >
        <summary aria-label="更多导航" title="更多导航">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <circle cx="5" cy="12" r="1.5" fill="currentColor" />
            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
            <circle cx="19" cy="12" r="1.5" fill="currentColor" />
          </svg>
        </summary>
        <div class="header-overflow-panel" @click="closeMenu()">
          <button
            v-if="visibleCount === 0"
            type="button"
            class="motion-toggle"
            :aria-pressed="paused"
            @click="$emit('togglePause')"
          >
            {{ paused ? content.resumeLabel : content.pauseLabel }}
          </button>
          <ShowcaseLink
            v-for="link in overflowLinks"
            :key="link.href"
            :link="link"
          />
        </div>
      </details>
      <ShowcaseLink class="header-download" :link="content.download" />
    </nav>
    <div
      ref="measurements"
      class="header-links header-measure"
      aria-hidden="true"
      inert
    >
      <button type="button" class="motion-toggle">
        {{ paused ? content.resumeLabel : content.pauseLabel }}
      </button>
      <ShowcaseLink
        v-for="link in content.links"
        :key="link.href"
        :link="link"
      />
    </div>
  </header>
</template>

<style src="./header.css"></style>
