import fs from 'fs';
import path from 'path';
import { chaptersMeta } from '../src/data/chapters';
import { recitationQuestions } from '../src/data/recitation';
import { homeworkQuestions } from '../src/data/homework';
import {
  terminologyQuestions,
  fillInQuestions,
  singleChoiceQuestions,
  calculationQuestions,
  shortAnswerQuestions,
  essayQuestions,
} from '../src/data/examData';
import {
  RECITATION_PPT_REFS,
  HOMEWORK_PPT_REFS,
  TERM_PPT_REFS,
  FILL_PPT_REFS,
  CHOICE_PPT_REFS,
  CALC_PPT_REFS,
  SHORT_PPT_REFS,
  ESSAY_PPT_REFS,
} from '../src/data/pptRefs';

const ROOT_DIR = process.cwd();
const OUT_DIR = path.join(ROOT_DIR, 'docs');
const OUT_FILE = path.join(OUT_DIR, '国际金融_期末复习全书汇总.md');

function convertLineMath(line: string): string {
  const trimmed = line.trim();
  // Pure standalone display equation line: keep $$...$$
  if (/^\$\$[^$]+\$\$$/.test(trimmed)) {
    return line;
  }

  const protectedParts: string[] = [];
  const token = (val: string) => {
    const idx = protectedParts.length;
    protectedParts.push(val);
    return `\u0000PROT_${idx}\u0000`;
  };

  // 1. Protect inline code `...`, inline $$...$$, and \(...\)
  let work = line.replace(
    /(`[^`]+`|\$\$[\s\S]*?\$\$|\\\([\s\S]*?\\\))/g,
    (match) => {
      if (match.startsWith('`')) {
        return token(match);
      }
      if (match.startsWith('$$') && match.endsWith('$$')) {
        return token(`$${match.slice(2, -2).trim()}$`);
      }
      if (match.startsWith('\\(') && match.endsWith('\\)')) {
        return token(`$${match.slice(2, -2).trim()}$`);
      }
      return token(match);
    }
  );

  // 2. Escape any remaining literal $ in prose (e.g. $1.50/£, US$100万)
  work = work.replace(/(?<!\\)\$/g, '\\$');

  // 3. Restore protected segments
  return work.replace(/\u0000PROT_(\d+)\u0000/g, (_, idx: string) => protectedParts[Number(idx)]);
}

function cleanMarkdown(text: string): string {
  return text
    .replace(/\t==\d+==/g, '')
    .replace(/==\d+==/g, '')
    .split('\n')
    .map((line) => convertLineMath(line.replace(/[ \t]+$/, '')))
    .join('\n')
    .trim();
}

function stripTrailingPptTag(title: string): string {
  return title.replace(/\s*[（(][^()（）]*(?:讲义|课件|p|P)\s*\d+[^()（）]*[）)]\s*$/, '').trim();
}

function chapterName(chapterId: number): string {
  const meta = chaptersMeta.find((c) => c.id === chapterId);
  return meta ? meta.title : `第${chapterId}章`;
}

