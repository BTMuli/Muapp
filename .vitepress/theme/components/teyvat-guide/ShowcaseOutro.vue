<script setup lang="ts">
import ShowcaseLink from "./ShowcaseLink.vue";
import type { ShowcaseOutro } from "./types";

defineProps<{ content: ShowcaseOutro; active: boolean }>();
defineEmits<{ backToTop: [] }>();
</script>

<template>
  <section
    :id="content.id"
    class="screen outro"
    :class="{ 'is-active': active }"
    :style="{ '--accent': content.accent }"
    :aria-labelledby="`${content.id}-title`"
  >
    <div class="cta-card">
      <div class="eyebrow">{{ content.eyebrow }}</div>
      <h2 :id="`${content.id}-title`">
        <template v-for="(line, index) in content.title" :key="index">
          {{ line }}<br v-if="index < content.title.length - 1" />
        </template>
      </h2>
      <p>{{ content.description }}</p>
      <div class="cta-actions">
        <ShowcaseLink
          v-for="link in content.actions"
          :key="link.href"
          :link="link"
        />
      </div>
      <nav class="document-links" :aria-label="content.documentNavigationLabel">
        <ShowcaseLink
          v-for="link in content.documentLinks"
          :key="link.href"
          :link="link"
        />
      </nav>
      <div class="fineprint">{{ content.fineprint }}</div>
      <button type="button" class="back-to-top" @click="$emit('backToTop')">
        {{ content.backToTopLabel }}
      </button>
    </div>
  </section>
</template>
