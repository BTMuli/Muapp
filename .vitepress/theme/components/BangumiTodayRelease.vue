<script setup lang="ts">
import ShowcaseHome from "./ShowcaseHome.vue";
import { bangumiTodayRelease } from "./bangumi-today/release";
</script>

<template>
  <ShowcaseHome
    class="bangumi-home bangumi-release"
    :content="bangumiTodayRelease"
  />
</template>

<style src="./bangumi-today/style.css"></style>
<style src="./bangumi-today/release.css"></style>
