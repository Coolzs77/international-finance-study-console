import React, { useState, useEffect, useMemo, useCallback, Suspense, lazy } from 'react';
import { Header } from './components/Header';
import { LeftSidebar, AppMode } from './components/LeftSidebar';
import { RightSidebar } from './components/RightSidebar';
import { RecitationCanvas } from './components/RecitationCanvas';
import { HomeworkCanvas } from './components/HomeworkCanvas';
import { useStudyState } from './hooks/useStudyState';
import { syncService, decodeSyncCode } from './services/syncService';
import {
  PaperThemeId,
  FontThemeId,
  FONT_SIZE_DEFAULT,
  FONT_SIZE_MIN,
  FONT_SIZE_MAX,
} from './data/appearance';

const MockExamCanvas = lazy(() =>
  import('./components/MockExamCanvas').then((m) => ({ default: m.MockExamCanvas }))
);
const PracticeCanvas = lazy(() =>
  import('./components/PracticeCanvas').then((m) => ({ default: m.PracticeCanvas }))
);
const SyncModal = lazy(() =>
  import('./components/SyncModal').then((m) => ({ default: m.SyncModal }))
);

// Authoritative datasets
import { chaptersMeta } from './data/chapters';
import { recitationQuestions } from './data/recitation';
import { homeworkQuestions } from './data/homework';
import { terminologyList } from './data/terminology';
import {
  fillInQuestions,
  singleChoiceQuestions,
  calculationQuestions,
  shortAnswerQuestions,
  essayQuestions,
} from './data/examData';

