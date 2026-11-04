# Teyvat Guide 主页维护

Teyvat Guide 首页 `docs/TeyvatGuide/index.md` 展示最新版本，入口组件为 `../TeyvatGuideRelease.vue`，版本内容在 `release.ts`。完整功能展示移至 `docs/TeyvatGuide/guide.md`，入口组件为 `../TeyvatGuideHome.vue`，内容在 `content.ts`。两页共用 `ShowcaseHome.vue`、本目录展示组件与 `theme.css`；发布页另加 `release.css`。

- `urls` 集中维护商店、GitHub、最新版本说明、完整功能、更新日志、胡桃导入与隐私政策地址。
- `intro`、`overview`、`features`、`outro` 对应首屏、总览、功能展示和下载区。功能数组的顺序同时决定侧边导航与页码。
- 完整功能页按当前发版能力介绍首页、社区、养成、祈愿、成就、战绩、图鉴、背包、脚本与设置；文案不写死版本号。
- 最新版本首页复用功能页的首屏、动态总览、全屏图文、截图轮播、缩略图和章节导航。`release.css` 仅维护发布页的全宽图文布局与首屏背景。
- 发布新版本时同步更新 `release.ts`、应用 `CHANGELOG.md` 和站点 `changelogs.md`；截图放到 `public/teyvat-guide/screenshots/`，优先使用 `release-*.webp` 命名。
- 若版本新增上传、账号凭据外发、第三方服务或本机隐私显示能力，同步修订 `docs/TeyvatGuide/privacy.md`，并检查 `content.ts` 完整功能文案是否仍准确。
- `urls.latest` 指向现有首页，`urls.guide` 指向完整功能展示；MuApp 根页保持原有产品入口。

## 修改文案和链接

`teyvatGuideContent` / `teyvatGuideRelease` 中的字段与页面对应：

| 字段                 | 用途                                   |
| -------------------- | -------------------------------------- |
| `brand`、`header`    | 品牌、顶部入口、暂停轮播按钮           |
| `intro`              | 首屏标题、介绍、下载按钮               |
| `overview`、`boards` | 功能总览文案、分类卡片和图标           |
| `features`           | 功能展示区块，数组顺序就是页面顺序     |
| `outro`              | 页尾文案、下载按钮、更新日志等文档入口 |
| `autoplayInterval`   | 总览和截图轮播间隔，单位为毫秒         |

- `title` 是字符串数组，每项是一行，不需要写 `<br>` 或其它 HTML。
- `description` 是正文，`bullets` 是要点列表。
- `id` 必须唯一；`label` 是右侧导航名称；`en` 是区块上方的英文分类。
- `layout` 可选 `default`（文字在左）、`reverse`（文字在右）或 `wide`（宽截图）。
- `accent` 控制区块的强调色。
- 所有常用地址在文件顶部的 `urls` 中集中定义。链接的 `external: true` 表示在新窗口打开，`primary: true` 表示主要下载按钮。
- 站内链接和图片路径会自动添加 VitePress 的 `base`，无需手动拼接站点前缀。

## 增删或排序功能

直接修改对应文件的 `features` 数组。右侧导航、当前页码、总页数和键盘翻页会自动跟随。

## 更新截图和图标

截图放在 `public/teyvat-guide/screenshots/`。完整功能页继续使用现有 WebP / PNG 配置；最新版本页优先使用 `release-*.webp`。建议保持截图完整比例，加入站点前遮挡 UID、邮箱、设备标识和用户目录。素材来源说明见 `public/teyvat-guide/README.md`。

## 修改结构或交互

| 文件                       | 职责                                                                             |
| -------------------------- | -------------------------------------------------------------------------------- |
| `ShowcaseHeader.vue`       | 固定顶部导航                                                                     |
| `ShowcaseIntro.vue`        | 首屏                                                                             |
| `ShowcaseOverview.vue`     | 功能总览和分类轮播                                                               |
| `ShowcaseFeature.vue`      | 通用功能区块                                                                     |
| `SectionCopy.vue`          | 功能区块共用的标题、正文和要点                                                   |
| `ShotGallery.vue`          | 截图轮播和缩略图                                                                 |
| `ShowcaseOutro.vue`        | 下载和文档入口                                                                   |
| `ShowcaseLink.vue`         | 共用链接，处理站内前缀和外部链接                                                 |
| `ShowcaseNavigation.vue`   | 右侧导航和页码                                                                   |
| `useShowcaseNavigation.ts` | 滚动、键盘导航、减少动态效果偏好                                                 |
| `useAutoAdvance.ts`        | 总览与截图共用的轮播状态及计时器清理                                             |
| `types.ts`                 | 内容字段类型                                                                     |
| `style.css`                | 共用展示样式和响应式布局，限定在 `.showcase-home` 内；默认使用 Teyvat Guide 配色 |
| `../showcase-polish.css`   | 两页共用的首屏层级、留白、卡片、截图与响应式导航                                 |
| `theme.css`                | Teyvat Guide 专属配色变量                                                        |
| `release.css`              | 最新版本页全宽布局与首屏背景                                                     |

调整内容后可用 `pnpm dev` 预览，用 `pnpm build` 检查静态构建。
