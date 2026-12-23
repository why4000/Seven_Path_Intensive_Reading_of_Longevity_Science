# 长寿科学七路精读

Luigi Fontana（路易杰·冯塔纳）长寿主题三本书的「七路精读」批次：每本书按六条产线逐本生产静态页面，外加一套 chaiAI 教练技能。全部为纯静态 HTML/CSS/JS，克隆到本地后用浏览器直接打开 [index.html](index.html) 即可浏览。

> 批次目录：`READ_FINISHED/20261223-健康长寿科学七路精读`　·　总清单：[总清单.md](总清单.md)

## 内容概览

| 书目 | 作者 | 阅读单元 | 七路完成 | chaiAI 技能 | 入口 |
| --- | --- | --- | --- | --- | --- |
| The Path to Longevity（2020） | Luigi Fontana | 10 | 6/6 | 6 | [汇总页](book_01_PathToLongevity/index.html) · [全书精读](book_01_PathToLongevity/精读.html) · [技能库](book_01_PathToLongevity/chaiAI/index.html) |
| Manual of Healthy Longevity & Wellbeing（2021，226 页） | Luigi Fontana | 8 | 6/6 | 6 | [汇总页](book_02_LongevityPlan/index.html) · [全书精读](book_02_LongevityPlan/精读.html) · [技能库](book_02_LongevityPlan/chaiAI/index.html) |
| 长寿的活法（中译本，江苏凤凰科学技术出版社，285 页） | 路易杰·冯塔纳；译者 吕燕妮、索析 | 6 | 6/6 | 6 | [汇总页](book_03_ChangshouDeHuofa/index.html) · [全书精读](book_03_ChangshouDeHuofa/精读.html) · [技能库](book_03_ChangshouDeHuofa/chaiAI/index.html) |

合计：3 本书、24 个阅读单元、18 条已完成路线、18 个教练技能。《长寿的活法》是 The Path to Longevity 的中译本，用于译本核对与中文表述对照。

## 六条产线 + chaiAI

| 代码 | 路线 | 产物 | 用途 |
| --- | --- | --- | --- |
| R1 | 分章阅读 | `精读.html`、`chapters/` | 逐章详细精读，六段骨架 + 原文锚点 + 术语表 |
| R2 | Adler 分析 | `adler/analysis.html` | 检视判断、四层次分析、四类合法批判 |
| R3 | 交互学习 | `interact/*.html` | 单文件交互页，可点可探索，带出处开关 |
| R4 | Epiplexity 拆书 | `xray/xray-report.html` | 三轮压缩 + 餐巾纸公式与 ASCII 图 |
| R5 | 三生蒸馏 | `distill/*.html`、`distill.json` | 5 Tab 浏览型蒸馏页，最适合通读 |
| R6 | 多视角阅读 | `perspectives/index.html` | 30 张视角卡 / 100 角度扫描 |
| 技 | chaiAI（RIA 拆书） | `chaiAI/skills/`、`skills.json` | 把书里的方法转成可调用的教练技能 |

**推荐阅读顺序**：先用每本书的 R4 餐巾纸判断值不值得细读 → R1 分章精读 → R2 看可归类批判 → R6 换镜头复核 → R5 通读成品页 → R3 动手练习 → chaiAI 把方法变成行动。

### chaiAI 教练技能

- **The Path to Longevity**：腰围优先：先量肚子再谈体重 · 腹八分：在饱之前停筷 · 蔬菜禁食日：每周两次的非淀粉蔬菜日 · 16:8 进食窗口（10 小时起步） · 单餐 30 克：蛋白重质不重量 · 抗阻隔天：骨与肌的最低剂量
- **Manual of Healthy Longevity & Wellbeing**：10% 体重目标分 6–12 个月 · 取消零食位，只留进食窗口 · 盐每天约半茶匙，碘另外补 · 红肉每周 350–500 克，买前过三问 · 抗阻训练每 8 周进阶一档 · 有氧三阶段：适应、提高、维持
- **长寿的活法**：蔬菜禁食 · 腰围优先于体重 · 限时进食窗口 · 蛋白质量判定 · 家庭抗阻十五分钟 · 超加工清场

## 本地查看

1. 克隆本仓库：`git clone https://github.com/why4000/20261223-----------.git`
2. 用浏览器打开根目录的 `index.html`（双击即可，无需构建工具或后端）。
3. 入口页支持按书名 / 章节 / 技能 / 路线搜索，按类型与状态筛选，并从目录树跳转到任意页面。

说明：数据源为 `data/books.json`，在 `file://` 协议下会自动回退到 `data/books-data.js`。GitHub 网页上直接点击 `.html` 文件只会显示源码；如需在线浏览渲染效果，请使用 GitHub Pages 或克隆到本地打开。

## 目录结构

```text
.
├── index.html                  # 批次总入口（Vue 3 + 本地数据，搜索/筛选/目录树）
├── 总清单.md                    # 批次总清单：三本书的路线、评分与入口
├── assets/                     # 入口页样式与脚本
├── data/                       # books.json 与 file:// 回退版 books-data.js
└── book_0x_*/
    ├── index.html              # 本书七路汇总页
    ├── 精读.html                # R1 全书精读
    ├── chapters/               # 分章精读页面
    ├── chapters_src/           # 分章源稿
    ├── adler/                  # R2 Adler 分析
    ├── interact/               # R3 交互学习
    ├── xray/                   # R4 Epiplexity 拆书
    ├── distill/                # R5 三生蒸馏
    ├── perspectives/           # R6 多视角阅读
    ├── chaiAI/                 # chaiAI 教练技能库
    ├── anchors.json            # 原文锚点
    ├── chapter_index.json      # 章节索引
    ├── summaries.json          # 章节摘要
    ├── metadata.json           # 书目元数据
    ├── pipeline_state.json     # 产线状态
    ├── quality-report.json     # 质量报告
    ├── cheatsheet.html / glossary.html / patterns.html / quality.html
    └── assets/style.css        # 本书页面样式
```

## 方法与边界

- 产出方法：`skills-20261113`（七路）+ `skills-20261113-chaiAI`（RIA 拆书）；原书置于 `BOOKS_UNREAD/`，只读未改。
- 每条结论尽量给出能回到原文的锚点（见各书 `anchors.json`）；事实与推断分开标注，外链资料按 MLA 注明。
- 《长寿的活法》中译本为扫描版，OCR 证据限制在相关页面单独标注。

## 版权声明

原书版权归作者与出版方所有。本仓库内容为读书笔记与学习产物，仅供个人学习交流，不包含原书全文。
