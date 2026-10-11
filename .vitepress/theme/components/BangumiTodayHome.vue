<script setup lang="ts">
import ShowcaseHome from "./ShowcaseHome.vue";
import { bangumiTodayContent } from "./bangumi-today/content";
</script>

<template>
  <ShowcaseHome class="bangumi-home" :content="bangumiTodayContent" />
</template>

<style src="./bangumi-today/style.css"></style>
