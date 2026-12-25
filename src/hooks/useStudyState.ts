import { useState, useEffect, useCallback, useRef } from 'react';
import { UserMasteryState, ExamRecord } from '../data/types';
import { syncService } from '../services/syncService';

const STORAGE_KEY = 'if_study_state_v3';

const defaultState: UserMasteryState = {
  memorized: [],
  starred: [],
  homeworkCompleted: [],
  termMemorized: [],
  termStarred: [],
  choiceMemorized: [],
  choiceStarred: [],
  calcMemorized: [],
  calcStarred: [],
  fillMemorized: [],
  fillStarred: [],
  shortMemorized: [],
  shortStarred: [],
  essayMemorized: [],
  essayStarred: [],
  practiceChoiceAnswers: {},
  practiceChoiceWrongCounts: {},
  practiceAttempted: {
    terms: [],
    fill: [],
    choice: [],
    calc: [],
    short: [],
    essay: [],
  },
  examHistory: [],
};

function normalizeAttempted(
  raw: UserMasteryState['practiceAttempted'] | undefined
): NonNullable<UserMasteryState['practiceAttempted']> {
  return {
    terms: Array.isArray(raw?.terms) ? raw!.terms : [],
    fill: Array.isArray(raw?.fill) ? raw!.fill : [],
    choice: Array.isArray(raw?.choice) ? raw!.choice : [],
    calc: Array.isArray(raw?.calc) ? raw!.calc : [],
    short: Array.isArray(raw?.short) ? raw!.short : [],
    essay: Array.isArray(raw?.essay) ? raw!.essay : [],
  };
}

function normalizeChoiceAnswers(
  raw: UserMasteryState['practiceChoiceAnswers'] | undefined
): Record<number, 'A' | 'B' | 'C' | 'D'> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<number, 'A' | 'B' | 'C' | 'D'> = {};
  for (const [k, v] of Object.entries(raw)) {
    const id = Number(k);
    if (Number.isFinite(id) && (v === 'A' || v === 'B' || v === 'C' || v === 'D')) {
      result[id] = v;
    }
  }
  return result;
}

function normalizeWrongCounts(
  raw: UserMasteryState['practiceChoiceWrongCounts'] | undefined
): Record<number, number> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<number, number> = {};
  for (const [k, v] of Object.entries(raw)) {
    const id = Number(k);
    const count = Number(v);
    if (Number.isFinite(id) && Number.isFinite(count) && count > 0) {
      result[id] = Math.floor(count);
    }
  }
  return result;
}

function normalizeState(parsed: Partial<UserMasteryState> | null | undefined): UserMasteryState {
  if (!parsed) return defaultState;
  return {
    memorized: Array.isArray(parsed.memorized) ? parsed.memorized : [],
    starred: Array.isArray(parsed.starred) ? parsed.starred : [],
    homeworkCompleted: Array.isArray(parsed.homeworkCompleted) ? parsed.homeworkCompleted : [],
    termMemorized: Array.isArray(parsed.termMemorized) ? parsed.termMemorized : [],
    termStarred: Array.isArray(parsed.termStarred) ? parsed.termStarred : [],
    choiceMemorized: Array.isArray(parsed.choiceMemorized) ? parsed.choiceMemorized : [],
    choiceStarred: Array.isArray(parsed.choiceStarred) ? parsed.choiceStarred : [],
    calcMemorized: Array.isArray(parsed.calcMemorized) ? parsed.calcMemorized : [],
    calcStarred: Array.isArray(parsed.calcStarred) ? parsed.calcStarred : [],
    fillMemorized: Array.isArray(parsed.fillMemorized) ? parsed.fillMemorized : [],
    fillStarred: Array.isArray(parsed.fillStarred) ? parsed.fillStarred : [],
    shortMemorized: Array.isArray(parsed.shortMemorized) ? parsed.shortMemorized : [],
    shortStarred: Array.isArray(parsed.shortStarred) ? parsed.shortStarred : [],
    essayMemorized: Array.isArray(parsed.essayMemorized) ? parsed.essayMemorized : [],
    essayStarred: Array.isArray(parsed.essayStarred) ? parsed.essayStarred : [],
    practiceChoiceAnswers: normalizeChoiceAnswers(parsed.practiceChoiceAnswers),
    practiceChoiceWrongCounts: normalizeWrongCounts(parsed.practiceChoiceWrongCounts),
    practiceAttempted: normalizeAttempted(parsed.practiceAttempted),
    examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
  };
}

