import type {
  FeatureBoardPage,
  ShowcaseContent,
  ShowcaseFeature,
  ShowcaseImage,
} from "../teyvat-guide/types";

export const urls = {
  store: "https://apps.microsoft.com/detail/9phwnbm93jzn?mode=direct",
  releases: "https://github.com/BTMuli/BangumiToday/releases",
  release: "https://github.com/BTMuli/BangumiToday/releases/tag/v1.4.0",
  macos:
    "https://github.com/BTMuli/BangumiToday/releases/download/v1.4.0/BangumiToday_v1.4.0_macos_arm64.dmg",
  changelogs: "/docs/BangumiToday/changelogs.html",
  latest: "/docs/BangumiToday/index.html",
  guide: "/docs/BangumiToday/guide.html",
  privacy: "/docs/BangumiToday/privacy.html",
  project: "https://github.com/BTMuli/BangumiToday",
  qqGroup: "https://qm.qq.com/q/ZEh5guBP66",
};

function macosShot(name: string, label: string, extension = "jpg") {
  return {
    src: `/bangumi-today/screenshots/macos-${name}-v1-4-0.${extension}`,
    label: `macOS ${label}`,
  };
}

export const macosScreenshots = {
  calendar: macosShot("calendar", "放送日历"),
  popular: macosShot("calendar-popular", "近期热度榜"),
  ranking: macosShot("calendar-ranking", "综合排名榜"),
  search: macosShot("search", "关键词搜索与条目卡片"),
  characters: macosShot("details-characters", "角色与声优"),
  episodes: macosShot("episodes", "正片与特别篇"),
  animeGarden: macosShot("rss-animegarden", "Anime Garden 资源筛选"),
  downloadLimits: macosShot("download-limits", "下载限速与做种分享率上限"),
  settings: macosShot("settings", "主题与后台运行设置"),
  upscale: macosShot("playback-upscale", "超分档位与播放信息浮窗"),
  lanReceiver: macosShot(
    "lan-receiver",
    "局域网接收端设置（设备信息已遮挡）",
    "png",
  ),
};

export const lanShots = [
  macosShot("lan-bmf", "在 BMF 工作台选择 SMB 目录"),
  macosShot("lan-download", "添加下载任务时选择 SMB 目录"),
  macosShot("lan-details", "从条目详情选择 SMB 目录"),
  {
    src: "/bangumi-today/screenshots/windows-lan-sender.png",
    label: "Windows 局域网发送端设置（共享信息已遮挡）",
  },
  macosScreenshots.lanReceiver,
];

export const playbackShots = [
  {
    src: "/bangumi-today/screenshots/playback-seek.png",
    label: "进度条悬停帧预览与本次播放状态",
  },
  {
    src: "/bangumi-today/screenshots/macos-playback-subtitles-v1-4-0.jpg",
    label: "字幕轨道与外部字幕导入",
  },
  {
    src: "/bangumi-today/screenshots/macos-subtitle-match-v1-4-0.jpg",
    label: "手动匹配字幕",
  },
  {
    src: "/bangumi-today/screenshots/macos-playlist-v1-4-0.jpg",
    label: "网格选集",
  },
];

