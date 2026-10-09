<script setup lang="ts">
import { withBase } from "vitepress";
import type { ShowcaseLink } from "./types";

defineProps<{ link: ShowcaseLink }>();
</script>

<template>
  <a
    :href="withBase(link.href)"
    :class="{ 'primary-action': link.primary }"
    :target="link.external ? '_blank' : undefined"
    :rel="link.external ? 'noreferrer' : undefined"
    >{{ link.label }} <span aria-hidden="true">↗</span></a
  >
</template>
