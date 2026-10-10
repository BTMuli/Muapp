<script setup lang="ts">
import SectionCopy from "./SectionCopy.vue";
import ShotGallery from "./ShotGallery.vue";
import type { ShowcaseFeature } from "./types";

defineProps<{
  content: ShowcaseFeature;
  brandLabel: string;
  ordinal: number;
  active: boolean;
  paused: boolean;
  interval: number;
}>();
</script>

<template>
  <section
    :id="content.id"
    class="screen"
    :class="{
      'split-reverse': content.layout === 'reverse',
      'feature-wide': content.layout === 'wide',
      'feature-text-only': content.images.length === 0,
      'is-active': active,
    }"
    :style="{ '--accent': content.accent }"
    :aria-labelledby="`${content.id}-title`"
  >
    <div class="layout">
      <SectionCopy
        :copy="content"
        :title-id="`${content.id}-title`"
        :eyebrow="`${String(ordinal).padStart(2, '0')} · ${content.en}`"
      />
      <ShotGallery
        v-if="content.images.length"
        :images="content.images"
        :brand-label="brandLabel"
        :active="active"
        :paused="paused"
        :interval="interval"
      />
    </div>
  </section>
</template>
