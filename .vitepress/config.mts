import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "MuApp",
  description: "The apps zone of BTMuli",
  lang: 'zh-CN',
  head: [
    ['link', { rel: 'icon', href: '/icon.png' }],
    ['meta', { name: 'author', content: 'BTMuli' }],
    ['meta', { name: 'keywords', content: 'BTMuli, MuApp, Apps, BTMuli Apps' }],
  ],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: "./public/icon.png",
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Change Log', link: '/docs/Changelogs' },
      { text: 'Privacy', link: '/docs/privacy' },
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
    socialLinks: [
      { icon: 'github', link: 'https://github.com/BTMuli' },
    ]
  }
})
