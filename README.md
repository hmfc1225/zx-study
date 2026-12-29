<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/banner.png" alt="正贤学习平台" width="100%" />
</p>

<h1 align="center">正贤学习平台</h1>

<p align="center">
  面向小学 1-6 年级的本地桌面学习平台<br />
  语文 · 数学 · 英语　|　练习 · 考试 · 错题本 · 线下组卷 · 激励玩法
</p>

<p align="center">
  Windows 10/11 · Electron 44 · Vue 3.5 · TypeScript · MIT
</p>

## 项目简介

正贤学习平台是一款完全离线运行的小学学习桌面软件。题库、练习记录、错题本和打印数据都保存在本机，不依赖账号体系，也不会上传任何学习数据。

主要面向家庭场景：一台电脑可以创建多个孩子账号，各自拥有独立的练习、考试、错题与统计；同时提供线下打印组卷，方便生成纸质练习卷、口算题卡、字帖和英语书写纸。

## 界面截图

<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/19-two-column-pdf.png" alt="双栏试卷 PDF 预览" width="100%" />
</p>

<p align="center"><sub>双栏试卷 PDF 预览 · 真实分页与打印效果</sub></p>

> 如果图片未显示，可直接浏览 [截图目录](https://github.com/132465798a/zx-study/tree/main/docs/images/screens)。

## 下载安装

Windows 安装包见 [Releases](https://github.com/132465798a/zx-study/releases/latest)。

- 支持系统：Windows 10 / 11 x64
- 安装包已内置题库、英语发音库与本地识别模型
- 首次启动为空白账号列表，请点击「新建账号」创建使用者
- 默认主题：浅色 + 墨黑，可在右上角切换深浅色与强调色

## 功能特性

- **日常练习**：按学科、年级、题型、难度、知识点抽题，支持随机、错题优先、按知识点三种组卷方式。
- **模拟考试**：内置 1-6 年级语文、数学、英语基础检测卷，限时作答、自动判分、逐题回顾。
- **错题本**：答错自动收录，支持按学科/年级/掌握状态筛选、查看解析、标记已掌握、错题复仇（按学科组卷，答对可回补成长值）。
- **线下组卷**：生成可打印试卷，支持 A4/A3/B4/8K、单双栏、答案页、答题卡、得分表、密封线、页码、卷首说明、作文格、竖式区、作图区、附加题、答案评分标准等版式。
- **手动组卷**：空白卷编辑器，可从题库挑题或调用生成器，实时预览并直接打印/导出 PDF。
- **文字练习**：生成田字格、米字格、回宫格和拼音田字格字帖，支持范字、描红与空格练习。
- **口算题卡**：按年级、题量、数值范围和加减乘除运算生成整页口算题。
- **英语书写**：生成单词、句子、整句抄写与听写纸，支持四线三格排版。
- **汉字学习**：拼音、部首、笔画数、结构、笔顺动画、组词与成语。
- **英语听力**：听音选词、听音辨义、听写填空、句子听力、跟读评分。
- **学习统计**：答题量、正确率、学习时长、学科分布、近 14 天趋势、练习与考试记录，以及成长曲线与学习日历。
- **成长激励**：成长值账本与等级、连续学习天数、练习连击倍率、每日一题、6 项成就徽章，练习与考试结果页实时结算。
- **玩法中心**：目标设定、闯关地图、限时挑战、家庭挑战赛、试卷作品集、接力答题 6 个玩法，全部基于现有题库与答题记录。
- **题库管理**：本地题库检索、新增、编辑、删除，支持 CSV/JSON 批量导入。

## 成长与玩法

- **成长值**：答对、连续学习、每日一题、接力对局都会记入成长值账本，按累计值划分启蒙 / 勤学 / 精进 / 博学 / 卓越五个等级。
- **连击**：一次练习内连续答对 3 / 5 / 10 题，单题成长值分别按 ×1.2 / ×1.5 / ×2 结算。
- **每日一题**：每天一题，答对 +5 成长值，答错可看解析。
- **成就徽章**：百题斩、满分王、七日不辍、错题清零、勤学之星、稳如老狗。
- **玩法中心**：
  - **目标设定**：给自己定本周题量或正确率目标，进度实时汇总。
  - **闯关地图**：按知识点生成关卡，每关 10 题，正确率 80% 解锁下一关。
  - **限时挑战**：60 秒答题，答对 +1、答错 −1，记录个人最佳。
  - **家庭挑战赛**：同一份卷子快照，家人先后作答，按答对数与用时排名。
  - **试卷作品集**：保存 PDF 或打印成功后自动收录，可回看与删除。
  - **接力答题**：单鼠标交接，两人轮流一人一题，回合倒计时、答完统一公布。

## 界面预览

### 核心流程

| 账号选择 | 首页 |
|---|---|
| ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/01-user-gate.png) | ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/02-home.png) |

