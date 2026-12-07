// Auto-generated PPT slide page references (p{chapter}_{start}-{end}) calibrated against deduplicated PDFs
export const RECITATION_PPT_REFS: Record<number, string> = {
  "1": "p1_2-5",
  "2": "p1_6-8",
  "3": "p1_9-13",
  "4": "p1_14-16",
  "5": "p1_19-30",
  "6": "p1_31-42",
  "7": "p2_1-2",
  "8": "p2_1-7",
  "9": "p2_8-21",
  "10": "p2_22-35",
  "11": "p2_35-37",
  "12": "p2_50-67",
  "13": "p3_7-10",
  "14": "p3_1-6",
  "15": "p3_11-13",
  "16": "p3_14-18",
  "17": "p3_19-27",
  "18": "p4_1-6",
  "19": "p4_7-21",
  "20": "p4_22-30",
  "21": "p4_31-52",
  "22": "p4_53-73",
  "23": "p5_10-31",
  "24": "p5_32-45",
  "25": "p5_46-49",
  "26": "p5_50-60",
  "27": "p6_4-18",
  "28": "p6_19-33",
  "29": "p6_34-36",
  "30": "p6_6-15",
  "31": "p7_2-7",
  "32": "p7_8-9",
  "33": "p7_6-7",
  "34": "p7_10-13",
  "35": "p8_1-13",
  "36": "p8_14-19",
  "37": "p8_20-49",
  "38": "p8_50-62"
};

export const HOMEWORK_PPT_REFS: Record<number, string> = {
  "1": "p2_10-11",
  "2": "p2_5-7",
  "3": "p2_29-35",
  "4": "p4_74",
  "5": "p4_75",
  "6": "p4_77"
};

export const TERM_PPT_REFS: Record<number, string> = {};
export const FILL_PPT_REFS: Record<number, string> = {};
export const CHOICE_PPT_REFS: Record<number, string> = {};
export const TF_PPT_REFS: Record<number, string> = {};
export const SHORT_PPT_REFS: Record<number, string> = {};
export const ESSAY_PPT_REFS: Record<number, string> = {};

export function stripTrailingPptTag(text: string): string {
  return text.replace(/\s*[（(]p\d+_[0-9\-]+(?:例\d+)?[)）]\s*$/u, '').trim();
}
