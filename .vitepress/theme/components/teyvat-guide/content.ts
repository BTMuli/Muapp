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
  latest: "/docs/TeyvatGuide/index.html",
  guide: "/docs/TeyvatGuide/guide.html",
  importHutao: "/docs/TeyvatGuide/import-hutao-db.html",
  privacy: "/docs/TeyvatGuide/privacy.html",
  project: "https://github.com/BTMuli/TeyvatGuide",
  qqGroup: "https://qm.qq.com/q/hUxIfSWluo",
};

// key 对应 public/teyvat-guide/screenshots/ 下的同名 WebP 文件。
export const screenshotLabels = {
  settings: "应用设置",
  game: "游戏安装管理",
};

function shots(...names: (keyof typeof screenshotLabels)[]): ShowcaseImage[] {
  return names.map((name) => ({
    src: `/teyvat-guide/screenshots/${name}.webp`,
    label: screenshotLabels[name],
  }));
}

const cultivationOverview: ShowcaseImage = {
  src: "/teyvat-guide/screenshots/cultivation-overview.webp",
  label: "养成计划",
};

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
    images: [
      {
        src: "/teyvat-guide/screenshots/home-overview.webp",
        label: "首页与实时便笺",
      },
      { src: "/teyvat-guide/screenshots/home-events.webp", label: "近期活动" },
      {
        src: "/teyvat-guide/screenshots/home-materials.webp",
        label: "素材日历与养成计划",
      },
      {
        src: "/teyvat-guide/screenshots/home-widgets.webp",
        label: "首页组件设置",
      },
    ],
  },
  {
    id: "community",
    label: "资讯与社区",
    en: "NEWS & COMMUNITY",
    accent: "#b6c69a",
    layout: "wide",
    title: ["米游社内容，", "桌面也能做完。"],
    description:
      "查看游戏公告、活动与官方资讯，在米游社菜单中浏览帖子、发现与置顶。登录后可发帖与评论，也能打开社区主页管理资料、通知与隐私设置。",
    bullets: [
      "资讯、帖子与主页集中在米游社菜单",
      "支持发帖预览、评论回复与社区主页",
    ],
    images: [
      {
        src: "/teyvat-guide/screenshots/community-announcements.webp",
        label: "游戏公告",
      },
      {
        src: "/teyvat-guide/screenshots/community-ingame-announcements.webp",
        label: "游戏内公告",
      },
      {
        src: "/teyvat-guide/screenshots/community-announcement-detail.webp",
        label: "公告详情",
      },
      {
        src: "/teyvat-guide/screenshots/community-news.webp",
        label: "官方资讯",
      },
      {
        src: "/teyvat-guide/screenshots/community-channels.webp",
        label: "游戏频道切换",
      },
      {
        src: "/teyvat-guide/screenshots/community-posts.webp",
        label: "社区帖子",
      },
      {
        src: "/teyvat-guide/screenshots/community-discover.webp",
        label: "发现版块",
      },
      {
        src: "/teyvat-guide/screenshots/community-post-publish.webp",
        label: "发布图文或长文",
      },
      {
        src: "/teyvat-guide/screenshots/community-post-editor.webp",
        label: "发帖编辑与预览",
      },
      {
        src: "/teyvat-guide/screenshots/community-profile.webp",
        label: "社区主页",
      },
      {
        src: "/teyvat-guide/screenshots/community-user-profile.webp",
        label: "用户主页",
      },
      {
        src: "/teyvat-guide/screenshots/community-collection.webp",
        label: "用户合集",
      },
      {
        src: "/teyvat-guide/screenshots/community-comment.webp",
        label: "发表评论",
      },
      {
        src: "/teyvat-guide/screenshots/community-reply.webp",
        label: "回复评论",
      },
      {
        src: "/teyvat-guide/screenshots/community-post-replies.webp",
        label: "帖子详情与回复",
      },
      {
        src: "/teyvat-guide/screenshots/community-video.webp",
        label: "帖子视频播放",
      },
    ],
  },
  {
    id: "cultivation",
    label: "养成计划",
    en: "CULTIVATION",
    accent: "#d7a975",
    layout: "reverse",
    title: ["养成目标，", "按计划完成。"],
    description:
      "为角色、武器和天赋设置养成目标，汇总所需材料并对照背包库存；支持余量转换推荐与手动调整方案，也可按当天开放的素材副本安排刷取。",
    bullets: [
      "集中管理多个养成目标与材料汇总",
      "转换推荐可手动调整，查看今日可刷素材",
    ],
    images: [
      {
        src: "/teyvat-guide/screenshots/cultivation-overview.webp",
        label: "养成计划",
      },
      {
        src: "/teyvat-guide/screenshots/cultivation-summary.webp",
        label: "计划材料汇总",
      },
      {
        src: "/teyvat-guide/screenshots/cultivation-editor.webp",
        label: "调整转换方案",
      },
      {
        src: "/teyvat-guide/screenshots/cultivation-target.webp",
        label: "单项目标汇总",
      },
      {
        src: "/teyvat-guide/screenshots/cultivation-calendar.webp",
        label: "素材日历目标详情",
      },
      {
        src: "/teyvat-guide/screenshots/cultivation-home.webp",
        label: "首页养成计划",
      },
    ],
  },
  {
    id: "gacha",
    label: "祈愿记录",
    en: "WISH HISTORY",
    accent: "#a8b8d4",
    layout: "wide",
    title: ["祈愿记录，", "随时回看。"],
    description:
      "获取并保存祈愿历史，查看各类卡池的五星记录与统计。支持表格与网格布局，以及 UIGF 数据导入、导出，方便迁移已有记录。",
    bullets: ["按卡池查看记录、统计与网格布局", "支持 UIGF v3.0 / v4.2 与千星奇域颂愿"],
    images: [
      {
        src: "/teyvat-guide/screenshots/gacha-overview.webp",
        label: "数据概览",
      },
      { src: "/teyvat-guide/screenshots/gacha-chart.webp", label: "图表概览" },
      { src: "/teyvat-guide/screenshots/gacha-table.webp", label: "数据表格" },
      { src: "/teyvat-guide/screenshots/gacha-reruns.webp", label: "复刻周期" },
      {
        src: "/teyvat-guide/screenshots/gacha-history.webp",
        label: "过往祈愿",
      },
    ],
  },
  {
    id: "achievements",
    label: "成就管理",
    en: "ACHIEVEMENTS",
    accent: "#d5b873",
    title: ["成就进度，", "查漏补缺。"],
    description:
      "按成就系列查看完成进度，搜索目标、隐藏已完成项目，也可查看最近完成的成就。支持 UIAF 数据交换和内置 Yae 识别导入。",
    bullets: ["按系列浏览、搜索与筛选", "最近完成成就与多存档导入导出"],
    images: [
      {
        src: "/teyvat-guide/screenshots/achievements-list.webp",
        label: "成就列表",
      },
      {
        src: "/teyvat-guide/screenshots/achievements-recent.webp",
        label: "最近完成成就",
      },
      {
        src: "/teyvat-guide/screenshots/achievements-detail.webp",
        label: "成就详情",
      },
      {
        src: "/teyvat-guide/screenshots/achievements-namecard.webp",
        label: "系列名片",
      },
      {
        src: "/teyvat-guide/screenshots/achievements-filter.webp",
        label: "隐藏已完成",
      },
    ],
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
    images: [
      {
        src: "/teyvat-guide/screenshots/record-overview.webp",
        label: "战绩总览",
      },
      {
        src: "/teyvat-guide/screenshots/record-exploration.webp",
        label: "世界探索",
      },
      {
        src: "/teyvat-guide/screenshots/record-exploration-detail.webp",
        label: "区域探索详情",
      },
      {
        src: "/teyvat-guide/screenshots/record-characters.webp",
        label: "角色列表",
      },
      {
        src: "/teyvat-guide/screenshots/record-character-filter.webp",
        label: "角色筛选",
      },
      {
        src: "/teyvat-guide/screenshots/record-character-detail.webp",
        label: "角色详情",
      },
      {
        src: "/teyvat-guide/screenshots/record-character-talent.webp",
        label: "天赋详情",
      },
      { src: "/teyvat-guide/screenshots/record-abyss.webp", label: "深境螺旋" },
      {
        src: "/teyvat-guide/screenshots/record-theater.webp",
        label: "幻想真境剧诗",
      },
      {
        src: "/teyvat-guide/screenshots/record-onslaught.webp",
        label: "幽境危战",
      },
    ],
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
    images: [
      {
        src: "/teyvat-guide/screenshots/wiki-character.webp",
        label: "角色图鉴",
      },
      {
        src: "/teyvat-guide/screenshots/wiki-character-voice.webp",
        label: "角色语音",
      },
      { src: "/teyvat-guide/screenshots/wiki-weapon.webp", label: "武器图鉴" },
      {
        src: "/teyvat-guide/screenshots/wiki-namecard.webp",
        label: "名片图鉴",
      },
      {
        src: "/teyvat-guide/screenshots/wiki-material.webp",
        label: "材料图鉴",
      },
      { src: "/teyvat-guide/screenshots/wiki-relic.webp", label: "圣遗物图鉴" },
    ],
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
    images: [
      {
        src: "/teyvat-guide/screenshots/bag-materials.webp",
        label: "背包材料",
      },
      {
        src: "/teyvat-guide/screenshots/bag-material-history.webp",
        label: "物品更新记录",
      },
      {
        src: "/teyvat-guide/screenshots/bag-food-detail.webp",
        label: "料理详情",
      },
      {
        src: "/teyvat-guide/screenshots/bag-book-detail.webp",
        label: "书籍正文",
      },
      { src: "/teyvat-guide/screenshots/bag-weapons.webp", label: "背包武器" },
      {
        src: "/teyvat-guide/screenshots/bag-weapon-groups.webp",
        label: "武器分组",
      },
      {
        src: "/teyvat-guide/screenshots/bag-weapon-group-detail.webp",
        label: "武器分组详情",
      },
      {
        src: "/teyvat-guide/screenshots/bag-relic-groups.webp",
        label: "圣遗物分组",
      },
      {
        src: "/teyvat-guide/screenshots/bag-relic-group-detail.webp",
        label: "圣遗物分组详情",
      },
      { src: "/teyvat-guide/screenshots/bag-relics.webp", label: "背包圣遗物" },
    ],
  },
  {
    id: "scripts",
    label: "实用脚本",
    en: "TOOLS",
    accent: "#9ec3bd",
    layout: "reverse",
    title: ["每日任务，", "集中处理。"],
    description:
      "在一个入口完成米游币每日任务和游戏签到，也可兑换游戏兑换码。支持多个账号，执行结果与进度可以直接查看。",
    bullets: ["米游币每日任务、游戏签到与兑换码", "多账号任务集中执行"],
    images: [
      {
        src: "/teyvat-guide/screenshots/scripts-verification.webp",
        label: "打卡验证",
      },
      {
        src: "/teyvat-guide/screenshots/scripts-checkin-test.webp",
        label: "打卡测试",
      },
      {
        src: "/teyvat-guide/screenshots/scripts-coin-history.webp",
        label: "米游币记录",
      },
      {
        src: "/teyvat-guide/screenshots/scripts-tasks.webp",
        label: "任务与输出日志",
      },
    ],
  },
  {
    id: "settings",
    label: "桌面与设置",
    en: "DESKTOP COMPANION",
    accent: "#9baec5",
    layout: "wide",
    title: ["游戏与数据，", "一起管理。"],
    description:
      "管理游戏安装与启动，切换浅色或深色主题，备份与恢复应用数据。支持扫码、验证码和 Cookie 登录，并可隐藏 UID、遮蔽敏感标识。",
    bullets: ["支持 Windows 与 macOS", "游戏安装、隐私显示与数据备份"],
    images: [
      { src: "/teyvat-guide/screenshots/settings.webp", label: "应用设置" },
      { src: "/teyvat-guide/screenshots/game.webp", label: "游戏安装管理" },
      {
        src: "/teyvat-guide/screenshots/game-install-confirm.webp",
        label: "游戏安装确认",
      },
      {
        src: "/teyvat-guide/screenshots/game-server-switch.webp",
        label: "服务器转换",
      },
      {
        src: "/teyvat-guide/screenshots/game-voice-packs.webp",
        label: "配音包管理",
      },
      {
        src: "/teyvat-guide/screenshots/game-install-overview.webp",
        label: "游戏安装首页",
      },
    ],
  },
];

