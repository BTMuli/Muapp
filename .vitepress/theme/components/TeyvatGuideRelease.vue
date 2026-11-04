<script setup lang="ts">
import ShowcaseHome from "./ShowcaseHome.vue";
import { teyvatGuideRelease } from "./teyvat-guide/release";
</script>

<template>
  <ShowcaseHome
    class="teyvat-home teyvat-release"
    :content="teyvatGuideRelease"
  />
</template>

<style src="./teyvat-guide/theme.css"></style>
<style src="./teyvat-guide/release.css"></style>
