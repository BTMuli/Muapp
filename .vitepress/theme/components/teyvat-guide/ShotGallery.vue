<script setup lang="ts">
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
      </div>
      <figcaption class="shot-caption">
        <strong>{{ images[index].label }}</strong
        ><span v-if="images.length > 1" class="gallery-index"
          >{{ String(index + 1).padStart(2, "0") }} /
          {{ String(images.length).padStart(2, "0") }}</span
        ><span v-else>{{ brandLabel }}</span>
      </figcaption>
    </figure>
    <div
      v-if="images.length > 1"
      class="mini-grid"
      :style="{ '--thumb-count': images.length }"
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
