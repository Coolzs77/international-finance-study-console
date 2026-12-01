# 《国际金融》备考控制台研发实录 (DEV_JOURNAL)

## 第 1 轮 [2026-12-01 12:49]：课程全量数据迁移、前端品牌与存储键改造及 QA 脚本适配

### 1. 本轮需求与目标 (User Intent & Goal)
- 将原有备考控制台从《中央银行学》（11 章、162 题）完整改造为《国际金融》（8 章、108 知识点、20 道课件内置习题），所有内容严格源自 `scripts/ppt_extract/ch01.json ~ ch08.json`。
- 重构速记数据（`internationalFinanceData.ts`）、作业数据（`homeworkData.ts`，36 题）、关键词词典（`keywords.ts`）及页码索引（`pptRefs.ts`），保持 4 级 Markdown 层次与 `(pX_Y)` 课件页码引用。
- 全面替换前端壳子文案与 `localStorage` 键前缀（`cb_` -> `if_`），严格保留三区 SVG 纸张质感、`Header` `h-14` 无边框、`LeftSidebar` `48px/44px` 导轨及 `Space` 仅遮罩绿标题等现有视觉与交互机制。
- 删除遗留未引用文件 `centralBankingData.ts`，并同步适配 `tests/verifyData.ts`、`tests/verifyHomeworkHierarchy.ts`、`tests/verifyPracticeUI.tsx` 与 `verify_suite.mjs`。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **数据层重构**：
  - 新增 [`internationalFinanceData.ts`](file:///e:/workspace/international-finance-study-console/src/data/internationalFinanceData.ts)：导出 `chaptersMeta`、`chapters`（8 章）、`recitationQuestions`（108 题）、`TOTAL_RECITATION_QUESTIONS = 108`、`TOTAL_RECITATION_POINTS = 441`。
  - 更新 [`homeworkData.ts`](file:///e:/workspace/international-finance-study-console/src/data/homeworkData.ts)：整合课件 20 道内置例题/计算题并按章补充 16 道核心思考题，形成 36 题（各章分布 `5+10+3+5+4+3+3+3`），每题均带 4 级 Markdown 解析及 `>= 3` 个关键词。
  - 更新 [`keywords.ts`](file:///e:/workspace/international-finance-study-console/src/data/keywords.ts) 与 [`pptRefs.ts`](file:///e:/workspace/international-finance-study-console/src/data/pptRefs.ts)：映射 108 题关键词与页码引用，补全 `HOMEWORK_PPT_REFS`、`TERM_PPT_REFS`、`FILL_PPT_REFS`、`CHOICE_PPT_REFS`、`TF_PPT_REFS`、`SHORT_PPT_REFS`、`ESSAY_PPT_REFS` 与 `stripTrailingPptTag`。
  - 更新 [`chapters.ts`](file:///e:/workspace/international-finance-study-console/src/data/chapters.ts)、[`recitation.ts`](file:///e:/workspace/international-finance-study-console/src/data/recitation.ts)、[`index.ts`](file:///e:/workspace/international-finance-study-console/src/data/index.ts)，删除遗留 [`centralBankingData.ts`](file:///e:/workspace/international-finance-study-console/src/data/centralBankingData.ts)。
- **前端与存储层改造**：
  - 更新 [`index.html`](file:///e:/workspace/international-finance-study-console/index.html)（标题改为《国际金融》备考控制台，`if_theme`）、[`package.json`](file:///e:/workspace/international-finance-study-console/package.json)（`international-finance-study-console`）、[`vite.config.ts`](file:///e:/workspace/international-finance-study-console/vite.config.ts)（`base: '/international-finance-study-console/'`）。
  - 更新 [`App.tsx`](file:///e:/workspace/international-finance-study-console/src/App.tsx)、[`Header.tsx`](file:///e:/workspace/international-finance-study-console/src/components/Header.tsx)、[`LeftSidebar.tsx`](file:///e:/workspace/international-finance-study-console/src/components/LeftSidebar.tsx)、[`HomeworkCanvas.tsx`](file:///e:/workspace/international-finance-study-console/src/components/HomeworkCanvas.tsx)、[`MockExamCanvas.tsx`](file:///e:/workspace/international-finance-study-console/src/components/MockExamCanvas.tsx)、[`useStudyState.ts`](file:///e:/workspace/international-finance-study-console/src/hooks/useStudyState.ts)、[`syncService.ts`](file:///e:/workspace/international-finance-study-console/src/services/syncService.ts)，将全部 `cb_*` 键替换为 `if_*`，章节计数改为动态 `chapters.length`。
- **测试套件适配**：
  - 更新 [`verifyData.ts`](file:///e:/workspace/international-finance-study-console/tests/verifyData.ts)、[`verifyHomeworkHierarchy.ts`](file:///e:/workspace/international-finance-study-console/tests/verifyHomeworkHierarchy.ts)、[`verifyPracticeUI.tsx`](file:///e:/workspace/international-finance-study-console/tests/verifyPracticeUI.tsx) 与 [`verify_suite.mjs`](file:///e:/workspace/international-finance-study-console/verify_suite.mjs)。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象**：首次执行 `npx tsc --noEmit` 时报错 `Module '"../data/pptRefs"' has no exported member 'HOMEWORK_PPT_REFS' / 'TERM_PPT_REFS' / 'stripTrailingPptTag'`。
- **根本原因 (RCA)**：脚本生成 `pptRefs.ts` 时仅输出了 `RECITATION_PPT_REFS`，覆盖了原先供 `HomeworkCanvas.tsx`、`PracticeCanvas.tsx` 和 `RecitationCanvas.tsx` 共用的其余 7 个导出符号。
- **具体解法**：在 `pptRefs.ts` 中补全 36 道作业题的 `HOMEWORK_PPT_REFS`、6 类专项的 `*_PPT_REFS` 映射以及 `stripTrailingPptTag` 正则清理函数，并在 `HomeworkCanvas.tsx` 中复用 `stripTrailingPptTag` 防止题干末尾页码重复显示。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    JSON["ch01.json ~ ch08.json<br/>(8章 · 108知识点 · 20内置习题)"] --> GenIF["internationalFinanceData.ts<br/>(108题 · 441分点)"]
    JSON --> GenHW["homeworkData.ts<br/>(20内置 + 16补充 = 36题)"]
    JSON --> GenKW["keywords.ts & pptRefs.ts<br/>(453个关键词 · 页码剥离与索引)"]
    GenIF --> Index["src/data/index.ts"]
    GenHW --> Index
    GenKW --> Index
```

- **机制解析（数据生成与聚合管道）**：原始课件转录 JSON 作为唯一事实来源，经转换脚本生成 4 级 Markdown 速记数据、36 题作业解析及去重关键词词典，再通过 `src/data/index.ts` 统一向四大画布暴露强类型接口，避免各组件直接耦合原始 JSON 结构。

```mermaid
flowchart TD
    UI["前端交互层<br/>Header / LeftSidebar / MockExamCanvas / App"] --> Keys["LocalStorage 隔离前缀 if_*<br/>(if_theme / if_nav_state / if_study_state_v2 / if_mock_exam_draft)"]
    Keys --> Sync["syncService.ts<br/>BroadcastChannel('if_study_sync_channel')"]
    QA["QA 验证层<br/>verifyData.ts / verifyHomeworkHierarchy.ts / verifyPracticeUI.tsx / verify_suite.mjs"] --> UI
    QA --> Index["src/data/index.ts"]
```

- **机制解析（存储隔离与质量门禁）**：将所有持久化键与 `BroadcastChannel` 频道名统一迁移至 `if_` 前缀，确保与同源或本地历史《中央银行学》数据完全隔离；同时通过 4 份自动化校验脚本对数据结构、4 级 Markdown 层次、组件静态渲染和 `if_` 键落地进行回归校验。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- `LeftSidebar.tsx` 的章节数标题由硬编码 `章节 (11)` 改为动态 `章节 ({chapters.length})`，消除后续章节增减带来的文案错位。
- `HomeworkCanvas.tsx` 对题干应用 `stripTrailingPptTag`，统一由页码标签槽位渲染 `（pX_Y）`，保持与 `RecitationCanvas.tsx` 一致的视觉排版。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- 已清理 `src/data/centralBankingData.ts` 并完成全部测试脚本与文档适配，后续由 `verifier` 统一执行以下完整校验链路：
  ```bash
  npx tsx tests/verifyData.ts
  npx tsx tests/verifyHomeworkHierarchy.ts
  npx tsx tests/verifyPracticeUI.tsx
  node verify_suite.mjs
  npm run build
  ```
