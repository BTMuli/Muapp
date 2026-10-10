<script setup lang="ts">
import { computed } from "vue";
import { withBase } from "vitepress";
import SectionCopy from "./SectionCopy.vue";
import { useAutoAdvance } from "./useAutoAdvance";
import type { ShowcaseBrand, ShowcaseOverview } from "./types";

const props = defineProps<{
  content: ShowcaseOverview;
  brand: ShowcaseBrand;
  ordinal: number;
  active: boolean;
  paused: boolean;
  interval: number;
}>();
const { index, hovered, focused } = useAutoAdvance(
  () => props.content.boards.length,
  () => props.active && !props.paused,
  props.interval,
);
const board = computed(() => props.content.boards[index.value]);
</script>

<template>
  <section
    :id="content.id"
    class="screen feature-overview"
    :class="{ 'is-active': active }"
    :style="{ '--accent': content.accent }"
    :aria-labelledby="`${content.id}-title`"
  >
    <div class="overview-layout">
      <SectionCopy
        :copy="content"
        :title-id="`${content.id}-title`"
        :eyebrow="`${String(ordinal).padStart(2, '0')} · ${content.en}`"
      />
      <div
        v-if="board"
        class="feature-board"
        @mouseenter="hovered = true"
        @mouseleave="hovered = false"
        @focusin="focused = true"
        @focusout="focused = false"
      >
        <div class="board-top">
          <span class="board-brand"
            ><img :src="withBase(brand.logo)" alt="" />{{ brand.name }}</span
          >
          <span>{{ content.boardLabel }}</span>
        </div>
        <div class="board-title">
          <small>{{ board.kicker }}</small
          ><span>{{ board.title }}</span>
        </div>
        <Transition name="board" mode="out-in">
          <div :key="index" class="board-grid">
            <div
              v-for="(item, itemIndex) in board.items"
              :key="item.label"
              class="board-item"
            >
              <img
                v-if="item.icon"
                :src="withBase(item.icon)"
                alt=""
                loading="lazy"
              />
              <span v-else class="board-item-index" aria-hidden="true">{{
                String(itemIndex + 1).padStart(2, "0")
              }}</span>
              <span>{{ item.label }}</span>
            </div>
          </div>
        </Transition>
        <div class="board-bottom">
          <span>{{ board.detail }}</span>
          <div class="board-pages" :aria-label="content.boardNavigationLabel">
            <button
              v-for="(page, pageIndex) in content.boards"
              :key="page.kicker"
              type="button"
              :class="{ active: index === pageIndex }"
              :aria-label="page.title"
              :aria-pressed="index === pageIndex"
              @click="index = pageIndex"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
