import type {
  FeatureBoardPage,
  ShowcaseContent,
  ShowcaseFeature,
  ShowcaseImage,
} from "./types";

// 外部地址和文档路径统一在这里修改。站内路径由组件自动添加 VitePress base。
export const urls = {
  store: "https://apps.microsoft.com/store/detail/9NLBNNNBNSJN",
  releases: "https://github.com/BTMuli/TeyvatGuide/releases",
  changelogs: "/docs/TeyvatGuide/changelogs.html",
  importHutao: "/docs/TeyvatGuide/import-hutao-db.html",
  privacy: "/docs/TeyvatGuide/privacy.html",
  project: "https://github.com/BTMuli/TeyvatGuide",
};

// key 对应 public/teyvat-guide/screenshots/ 下的同名 WebP 文件。
export const screenshotLabels = {
  home: "首页与实时便笺",
  cultivation: "养成计划",
  gacha: "祈愿记录",
  "gacha-chart": "祈愿统计",
  achievements: "成就管理",
  record: "原神战绩",
  "wiki-character": "角色图鉴",
  "wiki-weapon": "武器图鉴",
  "wiki-relic": "圣遗物图鉴",
  "wiki-material": "材料图鉴",
  bag: "背包管理",
  scripts: "实用脚本",
  settings: "应用设置",
  game: "游戏安装管理",
};

function shots(...names: (keyof typeof screenshotLabels)[]): ShowcaseImage[] {
  return names.map((name) => ({
    src: `/teyvat-guide/screenshots/${name}.webp`,
    label: screenshotLabels[name],
  }));
}

// 数组顺序就是页面展示顺序；导航和页码自动同步。
// layout 可选 default / reverse / wide，分别为文字在左、文字在右、宽截图。
const features: ShowcaseFeature[] = [
  {
    id: "home",
    label: "首页与便笺",
    en: "HOME",
    accent: "#d9ba81",
    title: ["日常进度，", "一眼看清。"],
    description:
      "查看当前卡池、近期活动和每日素材。登录后，树脂、委托、洞天宝钱与探索派遣的状态也能在首页集中查看。",
    bullets: ["首页组件按需显示", "多账号实时便笺，支持游戏签到"],
    images: shots("home"),
  },
  {
    id: "cultivation",
    label: "养成计划",
    en: "CULTIVATION",
    accent: "#d7a975",
    layout: "reverse",
    title: ["养成目标，", "按计划完成。"],
    description:
      "为角色、武器和天赋设置养成目标，汇总所需材料并对照背包库存，按当天开放的素材副本安排刷取。",
    bullets: ["集中管理多个养成目标", "查看材料缺口与今日可刷素材"],
    images: shots("cultivation", "wiki-material", "bag"),
  },
  {
    id: "gacha",
    label: "祈愿记录",
    en: "WISH HISTORY",
    accent: "#a8b8d4",
    layout: "wide",
    title: ["祈愿记录，", "随时回看。"],
    description:
      "获取并保存祈愿历史，查看各类卡池的五星记录与统计。支持 UIGF 数据导入、导出，方便迁移已有记录。",
    bullets: ["按卡池查看记录和统计", "支持 UIGF v3.0 / v4.2 与千星奇域颂愿"],
    images: shots("gacha", "gacha-chart"),
  },
  {
    id: "achievements",
    label: "成就管理",
    en: "ACHIEVEMENTS",
    accent: "#d5b873",
    title: ["成就进度，", "查漏补缺。"],
    description:
      "按成就系列查看完成进度，搜索目标、隐藏已完成项目。支持 UIAF 数据交换和内置 Yae 识别导入。",
    bullets: ["按系列浏览、搜索与筛选", "支持多个存档与成就数据导入导出"],
    images: shots("achievements"),
  },
  {
    id: "record",
    label: "原神战绩",
    en: "GAME RECORD",
    accent: "#83b0bd",
    layout: "reverse",
    title: ["探索与挑战，", "随时回顾。"],
    description:
      "集中查看活跃天数、角色信息和世界探索数据，也能查询深境螺旋、幻想真境剧诗与幽境危战的挑战情况。",
    bullets: ["角色、探索与战绩总览", "查看挑战数据，生成分享图片"],
    images: shots("record"),
  },
  {
    id: "wiki",
    label: "资料图鉴",
    en: "WIKI",
    accent: "#c7a879",
    layout: "wide",
    title: ["资料图鉴，", "随时查阅。"],
    description:
      "通过名称搜索角色与武器，预览武器等级属性，按分类筛选材料。圣遗物套装、名片、食物和书籍资料也能一起查阅。",
    bullets: ["名称搜索、分类筛选与排序", "查阅属性、来源与养成材料"],
    images: shots(
      "wiki-character",
      "wiki-weapon",
      "wiki-relic",
      "wiki-material",
    ),
  },
  {
    id: "bag",
    label: "背包管理",
    en: "BAG",
    accent: "#ad9fd2",
    title: ["背包库存，", "分类整理。"],
    description:
      "使用内置 Yae 获取背包中的材料、武器和圣遗物，查看物品详情与数量，为养成计划提供库存参考。",
    bullets: ["材料、武器与圣遗物分类管理", "结合养成目标查看材料库存"],
    images: shots("bag", "cultivation"),
  },
  {
    id: "scripts",
    label: "实用脚本",
    en: "TOOLS",
    accent: "#9ec3bd",
    layout: "reverse",
    title: ["每日任务，", "集中处理。"],
    description:
      "在一个入口完成米游币每日任务和游戏签到。支持多个账号，执行结果与进度可以直接查看。",
    bullets: ["米游币每日任务与游戏签到", "多账号任务集中执行"],
    images: shots("scripts"),
  },
  {
    id: "settings",
    label: "桌面与设置",
    en: "DESKTOP COMPANION",
    accent: "#9baec5",
    layout: "wide",
    title: ["游戏与数据，", "一起管理。"],
    description:
      "管理游戏安装与启动，切换浅色或深色主题，备份与恢复应用数据。支持扫码、验证码和 Cookie 登录，并可在多个账号间切换。",
    bullets: ["支持 Windows 与 macOS", "游戏安装管理、数据备份与胡桃导入"],
    images: shots("settings", "game"),
  },
];

