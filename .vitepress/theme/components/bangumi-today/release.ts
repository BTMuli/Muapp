import type { ShowcaseContent } from "../teyvat-guide/types";
import { shots, urls } from "./content";

const version = "v1.4.0";
const date = "2026.12.18";
const downloads = [
  { label: "下载 macOS DMG", href: urls.macos, external: true, primary: true },
  { label: "Windows 微软商店", href: urls.store, external: true },
  { label: "GitHub 发布页", href: urls.release, external: true },
];

export const bangumiTodayRelease: ShowcaseContent = {
  brand: {
    name: "BangumiToday",
    tagline: `WHAT'S NEW · ${version}`,
    logo: "/BangumiToday.png",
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
    download: { label: "下载应用", href: urls.release, external: true },
  },
  intro: {
    id: "intro",
    label: version,
    accent: "#f2a3bc",
    eyebrow: `BANGUMITODAY ${version} · ${date}`,
    title: ["从 Windows 到 Mac，", "下一集接着看。"],
    description: [
      "BangumiToday 登陆 macOS。同一局域网内，一台电脑下载，另一台直接播放共享目录里的视频。",
      "进度条悬停预览、跨集音轨记忆和手动字幕匹配，让续播更顺手。",
    ],
    actions: downloads,
    scrollLabel: `向下探索 ${version} 的新变化`,
  },
  overview: {
    id: "overview",
    label: "更新一览",
    accent: "#f2a3bc",
    en: `NEW IN ${version}`,
    title: ["同一份片库，", "换台电脑也能看。"],
    description:
      "用局域网共享视频、字幕和下载目录。播放器能预览进度条位置，切集时会保留手动选过的音轨偏好；自动匹配不到的字幕也能手动关联。",
    bullets: [
      "Apple 芯片 Mac 支持登录、下载和播放",
      "Windows 和 macOS 通过 SMB 共享目录",
      "画面预览、音轨记忆与字幕手动匹配",
    ],
    boardLabel: "本次更新",
    boardNavigationLabel: "更新亮点分类",
    boards: [
      {
        kicker: "MACOS & LOCAL NETWORK",
        title: "片库不必跟着电脑搬。",
        detail: "macOS · 共享 · 下载",
        items: [
          { label: "macOS 版" },
          { label: "系统钥匙串" },
          { label: "内置下载" },
          { label: "SMB 共享" },
          { label: "一次性授权码" },
          { label: "共享下载进度" },
        ],
      },
      {
        kicker: "PLAYBACK & UPSCALING",
        title: "接着看，少调几次。",
        detail: "进度 · 音轨 · 字幕",
        items: [
          { label: "进度条预览" },
          { label: "跨集音轨记忆" },
          { label: "字幕拖入" },
          { label: "手动匹配" },
          { label: "Anime4K" },
          { label: "实验性 Core ML 超分" },
        ],
      },
    ],
  },
  features: [
    {
      id: "macos",
      label: "macOS 版",
      en: "NOW ON MAC",
      accent: "#bda6ed",
      title: ["在 Mac 上，", "也能追下一集。"],
      description:
        "macOS 版支持 Bangumi 登录、内置下载和独立播放窗口，并适配原生菜单、菜单栏与程序坞。登录凭据保存在系统钥匙串中。",
      bullets: [
        "仅支持 Apple 芯片与 macOS 15.0 或更高版本",
        "DMG 暂未进行 Developer ID 签名与 Apple 公证",
        "下载引擎可跟随系统代理或手动设置 HTTP 代理",
        "支持 Anime4K，以及实验性的 Core ML AI 超分",
      ],
      images: [],
    },
    {
      id: "lan",
      label: "局域网共享",
      en: "ONE LIBRARY ACROSS DEVICES",
      accent: "#93c6df",
      title: ["一台下载，", "另一台接着看。"],
      description:
        "在设置里发布或查找同一局域网内的 SMB 共享。按需要开放只读或读写权限，也能将可写共享目录设为 BMF 或下载任务的目标。",
      bullets: [
        "Windows 发送端支持一次性授权码，macOS 接收端支持自动挂载",
        "连接共享目录的设备可查看文件下载进度",
        "停止广播不影响已有连接，也可单独断开本机或关闭共享",
      ],
      images: [],
    },
    {
      id: "playback",
      label: "播放与字幕",
      en: "PICK UP WHERE YOU LEFT OFF",
      accent: "#a5d1c5",
      layout: "wide",
      title: ["接着上一集，", "不用重新调。"],
      description:
        "悬停进度条查看画面、时间和章节。自动选轨优先对白，手动选过的音轨偏好会跨集保留。字幕文件或目录可以直接拖进播放器，没匹配上的可以手动选择视频。",
      bullets: [
        "区分本次已播放区间、上次进度与缓冲范围",
        "选集列表分开展示正篇与特别篇",
        "支持字幕按目录导入和手动关联",
      ],
      images: [],
    },
    {
      id: "upscale",
      label: "视频超分",
      en: "A CLOSER LOOK",
      accent: "#f0b59f",
      layout: "reverse",
      title: ["画面更清楚，", "也顾得上流畅。"],
      description:
        "AI 超分按播放负载调整处理帧率。Windows 支持保持原始画面比例导出 2K 或 4K；macOS 的实验性 AnimeJaNai 通过 Core ML 运行。",
      bullets: [
        "Anime4K 提供轻量、标准和高质量档位",
        "macOS AI 超分首批支持 720p / 1080p BT.709 SDR，固定放大 2 倍",
      ],
      images: shots("playback-upscale"),
    },
  ],
  outro: {
    id: "outro",
    label: "开始体验",
    accent: "#f2a3bc",
    eyebrow: "BANGUMITODAY · 下一集见",
    title: ["同一份追番日常，", "在两台电脑继续。"],
    description:
      "还有下载任务单独暂停上传、分享率上限和本地文件筛选。下载体验新版本，或查看完整更新日志。",
    actions: downloads,
    documentNavigationLabel: "更新详情与项目",
    documentLinks: [
      { label: `${version} 完整日志`, href: `${urls.changelogs}#v1-4-0` },
      { label: "完整功能", href: urls.guide },
      { label: "历史更新", href: urls.changelogs },
      { label: "隐私政策", href: urls.privacy },
      { label: "项目源码", href: urls.project, external: true },
    ],
    fineprint: `BangumiToday ${version} · ${date} · by BTMuli`,
    backToTopLabel: "回到顶部 ↑",
  },
  scrollerLabel: `BangumiToday ${version} 更新亮点`,
  navigationLabel: "本次更新导航",
  autoplayInterval: 5600,
};
