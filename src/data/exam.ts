// 《国际金融》专项题库与模拟组卷聚合导出模块
import * as examData from './examData';
export * from './examData';

// 兼容组件与校验套件的别名导出
export const termsBank = examData.terminologyQuestions;
export const fillInBank = examData.fillInQuestions;
export const singleChoiceBank = examData.singleChoiceQuestions;
export const calculationBank = examData.calculationQuestions;
export const trueFalseBank = examData.trueFalseQuestions;
export const shortAnswerBank = examData.shortAnswerQuestions;
export const essayBank = examData.essayQuestions;
export const generateExamPaper = examData.generateMockExamPaper;

export const examQuestionBank = {
  terms: examData.terminologyQuestions,
  fillIns: examData.fillInQuestions,
  singleChoices: examData.singleChoiceQuestions,
  calculations: examData.calculationQuestions,
  shortAnswers: examData.shortAnswerQuestions,
  essays: examData.essayQuestions,
};

export default examData;
