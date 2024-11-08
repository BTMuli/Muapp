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
      { text: "TeyvatGuide", link: "/docs/TeyvatGuide/index" },
      { text: "ShufflePlay", link: "/docs/ShufflePlay/index" },
      { text: "BangumiToday", link: "/docs/BangumiToday/index" },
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
