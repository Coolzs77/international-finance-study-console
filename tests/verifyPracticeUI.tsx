import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ClayQuestionNav } from '../src/components/common/ClayQuestionNav';
import { MarkdownViewer } from '../src/components/common/MarkdownViewer';
import { PracticeCanvas, PracticeTab } from '../src/components/PracticeCanvas';
import { SyncModal } from '../src/components/SyncModal';
import { syncService, encodeSyncCode, decodeSyncCode } from '../src/services/syncService';
import { LeftSidebar } from '../src/components/LeftSidebar';
import { chaptersMeta } from '../src/data/chapters';
import { recitationQuestions } from '../src/data/recitation';
import { homeworkQuestions } from '../src/data/homework';
import { terminologyList } from '../src/data/terminology';
import {
  singleChoiceQuestions,
  calculationQuestions,
  fillInQuestions,
  shortAnswerQuestions,
  essayQuestions,
} from '../src/data/examData';

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, name: string, detail?: string) {
  if (condition) {
    console.log(`  [PASS] ${name}`);
    passCount++;
  } else {
    console.error(`  [FAIL] ${name}${detail ? ` -> ${detail}` : ''}`);
    failCount++;
  }
}

console.log('====================================================');
console.log('   PRACTICE CANVAS & NAV RUNTIME RENDER AUDIT       ');
console.log('====================================================\n');

// 1. Render ClayQuestionNav directly (checks for zero ReferenceError / missing symbols)
const navHtml = renderToStaticMarkup(
  <ClayQuestionNav
    currentIndex={0}
    totalFiltered={40}
    onPrev={() => {}}
    onNext={() => {}}
    onJumpToIndex={() => {}}
    allItemIds={[1, 2, 3]}
    completedItemIds={[1]}
    starredItemIds={[2]}
    isMemorized={true}
    onToggleMemorized={() => {}}
    actionLabel="掌握"
    isStarred={false}
    onToggleStar={() => {}}
    revealed={false}
    onToggleRevealed={() => {}}
    toggleLabel="解析"
    onCopy={() => {}}
    isCopied={false}
    modeBadge="单选题"
  />
);
assert(navHtml.includes('单选题'), 'ClayQuestionNav renders modeBadge "单选题"');
assert(navHtml.includes('1 / 40 ▾'), 'ClayQuestionNav renders jump button');
assert(navHtml.includes('掌握') && navHtml.includes('收藏') && navHtml.includes('复制'), 'ClayQuestionNav renders 掌握/收藏/复制 buttons');

// 2. Render PracticeCanvas for ALL 6 tabs
const tabs: Array<{
  tab: PracticeTab;
  badge: string;
  toggle: string;
}> = [
  { tab: 'terms', badge: '名词解释', toggle: '定义' },
  { tab: 'fill', badge: '填空题', toggle: '答案' },
  { tab: 'choice', badge: '单选题', toggle: '解析' },
  { tab: 'calc', badge: '计算题', toggle: '解答' },
  { tab: 'short', badge: '简答题', toggle: '答案' },
  { tab: 'essay', badge: '论述题', toggle: '答案' },
];

for (const { tab, badge, toggle } of tabs) {
  const html = renderToStaticMarkup(
    <PracticeCanvas
      terms={terminologyList}
      singleChoices={singleChoiceQuestions.map((q, i) => (i === 0 ? { ...q, recitationQuestionId: q.recitationQuestionId ?? 1 } : q))}
      calculations={calculationQuestions.map((q, i) => (i === 0 ? { ...q, recitationQuestionId: q.recitationQuestionId ?? 9 } : q))}
      fillIns={fillInQuestions.map((q, i) => (i === 0 ? { ...q, recitationQuestionId: q.recitationQuestionId ?? 1 } : q))}
      shortAnswers={shortAnswerQuestions}
      essays={essayQuestions}
      termMemorized={[1]}
      onToggleTermMemorized={() => {}}
      termStarred={[2]}
      onToggleTermStarred={() => {}}
      choiceMemorized={[1, 2]}
      onToggleChoiceMemorized={() => {}}
      choiceStarred={[3]}
      onToggleChoiceStarred={() => {}}
      calcMemorized={[1]}
      onToggleCalcMemorized={() => {}}
      calcStarred={[2]}
      onToggleCalcStarred={() => {}}
      fillMemorized={[1]}
      onToggleFillMemorized={() => {}}
      fillStarred={[2]}
      onToggleFillStarred={() => {}}
      shortMemorized={[1]}
      onToggleShortMemorized={() => {}}
      shortStarred={[2]}
      onToggleShortStarred={() => {}}
      essayMemorized={[1]}
      onToggleEssayMemorized={() => {}}
      essayStarred={[2]}
      onToggleEssayStarred={() => {}}
      activePracticeTab={tab}
      currentTermIndex={0}
      currentChoiceIndex={0}
      currentCalcIndex={0}
      currentFillIndex={0}
      currentShortIndex={0}
      currentEssayIndex={0}
    />
  );

  assert(html.includes(badge), `PracticeCanvas [${tab}] renders ClayQuestionNav badge "${badge}"`);
  assert(html.includes(toggle), `PracticeCanvas [${tab}] renders toggle button "${toggle}"`);
  assert(html.includes('掌握') && html.includes('收藏') && html.includes('复制'), `PracticeCanvas [${tab}] renders 掌握, 收藏, 复制 buttons`);
  assert(html.includes('已掌握:') && html.includes('已收藏:'), `PracticeCanvas [${tab}] displays mastered & starred summary counts`);
  if (tab === 'fill' || tab === 'choice' || tab === 'calc') {
    assert(html.includes('源自全书速记 #'), `PracticeCanvas [${tab}] displays recitation source badge`);
  }
}

