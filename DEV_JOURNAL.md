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

---

## 第 2 轮 [2026-12-07 14:54]：合入两次正式作业、28 道考前样板单选及第 13 周期末真实题型说明

### 1. 本轮需求与目标 (User Intent & Goal)
- 将教师在第 6 周（第 1 次作业 3 题）与第 9 周（第 2 次作业 3 题）布置的正式课后作业完整合入 `homeworkData.ts` 最前面（`#1`–`#6`），确保全部 39 道作业题符合 4 级 Markdown 层次与 `>= 3` 个关键词匹配。
- 将考前 28 道样板单选题合入 `examData.ts` 的 `singleChoiceQuestions`（44 + 28 = 72 题），并依据 `ch06.json`、`ch07.json` 与第 13 周讲稿核准第 15 题（`±1.125%` 选 D）、第 21 题（收入大于支出记入“错误和遗漏”支出方选 A）、第 27 题（外债含外币、本币及实物形态选 C）。
- 在 `MockExamCanvas.tsx` 模考封面补充第 13 周公布的真实期末题型分布参考，并同步更新 QA 测试脚本。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- [`homeworkData.ts`](file:///e:/workspace/international-finance-study-console/src/data/homeworkData.ts)：新增第 1 次作业 3 题（巴黎市场远期汇率计算、人民币外汇牌价实务、汇率中间价预测），将第 2 次作业 3 题（三地套汇、抛补套利、旅游远期套利）前移至 `#4`–`#6`，其余 33 题顺延为 `#7`–`#39`（总计 39 题），同步更新 [`pptRefs.ts`](file:///e:/workspace/international-finance-study-console/src/data/pptRefs.ts) 中的 `HOMEWORK_PPT_REFS`。
- [`examData.ts`](file:///e:/workspace/international-finance-study-console/src/data/examData.ts)：合入 28 道考前样板单选（`id: 45..72`），`TOTAL_SINGLE_CHOICE` 更新为 `72`，保持 `generateMockExamPaper` 仍严格抽取 15 道单选且总分恒等于 100 分。
- [`MockExamCanvas.tsx`](file:///e:/workspace/international-finance-study-console/src/components/MockExamCanvas.tsx)：在模考说明区域补充老师第 13 周公布的真实期末六大题型分布说明（名词解释 5–6 个、单选约 10 个、填空约 10 个、计算 1–2 个、简答 4–5 个、论述 1 个，考试时间 2 小时）。
- [`verifyData.ts`](file:///e:/workspace/international-finance-study-console/tests/verifyData.ts) 与 [`verifyHomeworkHierarchy.ts`](file:///e:/workspace/international-finance-study-console/tests/verifyHomeworkHierarchy.ts)：更新作业数量（39 题）、各章分布（`[5,13,3,5,4,3,3,3]`）与单选题总数（72 题）断言。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象**：`28_mcq_list.md` 第 27 题标注暂选 D（不含实物形态债务），与第 13 周第 2 节讲稿口述存在疑点。
- **根本原因 (RCA)**：转录笔记对“外债是否包含实物形态”记录存疑。
- **具体解法**：交叉核对 `scripts/ppt_extract/ch06.json` 原文（“可以外币表示、本币表示或实物形态构成”）与第 13 周第 2 节讲稿（`[31:57]`“包括外币表示本币表示，还有实物表示都属于外债”），确认唯一准确答案为 **C**。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    W6["第6周周四第2节.docx<br/>(第1次作业 3题)"] --> HW["homeworkData.ts (#1-#6置顶)"]
    W9["第9周周四第2节.docx<br/>(第2次作业 3题)"] --> HW
    Consolidation["PPT内置+补充题 33题"] --> HW
    MCQ28["28_mcq_list.md<br/>(核对ch06/ch07/讲稿)"] --> Exam["examData.ts (singleChoice: 72题)"]
```

- **机制解析（增量内容合入管道）**：两次正式作业置顶排序保证学生在“作业本”模式优先刷到教师布置的核心计算与实践题；28 道样板单选合入同一 `singleChoiceQuestions` 池后，既可在“题型专项”全量刷题，也能被模考随机抽题器直接复用。

```mermaid
flowchart TD
    MockUI["MockExamCanvas 封面"] --> Paper["100分标准模考卷<br/>(5名词+15填空+15单选+15判断+3简答+1论述)"]
    MockUI --> Guide["第13周实考题型参考<br/>(2小时 · 名词5-6/单选10/填空10/计算1-2/简答4-5/论述1)"]
```

- **机制解析（模考双轨提示）**：在保留现有 100 分全真模考自动组卷结构的同时，补充教师公布的实际期末题型与题量提示，避免学生误以为实考一定包含 15 道判断改错或 15 道单选。

### 5. 验证结果与可复现方法 (Verification & Reproduction)
- 本地已更新数据、UI 提示与测试断言，由 `verifier` 执行 `verifyData.ts`、`verifyHomeworkHierarchy.ts`、`verifyPracticeUI.tsx`、`verify_suite.mjs`、`npm run build`、无头 Chrome E2E 及 `npm run deploy`。

---

## 第 3 轮 [2026-12-07 15:12]：考纲对齐重写全书速记、精简 6 道正式作业本与 KaTeX 公式数据适配

### 1. 本轮需求与目标 (User Intent & Goal)
- 严格依据《国际金融》备考总整理第二部分“第 1~8 章老师亲划考纲重点”，将全书速记从 108 页零散条目重构为 **38 道**高密度考纲速记卡片（121 个分点，覆盖 8 章，保留 `(pX_Y-Z)` 校准页码）。
- 将作业本精简为教师真实布置的 **6 道正式课后作业**（`#1`–`#3` 第 6 周第 1 次作业、`#4`–`#6` 第 9 周第 2 次作业），删除其余 33 道非作业补充题。
- 全量接入规范 LaTeX 公式格式（行内 `\\(...\\)`、块级独占一行 `$$...$$`），保持 `$1.50/£`、`US$100万` 等货币金额原样；升级 `localStorage` 状态键为 `if_study_state_v3` 隔离旧缓存，并在 `verifyPracticeUI.tsx` 中增加 KaTeX 渲染与货币保留校验。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- [`internationalFinanceData.ts`](file:///e:/workspace/international-finance-study-console/src/data/internationalFinanceData.ts)、[`keywords.ts`](file:///e:/workspace/international-finance-study-console/src/data/keywords.ts)、[`pptRefs.ts`](file:///e:/workspace/international-finance-study-console/src/data/pptRefs.ts)：重构为 8 章 38 题 121 分点，所有关键词均真实出现在正文且不与 Tier 2 引导词重叠。
- [`homeworkData.ts`](file:///e:/workspace/international-finance-study-console/src/data/homeworkData.ts)：精简为 6 道真实作业题，分步推导均采用 `\\(...\\)` / `$$...$$` 公式与 4 级 Markdown 层次。
- [`useStudyState.ts`](file:///e:/workspace/international-finance-study-console/src/hooks/useStudyState.ts)：将 `STORAGE_KEY` 升级为 `if_study_state_v3`。
- [`verifyData.ts`](file:///e:/workspace/international-finance-study-console/tests/verifyData.ts)、[`verifyHomeworkHierarchy.ts`](file:///e:/workspace/international-finance-study-console/tests/verifyHomeworkHierarchy.ts)、[`verifyPracticeUI.tsx`](file:///e:/workspace/international-finance-study-console/tests/verifyPracticeUI.tsx)、[`verify_suite.mjs`](file:///e:/workspace/international-finance-study-console/verify_suite.mjs)：同步更新 38 题速记、6 题作业与 KaTeX 公式渲染断言。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象**：初版关键词校验发现部分关键词（如 `固定汇率制`、`国际投资头寸`）仅出现在 Tier 2 引导词或未在正文原样出现。
- **根本原因 (RCA)**：MarkdownViewer 先拆分 `**引导词**` 再对正文文本匹配 Tier 3 关键词，若关键词落在 `**...**` 内则无法触发玫红高亮与胶带遮罩。
- **具体解法**：编写校验脚本逐题扫描 `body_text` 与 `sub_text`，替换全部重叠或缺失关键词，确保 38 道速记题与 6 道作业题的每条关键词均落在正文区。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    Syllabus["第13周考纲重点<br/>(8章核心框架)"] --> Rec38["internationalFinanceData.ts<br/>(38题 · 121分点 · LaTeX公式)"]
    HW6["第6周+第9周正式作业<br/>(6题分步推导)"] --> HWFile["homeworkData.ts<br/>(6题)"]
    Rec38 --> Viewer["MarkdownViewer (KaTeX + 4级层次)"]
    HWFile --> Viewer
```

- **机制解析（考纲浓缩与公式渲染分层）**：全书速记与作业数据统一输出 `\\(...\\)` 与 `$$...$$` 数学公式，由 `MarkdownViewer` 在解析行内文本前先剥离公式交由 KaTeX 渲染，再对剩余纯文本执行 4 级高亮与胶带遮罩，兼顾数学排版精度与背诵遮罩体验。

```mermaid
flowchart TD
    CacheV2["旧缓存 if_study_state_v2<br/>(108题/39题索引)"] -.->|隔离废弃| CacheV3["新缓存 if_study_state_v3<br/>(38题/6题索引)"]
    CacheV3 --> State["useStudyState Hook"]
```

- **机制解析（状态键版本升级）**：通过将 `STORAGE_KEY` 升级为 `if_study_state_v3`，避免已访问过旧版页面的浏览器因读取旧的 108 题/39 题 ID 数组而产生进度统计越界。

### 5. 验证结果与可复现方法 (Verification & Reproduction)
- 本地已通过 `verifyData.ts`（38 题速记 + 6 题作业 + 72 题单选 + 100 分模考）与 `verifyHomeworkHierarchy.ts`（6/6 全过），待 `@katex-ui` 完成后由 `@verifier` 统一运行完整 QA 套件、`verifyPracticeUI.tsx`（含 KaTeX 断言）、`npm run build` 与 Chrome E2E。

---

## 第 4 轮 [2026-12-07 17:51]：按真实期末六大题型重编题型专项与 100 分模考题库（方案 A）

### 1. 本轮需求与目标 (User Intent & Goal)
- 将题型专项与期末模考从原先的“判断改错题”全面重编为《国际金融》第 13 周老师公布的真实期末六大题型：**名词解释、单项选择题、填空题、计算题、简答题、论述题**。
- 严格保证 100 分模考分值构成：`5 名词(15分) + 10 单选(10分) + 10 填空(10分) + 2 计算(20分) + 4 简答(6+6+6+7=25分) + 1 论述(20分) = 100 分`。
- 全部选择题（40 题，含置顶 28 道考前样板单选）、填空题（32 题）与计算题（10 题）均关联有效 `recitationQuestionId`（1..38），并接入 KaTeX 数学公式。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- [`types.ts`](file:///e:/workspace/international-finance-study-console/src/data/types.ts)：新增 `CalculationQuestion` 接口，更新 `UserMasteryState`（`calcMemorized` / `calcStarred`）、`ExamPaper`（`calculations`）、`ExamUserAnswers`、`ExamUserScores`（`calcScores`）及 `ExamRecord`。
- [`terminology.ts`](file:///e:/workspace/international-finance-study-console/src/data/terminology.ts)：按 8 章考纲重写 30 道核心名词解释（含 `\\(...\\)` 公式）。
- [`examData.ts`](file:///e:/workspace/international-finance-study-console/src/data/examData.ts) 与 [`exam.ts`](file:///e:/workspace/international-finance-study-console/src/data/exam.ts)：重编 40 道单选（#1–#28 为考前样板单选）、32 道填空、10 道传统外汇计算题（10 分/题，含分步 KaTeX 公式与评分细则）、20 道简答（6 分/7 分）与 6 道论述（20 分），重写 `generateMockExamPaper` 组卷逻辑并导出 `calculationBank`。
- [`pptRefs.ts`](file:///e:/workspace/international-finance-study-console/src/data/pptRefs.ts)：新增 `CALC_PPT_REFS` 并全量对齐 1..38 号考纲速记页码。
- [`verifyData.ts`](file:///e:/workspace/international-finance-study-console/tests/verifyData.ts)、[`verifyPracticeUI.tsx`](file:///e:/workspace/international-finance-study-console/tests/verifyPracticeUI.tsx)、[`verify_suite.mjs`](file:///e:/workspace/international-finance-study-console/verify_suite.mjs)：同步更新真实六大题型与 100 分模考断言。

### 3. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    Types["types.ts<br/>CalculationQuestion & ExamPaper"] --> ExamData["examData.ts<br/>30名词 / 40单选 / 32填空 / 10计算 / 20简答 / 6论述"]
    ExamData --> Gen["generateMockExamPaper (100分)<br/>5×3 + 10×1 + 10×1 + 2×10 + (6+6+6+7) + 20"]
    ExamData --> ExamExport["exam.ts (calculationBank)"]
```

- **机制解析（六大题型组卷与分值闭环）**：`generateMockExamPaper` 从 6 分简答池（12 题）抽取 3 题、7 分简答池（8 题）抽取 1 题凑足 25 分，再与 2 道 10 分计算题（20 分）、10 道单选（10 分）、10 道填空（10 分）、5 道名词（15 分）及 1 道论述（20 分）严格相加等于 100 分。

```mermaid
flowchart TD
    Rec38["全书速记 1..38"] <-->|recitationQuestionId| Banks["40单选 / 32填空 / 10计算"]
    Banks --> PPTRefs["pptRefs.ts<br/>CHOICE / FILL / CALC_PPT_REFS"]
```

- **机制解析（考点溯源索引）**：全部单选、填空与计算题均绑定 `1..38` 号考纲速记卡，并在 `pptRefs.ts` 中映射对应课件页码，实现练习卡片一键回溯原始讲义。

### 4. 验证结果与可复现方法 (Verification & Reproduction)
- 已运行 `npx tsx tests/verifyData.ts` 校验六大题型数据与 100 分模考结构，待 `@katex-ui` 完成界面升级后由 `@verifier` 执行完整 QA 套件、`npm run build`、Chrome E2E 与 `npm run deploy`。
