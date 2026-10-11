# Teyvat Guide 主页维护

页面入口是上一级的 `TeyvatGuideHome.vue`，通过共用的 `ShowcaseHome.vue` 组合区块和连接导航。BangumiToday 主页也复用这些展示组件；产品内容与配色分别维护。日常调整内容优先修改本目录的 [content.ts](./content.ts)。

Teyvat Guide 专属配色在 `theme.css`，由 `TeyvatGuideHome.vue` 引入，并限定在 `.showcase-home.teyvat-home` 内。首屏排版、截图、功能卡片、导航和响应式布局与 BangumiToday 共用上一级的 `showcase-polish.css`，通过产品变量分别控制配色；`style.css` 保留两页共用的基础样式。

## 修改文案和链接

`teyvatGuideContent` 中的字段与页面对应：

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

直接修改 `features` 数组。右侧导航、当前页码、总页数和键盘翻页会自动跟随，无需另外维护导航列表。

新增区块时可以参考现有条目：

```ts
{
  id: "new-feature",
  label: "新功能",
  en: "NEW FEATURE",
  accent: "#d9ba81",
  layout: "default",
  title: ["功能标题，", "补充说明。"],
  description: "这里介绍实际功能。",
  bullets: ["功能要点一", "功能要点二"],
  images: [
    {
      src: "/teyvat-guide/screenshots/new-feature.webp",
      label: "新功能界面",
    },
  ],
}
```

## 更新截图和图标

截图放在 `public/teyvat-guide/screenshots/`。WebP 截图使用 `screenshotLabels` 中的 key 对应同名文件，再通过 `shots("settings", "game")` 选择画面。首页、养成计划、祈愿记录、成就管理和原神战绩区块直接在 `images` 中配置用户提供的 PNG 原图及标题；`cultivationOverview` 由养成计划与背包区块共用。新增截图时可以扩展映射，也可以像上面的示例一样直接填写 `images`。

图标放在 `public/teyvat-guide/icons/`，在分类卡片的 `items` 中填写 `icon` 路径和 `label`。

建议保持截图完整比例，加入站点前遮挡 UID、邮箱、设备标识和用户目录。素材来源说明见 `public/teyvat-guide/README.md`。

## 修改结构或交互

多图功能区的缩略图使用单行横向滚动，随自动轮播和手动选择露出当前项；大图右下角的圆点标识当前画面，也可点击切换。悬停、键盘聚焦、顶部暂停及减少动态效果设置仍会暂停自动轮播。此行为由两页共用的 `ShotGallery.vue` 和 `../showcase-polish.css` 维护。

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

调整内容后可用 `pnpm dev` 预览，用 `pnpm build` 检查静态构建。
