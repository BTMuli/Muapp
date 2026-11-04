<script setup lang="ts">
import { computed } from "vue";
import { useData, withBase } from "vitepress";
import DefaultTheme from "vitepress/theme";
import ChangelogVersionNav from "./components/ChangelogVersionNav.vue";

const { page, frontmatter } = useData();
const product = computed(() => {
  if (
    frontmatter.value.layout !== undefined &&
    frontmatter.value.layout !== "doc"
  )
    return;

  if (page.value.relativePath.startsWith("docs/TeyvatGuide/")) {
    return {
      directory: "TeyvatGuide",
      name: "Teyvat Guide",
      theme: "teyvat-docs",
      links: [
        { label: "最新版本", file: "index" },
        { label: "完整功能", file: "guide" },
        { label: "更新日志", file: "changelogs" },
        { label: "胡桃数据导入", file: "import-hutao-db" },
        { label: "隐私政策", file: "privacy" },
      ],
    };
  }

  if (page.value.relativePath.startsWith("docs/BangumiToday/")) {
    return {
      directory: "BangumiToday",
      name: "BangumiToday",
      theme: "bangumi-docs",
      links: [
        { label: "最新版本", file: "index" },
        { label: "完整功能", file: "guide" },
        { label: "更新日志", file: "changelogs" },
        { label: "隐私政策", file: "privacy" },
      ],
    };
  }
});

const showChangelogVersionNav = computed(
  () =>
    /^docs\/TeyvatGuide\/changelogs\.md$/.test(page.value.relativePath) ||
    /^docs\/TeyvatGuide\/legacy\/CHANGELOG-v0\.\d+\.x\.md$/.test(
      page.value.relativePath,
    ),
);

const isCurrent = (file: string) => {
  const path = page.value.relativePath;
  const directory = product.value?.directory;
  if (!directory) return false;
  if (file === "changelogs" && directory === "TeyvatGuide") {
    return (
      path === "docs/TeyvatGuide/changelogs.md" ||
      /^docs\/TeyvatGuide\/legacy\/CHANGELOG-v0\.\d+\.x\.md$/.test(path)
    );
  }
  return path === `docs/${directory}/${file}.md`;
};
</script>

<template>
  <DefaultTheme.Layout :class="product && ['product-docs', product.theme]">
    <template #doc-before>
      <header v-if="product" class="product-doc-header">
        <a
          class="product-doc-brand"
          :href="withBase(`/docs/${product.directory}/index.html`)"
          :aria-label="`${product.name} 首页`"
        >
          <img :src="withBase(`/${product.directory}.png`)" alt="" />
          <span>
            <small>DOCUMENTATION</small>
            <strong>{{ product.name }}</strong>
          </span>
          <span class="product-doc-home" aria-hidden="true">返回首页 ↗</span>
        </a>
        <nav class="product-doc-links" :aria-label="`${product.name} 文档`">
          <a
            v-for="link in product.links"
            :key="link.file"
            :href="withBase(`/docs/${product.directory}/${link.file}.html`)"
            :aria-current="isCurrent(link.file) ? 'page' : undefined"
          >
            {{ link.label }}
          </a>
        </nav>
      </header>
      <ChangelogVersionNav v-if="showChangelogVersionNav" />
    </template>
  </DefaultTheme.Layout>
</template>

<style src="./product-docs.css"></style>
