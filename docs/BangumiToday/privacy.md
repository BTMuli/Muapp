---
Author: 目棃
Description: BangumiToday隐私政策
Date: 2024-11-08
Update: 2026-10-11
---

> 本文档 [`Frontmatter`](https://github.com/BTMuli/MuCli#Frontmatter) 由 [MuCli](https://github.com/BTMuli/Mucli) 自动生成于 `2024-11-08 15:23:21`
>
> 更新于 `2026-10-11 18:12:22`

# 隐私政策

## 个人信息数据

BangumiToday 由个人开发并开源，应用内不包含统计、埋点与第三方错误上报服务，开发者不会收集、存储或上传任何用户数据。

应用产生的运行日志与崩溃转储只保存在本机，用于排查问题，不会自动上传；可在「设置 → 存储管理」中查看与清理（运行日志保留 7 天，崩溃记录与转储保留 30 天）。

## 常规数据使用

BangumiToday 根据用户操作，可选的使用用户数据。

当用户未登录时，可正常使用 BangumiToday 的浏览、搜索与本地管理功能，但是无法使用一些需要登录的功能。

此时，BangumiToday 会存储用户的一些数据，包括但不限于：

- 应用状态，如应用主题、应用主题色、窗口与播放偏好等
- BMF 配置，该部分为用户自行添加，用于管理本地资源，如番剧关联、RSS 订阅、本地目录与剧集匹配规则
- 下载任务、播放记录与剧集匹配结果
- 缓存、运行日志与崩溃转储

当用户登录时，BangumiToday 会使用用户的数据，包括但不限于：

- 用户的基本信息，如 UID、昵称、头像等
- 用户的收藏与观看进度，以及据此生成的本地数据副本
- 用户的 AccessToken、RefreshToken 等凭据
- 用户在蜜柑计划（Mikan）填写的个人订阅 Token（如果设置）

上述数据均只存储于本地数据库与系统安全存储，不会发送给开发者；账号令牌与 Mikan Token 优先写入系统安全存储，迁移或安全存储不可用时可能回退到本地数据库。除下节说明的站点通信外，应用不会上传任何数据。

## 网络通信与第三方服务

应用根据用户操作直接与第三方站点通信，对应站点会收到请求所需的必要信息，如 IP 地址、账号凭据与查询内容：

- **Bangumi**：账号授权与令牌交换固定请求官方站点 [`bgm.tv`](https://bgm.tv)；授权后默认通过镜像站 [`bangumi.pro`](https://bangumi.pro) 读写数据，也可以在设置中切换为官方 [`api.bgm.tv`](https://api.bgm.tv)。同步收藏、修改收藏状态与标记观看进度时，相关数据会写入所选站点。
- **资源站点**：Mikan（默认使用镜像 `mikanani.kas.pub`，可切换官方站或自定义镜像）、Comicat（`comicat.org`）与 AniBT（`anibt.net`）用于获取 RSS 与资源信息；设置 Mikan 个人订阅 Token 后，读取个人订阅时该 Token 会发送给 Mikan。
- **下载（仅 Windows）**：内置下载引擎按 BitTorrent 协议监听端口并与 Tracker、Peer 直接通信，对端可以获取用户的 IP 地址与客户端信息；按需注册的 Windows 防火墙入站规则仅用于该引擎，Tracker 列表可从 [jsDelivr](https://cdn.jsdelivr.net/gh/ngosang/trackerslist) CDN 获取。
- **元数据**：放送数据与版本信息来自 [unpkg](https://unpkg.com/bangumi-data@0.3/dist/data.json) CDN 与 GitHub API。
- **AI 超分（仅 Windows）**：档位推荐使用 [AnimeJaNai](https://benchmarks.animejan.ai/) 社区基准数据；仅在用户主动安装 TensorRT 组件时，从 GitHub Releases、NVIDIA 下载站与 NuGet 获取组件。
- **代理**：在设置中启用系统代理或下载引擎代理后，上述请求会经由用户自行配置的代理转发。
- **分发渠道**：通过微软商店安装与更新时，相关分发数据由 Microsoft 按其隐私政策处理。

镜像站与代理属于独立的信任边界，上述站点的数据处理遵循各自的隐私政策，与本应用及开发者无关。

## 数据存储与删除

- 应用数据保存在本机应用数据目录，账号令牌与 Mikan Token 保存在系统安全存储。
- 可在「设置 → 存储管理」中清理缓存、日志与崩溃记录；取消 Bangumi 授权或退出登录会删除本地的令牌与账号信息。
- 应用不提供云同步，开发者不持有用户数据的任何副本；卸载应用会一并移除应用数据目录。

## 反馈

问题反馈与安全报告可通过 [GitHub Issues](https://github.com/BTMuli/BangumiToday/issues) 或 `bt-muli@outlook.com` 提交；提交前请确认日志、崩溃转储与私有订阅地址中不含敏感信息，需要时请以私密方式提供。