// 3. Render MarkdownViewer 4-tier hierarchy
const sampleMd = [
  '根据课件第一章第二节内容，国际收支平衡表编制遵循以下原则：\t==2==',
  '*（一）测试小标题*',
  '  - **复式记账原理**：有借必有贷，借贷必相等。',
].join('\n');

const mdNormalHtml = renderToStaticMarkup(
  <MarkdownViewer content={sampleMd} keywords={['有借必有贷']} maskKeywords={false} />
);
assert(mdNormalHtml.includes('text-emerald-600'), 'MarkdownViewer Tier 1: subheading renders in emerald green');
assert(mdNormalHtml.includes('text-indigo-700') && mdNormalHtml.includes('复式记账原理'), 'MarkdownViewer Tier 2: bold lead phrase renders in indigo');
assert(mdNormalHtml.includes('text-rose-600') && mdNormalHtml.includes('有借必有贷'), 'MarkdownViewer Tier 3: keyword renders in rose-pink');
assert(mdNormalHtml.includes('text-slate-500') && !mdNormalHtml.includes('text-rose-600">第二节'), 'MarkdownViewer Tier 4: 根据课件... line renders in slate-500 without red keyword highlight');

const mdMaskedHtml = renderToStaticMarkup(
  <MarkdownViewer content={sampleMd} keywords={['有借必有贷']} maskKeywords={true} />
);
assert(mdMaskedHtml.includes('repeating-linear-gradient') && mdMaskedHtml.includes('role="button"'), 'MarkdownViewer Tier 3 masked: washi tape covers keyword');
assert(mdMaskedHtml.includes('text-indigo-700') && mdMaskedHtml.includes('复式记账原理'), 'MarkdownViewer Tier 2 masked: indigo lead phrase stays unmasked');

// 4. KaTeX math rendering & currency preservation test
const mathSample = [
  '根据课件公式：\\t==1==',
  '*（一）马歇尔-勒纳条件与汇率报价*',
  '  - **公式与货币**：满足 \\(|E_x| + |E_m| > 1\\) 且即期汇率为 $1.50/£ 或 US$100万。',
].join('\n');
const mathHtml = renderToStaticMarkup(
  <MarkdownViewer content={mathSample} keywords={['即期汇率']} maskKeywords={false} />
);
assert(mathHtml.includes('class="katex"') || mathHtml.includes('katex-mathml'), 'MarkdownViewer renders inline \\(...\\) formula with KaTeX (.katex)');
assert(mathHtml.includes('$1.50/£') && mathHtml.includes('US$100万'), 'MarkdownViewer preserves currency $1.50/£ and US$100万 verbatim without KaTeX wrapping');

