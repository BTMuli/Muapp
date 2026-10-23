# BangumiToday 主页维护

入口是 `../BangumiTodayHome.vue`，内容在 `content.ts`，独立主题在 `style.css`。

- `urls` 集中维护商店、GitHub、更新日志与隐私政策地址。
- `intro`、`overview`、`features`、`outro` 对应首屏、总览、功能展示和下载区。功能数组的顺序同时决定侧边导航与页码。
- 功能按当前 Windows 发版的现有实现介绍，涵盖日历与榜单、搜索与筛选、条目详情、收藏进度、BMF 与 RSS、下载、播放、视频超分和设置。
- 现有 50 张截图覆盖全部 9 个功能区，素材来自已安装 BangumiToday 的真实窗口。文件与采集说明见 `public/bangumi-today/README.md`。
- 02「放送与榜单」使用 2026-10-24 用户提供的三张原图替换 `calendar`，新增 `calendar-popular`、`calendar-ranking`；随后保留 `calendar-rss-anibt`、`calendar-rss-mikan`。依次展示每日放送、按年月筛选的近期热度榜、综合排名榜，以及从首页卡片搜索 RSS、选择番剧或字幕组订阅与预览资源。首屏、功能总览与页面描述同步介绍榜单。
- 搜索区使用 `search` 与 `search-tag` 展示关键词、类型和标签筛选；条目详情紧随其后，使用八张 `details-*` 图片，按下载与订阅、简介、详细信息、评分分布、角色、制作人员、关联条目、吐槽的顺序轮播。
- 05「收藏与进度」使用 `collection`、`collection-sync`、`collection-status`、`episodes`、`episode-details`，依次展示收藏列表、收藏同步进度、收藏状态管理、剧集观看进度和单集资料与吐槽。
- 06「BMF 与 RSS」合并原 BMF 工作台与 RSS 资源区，保留 `workspace` 区块 ID，依次使用 `workspace`、`workspace-files`、`rss-anibt`、`rss-mikan`、`rss-comicat` 展示订阅资源、本地文件与三个资源站点。
- 07「下载管理」使用 `downloads` 与七张 `downloads-*` 图片，按分组总览、展开任务、任务信息、分片进度、Peer 连接、文件列表、下载引擎与限速设置、做种与 Tracker 设置的顺序轮播。
- 08「视频播放」使用七张截图，依次展示播放控制、视频信息、快捷键、音频菜单、网格选集、列表选集和播放记录。
- 09「视频超分」使用四张截图，依次展示从播放区移来的 `playback-upscale` 档位切换、显卡检测与推荐、TensorRT 组件与引擎准备、AI 档位性能提示。描述补充倍速优化、性能优化与按片源和倍速推荐档位。
- 10「桌面与设置」使用 `settings` 与五张 `settings-*` 图片，依次展示设置总览、自定义主题色、缓存清理、日志清理、网络代理和 Bangumi 镜像与账号授权。
- 所有多图功能区的缩略图均为单行横向滚动，随大图轮播自动露出当前项；大图右下角以可点击圆点标识当前画面，不再显示数字页码。轮播继续遵循暂停、悬停、键盘聚焦和减少动态效果设置。
- `screenshotLabels` 统一维护截图名称与标题，各功能通过 `shots(...)` 配置图片顺序。多图自动启用轮播与缩略图。
- 后续将图片放到 `public/bangumi-today/screenshots/`，在 `screenshotLabels` 中登记，再填入对应功能的 `shots(...)`。`layout` 可选 `default`、`reverse`、`wide`。
- 移除某区块的全部图片时，设为 `images: []` 可恢复单栏文字布局；要点在桌面分两列，窄屏改为一列。共用图文布局用 `:not(.feature-text-only)` 限定反向与宽图排布。
- 功能总览目前使用编号；需要图标时，在对应 `items` 项目中补充 `icon` 路径。
- 首屏层级、留白、功能卡片、截图和响应式导航与 Teyvat Guide 共用 `../showcase-polish.css`。本目录的 `style.css` 控制樱粉、莓紫与暖深色配色，并维护无图功能区排版，只对 `.bangumi-home` 生效。
- 两个产品共用 `../ShowcaseHome.vue` 和 `../teyvat-guide/` 下的展示组件、导航与轮播逻辑。共用样式限定在 `.showcase-home` 内，默认使用 Teyvat Guide 的主题。
- 本文件的规则统一写作 `.showcase-home.bangumi-home`；无图功能区额外使用 `.screen.feature-text-only`，避免被通用图文布局覆盖。

介绍以 BangumiToday 当前源码为依据，不介绍尚未发布的平台或规划功能。网站更新日志是现有文档入口，不在主页写死版本号。

后续补图示例（直接填写 `images` 也适用）：

```ts
images: [
  { src: "/bangumi-today/screenshots/calendar.webp", label: "今日放送" },
],
```
