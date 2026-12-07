// tests/verifyData.ts
// Comprehensive Data Validation & Assertions for International Finance Study Console

import {
  chaptersMeta,
  recitationQuestions,
  TOTAL_RECITATION_QUESTIONS,
  TOTAL_RECITATION_POINTS,
  homeworkQuestions,
  TOTAL_HOMEWORK_QUESTIONS,
  terminologyQuestions,
  fillInQuestions,
  singleChoiceQuestions,
  trueFalseQuestions,
  shortAnswerQuestions,
  essayQuestions,
  generateMockExamPaper
} from '../src/data/index';
import { INTERNATIONAL_FINANCE_KEYWORDS } from '../src/data/keywords';

console.log('====================================================');
console.log('   INTERNATIONAL FINANCE STUDY CONSOLE - DATA AUDIT ');
console.log('====================================================\n');

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, testName: string, details?: string) {
  if (condition) {
    console.log(`[PASS] ${testName}`);
    passCount++;
  } else {
    console.error(`[FAIL] ${testName}`);
    if (details) console.error(`       Details: ${details}`);
    failCount++;
  }
}

// -----------------------------------------------------------------
// 1. Recitation Manual Assertions (108 Qs, 441 Pts across 8 Chapters)
// -----------------------------------------------------------------
console.log('--- 1. Recitation Data Verification ---');

assert(
  recitationQuestions.length === 108,
  'Recitation question count is exactly 108',
  `Expected 108, got ${recitationQuestions.length}`
);

assert(
  TOTAL_RECITATION_QUESTIONS === 108,
  'TOTAL_RECITATION_QUESTIONS constant is 108',
  `Got ${TOTAL_RECITATION_QUESTIONS}`
);

const totalRecitationPoints = recitationQuestions.reduce((sum, q) => sum + q.points, 0);
assert(
  totalRecitationPoints === 441,
  'Total recitation points sum strictly equals 441',
  `Expected 441, got ${totalRecitationPoints}`
);

assert(
  TOTAL_RECITATION_POINTS === 441,
  'TOTAL_RECITATION_POINTS constant is 441',
  `Got ${TOTAL_RECITATION_POINTS}`
);

const continuousIds = recitationQuestions.every((q, idx) => q.id === idx + 1);
assert(
  continuousIds,
  'Recitation question IDs are strictly continuous from 1 to 108',
  'Found discontinuity in question IDs'
);

assert(
  chaptersMeta.length === 8,
  'Chapters count is exactly 8',
  `Expected 8, got ${chaptersMeta.length}`
);

const sumChapterQuestions = chaptersMeta.reduce((sum, c) => sum + c.totalQuestions, 0);
assert(
  sumChapterQuestions === 108,
  'Sum of chapter totalQuestions equals 108',
  `Expected 108, got ${sumChapterQuestions}`
);

const sumChapterPoints = chaptersMeta.reduce((sum, c) => sum + c.totalPoints, 0);
assert(
  sumChapterPoints === 441,
  'Sum of chapter totalPoints equals 441',
  `Expected 441, got ${sumChapterPoints}`
);

const allRecitationFieldsValid = recitationQuestions.every(q =>
  q.title && q.title.length > 0 &&
  q.content && q.content.length > 0 &&
  q.chapterTitle && q.sectionTitle &&
  q.chapterId >= 1 && q.chapterId <= 8 &&
  q.points > 0
);
assert(
  allRecitationFieldsValid,
  'All 108 recitation questions have complete, valid fields across Chapters 1-8',
  'Found question with missing or empty content/title/chapter'
);

const allQuestionsHaveKeywords = recitationQuestions.every(q =>
  q.keywords && Array.isArray(q.keywords) && q.keywords.length >= 3
);
assert(
  allQuestionsHaveKeywords,
  'All 108 recitation questions have at least 3 curated keywords',
  'Found question with fewer than 3 keywords'
);

assert(
  INTERNATIONAL_FINANCE_KEYWORDS.length >= 300,
  'INTERNATIONAL_FINANCE_KEYWORDS dictionary has rich coverage (>= 300 terms)',
  `Got ${INTERNATIONAL_FINANCE_KEYWORDS.length}`
);

// -----------------------------------------------------------------
// 2. Homework Dataset Assertions (39 Questions across Chapters 1-8)
// -----------------------------------------------------------------
console.log('\n--- 2. Homework Notebook Verification ---');

assert(
  homeworkQuestions.length === 39,
  'Homework question count is exactly 39',
  `Expected 39, got ${homeworkQuestions.length}`
);

assert(
  TOTAL_HOMEWORK_QUESTIONS === 39,
  'TOTAL_HOMEWORK_QUESTIONS constant is 39',
  `Got ${TOTAL_HOMEWORK_QUESTIONS}`
);