const screenshotLabels = {
  calendar: "每日放送与番剧卡片",
  "calendar-popular": "按月筛选近期热度榜",
  "calendar-ranking": "按月筛选综合排名榜",
  "calendar-rss-anibt": "首页 AniBT RSS 搜索与订阅",
  "calendar-rss-mikan": "首页 Mikan 字幕组与资源预览",
  search: "关键词搜索与类型筛选",
  "search-tag": "热门标签与多标签筛选",
  "search-filters": "日期、季度、评分与排名筛选",
  "details-subscriptions": "下载与订阅",
  "details-summary": "作品简介",
  "details-info": "详细信息",
  "details-rating": "评分分布",
  "details-characters": "角色与声优",
  "details-staff": "制作人员",
  "details-related": "关联条目",
  "details-comments": "吐槽与评分",
  collection: "收藏分类与在看列表",
  "collection-sync": "Bangumi 收藏同步进度",
  "collection-status": "收藏状态管理",
  episodes: "剧集与观看进度",
  "episode-details": "单集资料与吐槽",
  workspace: "BMF 番剧关联与订阅资源",
  "workspace-files": "BMF 本地文件与播放",
  "rss-anibt": "AniBT 资源元数据与筛选",
  "rss-mikan": "Mikan 站点更新与个人订阅",
  "rss-comicat": "Comicat 发布资源",
  "rss-animegarden": "Anime Garden 资源搜索与筛选",
  downloads: "下载任务与实时传输曲线",
  "downloads-tasks": "任务进度与完成状态",
  "downloads-info": "任务信息与做种状态",
  "downloads-pieces": "分片完成进度",
  "downloads-peers": "Peer 连接与传输速度",
  "downloads-trackers": "Tracker 层级与连接状态",
  "downloads-files": "文件列表与下载进度",
  "downloads-engine": "下载引擎与限速设置",
  "downloads-seeding": "做种与 Tracker 设置",
  playback: "独立播放器与播放控制",
  "playback-info": "视频信息与解码状态",
  "playback-shortcuts": "播放器快捷键",
  "playback-upscale": "播放中的超分档位切换",
  "playback-audio": "音频设置与播放菜单",
  "playlist-grid": "网格选集与观看标记",
  playlist: "列表选集与文件信息",
  "playback-history": "播放记录搜索、封面与进度续播",
  "upscale-recommendation": "显卡检测与超分档位推荐",
  "upscale-setup": "TensorRT 组件与引擎准备",
  "upscale-performance": "AI 超分性能与配置提示",
  settings: "应用设置总览",
  "settings-theme": "自定义主题色与桌面偏好",
  "settings-cache": "分类选择与缓存清理",
  "settings-logs": "日志与崩溃记录清理",
  "settings-network": "应用与下载引擎代理设置",
  "settings-bangumi": "Bangumi 镜像与账号授权",
} as const;

export function shots(
  ...images: (keyof typeof screenshotLabels | ShowcaseImage)[]
) {
  return images.map((image) =>
    typeof image === "string"
      ? {
          src: `/bangumi-today/screenshots/${image}.webp`,
          label: screenshotLabels[image],
        }
      : image,
  );
}

