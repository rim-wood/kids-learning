# 小小学习营

A personal learning hub for my son, organized by subject. Currently includes English lessons (phonics, vocabulary, speaking, grammar, songs & reading) with audio, flashcards and quizzes, published via GitHub Pages.

面向儿子的个人教学资料库。项目以「教学」为主体，按学科模块组织内容，目前已完成 **英语（English）** 模块，后续可按需新增数学、语文等学科。

发布地址：https://rim-wood.github.io/kids-learning/

## 功能

- 学科总览与课程分类、关键词搜索
- 单词卡片翻转记忆、英文点读发音（浏览器 Web Speech API）
- 句型跟读、家长提示与拓展书单
- 每节课自动生成 5 题小测验
- 学习进度保存在本机浏览器（localStorage）
- 纯静态页面，无需构建工具，GitHub Pages 直接托管

## 目录结构

```
.
├── index.html                  # 首页：学科总览、统计、推荐课程、家长指南
├── subject.html                # 学科课程列表（支持搜索与分类筛选）
├── lesson.html                 # 课程详情页（单词卡、点读、测验）
├── config/site.js              # 学科模块配置
├── subjects/english/data.js    # 英语课程素材
└── assets/                     # 样式与脚本
```

## 本地预览

在项目根目录启动任意静态服务器即可：

```bash
python3 -m http.server 8000
```

然后访问 http://localhost:8000 。（直接双击打开 HTML 也能使用，但部分浏览器的语音朗读会受限。）

## 新增一节英语课

编辑 `subjects/english/data.js`，在 `lessons` 数组中追加一个对象：

```js
{
  id: 'my-new-lesson',        // 唯一标识，用英文短横线
  title: '课程标题',
  enTitle: 'English Title',
  category: 'vocabulary',     // phonics / vocabulary / speaking / grammar / songs / reading
  level: '入门',
  age: '5-7岁',
  minutes: 10,
  featured: false,            // 设为 true 会显示在首页推荐
  summary: '一句话简介',
  tip: '给家长的教学建议（可选）',
  vocab: [
    { word: 'apple', ipa: '/ˈæpl/', zh: '苹果', example: 'I eat an apple.' }
  ],
  sentences: [
    { en: 'I like apples.', zh: '我喜欢苹果。' }
  ],
  notes: ['拓展说明（可选）']
}
```

保存后刷新页面即可看到新课程；提交推送到 GitHub 后，Pages 会自动更新。

## 新增一个学科

1. 在 `config/site.js` 的 `subjects` 中增加一项，去掉 `planned: true`，并指定 `data` 路径，如 `subjects/math/data.js`。
2. 新建 `subjects/math/data.js`，调用 `window.registerSubject('math', { ... })`，结构与 `subjects/english/data.js` 一致（包含 `categories` 和 `lessons`）。
3. 在 `assets/js/ui.js` 的导航中按需加入入口。

## 发布说明

仓库通过 GitHub Pages 从 `main` 分支根目录发布；`.nojekyll` 用于确保静态文件不被 Jekyll 处理。
