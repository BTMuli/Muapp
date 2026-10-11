<script setup lang="ts">
import { computed, ref } from "vue";
import ShowcaseHeader from "./teyvat-guide/ShowcaseHeader.vue";
import ShowcaseIntro from "./teyvat-guide/ShowcaseIntro.vue";
import ShowcaseOverview from "./teyvat-guide/ShowcaseOverview.vue";
import ShowcaseFeature from "./teyvat-guide/ShowcaseFeature.vue";
import ShowcaseOutro from "./teyvat-guide/ShowcaseOutro.vue";
import ShowcaseNavigation from "./teyvat-guide/ShowcaseNavigation.vue";
import { useShowcaseNavigation } from "./teyvat-guide/useShowcaseNavigation";
import type { ShowcaseContent } from "./teyvat-guide/types";

const props = defineProps<{ content: ShowcaseContent }>();
const sections = computed(() => [
  props.content.intro,
  props.content.overview,
  ...props.content.features,
  props.content.outro,
]);
const paused = ref(false);
const { scroller, active, progress, reducedMotion, go, updateScroll, onWheel } =
  useShowcaseNavigation();
</script>

<template>
  <div class="showcase-home">
    <div class="topline" aria-hidden="true">
      <span :style="{ width: `${progress}%` }" />
    </div>
    <ShowcaseHeader
      :brand="content.brand"
      :content="content.header"
      :paused="paused"
      @toggle-pause="paused = !paused"
    />

    <main
      ref="scroller"
      class="scroller"
      tabindex="0"
      :aria-label="content.scrollerLabel"
      @scroll.passive="updateScroll"
      @wheel="onWheel"
    >
      <ShowcaseIntro
        :content="content.intro"
        :active="active === 0"
        @next="go(1)"
      />
      <ShowcaseOverview
        :content="content.overview"
        :brand="content.brand"
        :ordinal="1"
        :active="active === 1"
        :paused="paused || reducedMotion"
        :interval="content.autoplayInterval"
      />
      <ShowcaseFeature
        v-for="(feature, index) in content.features"
        :key="feature.id"
        :content="feature"
        :brand-label="content.brand.name.toUpperCase()"
        :ordinal="index + 2"
        :active="active === index + 2"
        :paused="paused || reducedMotion"
        :interval="content.autoplayInterval"
      />
      <ShowcaseOutro
        :content="content.outro"
        :active="active === sections.length - 1"
        @back-to-top="go(0)"
      />
    </main>

    <ShowcaseNavigation
      :sections="sections"
      :active="active"
      :label="content.navigationLabel"
      @select="go"
    />
  </div>
</template>

<style src="./teyvat-guide/style.css"></style>
<style src="./showcase-polish.css"></style>