function buildMarkdown(): string {
  const lines: string[] = [];
  const totalItems =
    recitationQuestions.length +
    homeworkQuestions.length +
    terminologyQuestions.length +
    fillInQuestions.length +
    singleChoiceQuestions.length +
    calculationQuestions.length +
    shortAnswerQuestions.length +
    essayQuestions.length;

  const practiceTotal =
    terminologyQuestions.length +
    fillInQuestions.length +
    singleChoiceQuestions.length +
    calculationQuestions.length +
    shortAnswerQuestions.length +
    essayQuestions.length;

  lines.push('# 《国际金融》期末复习全书汇总');
  lines.push('');
  lines.push(
    `> 由课程备考控制台 \`src/data/\` 题库自动无损导出（共 **${totalItems}** 条学习条目）。`
  );
  lines.push(
    '> 数据来源：第 13 周云课堂总复习考纲（第 1–8 章）、第 6 周与第 9 周两次课后作业、28 道考前样板单选题及第 1–8 章课件。'
  );
  lines.push('> 在线练习控制台：https://coolzs77.github.io/international-finance-study-console/');
  lines.push('');
  lines.push('---');
  lines.push('');

  // Exam blueprint table
  lines.push('## 最新期末考纲与六大题型结构');
  lines.push('');
  lines.push('- **考试时长**：120 分钟（2 小时）｜ **满分**：100 分 ｜ **考查范围**：第 1–8 章基础核心知识');
  lines.push('- **计算题答题要求**：必须写清操作市场、买卖方向、所用价格（买价/卖价）及分步计算过程，避免只写最终数字被扣步骤分。');
  lines.push('');
  lines.push('| 题型 | 期末题量参考 | 模考分值配置 | 对应专项题库规模 |');
  lines.push('| :--- | :---: | :---: | :---: |');
  lines.push(`| 一、名词解释 | 5~6 题 | 5 × 3 = **15 分** | ${terminologyQuestions.length} 题 |`);
  lines.push(`| 二、单项选择题 | 10 题左右 | 10 × 1 = **10 分** | ${singleChoiceQuestions.length} 题（含 28 道样板原题） |`);
  lines.push(`| 三、填空题 | 10 题/空左右 | 10 × 1 = **10 分** | ${fillInQuestions.length} 题 |`);
  lines.push(`| 四、计算题 | 1~2 题 | 2 × 10 = **20 分** | ${calculationQuestions.length} 题 |`);
  lines.push(`| 五、简答题 | 4~5 题 | 6+6+6+7 = **25 分** | ${shortAnswerQuestions.length} 题 |`);
  lines.push(`| 六、论述题 | 1 题 | 1 × 20 = **20 分** | ${essayQuestions.length} 题 |`);
  lines.push(`| **合计** | **约 32~34 题** | **100 分** | **${practiceTotal} 题** |`);
  lines.push('');

  // TOC
  lines.push('## 目录');
  lines.push('');
  lines.push(`1. [第一部分：全书 8 章考纲核心速记（共 ${recitationQuestions.length} 题）](#第一部分全书-8-章考纲核心速记共-${recitationQuestions.length}-题)`);
  for (const ch of chaptersMeta) {
    lines.push(`   - ${ch.title}（${ch.totalQuestions} 题）`);
  }
  lines.push(`2. [第二部分：两次平时作业精讲（共 ${homeworkQuestions.length} 题）](#第二部分两次平时作业精讲共-${homeworkQuestions.length}-题)`);
  lines.push(`3. [第三部分：六大期末题型专项题库（共 ${practiceTotal} 题）](#第三部分六大期末题型专项题库共-${practiceTotal}-题)`);
  lines.push(`   - 一、名词解释（${terminologyQuestions.length} 题）`);
  lines.push(`   - 二、填空题（${fillInQuestions.length} 题）`);
  lines.push(`   - 三、单项选择题（${singleChoiceQuestions.length} 题，#1–#28 为考前样板原题）`);
  lines.push(`   - 四、计算题（${calculationQuestions.length} 题）`);
  lines.push(`   - 五、简答题（${shortAnswerQuestions.length} 题）`);
  lines.push(`   - 六、论述题（${essayQuestions.length} 题）`);
  lines.push('');
  lines.push('---');
  lines.push('');

  // Part 1: Recitation
  lines.push(`## 第一部分：全书 8 章考纲核心速记（共 ${recitationQuestions.length} 题）`);
  lines.push('');
  for (const ch of chaptersMeta) {
    const chItems = recitationQuestions.filter((q) => q.chapterId === ch.id);
    lines.push(`### ${ch.title}（${chItems.length} 题）`);
    lines.push('');
    for (const q of chItems) {
      const coreTag = q.isCore ? '【核心必背】' : '';
      const cleanTitle = stripTrailingPptTag(q.title);
      const pptRef = RECITATION_PPT_REFS[q.id] ? `（${RECITATION_PPT_REFS[q.id]}）` : '';
      lines.push(`#### ${q.id}. ${coreTag}${cleanTitle}${pptRef}`);
      lines.push('');
      const metaParts = [`所属小节：${q.sectionTitle}`];
      if (q.keywords && q.keywords.length > 0) {
        metaParts.push(`关键词：${q.keywords.join('、')}`);
      }
      lines.push(`> ${metaParts.join(' ｜ ')}`);
      lines.push('');
      lines.push(cleanMarkdown(q.content));
      lines.push('');
    }
  }
  lines.push('---');
  lines.push('');

  // Part 2: Homework
  lines.push(`## 第二部分：两次平时作业精讲（共 ${homeworkQuestions.length} 题）`);
  lines.push('');
  for (const h of homeworkQuestions) {
    const pptRef = HOMEWORK_PPT_REFS[h.id] ? `（${HOMEWORK_PPT_REFS[h.id]}）` : '';
    lines.push(`### 作业 ${h.id}｜${h.chapterTitle}${pptRef}`);
    lines.push('');
    lines.push(`**题目**：${cleanMarkdown(stripTrailingPptTag(h.question))}`);
    lines.push('');
    if (h.keywords && h.keywords.length > 0) {
      lines.push(`> 关键词：${h.keywords.join('、')} ｜ 参考分值：${h.points} 分`);
      lines.push('');
    }
    lines.push(cleanMarkdown(h.answer));
    lines.push('');
    lines.push('---');
    lines.push('');
  }

  // Part 3: 6 Exam-Aligned Banks
  lines.push(`## 第三部分：六大期末题型专项题库（共 ${practiceTotal} 题）`);
  lines.push('');

  // 3.1 Terminology
  lines.push(`### 一、名词解释（${terminologyQuestions.length} 题）`);
  lines.push('');
  for (const t of terminologyQuestions) {
    const pptRef = TERM_PPT_REFS[t.id] ? `（${TERM_PPT_REFS[t.id]}）` : '';
    lines.push(`**${t.id}. ${cleanMarkdown(t.term)}**（${chapterName(t.chapterId)}${pptRef ? ' · ' + TERM_PPT_REFS[t.id] : ''}）`);
    lines.push('');
    lines.push(`> ${cleanMarkdown(t.definition)}`);
    if (t.nature || t.functionOrFeature) {
      const extras = [t.nature ? `性质/核心：${cleanMarkdown(t.nature)}` : '', t.functionOrFeature ? `特征/作用：${cleanMarkdown(t.functionOrFeature)}` : ''].filter(Boolean);
      lines.push(`> ${extras.join(' ｜ ')}`);
    }
    lines.push('');
  }
  lines.push('---');
  lines.push('');

  // 3.2 Fill-in
  lines.push(`### 二、填空题（${fillInQuestions.length} 题）`);
  lines.push('');
  for (const f of fillInQuestions) {
    const refTag = FILL_PPT_REFS[f.id] ? ` · ${FILL_PPT_REFS[f.id]}` : '';
    lines.push(`**${f.id}.** （${chapterName(f.chapterId)}${refTag}）${cleanMarkdown(f.stem)}`);
    lines.push('');
    const expl = f.explanation ? ` ｜ **解析**：${cleanMarkdown(f.explanation)}` : '';
    lines.push(`> **答案**：${f.answers.map((a) => cleanMarkdown(a)).join('；')}${expl}`);
    lines.push('');
  }
  lines.push('---');
  lines.push('');

  // 3.3 Single Choice
  lines.push(`### 三、单项选择题（${singleChoiceQuestions.length} 题，#1–#28 为考前样板原题）`);
  lines.push('');
  for (const sc of singleChoiceQuestions) {
    const refTag = CHOICE_PPT_REFS[sc.id] ? ` · ${CHOICE_PPT_REFS[sc.id]}` : '';
    lines.push(`**${sc.id}.** （${chapterName(sc.chapterId)}${refTag}）${cleanMarkdown(sc.stem)}`);
    lines.push('');
    lines.push(`- A. ${cleanMarkdown(sc.options.A)}`);
    lines.push(`- B. ${cleanMarkdown(sc.options.B)}`);
    lines.push(`- C. ${cleanMarkdown(sc.options.C)}`);
    lines.push(`- D. ${cleanMarkdown(sc.options.D)}`);
    lines.push('');
    lines.push(`> **答案**：${sc.correctKey} ｜ **解析**：${cleanMarkdown(sc.rationale)}`);
    lines.push('');
  }
  lines.push('---');
  lines.push('');

  // 3.4 Calculation
  lines.push(`### 四、计算题（${calculationQuestions.length} 题）`);
  lines.push('');
  for (const calc of calculationQuestions) {
    const refTag = CALC_PPT_REFS[calc.id] ? ` · ${CALC_PPT_REFS[calc.id]}` : '';
    const titleStr = calc.title ? `：${calc.title}` : '';
    lines.push(`#### 计算 ${calc.id}${titleStr}（${chapterName(calc.chapterId)}${refTag} · ${calc.totalPoints} 分）`);
    lines.push('');
    lines.push(`**题目**：${cleanMarkdown(stripTrailingPptTag(calc.question))}`);
    lines.push('');
    lines.push('**分步解答**：');
    lines.push('');
    lines.push(cleanMarkdown(calc.sampleAnswer));
    lines.push('');
    if (calc.rubricPoints && calc.rubricPoints.length > 0) {
      lines.push(`**采分点细则（共 ${calc.totalPoints} 分）**：`);
      lines.push('');
      calc.rubricPoints.forEach((r, idx) => {
        lines.push(`${idx + 1}. ${cleanMarkdown(r.point)}（${r.score} 分）`);
      });
      lines.push('');
    }
  }
  lines.push('---');
  lines.push('');

  // 3.5 Short Answer
  lines.push(`### 五、简答题（${shortAnswerQuestions.length} 题）`);
  lines.push('');
  for (const sa of shortAnswerQuestions) {
    const refTag = SHORT_PPT_REFS[sa.id] ? ` · ${SHORT_PPT_REFS[sa.id]}` : '';
    const titleSuffix = sa.title ? `：${sa.title}` : '';
    lines.push(`#### 简答 ${sa.id}${titleSuffix}（${chapterName(sa.chapterId)}${refTag} · ${sa.totalPoints} 分）`);
    lines.push('');
    lines.push(`**题目**：${cleanMarkdown(sa.question)}`);
    lines.push('');
    lines.push('**参考答案**：');
    lines.push('');
    lines.push(cleanMarkdown(sa.sampleAnswer));
    lines.push('');
    if (sa.rubricPoints && sa.rubricPoints.length > 0) {
      lines.push(`**采分点细则（共 ${sa.totalPoints} 分）**：`);
      lines.push('');
      sa.rubricPoints.forEach((r, idx) => {
        lines.push(`${idx + 1}. ${cleanMarkdown(r.point)}（${r.score} 分）`);
      });
      lines.push('');
    }
  }
  lines.push('---');
  lines.push('');

  // 3.6 Essay
  lines.push(`### 六、论述题（${essayQuestions.length} 题）`);
  lines.push('');
  for (const eq of essayQuestions) {
    const refTag = ESSAY_PPT_REFS[eq.id] ? ` · ${ESSAY_PPT_REFS[eq.id]}` : '';
    lines.push(`#### 论述 ${eq.id}：${eq.title}（${eq.chapterRange}${refTag} · ${eq.totalPoints} 分）`);
    lines.push('');
    lines.push(`**题目**：${cleanMarkdown(eq.question)}`);
    lines.push('');
    lines.push('**参考答题框架**：');
    lines.push('');
    lines.push(cleanMarkdown(eq.sampleAnswer));
    lines.push('');
    if (eq.rubric) {
      lines.push(`**四维评分标准（共 ${eq.totalPoints} 分）**：`);
      lines.push('');
      lines.push(`- 理论基础（${eq.rubric.theory.score} 分）：${cleanMarkdown(eq.rubric.theory.desc)}`);
      lines.push(`- 传导机制（${eq.rubric.mechanism.score} 分）：${cleanMarkdown(eq.rubric.mechanism.desc)}`);
      lines.push(`- 现实结合（${eq.rubric.practice.score} 分）：${cleanMarkdown(eq.rubric.practice.desc)}`);
      lines.push(`- 政策结论（${eq.rubric.conclusion.score} 分）：${cleanMarkdown(eq.rubric.conclusion.desc)}`);
      lines.push('');
    }
  }

  return lines.join('\n').trimEnd() + '\n';
}

fs.mkdirSync(OUT_DIR, { recursive: true });
const md = buildMarkdown();
fs.writeFileSync(OUT_FILE, md, 'utf-8');
console.log(
  `[EXPORT PASS] Wrote ${OUT_FILE} (${Buffer.byteLength(md, 'utf-8')} bytes, ${md.split('\n').length} lines)`
);
