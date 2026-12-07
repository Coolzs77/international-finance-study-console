import fs from 'fs';
import path from 'path';
import { homeworkQuestions } from '../src/data/homeworkData';
import { INTERNATIONAL_FINANCE_KEYWORDS } from '../src/data/keywords';

console.log('====================================================');
console.log('   HOMEWORK HIERARCHY & KEYWORD COVERAGE AUDIT       ');
console.log('====================================================\n');

let passCount = 0;
let failCount = 0;

function assert(cond: boolean, name: string, detail?: string) {
  if (cond) {
    console.log(`  [PASS] ${name}`);
    passCount++;
  } else {
    console.error(`  [FAIL] ${name} -> ${detail || ''}`);
    failCount++;
  }
}

// 1. Check all 39 questions
assert(homeworkQuestions.length === 39, 'Total homework questions count is 39', `Got ${homeworkQuestions.length}`);

// 2. Check each question for hierarchical markdown structure
let subheadingsCount = 0;
let childBulletsCount = 0;
let keywordMatchesCount = 0;

homeworkQuestions.forEach(q => {
  const lines = q.answer.split('\n');
  const subheadings = lines.filter(l => /^\s*-\s*\*.*\*|^\s*\*.*\*/.test(l));
  const childBullets = lines.filter(l => /^\s{2,}-\s/.test(l));

  if (subheadings.length > 0) subheadingsCount++;
  if (childBullets.length > 0) childBulletsCount++;

  const boldTerms = (q.answer.match(/\*\*[^*]+\*\*/g) || []).map(b => b.slice(2, -2));
  const activePool = q.keywords && q.keywords.length > 0 ? q.keywords : INTERNATIONAL_FINANCE_KEYWORDS;
  const dictMatches = activePool.filter(k => q.answer.includes(k));
  const totalKeywords = new Set([...boldTerms, ...dictMatches]);

  if (totalKeywords.size >= 3) keywordMatchesCount++;
});

assert(subheadingsCount === 39, 'All 39 homework questions contain green summary subheadings (*（一）...*)', `Found ${subheadingsCount}/39`);
assert(childBulletsCount === 39, 'All 39 homework questions contain indented child unordered bullet lists (  - ...)', `Found ${childBulletsCount}/39`);
assert(keywordMatchesCount === 39, 'All 39 homework questions have at least 3 highlighted financial keywords', `Found ${keywordMatchesCount}/39`);

// 3. Check Q1 (第1次作业) and Q4 (第2次作业) and Q8 (马歇尔-勒纳条件) and Q37 (FRA)
const q1 = homeworkQuestions.find(q => q.id === 1)!;
assert(!!q1 && q1.question.includes('第1次作业'), 'Homework Q1 is 第1次作业');
const q4 = homeworkQuestions.find(q => q.id === 4)!;
assert(!!q4 && q4.question.includes('第2次作业'), 'Homework Q4 is 第2次作业');

const q8 = homeworkQuestions.find(q => q.question.includes('马歇尔-勒纳条件'))!;
assert(!!q8, 'Homework question covering 马歇尔-勒纳条件 exists');
assert(q8.answer.includes('J曲线效应'), '马歇尔-勒纳条件 answer explains J曲线效应');

const q37 = homeworkQuestions.find(q => q.question.includes('FRA'))!;
assert(!!q37, 'Homework question covering FRA exists');
assert(q37.answer.includes('LIBOR') && q37.answer.includes('协议利率'), 'FRA answer contains LIBOR and 协议利率');

// 4. Parser verification on MarkdownViewer regexes for q8
const cleanQ8Lines = q8.answer.split('\n').map(l => l.trim()).filter(Boolean);
const headingLines = cleanQ8Lines.filter(l => {
  let c = l;
  if (c.startsWith('- ')) c = c.slice(2);
  return (
    /^[\\*]*[（\(][一二三四五六七八九十0-9]+[）\)][^。；\n]*[:：]?$/.test(c) ||
    /^[\\*]*[一二三四五六七八九十]+[、.][^。；\n]*[:：]?$/.test(c) ||
    (/^\*[^*]+\*[:：]?$/.test(c) && !c.includes('**')) ||
    (/^\*\*[^*]+\*\*[:：]?$/.test(c) && c.length <= 40) ||
    (/^\d+[\.、][^。；\n]{1,30}[:：]?$/.test(c) && !c.includes('。') && !c.includes('；'))
  );
});

assert(headingLines.length === 4, 'Homework 马歇尔-勒纳条件 question has exactly 4 parsed emerald green subheadings', `Found ${headingLines.length}`);

// 5. Verify HomeworkCanvas masking support
const hwCanvasPath = path.resolve(process.cwd(), 'src/components/HomeworkCanvas.tsx');
const hwCanvasCode = fs.readFileSync(hwCanvasPath, 'utf-8');
assert(hwCanvasCode.includes('maskKeywords={isMasking}'), 'HomeworkCanvas passes dynamic maskKeywords={isMasking} to MarkdownViewer');
assert(hwCanvasCode.includes('挖空遮挡'), 'HomeworkCanvas includes interactive cloze masking toggle button');

console.log('\n====================================================');
console.log(`   AUDIT FINISHED: ${passCount} PASSED, ${failCount} FAILED`);
console.log('====================================================\n');

if (failCount > 0) process.exit(1);