const boards: FeatureBoardPage[] = [
  {
    kicker: "ALL FEATURES",
    title: "常用功能，一个入口。",
    detail: "资讯 · 记录 · 工具",
    items: [
      { icon: "/teyvat-guide/icons/board.svg", label: "资讯与公告" },
      { icon: "/teyvat-guide/icons/posts.webp", label: "帖子与收藏" },
      { icon: "/teyvat-guide/icons/birthday.webp", label: "留影叙佳期" },
      { icon: "/teyvat-guide/icons/launcher.webp", label: "游戏安装管理" },
      { icon: "/teyvat-guide/icons/achievements.svg", label: "成就管理" },
      { icon: "/teyvat-guide/icons/gacha.webp", label: "祈愿记录" },
      { icon: "/teyvat-guide/icons/bag.webp", label: "背包管理" },
      { icon: "/teyvat-guide/icons/setting.svg", label: "应用设置" },
    ],
  },
  {
    kicker: "YOUR ACCOUNTS",
    title: "登录后，查看自己的进度。",
    detail: "多账号 · 游戏数据",
    items: [
      { icon: "/teyvat-guide/icons/sub-record.webp", label: "实时便笺" },
      { icon: "/teyvat-guide/icons/sign.webp", label: "游戏签到" },
      { icon: "/teyvat-guide/icons/bag.webp", label: "养成计划" },
      { icon: "/teyvat-guide/icons/record.webp", label: "原神战绩" },
      { icon: "/teyvat-guide/icons/avatar.webp", label: "角色详情" },
      { icon: "/teyvat-guide/icons/abyss-lab.webp", label: "深境螺旋" },
      { icon: "/teyvat-guide/icons/combat.webp", label: "幻想真境剧诗" },
      { icon: "/teyvat-guide/icons/challenge.webp", label: "幽境危战" },
    ],
  },
  {
    kicker: "WIKI",
    title: "需要的资料，随时查阅。",
    detail: "图鉴 · 搜索 · 筛选",
    items: [
      { icon: "/teyvat-guide/icons/wiki-avatar.webp", label: "角色图鉴" },
      { icon: "/teyvat-guide/icons/wiki-weapon.webp", label: "武器图鉴" },
      { icon: "/teyvat-guide/icons/relic.webp", label: "圣遗物套装" },
      { icon: "/teyvat-guide/icons/wiki-material.webp", label: "材料图鉴" },
      { icon: "/teyvat-guide/icons/wiki.webp", label: "名片图鉴" },
      { icon: "/teyvat-guide/icons/bag.webp", label: "食物与食谱" },
      { icon: "/teyvat-guide/icons/board.svg", label: "书籍资料" },
      { icon: "/teyvat-guide/icons/wiki.webp", label: "名称搜索与筛选" },
    ],
  },
  {
    kicker: "YOUR SETUP",
    title: "按自己的习惯来。",
    detail: "Windows · macOS",
    items: [
      { icon: "/teyvat-guide/icons/avatar.webp", label: "多账号管理" },
      { icon: "/teyvat-guide/icons/setting.svg", label: "深浅主题" },
      { icon: "/teyvat-guide/icons/board.svg", label: "数据备份与恢复" },
      { icon: "/teyvat-guide/icons/setting.svg", label: "缓存管理" },
      { icon: "/teyvat-guide/icons/miyoushe.webp", label: "内嵌米游社" },
      { icon: "/teyvat-guide/icons/toolbox.webp", label: "实用脚本" },
      { icon: "/teyvat-guide/icons/lumine.webp", label: "胡桃云支持" },
      { icon: "/teyvat-guide/icons/launcher.webp", label: "安装与启动" },
    ],
  },
];

