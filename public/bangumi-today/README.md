# BangumiToday 主页素材

功能截图最初于 2026-10-11 使用 Computer Use 从本机已安装的 BangumiToday 采集；搜索首图、收藏与进度的五张截图、条目详情的八张截图、BMF 与 RSS 的五张截图、下载管理的八张截图及视频播放的八张截图使用同日用户提供的原图。应用标识复用站点现有的 `/BangumiToday.png`。

视频超分另追加三张同日用户原图，并接收从播放区移来的 `playback-upscale.webp` 档位切换截图；桌面与设置使用同日用户提供的六张原图；今日放送追加同日用户提供的两张首页 RSS 搜索截图。

2026-10-24 使用用户提供的三张原图更新「放送与榜单」：替换 `calendar.webp`，新增近期热度榜 `calendar-popular.webp` 与综合排名榜 `calendar-ranking.webp`，三张均为 1266 × 713。

2026-11-01 使用用户提供的八张原图更新 v1.3.0 内容：替换播放记录 `playback-history`、热门标签 `search-tag`、下载总览 `downloads`、Peer 详情 `downloads-peers` 与 BMF 工作台 `workspace`；新增条件筛选 `search-filters`、Anime Garden `rss-animegarden` 与 Tracker 节点图 `downloads-trackers`。八张同时用于 `docs/BangumiToday/index.md` 最新版本首页与 `docs/BangumiToday/guide.md` 完整功能展示，原图中的 Peer 遮挡保持不变。

原有素材共 53 张 WebP，合计约 14.6 MB。常规主窗口截图为 1268 × 714，既有首页 RSS 搜索、搜索、收藏与进度、条目详情、BMF 与 RSS、下载管理、桌面与设置截图为 1898 × 1067，既有视频播放截图为 1918 × 1077。2026-11-01 更新的七张主窗口截图为 1902 × 1071，播放记录为 1908 × 1073。视频超分显卡推荐、组件准备与性能提示截图分别为 1898 × 1024、1898 × 1067、1918 × 1077，保留各图完整比例。用户提供的原图使用无损 WebP 编码，保留原始尺寸与像素。

2026-12-18 在 Mac 上用与远程 `v1.4.0`（`2bc453a0`）一致的源码构建开发版，采集 SMB 接收端截图 `macos-lan-receiver-v1-4-0.png`，裁切到设置面板并遮挡设备名称、共享名称和 IP 地址。现有 WebP 素材保持不变。

同日使用 Computer Use 从本地 BangumiToday[Dev] v1.4.0+27 的原生窗口采集 13 张 macOS JPEG。无损裁去 32 像素高的标题栏后，主窗口为 1280 × 688，常规播放器为 1120 × 688。下载限制和应用配置仅保留相应面板。文件名采用 `macos-<名称>-v1-4-0.jpg`。

- `calendar` 展示放送日历，保留日期栏和侧边栏的 Liquid Glass 效果。
- `calendar-popular`、`calendar-ranking`、`search`、`details-characters`、`episodes` 展示两种榜单、关键词搜索、角色与声优、正片与特别篇。
- `rss-animegarden`、`download-limits`、`settings` 展示资源筛选、下载限速与分享率上限、主题与后台运行设置。
- `playback-subtitles`、`subtitle-match`、`playlist`、`playback-upscale` 展示字幕轨道、手动匹配、网格选集，以及超分档位与播放信息同屏。超分图按快捷键 `1` 调整窗口后采集，裁去标题栏后的尺寸为 960 × 540。播放器使用共享片库中的视频及其本地副本，手动匹配示例使用临时字幕文件。

首页与完整功能页的播放器轮播首图使用用户提供的 `playback-seek.png`，展示进度条悬停帧、时间与本次播放状态。

`windows-lan-sender.png` 来自用户提供的 Windows 截图，保留局域网共享发送端面板，遮挡地址、账户、设备名、本地目录和共享名。首页与完整功能页共用这张发送端图和 macOS 接收端图。同一组轮播还收录 `macos-lan-bmf-v1-4-0.jpg`、`macos-lan-download-v1-4-0.jpg` 和 `macos-lan-details-v1-4-0.jpg`，展示三个选择 SMB 目录的入口；截图不含窗口标题栏，设备名、共享名、IP 和可见本地路径已遮挡。