const hwContinuousIds = homeworkQuestions.every((q, idx) => q.id === idx + 1);
assert(
  hwContinuousIds,
  'Homework question IDs are strictly continuous from 1 to 39',
  'Found discontinuity in homework question IDs'
);

const expectedHwPerChapter = [5, 13, 3, 5, 4, 3, 3, 3];
const actualHwPerChapter = Array.from({ length: 8 }, (_, i) =>
  homeworkQuestions.filter(q => q.chapterId === i + 1).length
);
const hwDistributionMatches = expectedHwPerChapter.every((exp, i) => exp === actualHwPerChapter[i]);
assert(
  hwDistributionMatches,
  'Homework questions per chapter strictly matches [5,13,3,5,4,3,3,3]',
  `Expected ${expectedHwPerChapter.join(',')}, got ${actualHwPerChapter.join(',')}`
);

const allHwValid = homeworkQuestions.every(q =>
  q.question && q.question.length > 0 &&
  q.answer && q.answer.length > 0 &&
  q.chapterTitle && q.points > 0
);
assert(
  allHwValid,
  'All 39 homework questions have complete questions and answers',
  'Found homework question with missing question or answer'
);

const allHwHaveHierarchy = homeworkQuestions.every(q => {
  const lines = q.answer.split('\n');
  const hasSubheading = lines.some(l => /^\s*-\s*\*.*\*|^\s*\*.*\*/.test(l));
  const hasChildBullet = lines.some(l => /^\s{2,}-\s/.test(l));
  return hasSubheading && hasChildBullet;
});
assert(
  allHwHaveHierarchy,
  'All 39 homework questions feature hierarchical structure with green summary subheadings and child bullets',
  'Found homework question without hierarchical subheadings or child bullets'
);

const allHwHaveCuratedKeywords = homeworkQuestions.every(
  q => Array.isArray(q.keywords) && q.keywords.length >= 3
);
assert(
  allHwHaveCuratedKeywords,
  'All 39 homework questions have curated keywords (>= 3 each)',
  'Found homework question missing curated keywords'
);

// -----------------------------------------------------------------
// 3. Exam Question Bank Assertions (36 Terms, 44 Fill-In, 72 Choice, 36 T/F, 20 Short, 6 Essay)
// -----------------------------------------------------------------
console.log('\n--- 3. Exam Question Bank Verification ---');

assert(
  terminologyQuestions.length === 36,
  'Terminology count is exactly 36',
  `Expected 36, got ${terminologyQuestions.length}`
);

const allTermsValidChapters = terminologyQuestions.every(t => t.chapterId >= 1 && t.chapterId <= 8);
assert(
  allTermsValidChapters,
  'All 36 terms belong to Chapters 1-8',
  'Found term outside Chapters 1-8'
);

const allTermsHave3PointBreakdown = terminologyQuestions.every(t =>
  t.definition && t.definition.length > 0 &&
  t.nature && t.nature.length > 0 &&
  t.functionOrFeature && t.functionOrFeature.length > 0 &&
  t.totalPoints === 3
);
assert(
  allTermsHave3PointBreakdown,
  'All 36 terms feature 3-point definitions (definition, nature, function/feature, totalPoints=3)',
  'Found term with missing rubric breakdown'
);

assert(
  fillInQuestions.length === 44,
  'Fill-in-the-blank question count is exactly 44',
  `Expected 44, got ${fillInQuestions.length}`
);

const allFillInsValid = fillInQuestions.every(q =>
  q.stem.includes('_____') &&
  q.answers.length > 0 &&
  q.points === 1 &&
  q.chapterId >= 1 && q.chapterId <= 8
);
assert(
  allFillInsValid,
  'All 44 fill-in questions contain blank placeholders, valid answers, and valid chapterId (1..8)',
  'Found fill-in question with missing blank or answers'
);

assert(
  singleChoiceQuestions.length === 72,
  'Single choice question count is exactly 72 (44 base + 28 sample MCQs)',
  `Expected 72, got ${singleChoiceQuestions.length}`
);

const allSingleChoicesValid = singleChoiceQuestions.every(q =>
  q.options.A && q.options.B && q.options.C && q.options.D &&
  ['A', 'B', 'C', 'D'].includes(q.correctKey) &&
  q.rationale && q.rationale.length > 0 &&
  q.points === 1 &&
  q.chapterId >= 1 && q.chapterId <= 8
);
assert(
  allSingleChoicesValid,
  'All 72 single choice questions feature complete ABCD options, valid key, rationale, and chapterId (1..8)',
  'Found single choice question with invalid options or missing rationale'
);

