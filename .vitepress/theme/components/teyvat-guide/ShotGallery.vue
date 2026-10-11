<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from "vue";
import { withBase } from "vitepress";
import { useAutoAdvance } from "./useAutoAdvance";
import type { ShowcaseImage } from "./types";

const props = defineProps<{
  images: ShowcaseImage[];
  brandLabel: string;
  active: boolean;
  paused: boolean;
  interval: number;
}>();
const { index, hovered, focused } = useAutoAdvance(
  () => props.images.length,
  () => props.active && !props.paused,
  props.interval,
);
const thumbnails = ref<HTMLElement | null>(null);

function revealThumbnail() {
  const strip = thumbnails.value;
  const thumbnail = strip?.children.item(index.value);
  if (!strip || !thumbnail || !props.active) return;

  const viewport = strip.getBoundingClientRect();
  const item = thumbnail.getBoundingClientRect();
  const offset =
    item.left < viewport.left
      ? item.left - viewport.left - 2
      : item.right > viewport.right
        ? item.right - viewport.right + 2
        : 0;
  if (!offset) return;

  strip.scrollTo({
    left: strip.scrollLeft + offset,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}

watch([index, () => props.active, () => props.images], revealThumbnail, {
  flush: "post",
});
onMounted(() => {
  revealThumbnail();
  window.addEventListener("resize", revealThumbnail);
});
onUnmounted(() => window.removeEventListener("resize", revealThumbnail));
</script>

<template>
  <div
    v-if="images.length"
    class="shot"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
    @focusin="focused = true"
    @focusout="focused = false"
  >
    <figure class="shot-frame">
      <div class="gallery-stage">
        <Transition name="gallery"
          ><img
            :key="index"
            class="gallery-image"
            :src="withBase(images[index].src)"
            :alt="`${images[index].label}界面`"
            loading="lazy"
            width="1600"
            height="900"
        /></Transition>
        <div
          v-if="images.length > 1"
          class="gallery-dots"
          role="group"
          aria-label="截图轮播进度"
        >
          <button
            v-for="(image, dotIndex) in images"
            :key="image.src"
            type="button"
            :class="{ 'is-active': index === dotIndex }"
            :aria-label="`查看${image.label}（${dotIndex + 1}/${images.length}）`"
            :aria-pressed="index === dotIndex"
            :title="image.label"
            @click="index = dotIndex"
          />
        </div>
      </div>
      <figcaption class="shot-caption">
        <strong>{{ images[index].label }}</strong
        ><span v-if="images.length === 1">{{ brandLabel }}</span>
      </figcaption>
    </figure>
    <div
      v-if="images.length > 1"
      ref="thumbnails"
      class="mini-grid"
      aria-label="选择展示画面"
    >
      <button
        v-for="(image, thumbIndex) in images"
        :key="image.src"
        type="button"
        class="shot-frame"
        :class="{ 'is-thumb-active': index === thumbIndex }"
        :aria-label="`查看${image.label}`"
        :aria-pressed="index === thumbIndex"
        @click="index = thumbIndex"
      >
        <img
          :src="withBase(image.src)"
          alt=""
          loading="lazy"
          width="320"
          height="180"
        /><span>{{ image.label }}</span>
      </button>
    </div>
  </div>
</template>