export function useStudyState() {
  const [state, setState] = useState<UserMasteryState>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return normalizeState(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load study state:', e);
    }
    return defaultState;
  });

  const didMountRef = useRef(false);

  // Save to localStorage & trigger sync on user-driven changes only (never overwrite cloud on mount)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (!didMountRef.current) {
        didMountRef.current = true;
        syncService.markSyncedDigest(state);
        return;
      }
      syncService.triggerAutoSync(state);
      syncService.broadcastLocalChange(state);
    } catch (e) {
      console.error('Failed to persist study state:', e);
    }
  }, [state]);

  // Listen for BroadcastChannel updates from other tabs
  useEffect(() => {
    syncService.registerExternalUpdateHandler((incoming) => {
      setState((prev) => {
        const merged = normalizeState({ ...prev, ...incoming });
        syncService.markSyncedDigest(merged);
        return merged;
      });
    });
  }, []);

  const toggleMemorized = useCallback((id: number) => {
    setState((prev) => {
      const isMem = prev.memorized.includes(id);
      return {
        ...prev,
        memorized: isMem
          ? prev.memorized.filter((item) => item !== id)
          : [...prev.memorized, id],
      };
    });
  }, []);

  const toggleStarred = useCallback((id: number) => {
    setState((prev) => {
      const isStar = prev.starred.includes(id);
      return {
        ...prev,
        starred: isStar
          ? prev.starred.filter((item) => item !== id)
          : [...prev.starred, id],
      };
    });
  }, []);

  const toggleHomeworkCompleted = useCallback((id: number) => {
    setState((prev) => {
      const isDone = prev.homeworkCompleted.includes(id);
      return {
        ...prev,
        homeworkCompleted: isDone
          ? prev.homeworkCompleted.filter((item) => item !== id)
          : [...prev.homeworkCompleted, id],
      };
    });
  }, []);

  const toggleTermMemorized = useCallback((id: number) => {
    setState((prev) => {
      const isDone = prev.termMemorized.includes(id);
      return {
        ...prev,
        termMemorized: isDone
          ? prev.termMemorized.filter((item) => item !== id)
          : [...prev.termMemorized, id],
      };
    });
  }, []);

  const toggleIdInField = useCallback(
    (
      field:
        | 'termStarred'
        | 'choiceMemorized'
        | 'choiceStarred'
        | 'calcMemorized'
        | 'calcStarred'
        | 'fillMemorized'
        | 'fillStarred'
        | 'shortMemorized'
        | 'shortStarred'
        | 'essayMemorized'
        | 'essayStarred',
      id: number
    ) => {
      setState((prev) => {
        const list = Array.isArray(prev[field]) ? (prev[field] as number[]) : [];
        const exists = list.includes(id);
        return {
          ...prev,
          [field]: exists ? list.filter((item) => item !== id) : [...list, id],
        };
      });
    },
    []
  );

  const toggleTermStarred = useCallback((id: number) => toggleIdInField('termStarred', id), [toggleIdInField]);
  const toggleChoiceMemorized = useCallback((id: number) => toggleIdInField('choiceMemorized', id), [toggleIdInField]);
  const toggleChoiceStarred = useCallback((id: number) => toggleIdInField('choiceStarred', id), [toggleIdInField]);
  const toggleCalcMemorized = useCallback((id: number) => toggleIdInField('calcMemorized', id), [toggleIdInField]);
  const toggleCalcStarred = useCallback((id: number) => toggleIdInField('calcStarred', id), [toggleIdInField]);
  const toggleFillMemorized = useCallback((id: number) => toggleIdInField('fillMemorized', id), [toggleIdInField]);
  const toggleFillStarred = useCallback((id: number) => toggleIdInField('fillStarred', id), [toggleIdInField]);
  const toggleShortMemorized = useCallback((id: number) => toggleIdInField('shortMemorized', id), [toggleIdInField]);
  const toggleShortStarred = useCallback((id: number) => toggleIdInField('shortStarred', id), [toggleIdInField]);
  const toggleEssayMemorized = useCallback((id: number) => toggleIdInField('essayMemorized', id), [toggleIdInField]);
  const toggleEssayStarred = useCallback((id: number) => toggleIdInField('essayStarred', id), [toggleIdInField]);

  const setChoiceAnswer = useCallback((id: number, option: 'A' | 'B' | 'C' | 'D', isCorrect: boolean) => {
    setState((prev) => {
      const prevAnswers = prev.practiceChoiceAnswers || {};
      const prevCounts = prev.practiceChoiceWrongCounts || {};
      const prevAttempted = normalizeAttempted(prev.practiceAttempted);
      const prevChoiceAttempted = prevAttempted.choice || [];
      const prevChoiceMem = Array.isArray(prev.choiceMemorized) ? prev.choiceMemorized : [];
      const shouldIncrementWrong = !isCorrect && prevAnswers[id] !== option;

      return {
        ...prev,
        practiceChoiceAnswers: {
          ...prevAnswers,
          [id]: option,
        },
        practiceChoiceWrongCounts: shouldIncrementWrong
          ? {
              ...prevCounts,
              [id]: (prevCounts[id] || 0) + 1,
            }
          : prevCounts,
        practiceAttempted: {
          ...prevAttempted,
          choice: prevChoiceAttempted.includes(id) ? prevChoiceAttempted : [...prevChoiceAttempted, id],
        },
        choiceMemorized:
          isCorrect && !prevChoiceMem.includes(id) ? [...prevChoiceMem, id] : prevChoiceMem,
      };
    });
  }, []);

  const clearChoiceAnswer = useCallback((id: number) => {
    setState((prev) => {
      const nextAnswers = { ...(prev.practiceChoiceAnswers || {}) };
      delete nextAnswers[id];
      return {
        ...prev,
        practiceChoiceAnswers: nextAnswers,
      };
    });
  }, []);

  const clearAllChoiceAnswers = useCallback(() => {
    setState((prev) => ({
      ...prev,
      practiceChoiceAnswers: {},
    }));
  }, []);

  const markPracticeAttempted = useCallback(
    (tab: 'terms' | 'fill' | 'choice' | 'calc' | 'short' | 'essay', id: number) => {
      setState((prev) => {
        const prevAttempted = normalizeAttempted(prev.practiceAttempted);
        const list = prevAttempted[tab] || [];
        if (list.includes(id)) return prev;
        return {
          ...prev,
          practiceAttempted: {
            ...prevAttempted,
            [tab]: [...list, id],
          },
        };
      });
    },
    []
  );

  const addExamRecord = useCallback((record: ExamRecord) => {
    setState((prev) => ({
      ...prev,
      examHistory: [record, ...prev.examHistory],
    }));
  }, []);

  const importState = useCallback((newState: UserMasteryState) => {
    const normalized = normalizeState(newState);
    syncService.markSyncedDigest(normalized);
    setState(normalized);
  }, []);

  const resetAllProgress = useCallback(() => {
    setState(defaultState);
  }, []);

  return {
    state,
    toggleMemorized,
    toggleStarred,
    toggleHomeworkCompleted,
    toggleTermMemorized,
    toggleTermStarred,
    toggleChoiceMemorized,
    toggleChoiceStarred,
    toggleCalcMemorized,
    toggleCalcStarred,
    toggleFillMemorized,
    toggleFillStarred,
    toggleShortMemorized,
    toggleShortStarred,
    toggleEssayMemorized,
    toggleEssayStarred,
    setChoiceAnswer,
    clearChoiceAnswer,
    clearAllChoiceAnswers,
    markPracticeAttempted,
    addExamRecord,
    importState,
    resetAllProgress,
  };
}
