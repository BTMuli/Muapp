<script setup lang="ts">
import ShowcaseLink from "./ShowcaseLink.vue";
import type { ShowcaseIntro } from "./types";

defineProps<{ content: ShowcaseIntro; active: boolean }>();
defineEmits<{ next: [] }>();
</script>

<template>
  <section
    :id="content.id"
    class="screen intro"
    :class="{ 'is-active': active }"
    :style="{ '--accent': content.accent }"
    :aria-labelledby="`${content.id}-title`"
  >
    <div class="intro-content">
      <div class="eyebrow">{{ content.eyebrow }}</div>
      <h1 :id="`${content.id}-title`">
        <span v-for="(line, index) in content.title" :key="index">{{
          line
        }}</span>
      </h1>
      <p class="sub">
        <template v-for="(line, index) in content.description" :key="index">
          {{ line }}<br v-if="index < content.description.length - 1" />
        </template>
      </p>
      <div class="cta-actions intro-actions">
        <ShowcaseLink
          v-for="link in content.actions"
          :key="link.href"
          :link="link"
        />
      </div>
      <button class="scroll-cue" type="button" @click="$emit('next')">
        <span>{{ content.scrollLabel }}</span
        ><i aria-hidden="true" />
      </button>
    </div>
  </section>
</template>
