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
  calculationQuestions,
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
// 1. Recitation Manual Assertions (38 Qs, 121 Pts across 8 Chapters)
// -----------------------------------------------------------------
console.log('--- 1. Recitation Data Verification ---');

assert(
  recitationQuestions.length === 38,
  'Recitation question count is exactly 38',
  `Expected 38, got ${recitationQuestions.length}`
);

assert(
  TOTAL_RECITATION_QUESTIONS === 38,
  'TOTAL_RECITATION_QUESTIONS constant is 38',
  `Got ${TOTAL_RECITATION_QUESTIONS}`
);

const totalRecitationPoints = recitationQuestions.reduce((sum, q) => sum + q.points, 0);
assert(
  totalRecitationPoints === 121,
  'Total recitation points sum strictly equals 121',
  `Expected 121, got ${totalRecitationPoints}`
);

assert(
  TOTAL_RECITATION_POINTS === 121,
  'TOTAL_RECITATION_POINTS constant is 121',
  `Got ${TOTAL_RECITATION_POINTS}`
);

const continuousIds = recitationQuestions.every((q, idx) => q.id === idx + 1);
assert(
  continuousIds,
  'Recitation question IDs are strictly continuous from 1 to 38',
  'Found discontinuity in question IDs'
);

assert(
  chaptersMeta.length === 8,
  'Chapters count is exactly 8',
  `Expected 8, got ${chaptersMeta.length}`
);

const sumChapterQuestions = chaptersMeta.reduce((sum, c) => sum + c.totalQuestions, 0);
assert(
  sumChapterQuestions === 38,
  'Sum of chapter totalQuestions equals 38',
  `Expected 38, got ${sumChapterQuestions}`
);

const sumChapterPoints = chaptersMeta.reduce((sum, c) => sum + c.totalPoints, 0);
assert(
  sumChapterPoints === 121,
  'Sum of chapter totalPoints equals 121',
  `Expected 121, got ${sumChapterPoints}`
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
  'All 38 recitation questions have complete, valid fields across Chapters 1-8',
  'Found question with missing or empty content/title/chapter'
);

const allQuestionsHaveKeywords = recitationQuestions.every(q =>
  q.keywords && Array.isArray(q.keywords) && q.keywords.length >= 3
);
assert(
  allQuestionsHaveKeywords,
  'All 38 recitation questions have at least 3 curated keywords',
  'Found question with fewer than 3 keywords'
);

assert(
  INTERNATIONAL_FINANCE_KEYWORDS.length >= 100,
  'INTERNATIONAL_FINANCE_KEYWORDS dictionary has rich coverage (>= 100 terms)',
  `Got ${INTERNATIONAL_FINANCE_KEYWORDS.length}`
);

// -----------------------------------------------------------------
// 2. Homework Dataset Assertions (6 Official Teacher Homework Questions)
// -----------------------------------------------------------------
console.log('\n--- 2. Homework Notebook Verification ---');

assert(
  homeworkQuestions.length === 6,
  'Homework question count is exactly 6',
  `Expected 6, got ${homeworkQuestions.length}`
);

assert(
  TOTAL_HOMEWORK_QUESTIONS === 6,
  'TOTAL_HOMEWORK_QUESTIONS constant is 6',
  `Got ${TOTAL_HOMEWORK_QUESTIONS}`
);

const hwContinuousIds = homeworkQuestions.every((q, idx) => q.id === idx + 1);
assert(
  hwContinuousIds,
  'Homework question IDs are strictly continuous from 1 to 6',
  'Found discontinuity in homework question IDs'
);

const expectedHwPerChapter = [0, 3, 0, 3, 0, 0, 0, 0];
const actualHwPerChapter = Array.from({ length: 8 }, (_, i) =>
  homeworkQuestions.filter(q => q.chapterId === i + 1).length
);
const hwDistributionMatches = expectedHwPerChapter.every((exp, i) => exp === actualHwPerChapter[i]);
assert(
  hwDistributionMatches,
  'Homework questions per chapter strictly matches [0,3,0,3,0,0,0,0]',
  `Expected ${expectedHwPerChapter.join(',')}, got ${actualHwPerChapter.join(',')}`
);

const allHwValid = homeworkQuestions.every(q =>
  q.question && q.question.length > 0 &&
  q.answer && q.answer.length > 0 &&
  q.chapterTitle && q.points > 0
);
assert(
  allHwValid,
  'All 6 homework questions have complete questions and answers',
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
  'All 6 homework questions feature hierarchical structure with green summary subheadings and child bullets',
  'Found homework question without hierarchical subheadings or child bullets'
);

const allHwHaveCuratedKeywords = homeworkQuestions.every(
  q => Array.isArray(q.keywords) && q.keywords.length >= 3
);
assert(
  allHwHaveCuratedKeywords,
  'All 6 homework questions have curated keywords (>= 3 each)',
  'Found homework question missing curated keywords'
);

// -----------------------------------------------------------------
// 3. Exam Question Bank Assertions (30 Terms, 40 Choice, 32 Fill-In, 10 Calc, 20 Short, 6 Essay)
// -----------------------------------------------------------------
console.log('\n--- 3. Exam Question Bank Verification ---');