// 5. Compact icon-only ClayQuestionNav + immersive toggle
const compactNavHtml = renderToStaticMarkup(
  <ClayQuestionNav
    currentIndex={1}
    totalFiltered={10}
    onPrev={() => {}}
    onNext={() => {}}
    onJumpToIndex={() => {}}
    allItemIds={[1, 2, 3]}
    completedItemIds={[1]}
    starredItemIds={[2]}
    attemptedItemIds={[3]}
    wrongItemIds={[2]}
    isMemorized={false}
    onToggleMemorized={() => {}}
    actionLabel="掌握"
    isStarred={true}
    onToggleStar={() => {}}
    revealed={true}
    onToggleRevealed={() => {}}
    toggleLabel="解析"
    onCopy={() => {}}
    isCopied={false}
    modeBadge="单选题"
    compactIcons={true}
    isImmersive={false}
    onToggleImmersive={() => {}}
  />
);
assert(
  compactNavHtml.includes('aria-label="上一题"') &&
    compactNavHtml.includes('aria-label="下一题"') &&
    compactNavHtml.includes('aria-label="掌握"') &&
    compactNavHtml.includes('aria-label="收藏"') &&
    compactNavHtml.includes('aria-label="复制"') &&
    compactNavHtml.includes('aria-label="沉浸"'),
  'ClayQuestionNav compactIcons renders accessible icon-only controls and immersive toggle'
);
assert(compactNavHtml.includes('sr-only'), 'ClayQuestionNav compactIcons hides button text visually via sr-only');

// 6. Persisted single-choice answer restores highlight, explanation, redo button & wrong filter pill
const firstChoice = singleChoiceQuestions[0];
const wrongKey = (['A', 'B', 'C', 'D'] as const).find((k) => k !== firstChoice.correctKey)!;
const restoredChoiceHtml = renderToStaticMarkup(
  <PracticeCanvas
    terms={terminologyList}
    singleChoices={singleChoiceQuestions}
    calculations={calculationQuestions}
    fillIns={fillInQuestions}
    shortAnswers={shortAnswerQuestions}
    essays={essayQuestions}
    termMemorized={[]}
    onToggleTermMemorized={() => {}}
    choiceMemorized={[]}
    onToggleChoiceMemorized={() => {}}
    choiceAnswers={{ [firstChoice.id]: wrongKey }}
    activePracticeTab="choice"
    currentChoiceIndex={0}
    onToggleImmersive={() => {}}
  />
);
assert(restoredChoiceHtml.includes('border-rose-500') && restoredChoiceHtml.includes('border-emerald-500'), 'PracticeCanvas restores wrong/correct option highlights from choiceAnswers');
assert(restoredChoiceHtml.includes('正确答案：'), 'PracticeCanvas immediately expands explanation for answered choice question');
assert(restoredChoiceHtml.includes('重做本题'), 'PracticeCanvas renders 重做本题 button for answered choice question');
assert(restoredChoiceHtml.includes('错题'), 'PracticeCanvas renders 错题 filter pill on choice tab');
assert(restoredChoiceHtml.includes('aria-label="清空单选题作答记录"'), 'PracticeCanvas renders clear-answers icon button when answers exist');
assert(!restoredChoiceHtml.includes('book-stage w-full max-w-4xl my-auto'), 'PracticeCanvas avoids my-auto top-clipping on question card stage');

// 7. Immersive mode hides tab/filter bar while preserving question nav & card
const immersiveHtml = renderToStaticMarkup(
  <PracticeCanvas
    terms={terminologyList}
    singleChoices={singleChoiceQuestions}
    calculations={calculationQuestions}
    fillIns={fillInQuestions}
    shortAnswers={shortAnswerQuestions}
    essays={essayQuestions}
    termMemorized={[]}
    onToggleTermMemorized={() => {}}
    choiceAnswers={{ [firstChoice.id]: firstChoice.correctKey }}
    activePracticeTab="choice"
    currentChoiceIndex={0}
    isImmersive={true}
    onToggleImmersive={() => {}}
  />
);
assert(!immersiveHtml.includes('role="tablist"'), 'PracticeCanvas immersive mode hides top tablist/filter chrome');
assert(immersiveHtml.includes('aria-label="退出沉浸"'), 'PracticeCanvas immersive mode shows exit-immersive icon button');
assert(immersiveHtml.includes('单选专项 #'), 'PracticeCanvas immersive mode keeps question card visible');

// 8. Custom ChapterSelect replaces native <select> in PracticeCanvas
assert(
  restoredChoiceHtml.includes('aria-haspopup="listbox"') &&
    restoredChoiceHtml.includes('aria-label="选择章节"') &&
    !restoredChoiceHtml.includes('<select'),
  'PracticeCanvas renders custom ChapterSelect with zero native <select> elements'
);

