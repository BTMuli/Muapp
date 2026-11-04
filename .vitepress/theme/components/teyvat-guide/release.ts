import type { ShowcaseContent } from "./types";
import { urls } from "./content";

const shot = (name: string, label: string) => ({
  src: `/teyvat-guide/screenshots/${name}.webp`,
  label,
});

export const teyvatGuideRelease: ShowcaseContent = {
  brand: {
    name: "Teyvat Guide",
    tagline: "WHAT'S NEW · v0.13.0",
    logo: "/TeyvatGuide.png",
    href: "/",
    linkLabel: "返回 MuApp 首页",
  },
  header: {
    navigationLabel: "功能、更新与下载",
    pauseLabel: "暂停轮播",
    resumeLabel: "继续轮播",
    links: [
      { label: "完整功能", href: urls.guide },
      { label: "更新日志", href: urls.changelogs },
      { label: "QQ 交流群", href: urls.qqGroup, external: true },
    ],
    download: { label: "下载应用", href: urls.store, external: true },
  },
  intro: {
    id: "intro",
    label: "v0.13.0",
    accent: "#d9ba81",
    eyebrow: "TEYVAT GUIDE v0.13.0 · 2026.11.05",
    title: ["米游社更完整，", "桌面更顺手。"],
    description: [
      "发帖预览、社区主页、发现与置顶，社区能力一次补齐。",
      "最近完成成就、游戏安装与祈愿网格，也一起更新。",
    ],
    actions: [
      {
        label: "微软商店下载",
        href: urls.store,
        external: true,
        primary: true,
      },
      { label: "GitHub Releases", href: urls.releases, external: true },
      { label: "探索完整功能", href: urls.guide },
    ],
    scrollLabel: "向下探索 v0.13.0 的新变化",
  },
  overview: {
    id: "overview",
    label: "更新一览",
    accent: "#d9ba81",
    en: "NEW IN v0.13.0",
    title: ["从社区到安装，", "这一版变化不小。"],
    description:
      "侧边栏米游社菜单合并资讯与帖子，并补上主页入口。发帖、编辑、预览与社区主页一起落地；成就、安装、祈愿和设置也做了更贴手的改进。",
    bullets: [
      "米游社发帖、预览、发现、置顶与社区主页",
      "最近完成成就、祈愿网格与敏感标识遮蔽",
      "养成计划交互优化与游戏安装体验改进",
    ],
    boardLabel: "本次更新",
    boardNavigationLabel: "更新亮点分类",
    boards: [
      {
        kicker: "COMMUNITY",
        title: "米游社能力，补到桌面。",
        detail: "发帖 · 主页 · 发现",
        items: [
          { label: "米游社菜单" },
          { label: "发现版块" },
          { label: "置顶帖" },
          { label: "图文与长文" },
          { label: "实时预览" },
          { label: "社区主页" },
          { label: "表情收藏" },
          { label: "评论回复" },
        ],
      },
      {
        kicker: "DAILY TOOLS",
        title: "日常工具，也更清楚。",
        detail: "成就 · 安装 · 祈愿",
        items: [
          { label: "最近完成" },
          { label: "游戏安装" },
          { label: "祈愿网格" },
          { label: "养成配方" },
          { label: "材料折叠" },
          { label: "旅途故事" },
          { label: "UID 遮蔽" },
          { label: "7.2 资源" },
        ],
      },
    ],
  },
  features: [
    {
      id: "miyoushe",
      label: "米游社入口",
      en: "ONE COMMUNITY MENU",
      accent: "#b6c69a",
      layout: "wide",
      title: ["资讯与帖子，", "收进米游社。"],
      description:
        "侧边栏把资讯和帖子合并到米游社菜单，并新增主页入口。帖子页支持发现版块与置顶帖，浏览社区内容时更接近移动端习惯。",
      bullets: [
        "资讯、帖子与主页集中到米游社菜单",
        "发现版块与移动端对齐，排序固定推荐",
        "置顶帖可按当前版块快速查看",
      ],
      images: [
        shot("release-posts-discover", "发现版块"),
        shot("release-posts-pinned", "置顶帖"),
      ],
    },
    {
      id: "composer",
      label: "发帖与主页",
      en: "WRITE AND MANAGE",
      accent: "#d9ba81",
      layout: "reverse",
      title: ["写帖预览，", "主页也齐了。"],
      description:
        "帖子与话题页可按版块发布图文或长文。长文支持图片、表情、分割线、投票、折叠与链接，右侧实时预览；也能发表评论与回复楼中楼。社区主页可查看资料、发帖、通知与隐私设置。",
      bullets: [
        "发布入口支持图文与长文类型",
        "支持发表评论与回复楼中楼",
        "社区主页覆盖发帖、历史、通知与设置",
      ],
      images: [
        shot("release-post-publish", "发布类型选择"),
        shot("release-post-editor", "发帖编辑与预览"),
        shot("release-community-comment", "发表评论"),
        shot("release-community-reply", "回复评论"),
        shot("release-community-profile", "社区主页"),
      ],
    },
    {
      id: "achievements",
      label: "最近成就",
      en: "RECENTLY COMPLETED",
      accent: "#eed7ab",
      layout: "wide",
      title: ["刚完成的成就，", "立刻能翻到。"],
      description:
        "成就页新增最近完成入口，最多可查看最近 50 个完成记录。回顾进度、核对时间，不必再在系列列表里来回找。",
      bullets: ["最近完成成就浮窗入口", "支持查看最近 50 条完成记录"],
      images: [shot("release-achievements-recent", "最近完成成就")],
    },
    {
      id: "install-gacha",
      label: "安装与祈愿",
      en: "INSTALL & WISH",
      accent: "#9dbbd4",
      layout: "reverse",
      title: ["安装更稳，", "祈愿可网格看。"],
      description:
        "游戏安装继续打磨吞吐曲线、下载与组装流水线，以及取消和回滚体验。祈愿记录新增网格布局；首页也可查看并复制游戏兑换码。",
      bullets: [
        "安装吞吐曲线与流水线拆分优化",
        "祈愿记录支持网格布局",
        "首页兑换码查看与复制",
      ],
      images: [
        shot("release-game-install", "游戏安装页"),
        shot("release-gacha-grid", "祈愿网格布局"),
        shot("release-home-redeem", "兑换码"),
      ],
    },
    {
      id: "cultivation-travel",
      label: "养成与旅途",
      en: "PLAN & STORIES",
      accent: "#d7a975",
      layout: "wide",
      title: ["养成更灵活，", "旅途故事并排。"],
      description:
        "养成计划支持多目标汇总、材料按类型合并折叠，以及余量转换推荐与手动调整方案。侧边栏新增游逸旅闻，与留影叙佳期一起收进旅途故事菜单。",
      bullets: [
        "计划汇总按类型折叠材料缺口",
        "余量转换推荐，可手动调整方案",
        "游逸旅闻并入旅途故事",
      ],
      images: [
        shot("release-cultivation", "养成计划多目标"),
        shot("release-cultivation-summary", "材料汇总与转换推荐"),
        shot("release-cultivation-recipe", "调整转换方案"),
      ],
    },
    {
      id: "privacy",
      label: "隐私显示",
      en: "MASK BY DEFAULT",
      accent: "#9baec5",
      layout: "reverse",
      title: ["敏感标识，", "默认先遮住。"],
      description:
        "设置页部分敏感标识默认遮蔽，需要时再完整显示；也可开启隐藏 UID，仅影响界面、分享图与导出文件名。分享图换行、无痕点赞同步和深渊上传等细节问题也一并修掉。",
      bullets: [
        "敏感标识默认遮蔽，可按需完整显示",
        "隐藏 UID 仅作用于界面与导出展示",
        "同步修复分享图、点赞与深渊相关问题",
      ],
      images: [shot("release-config", "设置页敏感标识遮蔽")],
    },
  ],
  outro: {
    id: "outro",
    label: "开始体验",
    accent: "#d9ba81",
    eyebrow: "TEYVAT GUIDE · 提瓦特见",
    title: ["把这一版新变化，", "带到下一次登录。"],
    description:
      "社区、养成、安装与祈愿都有更新。下载体验 v0.13.0，或继续浏览 Teyvat Guide 的完整功能。",
    actions: [
      {
        label: "微软商店下载",
        href: urls.store,
        external: true,
        primary: true,
      },
      { label: "GitHub Releases", href: urls.releases, external: true },
      { label: "浏览完整功能", href: urls.guide },
    ],
    documentNavigationLabel: "更新详情与项目",
    documentLinks: [
      { label: "v0.13.0 完整日志", href: `${urls.changelogs}#v0-13-0` },
      { label: "历史更新", href: urls.changelogs },
      { label: "隐私政策", href: urls.privacy },
      { label: "项目源码", href: urls.project, external: true },
    ],
    fineprint: "Teyvat Guide v0.13.0 · 2026.11.05 · by BTMuli",
    backToTopLabel: "回到顶部 ↑",
  },
  scrollerLabel: "Teyvat Guide v0.13.0 更新亮点",
  navigationLabel: "本次更新导航",
  autoplayInterval: 5600,
};
