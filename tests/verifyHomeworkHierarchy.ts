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

// 1. Check all 6 official homework questions
assert(homeworkQuestions.length === 6, 'Total homework questions count is 6', `Got ${homeworkQuestions.length}`);

// 2. Check each question for hierarchical markdown structure & >=3 keywords in answer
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

assert(subheadingsCount === 6, 'All 6 homework questions contain green summary subheadings (*（一）...*)', `Found ${subheadingsCount}/6`);
assert(childBulletsCount === 6, 'All 6 homework questions contain indented child unordered bullet lists (  - ...)', `Found ${childBulletsCount}/6`);
assert(keywordMatchesCount === 6, 'All 6 homework questions have at least 3 highlighted financial keywords', `Found ${keywordMatchesCount}/6`);

// 3. Check Q1..Q3 (Week 6) and Q4..Q6 (Week 9)
const q1 = homeworkQuestions.find(q => q.id === 1)!;
assert(!!q1 && q1.question.includes('第1次作业') && q1.answer.includes('1.1060'), 'Homework Q1 is Week 6 #1 with forward rate 1.1060');

const q4 = homeworkQuestions.find(q => q.id === 4)!;
assert(!!q4 && q4.question.includes('第2次作业') && q4.answer.includes('98,881.28'), 'Homework Q4 is Week 9 #1 with triangular arbitrage profit 98,881.28');

const q6 = homeworkQuestions.find(q => q.id === 6)!;
assert(!!q6 && q6.question.includes('$1.50/£') && q6.answer.includes('77,333.33'), 'Homework Q6 is Week 9 #3 with $1.50/£ and profit $77,333.33');

// 4. Parser verification on MarkdownViewer regexes for Q4 (4 subheadings)
const cleanQ4Lines = q4.answer.split('\n').map(l => l.trim()).filter(Boolean);
const headingLines = cleanQ4Lines.filter(l => {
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

assert(headingLines.length === 4, 'Homework Q4 has exactly 4 parsed emerald green subheadings', `Found ${headingLines.length}`);

// 5. Verify HomeworkCanvas masking support
const hwCanvasPath = path.resolve(process.cwd(), 'src/components/HomeworkCanvas.tsx');
const hwCanvasCode = fs.readFileSync(hwCanvasPath, 'utf-8');
assert(hwCanvasCode.includes('maskKeywords={isMasking}'), 'HomeworkCanvas passes dynamic maskKeywords={isMasking} to MarkdownViewer');
assert(hwCanvasCode.includes('挖空遮挡'), 'HomeworkCanvas includes interactive cloze masking toggle button');

console.log('\n====================================================');
console.log(`   AUDIT FINISHED: ${passCount} PASSED, ${failCount} FAILED`);
console.log('====================================================\n');

if (failCount > 0) process.exit(1);