export function App() {
  const {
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
  } = useStudyState();

  // Load persisted navigation state (mode, chapter, practiceTab, and per-mode indices)
  const initialNavState = useMemo(() => {
    try {
      const raw = localStorage.getItem('if_nav_state');
      if (raw) return JSON.parse(raw);
    } catch {
      // Ignore storage errors
    }
    return {};
  }, []);

  // Navigation & filters state
  const [currentMode, setCurrentMode] = useState<AppMode>(initialNavState.currentMode || 'recitation');
  const [selectedChapterId, setSelectedChapterId] = useState<number | null>(
    initialNavState.selectedChapterId ?? null
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'memorized' | 'unmemorized' | 'starred'>('all');
  const [homeworkFilter, setHomeworkFilter] = useState<'all' | 'completed' | 'uncompleted' | 'starred'>('all');
  const [practiceFilter, setPracticeFilter] = useState<'all' | 'unmemorized' | 'memorized' | 'wrong' | 'starred'>('all');
  const [practiceTab, setPracticeTab] = useState<'terms' | 'fill' | 'choice' | 'calc' | 'short' | 'essay'>(
    initialNavState.practiceTab === 'truefalse' ? 'calc' : initialNavState.practiceTab || 'terms'
  );

  // Single Source of Truth for question navigation indices (0-based)
  const [recitationIndex, setRecitationIndex] = useState<number>(initialNavState.recitationIndex || 0);
  const [homeworkIndex, setHomeworkIndex] = useState<number>(initialNavState.homeworkIndex || 0);
  const [practiceTermIndex, setPracticeTermIndex] = useState<number>(initialNavState.practiceTermIndex || 0);
  const [practiceChoiceIndex, setPracticeChoiceIndex] = useState<number>(initialNavState.practiceChoiceIndex || 0);
  const [practiceCalcIndex, setPracticeCalcIndex] = useState<number>(initialNavState.practiceCalcIndex || 0);
  const [practiceFillIndex, setPracticeFillIndex] = useState<number>(initialNavState.practiceFillIndex || 0);
  const [practiceShortIndex, setPracticeShortIndex] = useState<number>(initialNavState.practiceShortIndex || 0);
  const [practiceEssayIndex, setPracticeEssayIndex] = useState<number>(initialNavState.practiceEssayIndex || 0);

  // Persist navigation state on change
  useEffect(() => {
    try {
      localStorage.setItem(
        'if_nav_state',
        JSON.stringify({
          currentMode,
          selectedChapterId,
          practiceTab,
          recitationIndex,
          homeworkIndex,
          practiceTermIndex,
          practiceChoiceIndex,
          practiceCalcIndex,
          practiceFillIndex,
          practiceShortIndex,
          practiceEssayIndex,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [
    currentMode,
    selectedChapterId,
    practiceTab,
    recitationIndex,
    homeworkIndex,
    practiceTermIndex,
    practiceChoiceIndex,
    practiceCalcIndex,
    practiceFillIndex,
    practiceShortIndex,
    practiceEssayIndex,
  ]);

  // Modals & UI state
  const [syncModalOpen, setSyncModalOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  useEffect(() => {
    const onResize = () => setIsMobileViewport(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  const [mobileRightDrawerOpen, setMobileRightDrawerOpen] = useState<boolean>(false);
  const [leftSidebarCollapsed, setLeftSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('if_left_sidebar_collapsed') === 'true';
    } catch {
      return false;
    }
  });
  const [rightSidebarCollapsed, setRightSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('if_right_sidebar_collapsed') === 'true';
    } catch {
      return false;
    }
  });
  const [immersivePractice, setImmersivePractice] = useState<boolean>(() => {
    try {
      return localStorage.getItem('if_practice_immersive') === 'true';
    } catch {
      return false;
    }
  });
  const toggleImmersivePractice = useCallback(() => {
    setImmersivePractice((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('if_practice_immersive', String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);
  const isPracticeImmersiveActive = currentMode === 'practice' && immersivePractice;
  const [paperTheme, setPaperTheme] = useState<PaperThemeId>(() => {
    try {
      return (localStorage.getItem('if_paper_theme') as PaperThemeId) || 'ivory';
    } catch {
      return 'ivory';
    }
  });
  const [fontTheme, setFontTheme] = useState<FontThemeId>(() => {
    try {
      return (localStorage.getItem('if_font_theme') as FontThemeId) || 'system';
    } catch {
      return 'system';
    }
  });
  const [fontSize, setFontSize] = useState<number>(() => {
    try {
      const raw = Number(localStorage.getItem('if_font_size'));
      if (Number.isFinite(raw) && raw >= FONT_SIZE_MIN && raw <= FONT_SIZE_MAX) return raw;
    } catch {
      // Ignore storage errors
    }
    return FONT_SIZE_DEFAULT;
  });

  const handleChangePaperTheme = useCallback((next: PaperThemeId) => {
    setPaperTheme(next);
    try {
      localStorage.setItem('if_paper_theme', next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleChangeFontTheme = useCallback((next: FontThemeId) => {
    setFontTheme(next);
    try {
      localStorage.setItem('if_font_theme', next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleChangeFontSize = useCallback((next: number) => {
    const clamped = Math.min(FONT_SIZE_MAX, Math.max(FONT_SIZE_MIN, Math.round(next)));
    setFontSize(clamped);
    try {
      localStorage.setItem('if_font_size', String(clamped));
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Close mobile right drawer on Escape
  useEffect(() => {
    if (!mobileRightDrawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileRightDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileRightDrawerOpen]);

  const toggleLeftSidebarCollapsed = useCallback(() => {
    setLeftSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('if_left_sidebar_collapsed', String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const toggleRightSidebarCollapsed = useCallback(() => {
    setRightSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('if_right_sidebar_collapsed', String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  // Filtered Recitation Questions
  const filteredRecitationQuestions = useMemo(() => {
    return recitationQuestions.filter((q) => {
      if (selectedChapterId && q.chapterId !== selectedChapterId) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = q.title.toLowerCase().includes(query);
        const matchesContent = q.content.toLowerCase().includes(query);
        if (!matchesTitle && !matchesContent) return false;
      }
      if (activeFilter === 'memorized' && !state.memorized.includes(q.id)) return false;
      if (activeFilter === 'unmemorized' && state.memorized.includes(q.id)) return false;
      if (activeFilter === 'starred' && !state.starred.includes(q.id)) return false;
      return true;
    });
  }, [selectedChapterId, searchQuery, activeFilter, state.memorized, state.starred]);

  // Filtered Homework Questions
  const filteredHomeworkQuestions = useMemo(() => {
    return homeworkQuestions.filter((q) => {
      if (selectedChapterId && q.chapterId !== selectedChapterId) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchTitle = q.question.toLowerCase().includes(query);
        const matchAns = q.answer.toLowerCase().includes(query);
        if (!matchTitle && !matchAns) return false;
      }
      if (homeworkFilter === 'completed' && !state.homeworkCompleted.includes(q.id)) return false;
      if (homeworkFilter === 'uncompleted' && state.homeworkCompleted.includes(q.id)) return false;
      if (homeworkFilter === 'starred' && !state.starred.includes(q.id)) return false;
      return true;
    });
  }, [selectedChapterId, searchQuery, homeworkFilter, state.homeworkCompleted, state.starred]);

  // Chapter-scoped counts for filter pills
  const chapterRecitationBase = useMemo(
    () => recitationQuestions.filter((q) => !selectedChapterId || q.chapterId === selectedChapterId),
    [selectedChapterId]
  );
  const recitationTotalCount = chapterRecitationBase.length;
  const recitationMemorizedCount = useMemo(
    () => chapterRecitationBase.filter((q) => state.memorized.includes(q.id)).length,
    [chapterRecitationBase, state.memorized]
  );
  const recitationStarredCount = useMemo(
    () => chapterRecitationBase.filter((q) => state.starred.includes(q.id)).length,
    [chapterRecitationBase, state.starred]
  );

  const chapterHomeworkBase = useMemo(
    () => homeworkQuestions.filter((q) => !selectedChapterId || q.chapterId === selectedChapterId),
    [selectedChapterId]
  );
  const homeworkTotalCount = chapterHomeworkBase.length;
  const homeworkCompletedCount = useMemo(
    () => chapterHomeworkBase.filter((q) => state.homeworkCompleted.includes(q.id)).length,
    [chapterHomeworkBase, state.homeworkCompleted]
  );
  const homeworkStarredCount = useMemo(
    () => chapterHomeworkBase.filter((q) => state.starred.includes(q.id)).length,
    [chapterHomeworkBase, state.starred]
  );

  const handleSelectRecitationFilter = useCallback(
    (f: 'all' | 'memorized' | 'unmemorized' | 'starred') => {
      setActiveFilter(f);
      setRecitationIndex(0);
    },
    []
  );

  const handleSelectHomeworkFilter = useCallback(
    (f: 'all' | 'completed' | 'uncompleted' | 'starred') => {
      setHomeworkFilter(f);
      setHomeworkIndex(0);
    },
    []
  );

  // Handle Chapter selection from LeftSidebar (filtered list starts at index 0)
  const handleSelectChapter = useCallback((chId: number | null) => {
    setSelectedChapterId(chId);
    setRecitationIndex(0);
    setHomeworkIndex(0);
  }, []);

  // Jump to specific recitation question by absolute question id
  const handleJumpToRecitationId = useCallback((qId: number) => {
    const filteredIdx = filteredRecitationQuestions.findIndex((q) => q.id === qId);
    if (filteredIdx !== -1) {
      setRecitationIndex(filteredIdx);
      return;
    }
    const idx = recitationQuestions.findIndex((q) => q.id === qId);
    if (idx !== -1) {
      const targetQ = recitationQuestions[idx];
      if (selectedChapterId && targetQ.chapterId !== selectedChapterId) {
        setSelectedChapterId(null);
      }
      if (activeFilter !== 'all') {
        setActiveFilter('all');
      }
      if (searchQuery.trim()) {
        setSearchQuery('');
      }
      setRecitationIndex(idx);
    }
  }, [filteredRecitationQuestions, selectedChapterId, activeFilter, searchQuery]);

  // Jump to specific homework question by absolute question id
  const handleJumpToHomeworkId = useCallback((qId: number) => {
    const filteredIdx = filteredHomeworkQuestions.findIndex((q) => q.id === qId);
    if (filteredIdx !== -1) {
      setHomeworkIndex(filteredIdx);
      return;
    }
    const idx = homeworkQuestions.findIndex((q) => q.id === qId);
    if (idx !== -1) {
      const targetQ = homeworkQuestions[idx];
      if (selectedChapterId && targetQ.chapterId !== selectedChapterId) {
        setSelectedChapterId(null);
      }
      if (homeworkFilter !== 'all') {
        setHomeworkFilter('all');
      }
      if (searchQuery.trim()) {
        setSearchQuery('');
      }
      setHomeworkIndex(idx);
    }
  }, [filteredHomeworkQuestions, selectedChapterId, homeworkFilter, searchQuery]);

  // Jump to a specific chapter section in recitation mode
  const handleJumpToSection = useCallback((chapterId: number, sectionId: string) => {
    setCurrentMode('recitation');
    setSelectedChapterId(chapterId);
    setActiveFilter('all');
    setSearchQuery('');
    const chapterQuestions = recitationQuestions.filter((q) => q.chapterId === chapterId);
    const secIdx = chapterQuestions.findIndex((q) => q.sectionId === sectionId);
    setRecitationIndex(secIdx !== -1 ? secIdx : 0);
  }, []);

  // Jump to a specific terminology item in practice mode
  const handleJumpToPracticeTerm = useCallback((termId: number) => {
    setCurrentMode('practice');
    setPracticeTab('terms');
    const idx = terminologyList.findIndex((t) => t.id === termId);
    if (idx !== -1) {
      setPracticeTermIndex(idx);
    }
  }, []);

  // Bounded indices & current active questions
  const safeRecitationIndex = Math.min(
    Math.max(0, recitationIndex),
    Math.max(0, filteredRecitationQuestions.length - 1)
  );
  const safeHomeworkIndex = Math.min(
    Math.max(0, homeworkIndex),
    Math.max(0, filteredHomeworkQuestions.length - 1)
  );
  const currentRecitationQ = filteredRecitationQuestions[safeRecitationIndex];
  const currentHomeworkQ = filteredHomeworkQuestions[safeHomeworkIndex];
  const currentTerm = terminologyList[practiceTermIndex] || terminologyList[0];

  const currentQuestionText = useMemo(() => {
    if (currentMode === 'recitation' && currentRecitationQ) {
      return `${currentRecitationQ.title}\n${currentRecitationQ.content}`;
    }
    if (currentMode === 'homework' && currentHomeworkQ) {
      return `${currentHomeworkQ.question}\n${currentHomeworkQ.answer}`;
    }
    if (currentMode === 'practice') {
      if (practiceTab === 'terms' && currentTerm) {
        return `${currentTerm.term}\n${currentTerm.definition}`;
      }
      if (practiceTab === 'fill' && fillInQuestions[practiceFillIndex]) {
        return fillInQuestions[practiceFillIndex].stem;
      }
      if (practiceTab === 'choice' && singleChoiceQuestions[practiceChoiceIndex]) {
        return singleChoiceQuestions[practiceChoiceIndex].stem;
      }
      if (practiceTab === 'calc' && calculationQuestions[practiceCalcIndex]) {
        return calculationQuestions[practiceCalcIndex].question;
      }
      if (practiceTab === 'short' && shortAnswerQuestions[practiceShortIndex]) {
        return shortAnswerQuestions[practiceShortIndex].question;
      }
      if (practiceTab === 'essay' && essayQuestions[practiceEssayIndex]) {
        return essayQuestions[practiceEssayIndex].question;
      }
    }
    return '';
  }, [
    currentMode,
    currentRecitationQ,
    currentHomeworkQ,
    practiceTab,
    currentTerm,
    practiceFillIndex,
    practiceChoiceIndex,
    practiceCalcIndex,
    practiceShortIndex,
    practiceEssayIndex,
  ]);

  // Check URL query parameters for QR/link sync handoff (?syncId=xxx&sync=pull or ?syncCode=IF3:...)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const syncId = (params.get('syncId') || params.get('account') || '').trim();
    const shouldSync = params.get('sync') === 'pull';
    const syncCode = params.get('syncCode');

    const cleanUrl = () => {
      try {
        window.history.replaceState({}, '', window.location.pathname + window.location.hash);
      } catch {
        // Ignore history errors
      }
    };

    if (syncCode) {
      const decoded = decodeSyncCode(syncCode);
      if (decoded) {
        importState(decoded);
      }
      cleanUrl();
      return;
    }

    if (syncId) {
      syncService.setSyncId(syncId);
      if (shouldSync) {
        syncService.pullFromCloud(syncId).then((res) => {
          if (res.ok && res.found && res.state) {
            importState(res.state as any);
          }
          cleanUrl();
        });
      } else {
        cleanUrl();
      }
    }
  }, [importState]);

  const rightSidebarProps = {
    currentMode: (currentMode === 'mock-exam' ? 'exam' : currentMode) as 'recitation' | 'homework' | 'practice' | 'exam',
    // Recitation props
    recitationQuestions,
    currentRecitationQuestionId: currentRecitationQ?.id || 1,
    onSelectRecitationQuestionId: handleJumpToRecitationId,
    memorizedList: state.memorized,
    starredList: state.starred,
    activeFilter,
    onSelectFilter: setActiveFilter,
    // Homework props
    homeworkQuestions,
    currentHomeworkQuestionId: currentHomeworkQ?.id || 1,
    onSelectHomeworkQuestionId: handleJumpToHomeworkId,
    homeworkCompletedList: state.homeworkCompleted,
    selectedHomeworkChapter: selectedChapterId,
    onSelectHomeworkChapter: handleSelectChapter,
    // Terminology & Practice props
    terminologyList,
    currentTermId: currentTerm?.id || 1,
    onSelectTermId: (termId: number) => {
      const tIdx = terminologyList.findIndex((t) => t.id === termId);
      if (tIdx !== -1) setPracticeTermIndex(tIdx);
    },
    termMemorizedList: state.termMemorized,
    termStarredList: state.termStarred || [],
    choiceMemorizedList: state.choiceMemorized || [],
    choiceStarredList: state.choiceStarred || [],
    calcMemorizedList: state.calcMemorized || [],
    calcStarredList: state.calcStarred || [],
    fillMemorizedList: state.fillMemorized || [],
    fillStarredList: state.fillStarred || [],
    shortMemorizedList: state.shortMemorized || [],
    shortStarredList: state.shortStarred || [],
    essayMemorizedList: state.essayMemorized || [],
    essayStarredList: state.essayStarred || [],
    practiceTab,
    choiceCount: singleChoiceQuestions.length,
    calcCount: calculationQuestions.length,
    fillCount: fillInQuestions.length,
    shortCount: shortAnswerQuestions.length,
    essayCount: essayQuestions.length,
    currentChoiceIndex: practiceChoiceIndex,
    onSelectChoiceIndex: setPracticeChoiceIndex,
    currentCalcIndex: practiceCalcIndex,
    onSelectCalcIndex: setPracticeCalcIndex,
    currentFillIndex: practiceFillIndex,
    onSelectFillIndex: setPracticeFillIndex,
    currentShortIndex: practiceShortIndex,
    onSelectShortIndex: setPracticeShortIndex,
    currentEssayIndex: practiceEssayIndex,
    onSelectEssayIndex: setPracticeEssayIndex,
    // Chapter metadata & redesign props
    currentChapterId:
      currentMode === 'homework'
        ? currentHomeworkQ?.chapterId || 1
        : currentRecitationQ?.chapterId || 1,
    currentSectionId: currentRecitationQ?.sectionId,
    currentQuestionText,
    onSelectSection: handleJumpToSection,
    onJumpToPracticeTerm: handleJumpToPracticeTerm,
    isCollapsed: rightSidebarCollapsed,
    onToggleCollapse: toggleRightSidebarCollapsed,
    chapters: chaptersMeta,
  };

  // Compute active practice tab progress for LeftSidebar chapter bars & collapsed badges
  const leftSidebarPracticeProgress = useMemo(() => {
    switch (practiceTab) {
      case 'choice': {
        const answers = state.practiceChoiceAnswers || {};
        const answeredIds = Object.keys(answers).map(Number);
        const wrongIds = singleChoiceQuestions
          .filter((q) => answers[q.id] && answers[q.id] !== q.correctKey)
          .map((q) => q.id);
        const merged = Array.from(new Set([...(state.choiceMemorized || []), ...answeredIds]));
        return {
          tabLabel: '单选题',
          isChoiceTab: true,
          items: singleChoiceQuestions,
          completedIds: merged,
          wrongIds,
        };
      }
      case 'terms':
        return {
          tabLabel: '名词解释',
          items: terminologyList,
          completedIds: state.termMemorized || [],
        };
      case 'fill':
        return {
          tabLabel: '填空题',
          items: fillInQuestions,
          completedIds: state.fillMemorized || [],
        };
      case 'calc':
        return {
          tabLabel: '计算题',
          items: calculationQuestions,
          completedIds: state.calcMemorized || [],
        };
      case 'short':
        return {
          tabLabel: '简答题',
          items: shortAnswerQuestions,
          completedIds: state.shortMemorized || [],
        };
      case 'essay':
      default:
        return {
          tabLabel: '论述题',
          items: essayQuestions,
          completedIds: state.essayMemorized || [],
        };
    }
  }, [
    practiceTab,
    state.practiceChoiceAnswers,
    state.choiceMemorized,
    state.termMemorized,
    state.fillMemorized,
    state.calcMemorized,
    state.shortMemorized,
    state.essayMemorized,
  ]);

  return (
    <div
      data-paper={paperTheme}
      data-font={fontTheme}
      className="paper-canvas min-h-screen w-full overflow-x-hidden text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-xl focus:text-xs focus:font-bold focus:shadow-lg"
      >
        跳至主内容
      </a>
      {/* 1. Header (Clean edge-to-edge, hidden in immersive practice mode) */}
      {!isPracticeImmersiveActive && (
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenSync={() => setSyncModalOpen(true)}
          onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
          onToggleMobileRightDrawer={() => setMobileRightDrawerOpen((prev) => !prev)}
          isLeftCollapsed={leftSidebarCollapsed}
          onToggleLeftCollapsed={toggleLeftSidebarCollapsed}
          isRightCollapsed={rightSidebarCollapsed}
          onToggleRightCollapsed={toggleRightSidebarCollapsed}
          paperTheme={paperTheme}
          onChangePaperTheme={handleChangePaperTheme}
          fontTheme={fontTheme}
          onChangeFontTheme={handleChangeFontTheme}
          fontSize={fontSize}
          onChangeFontSize={handleChangeFontSize}
          activeMode={currentMode}
        />
      )}

      {/* 2. Main Full-Width Tri-Column Layout */}
      <div className="flex-1 w-full flex items-start overflow-hidden">
        {/* Left Sidebar: hidden in immersive practice mode */}
        {!isPracticeImmersiveActive && (
        <LeftSidebar
          currentMode={currentMode}
          onSelectMode={setCurrentMode}
          chapters={chaptersMeta || []}
          selectedChapterId={selectedChapterId}
          onSelectChapter={handleSelectChapter}
          memorizedList={state.memorized}
          recitationQuestions={recitationQuestions || []}
          homeworkCompleted={state.homeworkCompleted}
          homeworkQuestions={homeworkQuestions || []}
          practiceProgress={leftSidebarPracticeProgress}
          className={mobileMenuOpen ? 'fixed inset-y-0 left-0 z-[45] flex shadow-2xl' : 'flex'}
          onCloseMobile={() => setMobileMenuOpen(false)}
          isCollapsed={mobileMenuOpen ? false : isMobileViewport || leftSidebarCollapsed}
          onToggleCollapse={() => {
            if (isMobileViewport) {
              setMobileMenuOpen((prev) => !prev);
            } else {
              toggleLeftSidebarCollapsed();
            }
          }}
          activeQuickFilter={
            currentMode === 'homework'
              ? homeworkFilter === 'uncompleted'
                ? 'pending'
                : homeworkFilter === 'completed'
                ? 'done'
                : null
              : currentMode === 'practice'
              ? practiceFilter === 'unmemorized'
                ? 'pending'
                : practiceFilter === 'memorized'
                ? 'done'
                : null
              : currentMode === 'recitation'
              ? activeFilter === 'unmemorized'
                ? 'pending'
                : activeFilter === 'memorized'
                ? 'done'
                : null
              : null
          }
          onQuickFilter={(target) => {
            if (currentMode === 'homework') {
              const next = target === 'pending' ? 'uncompleted' : 'completed';
              setHomeworkFilter((prev) => (prev === next ? 'all' : next));
              setHomeworkIndex(0);
            } else if (currentMode === 'practice') {
              const next = target === 'pending' ? 'unmemorized' : 'memorized';
              setPracticeFilter((prev) => (prev === next ? 'all' : next));
            } else {
              setCurrentMode('recitation');
              const next = target === 'pending' ? 'unmemorized' : 'memorized';
              setActiveFilter((prev) => (prev === next ? 'all' : next));
              setRecitationIndex(0);
            }
          }}
        />
        )}

        {/* Backdrop for Mobile Sidebar */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-slate-900/40 z-[42] md:hidden backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Middle Canvas (Edge-to-edge paper-textured canvas) */}
        <main
          id="main-content"
          data-paper={paperTheme}
          data-font={fontTheme}
          style={
            {
              '--reader-font-size': `${fontSize}px`,
              '--reader-font-scale': String(fontSize / 16),
            } as React.CSSProperties
          }
          className={`bg-transparent flex-1 w-full min-w-0 overflow-hidden flex flex-col ${
            isPracticeImmersiveActive
              ? 'h-screen'
              : 'min-h-[calc(100dvh-3.5rem)] sm:h-[calc(100vh-4rem)]'
          }`}
        >
          {currentMode === 'recitation' && (
            <RecitationCanvas
              questions={filteredRecitationQuestions}
              currentIndex={safeRecitationIndex}
              onPrev={() => setRecitationIndex(Math.max(0, safeRecitationIndex - 1))}
              onNext={() =>
                setRecitationIndex(Math.min(Math.max(0, filteredRecitationQuestions.length - 1), safeRecitationIndex + 1))
              }
              onJumpToIndex={setRecitationIndex}
              memorizedList={state.memorized}
              starredList={state.starred}
              onToggleMemorized={toggleMemorized}
              onToggleStar={toggleStarred}
              activeFilter={activeFilter}
              onSelectFilter={handleSelectRecitationFilter}
              totalCount={recitationTotalCount}
              memorizedCount={recitationMemorizedCount}
              starredCount={recitationStarredCount}
              chapters={chaptersMeta}
              selectedChapterId={selectedChapterId}
              onSelectChapter={handleSelectChapter}
            />
          )}

          {currentMode === 'homework' && (
            <HomeworkCanvas
              questions={filteredHomeworkQuestions}
              currentIndex={safeHomeworkIndex}
              onPrev={() => setHomeworkIndex(Math.max(0, safeHomeworkIndex - 1))}
              onNext={() =>
                setHomeworkIndex(Math.min(Math.max(0, filteredHomeworkQuestions.length - 1), safeHomeworkIndex + 1))
              }
              onJumpToIndex={setHomeworkIndex}
              completedList={state.homeworkCompleted}
              onToggleCompleted={toggleHomeworkCompleted}
              starredList={state.starred}
              onToggleStar={toggleStarred}
              activeFilter={homeworkFilter}
              onSelectFilter={handleSelectHomeworkFilter}
              totalCount={homeworkTotalCount}
              completedCount={homeworkCompletedCount}
              starredCount={homeworkStarredCount}
              chapters={chaptersMeta}
              selectedChapterId={selectedChapterId}
              onSelectChapter={handleSelectChapter}
            />
          )}

          {currentMode === 'practice' && (
            <Suspense
              fallback={
                <div className="flex-1 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400">
                  加载中…
                </div>
              }
            >
              <PracticeCanvas
                terms={terminologyList}
                currentTermIndex={practiceTermIndex}
                onJumpToTermIndex={setPracticeTermIndex}
                singleChoices={singleChoiceQuestions}
                currentChoiceIndex={practiceChoiceIndex}
                onJumpToChoiceIndex={setPracticeChoiceIndex}
                calculations={calculationQuestions}
                currentCalcIndex={practiceCalcIndex}
                onJumpToCalcIndex={setPracticeCalcIndex}
                fillIns={fillInQuestions}
                currentFillIndex={practiceFillIndex}
                onJumpToFillIndex={setPracticeFillIndex}
                shortAnswers={shortAnswerQuestions}
                currentShortIndex={practiceShortIndex}
                onJumpToShortIndex={setPracticeShortIndex}
                essays={essayQuestions}
                currentEssayIndex={practiceEssayIndex}
                onJumpToEssayIndex={setPracticeEssayIndex}
                termMemorized={state.termMemorized}
                onToggleTermMemorized={toggleTermMemorized}
                termStarred={state.termStarred || []}
                onToggleTermStarred={toggleTermStarred}
                choiceMemorized={state.choiceMemorized || []}
                onToggleChoiceMemorized={toggleChoiceMemorized}
                choiceStarred={state.choiceStarred || []}
                onToggleChoiceStarred={toggleChoiceStarred}
                calcMemorized={state.calcMemorized || []}
                onToggleCalcMemorized={toggleCalcMemorized}
                calcStarred={state.calcStarred || []}
                onToggleCalcStarred={toggleCalcStarred}
                fillMemorized={state.fillMemorized || []}
                onToggleFillMemorized={toggleFillMemorized}
                fillStarred={state.fillStarred || []}
                onToggleFillStarred={toggleFillStarred}
                shortMemorized={state.shortMemorized || []}
                onToggleShortMemorized={toggleShortMemorized}
                shortStarred={state.shortStarred || []}
                onToggleShortStarred={toggleShortStarred}
                essayMemorized={state.essayMemorized || []}
                onToggleEssayMemorized={toggleEssayMemorized}
                essayStarred={state.essayStarred || []}
                onToggleEssayStarred={toggleEssayStarred}
                choiceAnswers={state.practiceChoiceAnswers || {}}
                choiceWrongCounts={state.practiceChoiceWrongCounts || {}}
                onSetChoiceAnswer={setChoiceAnswer}
                onClearChoiceAnswer={clearChoiceAnswer}
                onClearAllChoiceAnswers={clearAllChoiceAnswers}
                practiceAttempted={state.practiceAttempted}
                onMarkAttempted={markPracticeAttempted}
                isImmersive={immersivePractice}
                onToggleImmersive={toggleImmersivePractice}
                activePracticeTab={practiceTab}
                onPracticeTabChange={setPracticeTab}
                statusFilter={practiceFilter}
                onStatusFilterChange={setPracticeFilter}
                searchQuery={searchQuery}
                selectedChapterId={selectedChapterId}
                onSelectChapter={setSelectedChapterId}
              />
            </Suspense>
          )}

          {currentMode === 'mock-exam' && (
            <Suspense
              fallback={
                <div className="flex-1 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400">
                  加载中…
                </div>
              }
            >
              <MockExamCanvas
                termsBank={terminologyList}
                fillInsBank={fillInQuestions}
                singleChoicesBank={singleChoiceQuestions}
                calculationsBank={calculationQuestions}
                shortAnswersBank={shortAnswerQuestions}
                essaysBank={essayQuestions}
                onFinishExam={addExamRecord}
              />
            </Suspense>
          )}
        </main>

        {/* Right Sidebar (Desktop, hidden in immersive practice mode) */}
        {!isPracticeImmersiveActive && (
          <RightSidebar {...rightSidebarProps} className="hidden lg:flex" />
        )}

        {/* Mobile Right Matrix & Outline Drawer (< lg) */}
        {mobileRightDrawerOpen && (
          <div className="fixed inset-0 z-[45] lg:hidden flex justify-end">
            <div
              className="fixed inset-0 z-[42] bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setMobileRightDrawerOpen(false)}
              aria-hidden="true"
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="题号矩阵与大纲"
              className="relative z-[45] h-full max-w-full bg-white dark:bg-slate-900 shadow-2xl overscroll-contain flex"
            >
              <RightSidebar
                {...rightSidebarProps}
                isCollapsed={false}
                onToggleCollapse={() => setMobileRightDrawerOpen(false)}
                className="flex h-full"
              />
            </div>
          </div>
        )}
      </div>

      {/* 3. Multi-device Short Account Sync Modal */}
      <Suspense
        fallback={
          syncModalOpen ? (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm text-sm text-white">
              加载中…
            </div>
          ) : null
        }
      >
        <SyncModal
          isOpen={syncModalOpen}
          onClose={() => setSyncModalOpen(false)}
          state={state}
          onImportState={importState}
        />
      </Suspense>
    </div>
  );
}

export default App;
