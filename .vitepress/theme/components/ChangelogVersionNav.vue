<script setup lang="ts">
import { computed } from "vue";
import { useData, withBase } from "vitepress";

type ChangelogVersion = {
  label: string;
  href: string;
  match: RegExp;
};

const versions: ChangelogVersion[] = [
  {
    label: "最新",
    href: "/docs/TeyvatGuide/changelogs.html",
    match: /^docs\/TeyvatGuide\/changelogs\.md$/,
  },
  {
    label: "0.13.x",
    href: "/docs/TeyvatGuide/legacy/CHANGELOG-v0.13.x.html",
    match: /CHANGELOG-v0\.13\.x\.md$/,
  },
  {
    label: "0.12.x",
    href: "/docs/TeyvatGuide/legacy/CHANGELOG-v0.12.x.html",
    match: /CHANGELOG-v0\.12\.x\.md$/,
  },
  {
    label: "0.11.x",
    href: "/docs/TeyvatGuide/legacy/CHANGELOG-v0.11.x.html",
    match: /CHANGELOG-v0\.11\.x\.md$/,
  },
  {
    label: "0.10.x",
    href: "/docs/TeyvatGuide/legacy/CHANGELOG-v0.10.x.html",
    match: /CHANGELOG-v0\.10\.x\.md$/,
  },
  {
    label: "0.9.x",
    href: "/docs/TeyvatGuide/legacy/CHANGELOG-v0.9.x.html",
    match: /CHANGELOG-v0\.9\.x\.md$/,
  },
  {
    label: "0.8.x",
    href: "/docs/TeyvatGuide/legacy/CHANGELOG-v0.8.x.html",
    match: /CHANGELOG-v0\.8\.x\.md$/,
  },
  {
    label: "0.7.x",
    href: "/docs/TeyvatGuide/legacy/CHANGELOG-v0.7.x.html",
    match: /CHANGELOG-v0\.7\.x\.md$/,
  },
  {
    label: "0.6.x",
    href: "/docs/TeyvatGuide/legacy/CHANGELOG-v0.6.x.html",
    match: /CHANGELOG-v0\.6\.x\.md$/,
  },
  {
    label: "0.5.x",
    href: "/docs/TeyvatGuide/legacy/CHANGELOG-v0.5.x.html",
    match: /CHANGELOG-v0\.5\.x\.md$/,
  },
  {
    label: "0.4.x",
    href: "/docs/TeyvatGuide/legacy/CHANGELOG-v0.4.x.html",
    match: /CHANGELOG-v0\.4\.x\.md$/,
  },
  {
    label: "0.3.x",
    href: "/docs/TeyvatGuide/legacy/CHANGELOG-v0.3.x.html",
    match: /CHANGELOG-v0\.3\.x\.md$/,
  },
  {
    label: "0.2.x",
    href: "/docs/TeyvatGuide/legacy/CHANGELOG-v0.2.x.html",
    match: /CHANGELOG-v0\.2\.x\.md$/,
  },
  {
    label: "0.1.x",
    href: "/docs/TeyvatGuide/legacy/CHANGELOG-v0.1.x.html",
    match: /CHANGELOG-v0\.1\.x\.md$/,
  },
];

const { page } = useData();

const current = computed(
  () =>
    versions.find((version) => version.match.test(page.value.relativePath)) ??
    versions[0],
);

function isActive(version: ChangelogVersion): boolean {
  return version.label === current.value.label;
}

function onSelectChange(event: Event): void {
  const value = (event.target as HTMLSelectElement).value;
  if (value) window.location.assign(withBase(value));
}
</script>

<template>
  <nav class="changelog-version-nav" aria-label="更新日志版本">
    <div class="changelog-version-nav__meta">
      <span class="changelog-version-nav__label">版本</span>
      <strong>{{ current.label }}</strong>
    </div>

    <div class="changelog-version-nav__pills" role="list">
      <a
        v-for="version in versions"
        :key="version.label"
        role="listitem"
        :href="withBase(version.href)"
        :aria-current="isActive(version) ? 'page' : undefined"
      >
        {{ version.label }}
      </a>
    </div>

    <label class="changelog-version-nav__select">
      <span class="visually-hidden">切换更新日志版本</span>
      <select :value="current.href" @change="onSelectChange">
        <option
          v-for="version in versions"
          :key="version.label"
          :value="version.href"
        >
          {{ version.label === "最新" ? "最新更新" : version.label }}
        </option>
      </select>
    </label>
  </nav>
</template>

<style scoped>
.changelog-version-nav {
  display: grid;
  gap: 12px;
  margin: 0 0 24px;
  padding: 14px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: color-mix(in srgb, var(--vp-c-bg-elv) 88%, transparent);
}

.changelog-version-nav__meta {
  display: flex;
  align-items: baseline;
  gap: 8px;
  color: var(--vp-c-text-1);
  font-size: 14px;
}

.changelog-version-nav__label {
  color: var(--vp-c-text-3);
  font-size: 12px;
  letter-spacing: 0.08em;
}

.changelog-version-nav__pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.changelog-version-nav__pills a {
  padding: 4px 11px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.7;
  text-decoration: none;
}

.changelog-version-nav__pills a:hover,
.changelog-version-nav__pills a[aria-current="page"] {
  border-color: color-mix(in srgb, var(--doc-accent) 36%, transparent);
  color: var(--doc-accent);
  background: var(--doc-accent-soft);
}

.changelog-version-nav__select {
  display: none;
}

.changelog-version-nav__select select {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  font: inherit;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 640px) {
  .changelog-version-nav__pills {
    display: none;
  }

  .changelog-version-nav__select {
    display: block;
  }
}
</style>