| 练习设置 | 练习答题 |
|---|---|
| ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/04-practice-setup.png) | ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/05-practice.png) |

| 练习结果 | 错题本 |
|---|---|
| ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/06-practice-result.png) | ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/10-wrongbook.png) |

| 模拟考试 | 考试答题 |
|---|---|
| ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/07-exam-list.png) | ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/08-exam.png) |

| 考试结果 | 学习统计 |
|---|---|
| ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/09-exam-result.png) | ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/11-stats.png) |

### 线下学习

| 自由组卷 | 打印设置 |
|---|---|
| ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/03-offline.png) | ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/17-print-settings.png) |

| 试卷预览 | 手动组卷 |
|---|---|
| ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/18-print-preview.png) | ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/16-paper-editor.png) |

| 文字练习 | 口算题卡 |
|---|---|
| ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/20-text-practice.png) | ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/21-oral-card.png) |

| 英语书写 | 英语书写纸预览 |
|---|---|
| ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/22-english-writing.png) | ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/23-english-writing-preview.png) |

| 字帖预览 | 双栏试卷 |
|---|---|
| ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/24-text-practice-preview.png) | ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/19-two-column-pdf.png) |

### 学习工具

| 汉字学习 | 英语听力 |
|---|---|
| ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/12-character.png) | ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/13-english.png) |

