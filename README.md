# 小小学习营

A personal learning hub for my son, organized by subject. Currently includes the full 2027 English curriculum (12 thematic months, 48 weekly lessons) with audio, flashcards, quizzes and teaching guides, published via GitHub Pages.

面向儿子的个人教学资料库。项目以「教学」为主体，按学科模块组织内容，目前已完成 **英语（English）** 2027 全年课程，后续可按需新增数学、语文等学科。

发布地址：https://rim-wood.github.io/kids-learning/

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
- 目标句型跟读、家长提示与每周教学要点
- 每节课自动生成 5 题小测验
- 学习进度保存在本机浏览器（localStorage）
- 纯静态页面，无需构建工具，GitHub Pages 直接托管

## 目录结构

数据与代码分离，课程数据按年份存放为独立 JSON，避免单个文件过大：

```
.
├── index.html                       # 首页：学科总览、统计、推荐课程、家长指南
├── subject.html                     # 学科课程列表（支持年份、分类筛选与搜索）
├── lesson.html                      # 课程详情页（单词卡、点读、测验）
├── config/site.js                   # 学科模块配置（含各年份 JSON 路径）
├── subjects/english/2027/data.json  # 英语 2027 年课程数据（纯 JSON）
└── assets/                          # 样式与脚本（core.js 负责按年份加载 JSON）
```

## 本地预览

页面通过 `fetch` 加载按年份存放的 JSON 数据，浏览器对 `file://` 协议的本地文件请求有安全限制，因此需要用任意静态服务器预览（无需 Python，也不用构建工具）。例如 VS Code 的 Live Server 插件，或在项目根目录运行：

```bash
npx serve .
```

然后打开终端显示的本地地址。推送到 GitHub Pages 后直接访问线上地址即可，功能完整可用。

## 修改或新增一节课

编辑对应年份的 `subjects/english/2027/data.json`（纯 JSON，注意键名和字符串都要用双引号、不能有注释），在 `lessons` 数组中按 `id` 命名规则（`年份-月-w周`，如 `2027-07-w3`）修改或追加对象：

```json
{
  "id": "2027-07-w5",
  "title": "7月 W5 · 主题",
  "enTitle": "English Title",
  "category": "m7",
  "level": "Q3 问答→连句",
  "age": "5-5.3岁",
  "minutes": 20,
  "featured": false,
  "summary": "本周目标句型与一句话简介",
  "tip": "给家长的教学建议",
  "vocab": [
    { "word": "under", "zh": "在……下面", "example": "It's under the table." }
  ],
  "sentences": [
    { "en": "Where's the ball?", "zh": "球在哪儿？" }
  ],
  "notes": [
    "主教材：绘本 / 儿歌 / 动画",
    "课后练习：玩法与做法（练「听懂」/「会说」/「综合」）",
    "复现：穿插的旧句型",
    "周末生活：真实场景任务"
  ]
}
```

`year` 字段由加载器根据文件所在年份自动附加，`category` 对应同文件 `categories` 中的月份 id（`m1`–`m12`）；`vocab` 建议 4–6 个，页面会自动生成 5 题小测验；`notes` 中「标题：内容」格式会自动加粗标题。保存后刷新页面即可看到更新；提交推送到 GitHub 后，Pages 会自动更新。

## 新增一个年份

按年份隔离数据，避免单个 JSON 过大：

1. 新建 `subjects/english/2028/data.json`，结构与 `2027/data.json` 一致（包含 `name`、`en`、`description`、`categories`、`lessons`），课程 `id` 以 `2028-` 开头。
2. 在 `config/site.js` 的英语 `data` 数组中追加一项 `{ year: 2028, path: 'subjects/english/2028/data.json' }`。
3. 页面会自动加载所有年份并合并课程，课程列表页顶部会出现年份筛选按钮。

## 新增一个学科

1. 在 `config/site.js` 的 `subjects` 中增加一项，去掉 `planned: true`，并指定 `data` 为年份 JSON 数组，如 `[{ year: 2027, path: 'subjects/math/2027/data.json' }]`（也可兼容单个 JS 文件路径）。
2. 新建对应的 JSON 文件，包含 `name`、`en`、`description`、`categories` 和 `lessons`，结构与 `subjects/english/2027/data.json` 一致。
3. 在 `assets/js/ui.js` 的导航中按需加入入口。

## 发布说明

本项目无需打包或构建，可直接由 GitHub Pages 托管：

1. 将本目录内容推送到 GitHub 仓库的 `main` 分支根目录。
2. 在仓库 **Settings → Pages → Build and deployment** 中选择 **Deploy from a branch**，分支选 `main`、目录选 `/ (root)`，保存。
3. 等待约 1 分钟，访问 `https://<用户名>.github.io/<仓库名>/`（当前为 https://rim-wood.github.io/kids-learning/ ）。

所有页面与资源均使用相对路径，因此支持在 GitHub Pages 的仓库子路径下直接访问；`.nojekyll` 用于确保静态文件不被 Jekyll 处理。之后每次推送修改，Pages 会自动更新。
