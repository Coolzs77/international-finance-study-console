// TypeScript interfaces for Central Banking Study Console

export interface ChapterMeta {
  id: number;
  title: string;
  totalQuestions: number;
  totalPoints: number;
  sections: {
    id: string;
    title: string;
    questionCount: number;
    points: number;
  }[];
}

export interface UserMasteryState {
  // Question IDs marked as memorized [✓] (1..161)
  memorized: number[];
  // Starred/favorited question IDs (1..161)
  starred: number[];
  // Completed homework question IDs (1..54)
  homeworkCompleted: number[];
  // Terminology memorized & starred IDs (1..28)
  termMemorized: number[];
  termStarred?: number[];
  // Practice single-choice memorized & starred IDs (1..40)
  choiceMemorized?: number[];
  choiceStarred?: number[];
  // Practice calculation memorized & starred IDs (1..10)
  calcMemorized?: number[];
  calcStarred?: number[];
  // Deprecated T/F compatibility fields
  tfMemorized?: number[];
  tfStarred?: number[];
  // Practice fill-in memorized & starred IDs (1..40)
  fillMemorized?: number[];
  fillStarred?: number[];
  // Practice short-answer memorized & starred IDs (1..20)
  shortMemorized?: number[];
  shortStarred?: number[];
  // Practice essay memorized & starred IDs (1..6)
  essayMemorized?: number[];
  essayStarred?: number[];
  // Persisted single-choice answers: question id -> selected option
  practiceChoiceAnswers?: Record<number, 'A' | 'B' | 'C' | 'D'>;
  // Persisted historical wrong-attempt counts: question id -> number of times answered wrong
  practiceChoiceWrongCounts?: Record<number, number>;
  // Persisted attempted (answer-revealed) question IDs per practice tab
  practiceAttempted?: {
    terms?: number[];
    fill?: number[];
    choice?: number[];
    calc?: number[];
    short?: number[];
    essay?: number[];
  };
  // User exam records
  examHistory: ExamRecord[];
}

export interface RecitationQuestion {
  id: number; // 1 to 161
  chapterId: number; // 1 to 11
  chapterTitle: string;
  sectionId: string; // e.g. "1.1"
  sectionTitle: string;
  title: string;
  points: number;
  content: string; // rich markdown / text with bold **keywords**
  isCore?: boolean;
  keywords?: string[]; // Core score-bearing keywords for this question
}

export interface HomeworkQuestion {
  id: number; // 1 to 54
  chapterId: number; // 1 to 11
  chapterTitle: string;
  question: string;
  answer: string; // concise handwritten-style answer
  points: number;
  keywords?: string[];
}

export interface TerminologyQuestion {
  id: number; // 1 to 28
  term: string;
  definition: string; // concise definition with **bold keywords**
  nature?: string;
  functionOrFeature?: string;
  totalPoints?: number;
  chapterId: number;
  chapterTitle: string;
  source?: string; // e.g. "作业本第5章第1题"
}

export interface FillInQuestion {
  id: number;
  stem: string; // with _____ placeholders
  answers: string[]; // accepted answers / keywords
  points: number; // 1 pt
  chapterId: number;
  recitationQuestionId?: number;
  explanation?: string;
}

export interface SingleChoiceQuestion {
  id: number;
  stem: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctKey: 'A' | 'B' | 'C' | 'D';
  rationale: string;
  points: number; // 1 pt
  chapterId: number;
  recitationQuestionId?: number;
}

export interface TrueFalseQuestion {
  id: number;
  statement: string;
  isCorrect: boolean;
  errorCorrection: string; // explanation / correction if false
  points: number; // 1 pt
  chapterId: number;
  recitationQuestionId?: number;
}

export interface ShortAnswerRubric {
  point: string;
  score: number;
}

export interface CalculationQuestion {
  id: number;
  title?: string;
  question: string;
  sampleAnswer: string;
  rubricPoints: ShortAnswerRubric[];
  totalPoints: number; // 10 pt
  chapterId: number;
  recitationQuestionId?: number;
}

export interface ShortAnswerQuestion {
  id: number;
  title?: string;
  question: string;
  points?: number; // 6 or 8 pt
  totalPoints: number;
  chapterId: number;
  standardAnswer?: string;
  sampleAnswer: string;
  rubrics?: ShortAnswerRubric[];
  rubricPoints: ShortAnswerRubric[];
}

export interface EssayRubricPart {
  dimension: string; // e.g. "理论基础", "作用机制", "现实结合", "政策结论"
  score: number; // 4, 8, 6, 2 pt
  criterion: string;
}

export interface EssayRubricDimension {
  desc: string;
  score: number;
}

export interface EssayQuestion {
  id: number;
  chapterId?: number;
  topicCategory: 'monetary-policy' | 'financial-regulation';
  title: string;
  question: string;
  points?: number; // 20 pt
  totalPoints: number;
  chapterRange: string;
  standardOutline?: string;
  sampleAnswer: string;
  rubrics?: EssayRubricPart[];
  rubric: {
    theory: EssayRubricDimension;
    mechanism: EssayRubricDimension;
    practice: EssayRubricDimension;
    conclusion: EssayRubricDimension;
  };
}

export interface ExamPaper {
  id: string;
  createdAt: number;
  durationMinutes: number; // 120
  terms: TerminologyQuestion[]; // 5 * 3 = 15 pt
  singleChoices: SingleChoiceQuestion[]; // 10 * 1 = 10 pt
  fillIns: FillInQuestion[]; // 10 * 1 = 10 pt
  calculations: CalculationQuestion[]; // 2 * 10 = 20 pt
  shortAnswers: ShortAnswerQuestion[]; // 6 + 6 + 6 + 7 = 25 pt
  essay: EssayQuestion; // 20 pt
  totalPoints: number; // 100
}

export interface ExamUserAnswers {
  terms: Record<number, string>;
  fillIns: Record<number, string[]>;
  singleChoices: Record<number, 'A' | 'B' | 'C' | 'D'>;
  calculations: Record<number, string>;
  trueFalse?: Record<number, boolean>;
  shortAnswers: Record<number, string>;
  essay: Record<number, string>;
}

export interface ExamUserScores {
  termScores: Record<number, number>;
  calcScores: Record<number, Record<number, boolean>>;
  shortAnswerScores: Record<number, Record<number, boolean>>;
  essayScores: { theory: number; mechanism: number; practice: number; conclusion: number };
}

export interface ExamRecord {
  id: string;
  timestamp: number;
  durationMinutes: number;
  score: number;
  details: {
    terminologyScore: number;
    fillInScore: number;
    singleChoiceScore: number;
    calculationScore: number;
    trueFalseScore?: number;
    shortAnswerScore: number;
    essayScore: number;
  };
}

export interface SyncStatus {
  account: string;
  autoSyncEnabled: boolean;
  isSyncing: boolean;
  lastSyncedAt: number | null;
  statusText: string;
}