export const teyvatGuideContent: ShowcaseContent = {
  brand: {
    name: "Teyvat Guide",
    tagline: "YOUR GENSHIN IMPACT GUIDE",
    logo: "/TeyvatGuide.png",
    href: "/",
    linkLabel: "返回 MuApp 首页",
  },
  header: {
    navigationLabel: "文档与下载",
    pauseLabel: "暂停轮播",
    resumeLabel: "继续轮播",
    links: [{ label: "更新日志", href: urls.changelogs }],
    download: { label: "下载应用", href: urls.store, external: true },
  },
  intro: {
    id: "intro",
    label: "开始",
    accent: "#d9ba81",
    eyebrow: "TEYVAT GUIDE · 原神桌面工具",
    title: ["把热爱，", "留给冒险。"],
    description: [
      "实时便笺、养成计划、祈愿记录与资料图鉴。",
      "你的提瓦特旅程，在桌面上继续。",
    ],
    actions: [
      {
        label: "Windows 下载",
        href: urls.store,
        external: true,
        primary: true,
      },
      { label: "macOS / GitHub", href: urls.releases, external: true },
    ],
    scrollLabel: "向下滑动，浏览功能",
  },
  overview: {
    id: "overview",
    label: "功能总览",
    accent: "#d9ba81",
    en: "ALL FEATURES",
    title: ["常用工具，", "都在这里。"],
    description:
      "看资讯、查资料、整理祈愿和成就，也能查看自己的游戏数据。从日常签到到角色养成，在一个应用里完成。",
    bullets: [
      "部分功能无需登录即可使用",
      "支持多账号与数据导入导出",
      "Windows 与 macOS 双平台",
    ],
    boardLabel: "功能总览",
    boardNavigationLabel: "功能分类",
    boards,
  },
  features,
  outro: {
    id: "outro",
    label: "下载与文档",
    accent: "#d9ba81",
    eyebrow: "TEYVAT GUIDE · 开始使用",
    title: ["下一次登录，", "多一个顺手的工具。"],
    description: "下载 Teyvat Guide，整理记录、查看进度，安排今天的养成目标。",
    actions: [
      {
        label: "微软商店下载",
        href: urls.store,
        external: true,
        primary: true,
      },
      { label: "GitHub Releases", href: urls.releases, external: true },
    ],
    documentNavigationLabel: "使用文档",
    documentLinks: [
      { label: "查看更新日志", href: urls.changelogs },
      { label: "从胡桃导入", href: urls.importHutao },
      { label: "隐私政策", href: urls.privacy },
      { label: "项目源码", href: urls.project, external: true },
    ],
    fineprint: "Windows · macOS",
    backToTopLabel: "回到顶部 ↑",
  },
  scrollerLabel: "Teyvat Guide 功能展示",
  navigationLabel: "功能导航",
  autoplayInterval: 5600,
};
