<script setup lang="ts">
import ShowcaseHome from "./ShowcaseHome.vue";
import { teyvatGuideContent } from "./teyvat-guide/content";
</script>

<template>
  <ShowcaseHome class="teyvat-home" :content="teyvatGuideContent" />
</template>

<style src="./teyvat-guide/theme.css"></style>