const features: ShowcaseFeature[] = [
  {
    id: "calendar",
    label: "放送与榜单",
    en: "ON AIR & TRENDING",
    accent: "#f2a3bc",
    title: ["今天追什么，", "从这里开始。"],
    description:
      "按星期浏览 Bangumi 每日放送，查看开播时间、放送集数、评分与收藏热度。切换近期热度榜或综合排名榜，按年份和月份筛选作品，从榜单发现下一部想追的故事。",
    bullets: [
      "按星期切换放送列表，查看时间与放送集数",
      "近期热度与综合排名双榜单，按年份和月份筛选",
      "评分、评价人数与综合排名一览",
      "从番剧卡片搜索 AniBT 与 Mikan RSS",
      "选择整部番剧或字幕组订阅，展开预览资源",
    ],
    images: shots(
      macosScreenshots.calendar,
      macosScreenshots.popular,
      macosScreenshots.ranking,
      "calendar-popular",
      "calendar-ranking",
      "calendar-rss-anibt",
      "calendar-rss-mikan",
    ),
  },
  {
    id: "discovery",
    label: "搜索与筛选",
    en: "FIND YOUR NEXT STORY",
    accent: "#bda6ed",
    layout: "reverse",
    title: ["下一部好番，", "从这里发现。"],
    description:
      "用关键词查找作品，按条目类型浏览热门标签，并组合多个标签筛选。按年份、季度或具体日期缩小范围，再结合评分、排名与排序找到想看的作品。结果卡片汇总开播信息、评分与收藏热度。",
    bullets: [
      "关键词搜索与条目类型筛选",
      "按类型浏览热门标签，支持多标签组合",
      "年份、季度、日期与评分、排名范围筛选",
      "NSFW 筛选与结果数量提示",
      "评分、收藏热度与开播信息一览",
    ],
    images: shots(
      macosScreenshots.search,
      "search",
      "search-tag",
      "search-filters",
    ),
  },
  {
    id: "details",
    label: "条目详情",
    en: "MORE BEHIND THE STORY",
    accent: "#f2a3bc",
    title: ["喜欢的故事，", "值得多了解。"],
    description:
      "从作品简介与评分分布，到角色和制作人员，集中查看一部作品的完整资料。查看关联的下载与订阅，再从关联条目和吐槽中了解更多。",
    bullets: [
      "作品简介、详细资料与评分分布",
      "收藏状态与下载订阅",
      "角色、声优与制作人员",
      "关联条目与吐槽浏览",
    ],
    images: shots(
      macosScreenshots.characters,
      "details-subscriptions",
      "details-summary",
      "details-info",
      "details-rating",
      "details-characters",
      "details-staff",
      "details-related",
      "details-comments",
    ),
  },
  {
    id: "collection",
    label: "收藏与进度",
    en: "YOUR WATCHLIST",
    accent: "#93c6df",
    layout: "wide",
    title: ["追过的故事，", "都好好记得。"],
    description:
      "登录 Bangumi 并同步收藏，把想看、在看、看过、搁置与抛弃的作品集中整理。随时修改收藏状态，对照正片与特别篇标记进度，也能查看单集简介、时长与吐槽。",
    bullets: [
      "Bangumi 账号授权、收藏同步与同步进度",
      "收藏分类浏览与状态修改",
      "正片、特别篇的观看状态查询与标记",
      "单集简介、时长与吐槽浏览",
    ],
    images: shots(
      "collection",
      "collection-sync",
      "collection-status",
      macosScreenshots.episodes,
      "episodes",
      "episode-details",
    ),
  },
  {
    id: "workspace",
    label: "BMF 与 RSS",
    en: "CONNECTED TO YOUR DESKTOP",
    accent: "#f0b59f",
    title: ["订阅与文件，", "终于对上了。"],
    description:
      "在同一处浏览 AniBT、Mikan、Comicat 与 Anime Garden 资源，并用 BMF 工作台为番剧关联多个 RSS 订阅与本地目录。封面卡片展示放送信息，对照订阅内容和本地文件，按需下载或播放；按年份、季度、状态与关键词筛选，并调整文件与剧集的匹配规则。",
    bullets: [
      "一个番剧关联多个 RSS 与本地目录",
      "AniBT、Mikan、Comicat 与 Anime Garden 资源浏览",
      "Anime Garden 按类型、字幕组和关键词筛选",
      "自动或手动刷新，按年份、季度与状态筛选",
      "本地文件分类筛选、剧集匹配与播放",
      "种子下载、Mikan 镜像与个人订阅",
    ],
    images: shots(
      "workspace",
      "workspace-files",
      macosScreenshots.animeGarden,
      "rss-animegarden",
      "rss-anibt",
      "rss-mikan",
      "rss-comicat",
    ),
  },
  {
    id: "download",
    label: "下载管理",
    en: "READY FOR THE NEXT EPISODE",
    accent: "#c5adeb",
    layout: "wide",
    title: ["下载有进度，", "追番有着落。"],
    description:
      "集中管理 HTTP、magnet 与 torrent 下载，按番剧整理任务，用实时曲线观察全局、番剧与单任务的传输速度。查看累计下载耗时、文件速度、Peer 身份与连接状态，通过 Tracker 节点图了解汇报与关联情况，下载后直接进入播放。",
    bullets: [
      "全局、番剧与任务传输曲线，累计下载耗时",
      "文件速度、分片进度与 Peer 身份及连接诊断",
      "Tracker 层级节点图、分页与 Peer 联动",
      "搜索并修正条目关联，从下载文件发起播放",
      "网络诊断、代理、限速与分享率上限",
      "单个任务可暂停或恢复上传，不影响下载",
    ],
    images: shots(
      "downloads",
      macosScreenshots.downloadLimits,
      "downloads-tasks",
      "downloads-info",
      "downloads-pieces",
      "downloads-peers",
      "downloads-trackers",
      "downloads-files",
      "downloads-engine",
      "downloads-seeding",
    ),
  },
  {
    id: "lan",
    label: "局域网共享",
    en: "ONE LIBRARY ACROSS DEVICES",
    accent: "#93c6df",
    title: ["同一份片库，", "不同电脑一起用。"],
    description:
      "同一局域网内可以在设置中发布或发现 SMB 目录。把可写共享目录设为下载目标，其他设备连接后可查看下载进度，也能直接播放已下载的视频。",
    bullets: [
      "共享目录支持只读与读写权限",
      "Windows 发送端支持一次性授权码，macOS 接收端支持自动挂载",
      "停止广播、断开本机与关闭共享是独立操作",
    ],
    images: lanShots,
  },
  {
    id: "playback",
    label: "视频播放",
    en: "PICK UP WHERE YOU LEFT OFF",
    accent: "#93c6df",
    layout: "reverse",
    title: ["接着上一次，", "继续好故事。"],
    description:
      "在独立播放器窗口观看本地视频，按条目封面与关键词查找播放记录，回到上次的位置。用选集列表切换剧集，按目录批量导入多集字幕，并在切集后自动加载；关联番剧后可手动标记章节看过，也可开启播放结束自动标记。",
    bullets: [
      "独立窗口、全屏与快捷键控制",
      "选集列表、播放记录搜索与进度续播",
      "进度条悬停预览、跨集音轨记忆与记忆倍速",
      "字幕文件或目录拖入、批量导入与手动匹配",
      "章节跳转、画面截取与可选自动标记看过",
    ],
    images: shots(
      ...playbackShots,
      "playback",
      "playback-info",
      "playback-shortcuts",
      "playback-audio",
      "playlist-grid",
      "playlist",
      "playback-history",
    ),
  },
  {
    id: "upscale",
    label: "视频超分",
    en: "A CLOSER LOOK",
    accent: "#bda6ed",
    title: ["熟悉的画面，", "再看清一点。"],
    description:
      "Anime4K 在 Windows 和 macOS 上提供轻量、标准与高质量档位。AI 超分使用 AnimeJaNai 模型：Windows 使用 NVIDIA 显卡与 TensorRT，macOS 通过 Core ML 提供实验性支持。",
    bullets: [
      "Anime4K 轻量、标准与高质量档位",
      "AI 流畅与 AI 高质量模式",
      "Windows 支持 2K / 4K 超分视频导出，保留原始画面比例",
      "macOS AI 超分首批支持 720p / 1080p BT.709 SDR，固定放大 2 倍",
    ],
    images: shots(
      macosScreenshots.upscale,
      "playback-upscale",
      "upscale-recommendation",
      "upscale-setup",
      "upscale-performance",
    ),
  },
  {
    id: "settings",
    label: "桌面与设置",
    en: "MAKE YOURSELF AT HOME",
    accent: "#a5d1c5",
    layout: "wide",
    title: ["追番的习惯，", "由自己安排。"],
    description:
      "切换深浅主题与主题色，配置 Bangumi 账号、镜像站和 RSS 行为。管理缓存、日志与下载引擎，分别设置应用和引擎的系统代理，也可以让主窗口关闭后继续驻留托盘。",
    bullets: [
      "深浅主题、主题色与托盘设置",
      "Bangumi 账号、镜像站与 RSS 配置",
      "缓存、日志与崩溃记录管理",
      "应用与下载引擎代理分别配置",
    ],
    images: shots(
      macosScreenshots.settings,
      "settings",
      "settings-theme",
      "settings-cache",
      "settings-logs",
      "settings-network",
      "settings-bangumi",
    ),
  },
];