const boards: FeatureBoardPage[] = [
  {
    kicker: "ALL FEATURES",
    title: "常用功能，一个入口。",
    detail: "资讯 · 记录 · 工具",
    items: [
      { icon: "/teyvat-guide/icons/board.svg", label: "资讯与公告" },
      { icon: "/teyvat-guide/icons/posts.webp", label: "帖子与发帖" },
      { icon: "/teyvat-guide/icons/miyoushe.webp", label: "社区主页" },
      { icon: "/teyvat-guide/icons/birthday.webp", label: "旅途故事" },
      { icon: "/teyvat-guide/icons/launcher.webp", label: "游戏安装管理" },
      { icon: "/teyvat-guide/icons/achievements.svg", label: "成就管理" },
      { icon: "/teyvat-guide/icons/gacha.webp", label: "祈愿记录" },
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
      { icon: "/teyvat-guide/icons/toolbox.webp", label: "实用脚本与兑换" },
      { icon: "/teyvat-guide/icons/hutao.webp", label: "胡桃云支持" },
      { icon: "/teyvat-guide/icons/setting.svg", label: "UID 与敏感标识遮蔽" },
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
    navigationLabel: "文档、交流与下载",
    pauseLabel: "暂停轮播",
    resumeLabel: "继续轮播",
    links: [
      { label: "最新版本", href: urls.latest },
      { label: "更新日志", href: urls.changelogs },
      { label: "QQ 交流群", href: urls.qqGroup, external: true },
    ],
    download: {
      label: "下载应用",
      href: urls.store,
      external: true,
    },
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
      {
        label: "macOS / GitHub",
        href: urls.releases,
        external: true,
      },
      { label: "了解最新版本", href: urls.latest },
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
      {
        label: "GitHub Releases",
        href: urls.releases,
        external: true,
      },
      { label: "了解最新版本", href: urls.latest },
    ],
    documentNavigationLabel: "文档与交流",
    documentLinks: [
      { label: "最新版本说明", href: urls.latest },
      { label: "查看更新日志", href: urls.changelogs },
      { label: "从胡桃导入", href: urls.importHutao },
      { label: "隐私政策", href: urls.privacy },
      {
        label: "项目源码",
        href: urls.project,
        external: true,
      },
      { label: "QQ 交流群", href: urls.qqGroup, external: true },
    ],
    fineprint: "Windows · macOS",
    backToTopLabel: "回到顶部 ↑",
  },
  scrollerLabel: "Teyvat Guide 功能展示",
  navigationLabel: "功能导航",
  autoplayInterval: 5600,
};
