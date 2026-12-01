# 《国际金融》备考控制台 (International Finance Study Console)

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](file:///e:/workspace/international-finance-study-console/package.json)
[![React](https://img.shields.io/badge/React-18.3.1-61dafb.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.4.3-646cff.svg)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.19-38bdf8.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](file:///e:/workspace/international-finance-study-console/LICENSE)

《国际金融》课程备考复习系统，基于 Vite 6 + React 18 + TypeScript + Tailwind CSS 构建。界面保留三栏纸张阅读排版与关键词和纸胶带遮罩交互，数据全部源自去重整理后的 8 章课程课件（393 页）。

---

## 📊 数据体系全景

| 模块 | 数据规模 | 核心标准与采分规则 | 对应页面 |
| :--- | :--- | :--- | :--- |
| **全书背诵速记** | 108 题 · 441 分点 | 覆盖全部 8 章课件知识点，支持 4 级 Markdown 层次、关键词高亮与空格键标题遮罩 | [RecitationCanvas](file:///e:/workspace/international-finance-study-console/src/components/RecitationCanvas.tsx) |
| **作业与思考题** | 36 题（20 内置 + 16 补充） | 覆盖第 1 至 8 章计算与思考题（分布为 5+10+3+5+4+3+3+3），含 4 级解析与关键词遮罩 | [HomeworkCanvas](file:///e:/workspace/international-finance-study-console/src/components/HomeworkCanvas.tsx) |
| **题型专项速练** | 6 大题型题库 | 名词解释 36 题 + 填空 44 题 + 单选 44 题 + 判断改错 36 题 + 简答 20 题 + 论述 6 题 | [PracticeCanvas](file:///e:/workspace/international-finance-study-console/src/components/PracticeCanvas.tsx) |
| **期末模考真卷** | 100 分标准卷 | 120 分钟倒计时：名词 15 分 + 填空 15 分 + 单选 15 分 + 判断 15 分 + 简答 20 分 + 论述 20 分 | [MockExamCanvas](file:///e:/workspace/international-finance-study-console/src/components/MockExamCanvas.tsx) |

---

## 🏗️ 系统架构与数据流转

```mermaid
flowchart TD
    subgraph DataLayer ["数据源层 (Authoritative PPT Pipeline)"]
        PPTExtract["scripts/ppt_extract/ch01.json ~ ch08.json<br/>(8章 · 108知识点 · 20内置习题)"] --> IFData["internationalFinanceData.ts<br/>& recitation.ts & pptRefs.ts"]
        PPTExtract --> HWData["homeworkData.ts<br/>(36题 · 含16道核心补充题)"]
        PPTExtract --> ExamData["terminology.ts & examData.ts<br/>(36名词+44填空+44单选+36判断+20简答+6论述)"]
    end

    subgraph StateLayer ["状态与持久化层 (State & Persistence)"]
        LocalStorage["LocalStorage<br/>(if_study_state_v2 / if_nav_state)"]
        StateHook["useStudyState Hook<br/>• 速记掌握与星标 (1..108)<br/>• 作业打卡进度 (1..36)<br/>• 6大题型掌握与收藏<br/>• 模考历史记录与云端同步"]
        LocalStorage <--> StateHook
    end

    subgraph UILayer ["三栏阅读界面交互层"]
        Header["顶栏 Header (h-14)<br/>标题 · 全局搜索 · 计时器 · 纸张/字体/暗色切换 · 同步弹窗"]
        LeftSidebar["左侧栏 LeftSidebar<br/>4大模式切换 · 8章折叠树 · 进度徽标"]
        CanvasRouter{"模式路由中枢"}
        RightSidebar["右侧栏 RightSidebar<br/>题号矩阵 · 章节大纲 · 模考导航"]

        RecitationView["全书速记 Canvas<br/>4级层次排版 · Space键绿标题遮罩 · 随机抽背"]
        HomeworkView["作业本 Canvas<br/>4级解析 · 关键词和纸胶带遮罩 · 一键复制"]
        PracticeView["题型专项 Canvas<br/>6类题型卡片 · 即时核对与评分解析"]
        MockExamView["期末模考 Canvas<br/>120分钟倒计时 · 客观题自动判分 · 主观题量表自评"]
    end

    DataLayer --> CanvasRouter
    StateHook <--> CanvasRouter
    Header --> CanvasRouter
    LeftSidebar --> CanvasRouter
    CanvasRouter --> RecitationView
    CanvasRouter --> HomeworkView
    CanvasRouter --> PracticeView
    CanvasRouter --> MockExamView
    RecitationView <--> RightSidebar
```

---

## 🚀 本地开发与校验命令

```bash
# 安装依赖
npm install

# 启动本地开发服务器
npm run dev

# 运行数据一致性校验、作业层次校验、UI 渲染校验与 QA 套件
npx tsx tests/verifyData.ts
npx tsx tests/verifyHomeworkHierarchy.ts
npx tsx tests/verifyPracticeUI.tsx
node verify_suite.mjs

# 构建生产包
npm run build
```

---

## 📝 更新日志 (Changelog)

| 版本 | 日期 | 变更摘要 |
| :--- | :--- | :--- |
| **v1.0.0** | 2026-12-01 | 完成《国际金融》8 章（108 速记题、36 作业题、186 专项题、100 分模考）全量数据重构、前端品牌与 `if_` 存储键迁移及 QA 脚本适配 |
