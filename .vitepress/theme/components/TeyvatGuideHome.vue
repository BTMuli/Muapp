<script setup lang="ts">
import { ref } from "vue";
import { teyvatGuideContent as content } from "./teyvat-guide/content";
import ShowcaseHeader from "./teyvat-guide/ShowcaseHeader.vue";
import ShowcaseIntro from "./teyvat-guide/ShowcaseIntro.vue";
import ShowcaseOverview from "./teyvat-guide/ShowcaseOverview.vue";
import ShowcaseFeature from "./teyvat-guide/ShowcaseFeature.vue";
import ShowcaseOutro from "./teyvat-guide/ShowcaseOutro.vue";
import ShowcaseNavigation from "./teyvat-guide/ShowcaseNavigation.vue";
import { useShowcaseNavigation } from "./teyvat-guide/useShowcaseNavigation";

const sections = [
  content.intro,
  content.overview,
  ...content.features,
  content.outro,
];
const paused = ref(false);
const { scroller, active, progress, reducedMotion, go, updateScroll, onWheel } =
  useShowcaseNavigation();
</script>

<template>
  <div class="teyvat-home">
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