| 题库管理 | 批量导入 |
|---|---|
| ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/14-question-admin.png) | ![](https://cdn.jsdelivr.net/gh/132465798a/zx-study@main/docs/images/screens/15-import.png) |

## 技术栈

| 层 | 技术 |
|---|---|
| 桌面容器 | Electron 44 |
| 前端 | Vue 3.5、TypeScript、Pinia、Vue Router |
| UI | PrimeVue 4、PrimeIcons、KaTeX |
| 构建 | electron-vite、Vite 6、electron-builder |
| 数据 | better-sqlite3（题库库 + 用户库分离） |
| 语音 | sherpa-onnx（本地英语识别）、Edge TTS / 系统语音 |
| 打印 | Electron `printToPDF` + 自定义 HTML 排版 |

## 快速开始

### 环境要求

- Windows 10 / 11
- Node.js 22 及以上（开发环境使用 Node 24 / npm 11 验证）
- npm 10 及以上

### 克隆与启动

```powershell
git clone https://github.com/132465798a/zx-study.git
cd zx-study
npm install
npm run dev
```

首次启动会创建本地用户库。应用不预置账号，请点击「新建账号」创建第一个使用者。

### 构建

```powershell
# 编译主进程、preload 与渲染进程
npm run build

# 自动构建并预览生产版本
npm run start

# 生成 Windows 安装包，输出到 dist/
npm run dist
```

`npm run dist` 会确保题库、英语发音库和本地识别模型齐全，再执行 electron-builder 打包。

### 常用脚本

| 命令 | 说明 |
|---|---|
| `npm run dev` | 开发模式启动 |
| `npm run dev:debug` | 开发模式并开放 9222 调试端口 |
| `npm run start` | 预览生产构建（自动构建并启动） |
| `npm run build` | 生产构建 |
| `npm run dist` | 打包 Windows NSIS 安装包 |
| `npm run typecheck` | 前端 + 主进程类型检查 |
| `npm run lint` | ESLint 检查 |
| `npm run format` | 使用 Prettier 格式化代码 |
| `npm test` | 题库与词库健康检查 |
| `npm run audio:build` | 重新生成英语词表发音库 |
| `npm run asr:fetch` | 下载本地英语识别模型 |
| `npm run rebuild` | 重建 better-sqlite3 原生模块 |
| `npm run seed:difficulty` | 重新划分题库难度（维护者） |

## 数据与资源

- `build/bank.db`：随仓库提供的题库，约 74,000 题，覆盖 1-6 年级语文、数学、英语。
- `build/audio/`：英语词表发音库，供离线听力使用。
- `build/asr/`：本地英语识别模型，不在仓库中；首次运行 `npm run dev` 时自动下载（约 45MB）。
- 用户数据保存在 `%APPDATA%\正贤学习平台`，包括用户、练习、考试、错题、模板与设置。仓库不包含任何用户数据。

## 目录结构

```text
正贤学习平台/
├─ electron/           # 主进程、数据库、生成器、打印服务
│  ├─ db/              # schema、仓储、导入器、题目生成器
│  └─ print/           # 组卷、排版、答案、PDF 输出
├─ shared/             # 主进程与渲染进程共享的类型、常量、校验
├─ src/                # Vue 渲染进程
│  ├─ views/           # 首页、练习、考试、错题、统计、玩法、打印、管理
│  ├─ components/      # 布局、题目渲染、打印组件
│  ├─ stores/          # Pinia 状态
│  └─ i18n/            # 中文文案
├─ scripts/            # 题库构建、ASR 下载、检查脚本
├─ build/              # 题库、音频、图标等构建资产
└─ docs/images/        # README 图片
```

## 隐私说明

- 全部数据存储在本机 SQLite，不包含云同步、埋点或遥测。
- 应用不会上传用户、练习、考试或错题数据。
- 字源解释与语音识别模型可能访问外部资源，仅用于功能补充。

## 许可证

本项目采用 [MIT License](LICENSE)。

> 题库内容来自公开数据集与内置生成器，仅供学习交流使用；相关内容的版权归原作者所有。

第三方依赖、题库数据源、汉字笔画数据与预生成语音的授权情况见
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。其中 `hanzi-writer-data`
使用 Arphic Public License，不适用 MIT。

## Fork 说明

本仓库是 [132465798a/zx-study](https://github.com/132465798a/zx-study) 的派生版本
（Fork 自 [hmfc1225/zx-study](https://github.com/hmfc1225/zx-study)），
在原项目基础上增加了服务端部署能力：

- 新增 HTTP 网关（`electron/server.ts`），把原来的 IPC 渠道映射为 `POST /api/<channel>`；
- 前端 `src/api/client.ts` 在浏览器环境下自动改用 HTTP，桌面端行为不变；
- 打印渲染抽象为宿主接口，桌面端仍用 Electron 的 `printToPDF`，服务端改用 Puppeteer；
- 新增 `Dockerfile`、`docker-compose.yml`、`npm run build:web`、`npm run serve`。

原项目版权归原作者所有，MIT 许可不变。

## Docker Compose 部署

镜像由 GitHub Actions 自动构建并推送到 GHCR，**只需一个 compose 文件即可部署**，
不需要克隆源码：

```bash
# 1. 下载 compose 文件
mkdir -p /vol1/1000/docker/zx-study-web && cd /vol1/1000/docker/zx-study-web
curl -fsSLO https://raw.githubusercontent.com/hmfc1225/zx-study/main/docker-compose.yml

# 2. 启动（首次会拉取镜像）
docker compose up -d

# 3. 查看日志
docker compose logs -f
```

访问 `http://<NAS_IP>:3033`。

数据（用户库、题库副本）通过绑定挂载保存在宿主目录
`/vol1/1000/docker/zx-study-data` 的 `/app/data` 下，
`docker compose down` 不会删除它；如需清空，删除该目录内容即可。

> 注意：容器以宿主数据目录的属主身份运行（默认 `65534`，即 nobody）。
> 如果数据目录属主不是 65534，用 `PUID` / `PGID` 指定成实际值：
> `PUID=1000 PGID=1000 docker compose up -d`

### 升级

```bash
docker compose pull && docker compose up -d
```

### 环境变量

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `IMAGE` | `ghcr.io/hmfc1225/zx-study-web:latest` | 镜像地址，可换成自己构建的 |
| `PORT` | `3033` | 宿主机端口（容器内服务固定监听 3000） |
| `TZ` | `Asia/Shanghai` | 时区 |
| `PUID` / `PGID` | `65534` | 容器运行 uid/gid，需与数据目录属主一致 |

### 从源码构建（开发用）

如果要改代码，用仓库根目录的 `docker-compose.local.yml`：

```bash
git clone https://github.com/hmfc1225/zx-study.git
cd zx-study
docker compose -f docker-compose.local.yml up -d --build
```

国内网络可再指定镜像源：

```bash
APT_MIRROR=mirrors.ustc.edu.cn \
NPM_REGISTRY=https://registry.npmmirror.com \
PREBUILD_MIRROR=https://registry.npmmirror.com/-/binary/better-sqlite3 \
docker compose -f docker-compose.local.yml up -d --build
```

> 说明：服务端模式下打印按钮改为下载 PDF，不再直接调用系统打印机；
> 浏览器端没有系统保存对话框，PDF 通过浏览器下载。

## Star History

<a href="https://star-history.com/#132465798a/zx-study&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=132465798a/zx-study&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=132465798a/zx-study&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=132465798a/zx-study&type=Date" width="100%" />
  </picture>
</a>