assert(
  trueFalseQuestions.length === 36,
  'True/False question count is exactly 36',
  `Expected 36, got ${trueFalseQuestions.length}`
);

const allTrueFalseValid = trueFalseQuestions.every(q =>
  typeof q.isCorrect === 'boolean' &&
  q.errorCorrection && q.errorCorrection.length > 0 &&
  q.points === 1 &&
  q.chapterId >= 1 && q.chapterId <= 8
);
assert(
  allTrueFalseValid,
  'All 36 True/False questions specify boolean value, error correction statement, and chapterId (1..8)',
  'Found True/False question with missing boolean or correction'
);

assert(
  shortAnswerQuestions.length === 20,
  'Short answer question count is exactly 20',
  `Expected 20, got ${shortAnswerQuestions.length}`
);

const allShortAnswersValid = shortAnswerQuestions.every(q => {
  const sumRubric = q.rubricPoints.reduce((s, r) => s + r.score, 0);
  return (q.totalPoints === 6 || q.totalPoints === 8) &&
    Math.abs(sumRubric - q.totalPoints) < 0.01 &&
    q.rubricPoints.length >= 2;
});
assert(
  allShortAnswersValid,
  'All 20 short answer questions have rubrics totaling exactly 6 or 8 points',
  'Found short answer question with mismatched rubric points'
);

assert(
  essayQuestions.length === 6,
  'Essay question count is exactly 6 major questions',
  `Expected 6, got ${essayQuestions.length}`
);

const allEssaysHave20PtRubric = essayQuestions.every(e =>
  e.totalPoints === 20 &&
  e.rubric.theory.score + e.rubric.mechanism.score + e.rubric.practice.score + e.rubric.conclusion.score === 20
);
assert(
  allEssaysHave20PtRubric,
  'All 6 essay questions feature 20-point rubrics summing to 20pt',
  'Found essay with non-conforming rubric points'
);

// -----------------------------------------------------------------
// 4. 100-Point Mock Exam Paper Assertions
// -----------------------------------------------------------------
console.log('\n--- 4. 100-Point Mock Exam Structure Verification ---');

const mockPaper = generateMockExamPaper(12345);

assert(
  mockPaper.terms.length === 5,
  'Mock exam includes exactly 5 terminology questions (15 pt)',
  `Got ${mockPaper.terms.length}`
);

assert(
  mockPaper.fillIns.length === 15,
  'Mock exam includes exactly 15 fill-in questions (15 pt)',
  `Got ${mockPaper.fillIns.length}`
);

assert(
  mockPaper.singleChoices.length === 15,
  'Mock exam includes exactly 15 single choice questions (15 pt)',
  `Got ${mockPaper.singleChoices.length}`
);

assert(
  mockPaper.trueFalse.length === 15,
  'Mock exam includes exactly 15 True/False questions (15 pt)',
  `Got ${mockPaper.trueFalse.length}`
);

assert(
  mockPaper.shortAnswers.length === 3,
  'Mock exam includes exactly 3 short answer questions (20 pt)',
  `Got ${mockPaper.shortAnswers.length}`
);

const shortAnswerTotal = mockPaper.shortAnswers.reduce((s, q) => s + q.totalPoints, 0);
assert(
  shortAnswerTotal === 20,
  'Mock exam short answer questions sum to exactly 20 points (6 + 6 + 8)',
  `Expected 20, got ${shortAnswerTotal}`
);

assert(
  mockPaper.essay && mockPaper.essay.totalPoints === 20,
  'Mock exam includes exactly 1 major essay question (20 pt)',
  `Got ${mockPaper.essay?.totalPoints}`
);

const totalExamPoints =
  mockPaper.terms.reduce((s, t) => s + (t.totalPoints ?? 3), 0) +
  mockPaper.fillIns.reduce((s, f) => s + f.points, 0) +
  mockPaper.singleChoices.reduce((s, c) => s + c.points, 0) +
  mockPaper.trueFalse.reduce((s, tf) => s + tf.points, 0) +
  shortAnswerTotal +
  mockPaper.essay.totalPoints;

assert(
  totalExamPoints === 100,
  'Mock exam paper total strictly matches 100 points (15 + 15 + 15 + 15 + 20 + 20 = 100)',
  `Expected 100, got ${totalExamPoints}`
);

console.log('\n====================================================');
console.log(`VERIFICATION SUMMARY: ${passCount} PASSED, ${failCount} FAILED`);
console.log('====================================================\n');

if (failCount > 0) {
  process.exit(1);
} else {
  console.log('ALL DATASET ASSERTIONS VERIFIED SUCCESSFULLY WITH 100% PASS RATE.');
}
