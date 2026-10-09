<script setup lang="ts">
import type { ShowcaseCopy } from "./types";

defineProps<{
  copy: ShowcaseCopy;
  titleId: string;
  eyebrow: string;
}>();
</script>

<template>
  <div class="copy">
    <div class="eyebrow">{{ eyebrow }}</div>
    <h2 :id="titleId">
      <template v-for="(line, index) in copy.title" :key="index">
        {{ line }}<br v-if="index < copy.title.length - 1" />
      </template>
    </h2>
    <p>{{ copy.description }}</p>
    <ul v-if="copy.bullets.length" class="bullets">
      <li v-for="bullet in copy.bullets" :key="bullet">{{ bullet }}</li>
    </ul>
  </div>
</template>
