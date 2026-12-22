# 小小学习营

A personal learning hub for my son, organized by subject. Currently includes the full 2027 English curriculum (12 thematic months, 48 weekly lessons) with audio, flashcards, quizzes and teaching guides, published via GitHub Pages.

面向儿子的个人教学资料库。项目以「教学」为主体，按学科模块组织内容，目前已完成 **英语（English）** 2027 全年课程，后续可按需新增数学、语文等学科。

发布地址：https://teach.orangeaipro.com/

## 课程内容

英语模块按 **2027 全年英语启蒙计划** 编排，对象 4.5 → 5.5 岁，全年 12 个主题月 × 4 周 = 48 节课程（另有 3、5、8、11 月各 1 个机动周，不新增内容，用于复习补漏）：

| 阶段 | 月份 | 主线 | 目标 |
| --- | --- | --- | --- |
| Q1 · 词块 → 短句 | 1–3 月 | 动物表达、玩具与数量、身体与动作 | 听懂 30+ 指令，接 1–2 轮问答 |
| Q2 · 短句 → 问答 | 4–6 月 | 食物与喜好、家人和情绪、衣物与天气 | 主动表达喜好与心情，完成 3 轮问答 |
| Q3 · 问答 → 连句 | 7–9 月 | 家与方位、日常生活、交通与出行 | 用 in / on / under 描述位置，排 3 步顺序 |
| Q4 · 描述 → 连贯表达 | 10–12 月 | 自然与户外、故事与描述、全年复习 | 看图讲 3–4 句，完成一次英语小展示 |

每节课对应一周教学，包含：核心词汇、目标句型、给家长的话（教学边界与提示），以及主教材（绘本/儿歌/动画）、课后练习、主游戏、复现安排、周末生活场景与记录要点。教学法融合了「每天 15–20 分钟五环节（热身—呈现—操练—输出—收尾）」「TPR / 手偶 / 角色扮演」「螺旋复现」与「听懂 / 会说 / 需复习」三档记录；全年不教拼读规则、不描红抄写、不背词表。

## 功能

- 学科总览与按年份、主题月分类、关键词搜索
- 单词卡片翻转记忆、英文点读发音（浏览器 Web Speech API）
- 卡通插画与趣味互动：单词/句型/测验自动配 emoji 插图、合成提示音效、翻卡与朗读动画、答对撒花庆祝（可一键静音）
- 目标句型跟读、家长提示与每周教学要点
- 每节课自动生成 5 题小测验
- 学习进度保存在本机浏览器（localStorage）
- 纯静态页面，无需构建工具，GitHub Pages 直接托管

## 目录结构

数据与代码分离，课程数据按「学科/年份/月.json」归档，每年一个目录、每月一个独立 JSON，避免单个文件过大：

```
.
├── index.html                        # 首页：学科总览、统计、推荐课程、家长指南
├── subject.html                      # 学科课程列表（支持年份、分类筛选与搜索）
├── lesson.html                       # 课程详情页（单词卡、点读、测验）
├── config/site.js                    # 学科模块配置（自动生成按年份目录的月度 JSON 路径）
├── subjects/english/2027/            # 英语 2027 年课程归档目录
│   ├── 01.json                       # 1 月课程（至 12.json，每月一个文件）
│   └── ...
└── assets/                           # 样式与脚本（core.js 负责加载并合并各月 JSON）
```

## 本地预览

页面通过 `fetch` 加载按「学科/年份/月」归档的 JSON 数据，浏览器对 `file://` 协议的本地文件请求有安全限制，因此需要用任意静态服务器预览（无需 Python，也不用构建工具）。例如 VS Code 的 Live Server 插件，或在项目根目录运行：

```bash
npx serve .
```

然后打开终端显示的本地地址。推送到 GitHub Pages 后直接访问线上地址即可，功能完整可用。

## 发布说明

本项目无需打包或构建，通过 GitHub Actions 自动部署到 GitHub Pages（`.github/workflows/deploy.yml`）：

1. 将本目录内容推送到 GitHub 仓库的 `main` 分支，Actions 会自动触发部署（也可在 **Actions** 页手动点 **Run workflow**）。
2. 首次使用需在仓库 **Settings → Pages → Build and deployment** 中把 **Source** 设为 **GitHub Actions**；并在 **Settings → Pages → Custom domain** 中填写 `teach.orangeaipro.com`（`CNAME` 文件随产物一起发布）。
3. 部署完成后访问 https://teach.orangeaipro.com/ （或 `https://<用户名>.github.io/<仓库名>/`）。

所有页面与资源均使用相对路径，因此支持在仓库子路径下直接访问；`.nojekyll` 用于确保静态文件不被 Jekyll 处理；`CNAME` 记录自定义域名。之后每次推送修改，Actions 会自动构建并发布。