const boards: FeatureBoardPage[] = [
  {
    kicker: "YOUR ANIME COMPANION",
    title: "从发现，到每一集。",
    detail: "发现 · 收藏 · 订阅 · 观看",
    items: [
      { label: "日历与榜单" },
      { label: "条目搜索" },
      { label: "条目详情" },
      { label: "收藏同步" },
      { label: "RSS 订阅" },
      { label: "本地番剧" },
      { label: "内置下载" },
      { label: "视频播放" },
    ],
  },
  {
    kicker: "YOUR LOCAL LIBRARY",
    title: "让追番，井井有条。",
    detail: "Bangumi · Mikan · Comicat · AniBT · Anime Garden",
    items: [
      { label: "观看进度" },
      { label: "剧集列表" },
      { label: "BMF 工作台" },
      { label: "订阅更新" },
      { label: "剧集匹配" },
      { label: "目录关联" },
      { label: "任务管理" },
      { label: "播放记录" },
    ],
  },
  {
    kicker: "MAKE YOURSELF AT HOME",
    title: "按自己的习惯来。",
    detail: "桌面 · 网络 · 播放设置",
    items: [
      { label: "深浅主题" },
      { label: "Bangumi 登录" },
      { label: "镜像配置" },
      { label: "系统代理" },
      { label: "缓存与日志" },
      { label: "引擎设置" },
      { label: "系统托盘" },
      { label: "视频超分" },
    ],
  },
];

