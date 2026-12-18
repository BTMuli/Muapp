---
Author: 目棃
Description: TeyvatGuide更新日志
Date: 2023-09-15
Update: 2026-12-18
---

> 本文档 [`Frontmatter`](https://github.com/BTMuli/MuCli#Frontmatter) 由 [MuCli](https://github.com/BTMuli/Mucli) 自动生成于 `2023-09-15 18:39:03`
>
> 更新于 `2026-12-18 10:29:40`

# CHANGELOG

本文为 [Teyvat Guide](https://github.com/BTMuli/TeyvatGuide) 的更新日志。

你可以在微软商店下载最新版本的应用。

<a href="https://apps.microsoft.com/store/detail/9NLBNNNBNSJN?launch=true&cid=BTMuli&mode=mini">
  <img src="https://get.microsoft.com/images/zh-cn%20dark.svg" alt="download"/>
</a>

如有使用上的问题或者建议，可以加入[反馈群](https://h5.qun.qq.com/s/3cgX0hJ4GA)进行反馈。

[![GitHub release (latest by date including pre-releases)](https://img.shields.io/github/v/release/BTMuli/TeyvatGuide?include_prereleases&style=for-the-badge)](https://github.com/BTMuli/TeyvatGuide/releases/latest)

## [0.14.3](https://github.com/BTMuli/TeyvatGuide/releases/v0.14.3) (2026-12-18)

- 🐛 修复商店版本导入异常
- 🧑‍💻 Windows 版本 Sentry 上报时携带商店标记以精准判断来源

## [0.14.2](https://github.com/BTMuli/TeyvatGuide/releases/v0.14.2) (2026-12-17)

- 🍱 更新原神 7.3 对应资源
- ✨ 添加帖子图片批量下载功能
- ✨ 添加可配置的缓存自动清理
- ✨ 添加社区主页游戏卡片查看与分享，支持查看他人游戏战绩
- ✨ 支持帖子卡片的点赞/分享交互
- ✨ 支持自定义点赞类型
- ✨ 支持分区和话题置顶并统一菜单样式
- ✨ 支持角色列表多键排序并按游戏内顺序排列
- ✨ 支持 webdav 同步高难挑战数据&祈愿数据 [`#267`](https://github.com/BTMuli/TeyvatGuide/pull/267)
- 👽️ 适配星布谷地
- 👽️ 适配胡桃云新版授权方式，移除旧账密授权
- 🐛 修复 macOS 米游社分区认证 Cookie 清理失败
- 🐛 修复 macOS 米游社窗口菜单不可见
- 🐛 修复 macOS 米游社战绩页无法滚动
- 🐛 修复帖子子窗口打开米游社活动白屏
- 🐛 修复窄屏视频控件被裁切并缩小中央图标
- 🐛 修复帖子点赞取消与历史卡片点击
- 🐛 修复帖子封面 HEIC 兼容与默认封面比例
- 🐛 修复历史幽境危战数字字段导致记录不显示
- 🐛 修复两种胡桃导出器的战绩导入校验与历史记录读取问题
- ⚡️ 优化瀑布流布局下浮窗打开性能
- ⚡️ 优化应用性能&内存占用
- ⚡️ 优化养成计划加载性能
- ⬆️ 适配 Yae 5.9.0 并修复导入兼容性
- 🚸 兑换码浮窗添加刷新按钮
- 🚸 兑换码仅允许官服角色兑换并标注非官服角色
- 🚸 迁移更新说明跳转至应用内浮窗 [`#268`](https://github.com/BTMuli/TeyvatGuide/issues/268)
- 🚸 为基础悬浮窗添加左侧偏移并自动避让侧栏
- 💄 添加系统平台 Microsoft Store 来源角标
- 💄 调整 Windows 托盘菜单样式
- 💄 统一帖子与评论点赞的激活颜色

## [0.14.1](https://github.com/BTMuli/TeyvatGuide/releases/v0.14.1) (2026-11-25)

- 🍱 补充遗漏contentId
- ✨ 添加帖子瀑布流布局并统一布局状态
- ✨ 支持清除米游社子窗口当前网页的 Cookie
- ✨ 添加七圣召唤战绩收藏与卡牌图鉴
- 🐛 修复 Yae 背包导入混入试用角色的问题 [`#266`](https://github.com/BTMuli/TeyvatGuide/issues/266)
- 🐛 修复米游社桥接回调与多账号网页会话
- ♻️ 完善v2凭据使用，统一ck选取逻辑
- 🚸 优化分区跳转时的版块处理逻辑
- 🚸 调整侧栏用户主页跳转页面
- 💄 完善榜单卡片分享图与封面原图处理
- 💄 优化首页近期活动（用户源）分享图高度计算逻辑
- 💄 统一浮层底部操作按钮样式与布局
- 💄 调整部分侧栏子菜单布局

## [0.14.0](https://github.com/BTMuli/TeyvatGuide/releases/v0.14.0) (2026-11-20) {#v0-14-0}

- 👽️ 采用v2凭据，修复登录/请求异常，**请重新登录账号**
- ✨ 接入榜单，新增榜单页面，支持浏览分区/版块的日榜/周榜/月榜
- ✨ 记忆米游社浏览选择并衔接侧栏入口
- ✨ 完善图文贴编辑，新增表情组件，支持插入非收藏的默认表情
- ✨ 完善帖子发布，支持选择合集
- ✨ 支持用户帖子搜索排序，热度/时间排序，默认热度排序
- ✨ 完善社区卡片图片预览与分享
- ✨ 添加通知分类徽标与卡片分享
- 🍱 补充遗漏的 6.7 版本卡池数据 [`#264`](https://github.com/BTMuli/TeyvatGuide/issues/264)
- 🐛 修复首页素材日历详情浮窗分享图高度渲染异常
- 🐛 修复多个分享图中的文字换行与裁切异常
- 🐛 修复公告详情表格渲染样式异常
- 🐛 修复背包材料同秒记录冲突，采用最新数据覆盖
- 🐛 修复草稿话题详情缺失与搜索清空报错
- 🐛 修复草稿发布后残留云端草稿
- 🐛 防止回车误触发布并调整发布操作按钮
- 🚸 增加自动更新数据库配置 [`#265`](https://github.com/BTMuli/TeyvatGuide/issues/265)
- 🧪 mac上采用clipboard插件，修复无法将图像复制到剪贴板
- 💄 将社区主页的浏览历史移到首位
- 💄 抽奖详情浮窗采用top-overlay
- 💄 优化深境螺旋统计数据浮窗UI
- 💄 优化深境螺旋详情分享效果

## 旧版本更新日志

历史版本可通过页面顶部的版本切换查看：从 `0.13.x` 到 `0.1.x`。
