<script setup lang="ts">
import type { ShowcaseSection } from "./types";

defineProps<{
  sections: ShowcaseSection[];
  active: number;
  label: string;
}>();
defineEmits<{ select: [index: number] }>();
const pad = (value: number) => String(value).padStart(2, "0");
</script>

<template>
  <nav class="dots" :aria-label="label">
    <button
      v-for="(section, index) in sections"
      :key="section.id"
      type="button"
      class="dot"
      :class="{ active: active === index }"
      :aria-label="section.label"
      :aria-controls="section.id"
      :aria-current="active === index ? 'step' : undefined"
      @click="$emit('select', index)"
    />
  </nav>
  <div class="counter">
    <b>{{ pad(active + 1) }}</b> / {{ pad(sections.length) }}
  </div>
</template>