export const bangumiTodayContent: ShowcaseContent = {
  brand: {
    name: "BangumiToday",
    tagline: "YOUR EVERYDAY ANIME COMPANION",
    logo: "/BangumiToday.png",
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
    download: { label: "下载应用", href: urls.releases, external: true },
  },
  intro: {
    id: "intro",
    label: "开始",
    accent: "#f2a3bc",
    eyebrow: "BANGUMITODAY · 桌面追番日常",
    title: ["今天，", "也有好故事。"],
    description: [
      "放送日历与榜单、收藏进度、订阅下载与视频播放。",
      "支持 Windows 和搭载 Apple 芯片的 Mac（macOS 15.0 或更高版本）。",
    ],
    actions: [
      {
        label: "微软商店下载",
        href: urls.store,
        external: true,
        primary: true,
      },
      { label: "GitHub Releases", href: urls.releases, external: true },
      { label: "了解最新版本", href: urls.latest },
    ],
    scrollLabel: "向下滑动，开启追番日常",
  },
  overview: {
    id: "overview",
    label: "功能总览",
    accent: "#f2a3bc",
    en: "ALL ABOUT YOUR ANIME",
    title: ["追番的日常，", "都在这里。"],
    description:
      "从放送日历、近期热度与综合排名榜发现作品，连接 Bangumi 收藏，汇集 RSS 更新，关联本地目录，再用内置播放器继续观看。从发现一部番剧，到整理和播放每一集，在一个桌面应用中完成。",
    bullets: [
      "放送日历、双榜单与 Bangumi 收藏进度",
      "Mikan、Comicat、AniBT RSS 与 Anime Garden 资源",
      "内置下载、局域网共享、视频播放与可选超分",
    ],
    boardLabel: "追番工具箱",
    boardNavigationLabel: "功能分类",
    boards,
  },
  features,
  outro: {
    id: "outro",
    label: "下载与文档",
    accent: "#f2a3bc",
    eyebrow: "BANGUMITODAY · 开始使用",
    title: ["下一集的期待，", "从今天开始。"],
    description:
      "Windows 可从微软商店或 GitHub 下载；macOS 请从 GitHub 下载 arm64 DMG，暂未进行 Developer ID 签名与 Apple 公证。",
    actions: [
      {
        label: "微软商店下载",
        href: urls.store,
        external: true,
        primary: true,
      },
      { label: "GitHub Releases", href: urls.releases, external: true },
    ],
    documentNavigationLabel: "项目、文档与交流",
    documentLinks: [
      { label: "最新版本说明", href: urls.latest },
      { label: "查看更新日志", href: urls.changelogs },
      { label: "隐私政策", href: urls.privacy },
      { label: "项目源码", href: urls.project, external: true },
      { label: "QQ 交流群", href: urls.qqGroup, external: true },
    ],
    fineprint: "项目仍在开发中 · BangumiToday by BTMuli",
    backToTopLabel: "回到顶部 ↑",
  },
  scrollerLabel: "BangumiToday 功能展示",
  navigationLabel: "追番功能导航",
  autoplayInterval: 5600,
};