// 9. SyncModal renders paper-themed portal dialog cleanly in SSR
const syncModalHtml = renderToStaticMarkup(
  <SyncModal
    isOpen={true}
    onClose={() => {}}
    state={{
      memorized: [],
      starred: [],
      homeworkCompleted: [],
      termMemorized: [],
      examHistory: [],
    }}
    onImportState={() => {}}
  />
);
assert(
  syncModalHtml.includes('data-portal-modal="true"') &&
    syncModalHtml.includes('云端同步') &&
    syncModalHtml.includes('自定义备考账号') &&
    syncModalHtml.includes('备份到云端') &&
    syncModalHtml.includes('从云端同步') &&
    syncModalHtml.includes('复制手机直达链接') &&
    syncModalHtml.includes('role="switch"'),
  'SyncModal renders portal marker, custom account UX, direct QR link, and auto-sync switch'
);

// 9b. Offline sync code encode/decode lossless round-trip
const sampleSyncState = {
  memorized: [1, 2, 10],
  starred: [3, 19],
  homeworkCompleted: [1, 4],
  termMemorized: [2, 5],
  termStarred: [6],
  choiceMemorized: [1, 7],
  choiceStarred: [19, 31],
  calcMemorized: [2],
  calcStarred: [3],
  fillMemorized: [4, 5],
  fillStarred: [],
  shortMemorized: [1],
  shortStarred: [2],
  essayMemorized: [1],
  essayStarred: [],
  practiceChoiceAnswers: { 1: 'B' as const, 31: 'A' as const },
  practiceChoiceWrongCounts: { 31: 3, 6: 1 },
  practiceAttempted: {
    terms: [2],
    fill: [4],
    choice: [1, 31],
    calc: [2],
    short: [1],
    essay: [1],
  },
  examHistory: [
    {
      id: 'ex-1',
      timestamp: 1798000000000,
      durationMinutes: 60,
      score: 85,
      details: {
        terminologyScore: 12,
        fillInScore: 8,
        singleChoiceScore: 9,
        calculationScore: 18,
        shortAnswerScore: 20,
        essayScore: 18,
      },
    },
  ],
};
const encodedSync = encodeSyncCode(sampleSyncState);
const decodedSync = decodeSyncCode(encodedSync);
assert(
  encodedSync.startsWith('IF3:') &&
    decodedSync !== null &&
    JSON.stringify(decodedSync.memorized) === JSON.stringify(sampleSyncState.memorized) &&
    JSON.stringify(decodedSync.practiceChoiceAnswers) === JSON.stringify(sampleSyncState.practiceChoiceAnswers) &&
    JSON.stringify(decodedSync.practiceChoiceWrongCounts) === JSON.stringify(sampleSyncState.practiceChoiceWrongCounts) &&
    JSON.stringify(decodedSync.practiceAttempted) === JSON.stringify(sampleSyncState.practiceAttempted) &&
    decodedSync.examHistory.length === 1 &&
    decodedSync.examHistory[0].score === 85,
  'encodeSyncCode/decodeSyncCode round-trips full mastery, answers, wrong counts, and examHistory losslessly'
);

// 9c. generateMobileDirectUrl embeds account + decodable IF3 payload
const mobileUrl = syncService.generateMobileDirectUrl(sampleSyncState, 'zsz');
const parsedMobileUrl = new URL(mobileUrl);
const decodedFromUrl = decodeSyncCode(parsedMobileUrl.searchParams.get('p') || '');
assert(
  parsedMobileUrl.searchParams.get('account') === 'zsz' &&
    decodedFromUrl !== null &&
    JSON.stringify(decodedFromUrl.practiceChoiceWrongCounts) === JSON.stringify(sampleSyncState.practiceChoiceWrongCounts),
  'generateMobileDirectUrl embeds account & decodable IF3 progress payload'
);

// 10. LeftSidebar reflects active practice tab chapter progress (Option A: answered/mastered for choice)
const ch1Choices = singleChoiceQuestions.filter((q) => q.chapterId === 1);
const ch1DoneIds = ch1Choices.slice(0, 2).map((q) => q.id);
const sidebarChoiceHtml = renderToStaticMarkup(
  <LeftSidebar
    currentMode="practice"
    onSelectMode={() => {}}
    chapters={chaptersMeta}
    selectedChapterId={1}
    onSelectChapter={() => {}}
    memorizedList={[]}
    recitationQuestions={recitationQuestions}
    homeworkCompleted={[]}
    homeworkQuestions={homeworkQuestions}
    practiceProgress={{
      tabLabel: '单选题',
      isChoiceTab: true,
      items: singleChoiceQuestions,
      completedIds: ch1DoneIds,
    }}
  />
);
assert(
  sidebarChoiceHtml.includes('章节 · 单选题') &&
    sidebarChoiceHtml.includes(`2/${ch1Choices.length}`),
  `LeftSidebar practice choice mode shows "章节 · 单选题" and "2/${ch1Choices.length}" for Ch 1`
);

