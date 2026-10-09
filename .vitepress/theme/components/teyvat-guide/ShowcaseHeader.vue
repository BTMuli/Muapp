<script setup lang="ts">
import { withBase } from "vitepress";
import ShowcaseLink from "./ShowcaseLink.vue";
import type { ShowcaseBrand, ShowcaseHeaderContent } from "./types";

defineProps<{
  brand: ShowcaseBrand;
  content: ShowcaseHeaderContent;
  paused: boolean;
}>();
defineEmits<{ togglePause: [] }>();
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
    <nav class="header-links" :aria-label="content.navigationLabel">
      <button
        type="button"
        class="motion-toggle"
        :aria-pressed="paused"
        @click="$emit('togglePause')"
      >
        {{ paused ? content.resumeLabel : content.pauseLabel }}
      </button>
      <ShowcaseLink
        v-for="link in content.links"
        :key="link.href"
        :link="link"
      />
      <ShowcaseLink class="header-download" :link="content.download" />
    </nav>
  </header>
</template>