assert(
  terminologyQuestions.length === 30,
  'Terminology count is exactly 30',
  `Expected 30, got ${terminologyQuestions.length}`
);

const allTermsValidChapters = terminologyQuestions.every(t => t.chapterId >= 1 && t.chapterId <= 8);
assert(
  allTermsValidChapters,
  'All 30 terms belong to Chapters 1-8',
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
  'All 30 terms feature 3-point definitions (definition, nature, function/feature, totalPoints=3)',
  'Found term with missing rubric breakdown'
);

assert(
  fillInQuestions.length === 32,
  'Fill-in-the-blank question count is exactly 32',
  `Expected 32, got ${fillInQuestions.length}`
);

const allFillInsValid = fillInQuestions.every(q =>
  q.stem.includes('_____') &&
  q.answers.length > 0 &&
  q.points === 1 &&
  q.chapterId >= 1 && q.chapterId <= 8 &&
  q.recitationQuestionId && q.recitationQuestionId >= 1 && q.recitationQuestionId <= 38
);
assert(
  allFillInsValid,
  'All 32 fill-in questions contain blank placeholders, valid answers, chapterId (1..8), and recitationQuestionId (1..38)',
  'Found fill-in question with missing blank, answers, or recitationQuestionId'
);

assert(
  singleChoiceQuestions.length === 40,
  'Single choice question count is exactly 40 (28 sample MCQs + 12 syllabus MCQs)',
  `Expected 40, got ${singleChoiceQuestions.length}`
);

const allSingleChoicesValid = singleChoiceQuestions.every(q =>
  q.options.A && q.options.B && q.options.C && q.options.D &&
  ['A', 'B', 'C', 'D'].includes(q.correctKey) &&
  q.rationale && q.rationale.length > 0 &&
  q.points === 1 &&
  q.chapterId >= 1 && q.chapterId <= 8 &&
  q.recitationQuestionId && q.recitationQuestionId >= 1 && q.recitationQuestionId <= 38
);
assert(
  allSingleChoicesValid,
  'All 40 single choice questions feature ABCD options, valid key, rationale, chapterId (1..8), and recitationQuestionId (1..38)',
  'Found single choice question with invalid options, rationale, or recitationQuestionId'
);

assert(
  calculationQuestions.length === 10,
  'Calculation question count is exactly 10',
  `Expected 10, got ${calculationQuestions.length}`
);

const allCalculationsValid = calculationQuestions.every(q => {
  const sumRubric = q.rubricPoints.reduce((s, r) => s + r.score, 0);
  return q.totalPoints === 10 &&
    Math.abs(sumRubric - 10) < 0.01 &&
    q.rubricPoints.length >= 2 &&
    q.sampleAnswer && q.sampleAnswer.length > 0 &&
    q.recitationQuestionId && q.recitationQuestionId >= 1 && q.recitationQuestionId <= 38;
});
assert(
  allCalculationsValid,
  'All 10 calculation questions have 10-pt rubrics, step-by-step sampleAnswer, and recitationQuestionId (1..38)',
  'Found calculation question with mismatched rubric or missing fields'
);

assert(
  shortAnswerQuestions.length === 20,
  'Short answer question count is exactly 20',
  `Expected 20, got ${shortAnswerQuestions.length}`
);

const allShortAnswersValid = shortAnswerQuestions.every(q => {
  const sumRubric = q.rubricPoints.reduce((s, r) => s + r.score, 0);
  return (q.totalPoints === 6 || q.totalPoints === 7) &&
    Math.abs(sumRubric - q.totalPoints) < 0.01 &&
    q.rubricPoints.length >= 2;
});
assert(
  allShortAnswersValid,
  'All 20 short answer questions have rubrics totaling exactly 6 or 7 points',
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
  mockPaper.singleChoices.length === 10,
  'Mock exam includes exactly 10 single choice questions (10 pt)',
  `Got ${mockPaper.singleChoices.length}`
);

assert(
  mockPaper.fillIns.length === 10,
  'Mock exam includes exactly 10 fill-in questions (10 pt)',
  `Got ${mockPaper.fillIns.length}`
);

assert(
  mockPaper.calculations.length === 2,
  'Mock exam includes exactly 2 calculation questions (20 pt)',
  `Got ${mockPaper.calculations.length}`
);

assert(
  mockPaper.shortAnswers.length === 4,
  'Mock exam includes exactly 4 short answer questions (25 pt)',
  `Got ${mockPaper.shortAnswers.length}`
);

const calcTotal = mockPaper.calculations.reduce((s, q) => s + q.totalPoints, 0);
assert(
  calcTotal === 20,
  'Mock exam calculation questions sum to exactly 20 points (10 + 10)',
  `Expected 20, got ${calcTotal}`
);

const shortAnswerTotal = mockPaper.shortAnswers.reduce((s, q) => s + q.totalPoints, 0);
assert(
  shortAnswerTotal === 25,
  'Mock exam short answer questions sum to exactly 25 points (6 + 6 + 6 + 7)',
  `Expected 25, got ${shortAnswerTotal}`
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
  calcTotal +
  shortAnswerTotal +
  mockPaper.essay.totalPoints;

assert(
  totalExamPoints === 100,
  'Mock exam paper total strictly matches 100 points (15 + 10 + 10 + 20 + 25 + 20 = 100)',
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
