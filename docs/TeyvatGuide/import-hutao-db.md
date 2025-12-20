---
Author: 目棃
Description: 如何导入胡桃数据库相关说明
Date: 2025-11-19
Update: 2025-11-19
---

> 本文档 [`Frontmatter`](https://github.com/BTMuli/MuCli#Frontmatter) 由 [MuCli](https://github.com/BTMuli/Mucli) 自动生成于 `2025-11-19 12:35:04`
>
> 更新于 `2025-11-19 13:55:05`

![RIP](../../public/HutaoRIP.png)

**该功能仅适用于 v0.8.6+ 版本**

相关项目：

- [SnapHutaoExporter|Scighost](https://github.com/Scighost/SnapHutaoExporter)
- [HutaoRescure|Cocogoat](https://hutao-rescue.cocogoat.work)

## 导出数据JSON文件

在胡桃设置中，打开数据文件夹，将其中的 `userdata.db` 文件传入到上述任意项目中，导出为存储了如下数据的 JSON 文件：

- 祈愿数据，按照UIGF4.1标准导出
- 深渊数据，文件名包括 `SpiralAbyss` 字样
- 剧诗数据，文件名包括 `RoleCombat` 字样
- 危战数据，文件名包括 `HardChallenge` 字样

## 导入 TeyvatGuide

**注意，数据导入仅为单向，除祈愿数据外均会存在数据丢失，请保留原始数据。**

- 祈愿数据：祈愿页面选择 `导入(V4)` 并选择导出的 JSON 文件即可。
- 深渊数据：深渊页面顶部选择 `导入` 并选择导出的 JSON 文件即可。
- 剧诗数据：剧诗页面顶部选择 `导入` 并选择导出的 JSON 文件即可。
- 危战数据：危战页面顶部选择 `导入` 并选择导出的 JSON 文件即可。