const sidebarCollapsedChoiceHtml = renderToStaticMarkup(
  <LeftSidebar
    currentMode="practice"
    onSelectMode={() => {}}
    chapters={chaptersMeta}
    selectedChapterId={1}
    onSelectChapter={() => {}}
    memorizedList={[]}
    recitationQuestions={recitationQuestions}
    homeworkCompleted={[]}
    homeworkQuestions={homeworkQuestions}
    isCollapsed={true}
    practiceProgress={{
      tabLabel: '单选题',
      isChoiceTab: true,
      items: singleChoiceQuestions,
      completedIds: ch1DoneIds,
    }}
  />
);
assert(
  sidebarCollapsedChoiceHtml.includes(`单选题未做 ${singleChoiceQuestions.length - 2} 题`) &&
    sidebarCollapsedChoiceHtml.includes('单选题已做 2 题') &&
    !sidebarCollapsedChoiceHtml.includes('-top-1 -right-1'),
  'LeftSidebar collapsed rail renders clean stacked stat pills without floating corner bubbles'
);

const sidebarCollapsedExamHtml = renderToStaticMarkup(
  <LeftSidebar
    currentMode="mock-exam"
    onSelectMode={() => {}}
    chapters={chaptersMeta}
    selectedChapterId={null}
    onSelectChapter={() => {}}
    memorizedList={[]}
    recitationQuestions={recitationQuestions}
    homeworkCompleted={[]}
    homeworkQuestions={homeworkQuestions}
    isCollapsed={true}
  />
);
assert(
  !sidebarCollapsedExamHtml.includes('aria-pressed='),
  'LeftSidebar collapsed rail hides quick-filter pills in mock-exam mode'
);

// 11. LeftSidebar splits bar into green (correct) and rose (wrong) when wrongIds exist
const ch1AllIds = ch1Choices.map((q) => q.id);
const ch1WrongIds = [ch1Choices[0].id];
const sidebarWrongHtml = renderToStaticMarkup(
  <LeftSidebar
    currentMode="practice"
    onSelectMode={() => {}}
    chapters={chaptersMeta}
    selectedChapterId={1}
    onSelectChapter={() => {}}
    memorizedList={[]}
    recitationQuestions={recitationQuestions}
    homeworkCompleted={[]}
    homeworkQuestions={homeworkQuestions}
    practiceProgress={{
      tabLabel: '单选题',
      isChoiceTab: true,
      items: singleChoiceQuestions,
      completedIds: ch1AllIds,
      wrongIds: ch1WrongIds,
    }}
  />
);
assert(
  sidebarWrongHtml.includes('bg-rose-500') &&
    sidebarWrongHtml.includes('bg-emerald-500') &&
    !sidebarWrongHtml.includes('1错') &&
    !sidebarWrongHtml.includes(`text-emerald-700 dark:text-emerald-400 tabular-nums">${ch1Choices.length}/${ch1Choices.length}`),
  'LeftSidebar splits progress bar into green/rose without rendering 1错 label'
);

// 12. Historical wrong count persists even after answering correctly on redo
const redoCorrectHtml = renderToStaticMarkup(
  <PracticeCanvas
    terms={terminologyList}
    singleChoices={singleChoiceQuestions}
    calculations={calculationQuestions}
    fillIns={fillInQuestions}
    shortAnswers={shortAnswerQuestions}
    essays={essayQuestions}
    termMemorized={[]}
    onToggleTermMemorized={() => {}}
    choiceAnswers={{ [firstChoice.id]: firstChoice.correctKey }}
    choiceWrongCounts={{ [firstChoice.id]: 2 }}
    activePracticeTab="choice"
    currentChoiceIndex={0}
  />
);
assert(
  redoCorrectHtml.includes('错 2 次') &&
    /<span>错题<\/span><span[^>]*>1<\/span>/.test(redoCorrectHtml),
  'PracticeCanvas displays persistent 错 2 次 badge and counts historically wrong question as 1 in 错题'
);

console.log('\n====================================================');
console.log(`   PRACTICE UI AUDIT: ${passCount} PASSED, ${failCount} FAILED`);
console.log('====================================================\n');

if (failCount > 0) process.exit(1);