| 文件                          | 用途                           |
| ----------------------------- | ------------------------------ |
| `calendar.webp`               | 每日放送与番剧卡片             |
| `calendar-popular.webp`       | 按月筛选近期热度榜             |
| `calendar-ranking.webp`       | 按月筛选综合排名榜             |
| `calendar-rss-anibt.webp`     | 首页 AniBT RSS 搜索与订阅      |
| `calendar-rss-mikan.webp`     | 首页 Mikan 字幕组与资源预览    |
| `search.webp`                 | 关键词搜索与类型筛选           |
| `search-tag.webp`             | 热门标签与多标签筛选           |
| `search-filters.webp`         | 日期、季度、评分与排名筛选     |
| `details-subscriptions.webp`  | 下载与订阅                     |
| `details-summary.webp`        | 作品简介                       |
| `details-info.webp`           | 详细信息                       |
| `details-rating.webp`         | 评分分布                       |
| `details-characters.webp`     | 角色与声优                     |
| `details-staff.webp`          | 制作人员                       |
| `details-related.webp`        | 关联条目                       |
| `details-comments.webp`       | 吐槽与评分                     |
| `collection.webp`             | 收藏分类与在看列表             |
| `collection-sync.webp`        | Bangumi 收藏同步进度           |
| `collection-status.webp`      | 收藏状态管理                   |
| `episodes.webp`               | 剧集与观看进度                 |
| `episode-details.webp`        | 单集资料与吐槽                 |
| `workspace.webp`              | BMF 番剧关联与订阅资源         |
| `workspace-files.webp`        | BMF 本地文件与播放             |
| `rss-anibt.webp`              | AniBT 资源元数据与筛选         |
| `rss-mikan.webp`              | Mikan 站点更新与个人订阅       |
| `rss-comicat.webp`            | Comicat 发布资源               |
| `rss-animegarden.webp`        | Anime Garden 资源搜索与筛选    |
| `downloads.webp`              | 下载任务与实时传输曲线         |
| `downloads-tasks.webp`        | 任务进度与完成状态             |
| `downloads-info.webp`         | 任务信息与做种状态             |
| `downloads-pieces.webp`       | 分片完成进度                   |
| `downloads-peers.webp`        | Peer 连接与传输速度            |
| `downloads-trackers.webp`     | Tracker 层级与连接状态         |
| `downloads-files.webp`        | 文件列表与下载进度             |
| `downloads-engine.webp`       | 下载引擎与限速设置             |
| `downloads-seeding.webp`      | 做种与 Tracker 设置            |
| `playback.webp`               | 独立播放器与播放控制           |
| `playback-info.webp`          | 视频信息与解码状态             |
| `playback-shortcuts.webp`     | 播放器快捷键                   |
| `playback-audio.webp`         | 音频设置与播放菜单             |
| `playlist-grid.webp`          | 网格选集与观看标记             |
| `playlist.webp`               | 列表选集与文件信息             |
| `playback-history.webp`       | 播放记录搜索、封面与进度续播   |
| `playback-upscale.webp`       | 播放中的超分档位切换（超分区） |
| `upscale-recommendation.webp` | 显卡检测与超分档位推荐         |
| `upscale-setup.webp`          | TensorRT 组件与引擎准备        |
| `upscale-performance.webp`    | AI 超分性能与配置提示          |
| `settings.webp`               | 应用设置总览                   |
| `settings-theme.webp`         | 自定义主题色与桌面偏好         |
| `settings-cache.webp`         | 分类选择与缓存清理             |
| `settings-logs.webp`          | 日志与崩溃记录清理             |
| `settings-network.webp`       | 应用与下载引擎代理设置         |
| `settings-bangumi.webp`       | Bangumi 镜像与账号授权         |

下载页 Peer 地址及 Tracker 配置沿用用户原图中的遮挡。日期、收藏数量、资源和播放画面仅代表采集时的状态。

macOS 截图在 `macosScreenshots` 中登记，局域网与播放器共用的轮播分别由 `lanShots` 和 `playbackShots` 管理。替换 WebP 素材时，在 `.vitepress/theme/components/bangumi-today/content.ts` 的 `screenshotLabels` 中登记文件名与标题，再由对应功能的 `shots(...)` 选择图片。多图自动启用轮播和缩略图，`images: []` 恢复文字布局。

海报、角色与番剧画面的版权归各自权利人所有。更新截图时请继续遮挡账号凭据、个人标识和本地目录。
