import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "MuApp",
  description: "The apps zone of BTMuli",
  lang: "zh-CN",
  head: [
    ["link", { rel: "icon", href: "/logo.png" }],
    ["meta", { name: "author", content: "BTMuli" }],
    ["meta", { name: "keywords", content: "BTMuli, MuApp, Apps, BTMuli Apps" }],
  ],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: "/logo.png",
    nav: [
      {
        text: "TeyvatGuide",
        items: [
          { text: "最新版本", link: "/docs/TeyvatGuide/index" },
          { text: "完整功能", link: "/docs/TeyvatGuide/guide" },
          { text: "CHANGELOG", link: "/docs/TeyvatGuide/changelogs.md" },
          { text: "Privacy", link: "/docs/TeyvatGuide/privacy.md" },
        ],
      },
      { text: "ShufflePlay", link: "/docs/ShufflePlay/index" },
      {
        text: "BangumiToday",
        items: [
          { text: "最新版本", link: "/docs/BangumiToday/index" },
          { text: "完整功能", link: "/docs/BangumiToday/guide" },
          { text: "CHANGELOG", link: "/docs/BangumiToday/changelogs.md" },
        ],
      },
    ],

    // sidebar: [
    //   {
    //     text: 'Examples',
    //     items: [
    //       { text: 'Markdown Examples', link: '/markdown-examples' },
    //       { text: 'Runtime API Examples', link: '/api-examples' }
    //     ]
    //   }
    // ],
    socialLinks: [{ icon: "github", link: "https://github.com/BTMuli" }],
  },
});
