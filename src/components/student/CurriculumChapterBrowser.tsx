import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds, speakText } from '../../utils/audio';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Award,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Lock,
  Play,
  RotateCcw,
  Compass,
  Volume2,
  HelpCircle,
  Lightbulb,
  X,
  ExternalLink,
  FileText,
  CheckCircle,
  AlertCircle,
  Layers,
} from 'lucide-react';
import { Subject } from '../../types';
import { ExpressiveAudioPlayer } from '../audio/ExpressiveAudioPlayer';
import {
  speechCoordinator,
  resolveVoicePreset,
  resolveTeachingProfile,
} from '../../services/speechSynthesisService';

interface CurriculumChapterBrowserProps {
  gradeLevel: string;
  boardCode?: string;
  stream?: string;
}

export const CurriculumChapterBrowser: React.FC<CurriculumChapterBrowserProps> = ({
  gradeLevel,
  boardCode = 'CBSE',
  stream,
}) => {
  const {
    activeStudent,
    startInteractiveGame,
    openAiTutor,
    recordActivityAttempt,
    addStars,
    csrfToken,
  } = useApp();

  const [subjects, setSubjects] = useState<any[]>([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('all');
  const [chapters, setChapters] = useState<any[]>([]);
  const [completedLessonIds, setCompletedLessonIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);

  // Lesson Viewer & Interactive Quiz Modal State
  const [activeModalLesson, setActiveModalLesson] = useState<any | null>(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalActiveTab, setModalActiveTab] = useState<'content' | 'quiz' | 'assessment'>('content');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<number, boolean>>({});
  const [revealedHints, setRevealedHints] = useState<Record<number, boolean>>({});
  const [revealedRubrics, setRevealedRubrics] = useState<Record<number, boolean>>({});
  const [completingLessonId, setCompletingLessonId] = useState<string | null>(null);
  const [completionSuccess, setCompletionSuccess] = useState<boolean>(false);

  // Fetch subjects for this board, grade, and stream
  useEffect(() => {
    let isMounted = true;
    async function loadSubjects() {
      try {
        const streamParam = stream ? `&stream=${encodeURIComponent(stream)}` : '';
        const res = await fetch(
          `/api/curriculum/subjects?gradeLevel=${gradeLevel}&boardCode=${boardCode}${streamParam}`,
          { credentials: 'include' }
        );
        if (res.ok) {
          const data = await res.json();
          if (data.success && isMounted) {
            setSubjects(data.subjects || []);
          }
        }
      } catch (err) {
        console.warn('Failed to load curriculum subjects:', err);
      }
    }
    loadSubjects();
    return () => {
      isMounted = false;
    };
  }, [gradeLevel, boardCode, stream]);

  // Fetch chapters and student progress
  useEffect(() => {
    let isMounted = true;
    async function loadCurriculum() {
      setLoading(true);
      try {
        const streamParam = stream ? `&stream=${encodeURIComponent(stream)}` : '';
        const [chaptersRes, progressRes] = await Promise.all([
          fetch(
            `/api/curriculum/chapters?gradeLevel=${gradeLevel}&boardCode=${boardCode}${streamParam}`,
            { credentials: 'include' }
          ),
          fetch(`/api/curriculum/student-progress/${activeStudent.id}`, {
            credentials: 'include',
          }),
        ]);

        if (chaptersRes.ok) {
          const data = await chaptersRes.json();
          if (data.success && isMounted) {
            setChapters(data.chapters || []);
            setActiveChapterIndex(0);
          }
        }

        if (progressRes.ok) {
          const pData = await progressRes.json();
          if (pData.success && isMounted && pData.progress) {
            const completed = new Set<string>(
              pData.progress
                .filter((p: any) => p.status === 'COMPLETED')
                .map((p: any) => p.lessonId)
            );
            setCompletedLessonIds(completed);
          }
        }
      } catch (e) {
        console.warn('Could not load curriculum chapters:', e);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadCurriculum();
    return () => {
      isMounted = false;
    };
  }, [gradeLevel, boardCode, stream, activeStudent.id]);

  // Filter chapters by selected subject if one is chosen
  const filteredChapters = chapters.filter((ch) => {
    if (selectedSubjectId === 'all') return true;
    return ch.subjectId === selectedSubjectId || ch.subject?.id === selectedSubjectId;
  });

  const selectedChapter = filteredChapters[activeChapterIndex] || filteredChapters[0];

  // Open Lesson Modal with detailed curriculum content
  const handleOpenLesson = async (lesson: any, chapter: any) => {
    sounds.playPop();

    // If lesson has an attached educational mini-game
    if (lesson.gameId && lesson.chapter?.subject?.code) {
      startInteractiveGame(lesson.chapter.subject.code as Subject, lesson.gameId);
      return;
    }

    setModalLoading(true);
    setActiveModalLesson(null);
    setModalActiveTab('content');
    setQuizAnswers({});
    setQuizSubmitted({});
    setRevealedHints({});
    setRevealedRubrics({});
    setCompletionSuccess(false);

    try {
      const res = await fetch(`/api/curriculum/lessons/${lesson.id}`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.lesson) {
          setActiveModalLesson({
            ...data.lesson,
            chapterTitle: chapter.title,
            chapterNumber: chapter.chapterNumber,
          });
        } else {
          setActiveModalLesson({
            ...lesson,
            chapterTitle: chapter.title,
            chapterNumber: chapter.chapterNumber,
          });
        }
      } else {
        setActiveModalLesson({
          ...lesson,
          chapterTitle: chapter.title,
          chapterNumber: chapter.chapterNumber,
        });
      }
    } catch (err) {
      console.warn('Could not load detailed lesson, falling back to summary:', err);
      setActiveModalLesson({
        ...lesson,
        chapterTitle: chapter.title,
        chapterNumber: chapter.chapterNumber,
      });
    } finally {
      setModalLoading(false);
    }
  };

  // Handle quiz question selection
  const handleSelectOption = (qIdx: number, optIdx: number) => {
    sounds.playPop();
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  // Submit individual quiz question answer
  const handleSubmitQuizAnswer = (qIdx: number, correctIdx: number) => {
    const selected = quizAnswers[qIdx];
    if (selected === undefined) return;

    setQuizSubmitted((prev) => ({ ...prev, [qIdx]: true }));
    if (selected === correctIdx) {
      sounds.playCelebration();
    } else {
      sounds.playPop();
    }
  };

  // Save lesson progress and complete learning journey
  const handleCompleteLessonProgress = async () => {
    if (!activeModalLesson) return;
    setCompletingLessonId(activeModalLesson.id);

    const questions: any[] = activeModalLesson.practiceQuestions || [];
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctIndex) {
        correctCount++;
      }
    });

    const score = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 100;
    const hintsCount = Object.keys(revealedHints).length;

    try {
      let token = csrfToken;
      if (!token && typeof document !== 'undefined') {
        const match = document.cookie.match(/lumina_csrf=([^;]+)/);
        if (match) token = match[1];
      }

      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) {
        headers['x-csrf-token'] = token;
      }

      const res = await fetch('/api/curriculum/progress', {
        method: 'POST',
        headers,
        credentials: 'include',
        body: JSON.stringify({
          studentId: activeStudent.id,
          lessonId: activeModalLesson.id,
          status: 'COMPLETED',
          score,
          timeSpentSeconds: (activeModalLesson.durationMinutes || 2) * 60,
          hintsUsed: hintsCount,
          correctAnswers: correctCount,
          totalQuestions: questions.length || 1,
        }),
      });

      if (res.ok) {
        setCompletedLessonIds((prev) => new Set([...prev, activeModalLesson.id]));
        sounds.playCelebration();
        addStars(20);
        speakText(`Great job, ${activeStudent.name}! You mastered ${activeModalLesson.title}!`);
        setCompletionSuccess(true);
        recordActivityAttempt({
          studentId: activeStudent.id,
          subject: (activeModalLesson.chapter?.subject?.code as Subject) || 'math',
          topic: activeModalLesson.title,
          gradeLevel: activeStudent.gradeLevel,
          activityType: 'practice',
          totalQuestions: questions.length || 1,
          correctAnswers: correctCount,
          score,
          hintsUsed: hintsCount,
          timeSpentSeconds: 120,
        });
      }
    } catch (e) {
      console.warn('Failed to save lesson progress:', e);
    } finally {
      setCompletingLessonId(null);
    }
  };

  const getBoardBadgeLabel = (code: string) => {
    if (code === 'TS_SSC') return 'Telangana State SCERT / SSC Board';
    if (code === 'ICSE') return 'CISCE / ICSE Board Track';
    if (code === 'EYFS') return 'NCF-FS / Balvatika Early Years';
    return 'CBSE / NCERT National Curriculum';
  };

  if (loading) {
    return (
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm animate-pulse text-center">
        <div className="text-sm font-bold text-slate-500">Loading verified curriculum modules...</div>
      </div>
    );
  }

  if (chapters.length === 0) {
    return null;
  }

  return (
    <div className="p-6 md:p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-indigo-200/80 dark:border-indigo-900/60 shadow-sm space-y-6">
      {/* Header with Board & Provenance */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
              {getBoardBadgeLabel(boardCode)}
            </span>
            {stream && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                {stream} Stream
              </span>
            )}
            <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified 2026–2027 Syllabus
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white font-fun">
            Curriculum Lessons & Learning Units
          </h2>
        </div>

        <button
          onClick={() => {
            sounds.playPop();
            openAiTutor({
              subject: selectedChapter?.subject?.name || (subjects.find((s) => s.id === selectedSubjectId)?.name) || 'General',
              chapterTitle: selectedChapter?.title,
              learningObjectives: selectedChapter?.learningOutcomes,
            });
          }}
          className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 text-white font-bold text-xs shadow-md hover:scale-105 active:scale-95 transition flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <span>🦉</span>
          <span>Ask Nemo about this Chapter</span>
        </button>
      </div>

      {/* Subject Filter Pills */}
      {subjects.length > 1 && (
        <div className="space-y-1.5">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            <span>Select Subject:</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => {
                sounds.playPop();
                setSelectedSubjectId('all');
                setActiveChapterIndex(0);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
                selectedSubjectId === 'all'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <span>All Subjects</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/20">
                {chapters.length}
              </span>
            </button>
            {subjects.map((sub) => {
              const isSelected = selectedSubjectId === sub.id;
              const subChaptersCount = chapters.filter(
                (c) => c.subjectId === sub.id || c.subject?.id === sub.id
              ).length;
              return (
                <button
                  key={sub.id}
                  onClick={() => {
                    sounds.playPop();
                    setSelectedSubjectId(sub.id);
                    setActiveChapterIndex(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <span>{sub.name}</span>
                  {subChaptersCount > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/10 dark:bg-white/10">
                      {subChaptersCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Chapter Navigation Tabs */}
      {filteredChapters.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {filteredChapters.map((ch, idx) => {
            const isSelected = idx === activeChapterIndex;
            return (
              <button
                key={ch.id}
                onClick={() => {
                  sounds.playPop();
                  setActiveChapterIndex(idx);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <span>Ch {ch.chapterNumber}</span>
                <span className="opacity-90 max-w-[160px] truncate">{ch.title}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Selected Chapter Card */}
      {selectedChapter ? (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                  {selectedChapter.subject?.name || 'Subject Track'} · Chapter {selectedChapter.chapterNumber}
                </div>
                <h3 className="text-base font-black text-indigo-950 dark:text-indigo-200 font-fun">
                  {selectedChapter.title}
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {selectedChapter.officialReference && (
                  <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                    📖 {selectedChapter.officialReference}
                  </span>
                )}
                {selectedChapter.officialSourceUrl && (
                  <a
                    href={selectedChapter.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                  >
                    <span>🌐 Official Portal</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              {selectedChapter.description}
            </p>
          </div>

          {/* Lessons in Chapter */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedChapter.lessons?.map((lesson: any) => {
              const isCompleted = completedLessonIds.has(lesson.id);

              return (
                <div
                  key={lesson.id}
                  className={`p-5 rounded-2xl border transition flex flex-col justify-between ${
                    isCompleted
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/60'
                      : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:border-indigo-300 shadow-xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-0.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wide bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                        {lesson.contentType?.replace('_', ' ') || 'LESSON'} · {lesson.difficulty || 'standard'}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{lesson.durationMinutes || 3} min</span>
                      </div>
                    </div>

                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                      {lesson.title}
                    </h4>

                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                      {lesson.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                    {isCompleted ? (
                      <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span>Mastered</span>
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-slate-500">
                        Interactive Module Ready
                      </span>
                    )}

                    <button
                      onClick={() => handleOpenLesson(lesson, selectedChapter)}
                      className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition cursor-pointer ${
                        isCompleted
                          ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-200'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs active:scale-95'
                      }`}
                    >
                      {isCompleted ? (
                        <>
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Review</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Start Lesson</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="p-8 text-center text-sm text-slate-500">
          No chapters found for the selected subject. Select another subject to view modules.
        </div>
      )}

      {/* INTERACTIVE LESSON VIEWER & QUIZ MODAL */}
      {activeModalLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col border border-indigo-200 dark:border-indigo-900 shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 md:p-6 bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-white/20 text-white">
                    {getBoardBadgeLabel(boardCode)}
                  </span>
                  <span className="text-xs text-indigo-200 font-medium">
                    {activeModalLesson.chapterTitle}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-black font-fun">
                  {activeModalLesson.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    sounds.playPop();
                    speechCoordinator.stopAll();
                    setActiveModalLesson(null);
                  }}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Tabs Navigation */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-6">
              <button
                onClick={() => {
                  sounds.playPop();
                  speechCoordinator.stopAll();
                  setModalActiveTab('content');
                }}
                className={`py-3 px-4 font-bold text-xs border-b-2 flex items-center gap-1.5 transition cursor-pointer ${
                  modalActiveTab === 'content'
                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>1. Concept & Explanation</span>
              </button>
              <button
                onClick={() => {
                  sounds.playPop();
                  speechCoordinator.stopAll();
                  setModalActiveTab('quiz');
                }}
                className={`py-3 px-4 font-bold text-xs border-b-2 flex items-center gap-1.5 transition cursor-pointer ${
                  modalActiveTab === 'quiz'
                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span>
                  2. Practice Quiz ({activeModalLesson.practiceQuestions?.length || 0})
                </span>
              </button>
              <button
                onClick={() => {
                  sounds.playPop();
                  speechCoordinator.stopAll();
                  setModalActiveTab('assessment');
                }}
                className={`py-3 px-4 font-bold text-xs border-b-2 flex items-center gap-1.5 transition cursor-pointer ${
                  modalActiveTab === 'assessment'
                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>
                  3. Assessment & Revision ({activeModalLesson.assessmentQuestions?.length || 0})
                </span>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {modalLoading ? (
                <div className="p-12 text-center text-slate-500 animate-pulse font-medium">
                  Loading lesson content and assessment data...
                </div>
              ) : modalActiveTab === 'content' ? (
                /* TAB 1: CONCEPT EXPLANATION & OBJECTIVES */
                <div className="space-y-6">
                  {/* Bloom's Taxonomy Objectives */}
                  {activeModalLesson.objectives && activeModalLesson.objectives.length > 0 && (
                    <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60">
                      <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                        <Award className="w-4 h-4" />
                        <span>Curriculum Learning Objectives (Bloom's Taxonomy)</span>
                      </div>
                      <div className="space-y-1.5">
                        {activeModalLesson.objectives.map((obj: any, idx: number) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                            <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-indigo-200 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 font-mono">
                              {obj.bloomLevel}
                            </span>
                            <span className="font-semibold text-slate-900 dark:text-white">
                              {obj.outcomeCode ? `[${obj.outcomeCode}] ` : ''}
                            </span>
                            <span>{obj.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Expressive Natural Audio Player */}
                  <ExpressiveAudioPlayer
                    text={activeModalLesson.lessonContent || activeModalLesson.description}
                    preset={resolveVoicePreset(gradeLevel)}
                    subject={selectedChapter?.subject?.name}
                    profile={resolveTeachingProfile(gradeLevel)}
                    label="Narrate Lesson Explanation"
                  />

                  {/* Main Lesson Explanation */}
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        <span>Concept Explanation</span>
                      </h4>
                      <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line space-y-3 font-sans">
                        {activeModalLesson.lessonContent || activeModalLesson.description}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700/70 gap-2">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Need an explanation, hint or step-by-step example?
                      </span>
                      <button
                        onClick={() => {
                          sounds.playPop();
                          speechCoordinator.stopAll();
                          openAiTutor({
                            subject: selectedChapter?.subject?.name || 'General',
                            chapterTitle: activeModalLesson.chapterTitle,
                            lessonTitle: activeModalLesson.title,
                            learningObjectives: activeModalLesson.objectives?.map((o: any) => o.description),
                          });
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-600 text-white font-bold text-xs shadow-xs hover:scale-105 active:scale-95 transition flex items-center gap-1.5 cursor-pointer shrink-0"
                      >
                        <span>🦉</span>
                        <span>Ask Nemo about this Lesson</span>
                      </button>
                    </div>
                  </div>

                  {/* Learning Outcomes Checklist */}
                  {activeModalLesson.learningOutcomes && activeModalLesson.learningOutcomes.length > 0 && (
                    <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50">
                      <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                        <CheckCircle className="w-4 h-4" />
                        <span>Expected Learning Outcomes</span>
                      </div>
                      <ul className="space-y-1.5">
                        {activeModalLesson.learningOutcomes.map((lo: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                            <span className="text-emerald-500 mt-0.5">✓</span>
                            <span>{lo}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : modalActiveTab === 'quiz' ? (
                /* TAB 2: INTERACTIVE PRACTICE QUIZ */
                <div className="space-y-6">
                  {(!activeModalLesson.practiceQuestions ||
                    activeModalLesson.practiceQuestions.length === 0) ? (
                    <div className="p-8 text-center text-sm text-slate-500">
                      No quiz questions defined for this lesson. Proceed to Assessment tab.
                    </div>
                  ) : (
                    activeModalLesson.practiceQuestions.map((q: any, qIdx: number) => {
                      const selectedOpt = quizAnswers[qIdx];
                      const isSubmitted = quizSubmitted[qIdx];
                      const isCorrect = selectedOpt === q.correctIndex;
                      const isHintRevealed = revealedHints[qIdx];

                      return (
                        <div
                          key={q.id || qIdx}
                          className={`p-5 rounded-2xl border transition ${
                            isSubmitted
                              ? isCorrect
                                ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                                : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800'
                              : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                              Question {qIdx + 1}: {q.question}
                            </h5>
                            {q.hint && (
                              <button
                                onClick={() => {
                                  sounds.playPop();
                                  setRevealedHints((prev) => ({ ...prev, [qIdx]: !prev[qIdx] }));
                                }}
                                className="px-2.5 py-1 rounded-lg text-xs font-bold text-amber-600 bg-amber-100 hover:bg-amber-200 dark:bg-amber-950 dark:text-amber-300 flex items-center gap-1 cursor-pointer"
                              >
                                <Lightbulb className="w-3.5 h-3.5" />
                                <span>{isHintRevealed ? 'Hide Hint' : 'Hint'}</span>
                              </button>
                            )}
                          </div>

                          {isHintRevealed && q.hint && (
                            <div className="mb-3 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2">
                              <span>💡</span>
                              <span>
                                <strong>Hint:</strong> {q.hint}
                              </span>
                            </div>
                          )}

                          {/* Options */}
                          <div className="space-y-2">
                            {q.options?.map((opt: string, optIdx: number) => {
                              const isThisSelected = selectedOpt === optIdx;
                              let optStyle =
                                'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-indigo-300';
                              if (isSubmitted) {
                                if (optIdx === q.correctIndex) {
                                  optStyle =
                                    'bg-emerald-100 dark:bg-emerald-900/60 border-emerald-500 text-emerald-900 dark:text-emerald-100 font-bold';
                                } else if (isThisSelected && !isCorrect) {
                                  optStyle =
                                    'bg-rose-100 dark:bg-rose-900/60 border-rose-500 text-rose-900 dark:text-rose-100';
                                }
                              } else if (isThisSelected) {
                                optStyle =
                                  'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-600 text-indigo-900 dark:text-indigo-200 font-bold';
                              }

                              return (
                                <button
                                  key={optIdx}
                                  onClick={() => !isSubmitted && handleSelectOption(qIdx, optIdx)}
                                  disabled={isSubmitted}
                                  className={`w-full p-3 rounded-xl border text-left text-xs transition cursor-pointer flex items-center gap-3 ${optStyle}`}
                                >
                                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black border uppercase">
                                    {String.fromCharCode(65 + optIdx)}
                                  </span>
                                  <span className="flex-1">{opt}</span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Check Answer Button & Mistake Feedback */}
                          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            {!isSubmitted ? (
                              <button
                                onClick={() => handleSubmitQuizAnswer(qIdx, q.correctIndex)}
                                disabled={selectedOpt === undefined}
                                className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white font-bold text-xs shadow-xs cursor-pointer"
                              >
                                Check Answer
                              </button>
                            ) : (
                              <div className="text-xs">
                                {isCorrect ? (
                                  <div className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1.5">
                                    <CheckCircle2 className="w-4 h-4" />
                                    <span>Correct! {q.explanation}</span>
                                  </div>
                                ) : (
                                  <div className="text-rose-700 dark:text-rose-400 font-semibold flex items-start gap-1.5">
                                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span>
                                      <strong>Not quite right.</strong> {q.explanation}
                                    </span>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              ) : (
                /* TAB 3: BOARD ASSESSMENT & REVISION */
                <div className="space-y-6">
                  {(!activeModalLesson.assessmentQuestions ||
                    activeModalLesson.assessmentQuestions.length === 0) ? (
                    <div className="p-8 text-center text-sm text-slate-500">
                      No board assessment questions defined for this lesson.
                    </div>
                  ) : (
                    activeModalLesson.assessmentQuestions.map((item: any, aIdx: number) => {
                      const isRubricShown = revealedRubrics[aIdx];
                      return (
                        <div
                          key={item.id || aIdx}
                          className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                              Question {aIdx + 1}: {item.question}
                            </h5>
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 font-mono">
                              {item.marks} {item.marks === 1 ? 'Mark' : 'Marks'}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                sounds.playPop();
                                setRevealedRubrics((prev) => ({ ...prev, [aIdx]: !prev[aIdx] }));
                              }}
                              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer"
                            >
                              <span>{isRubricShown ? 'Hide Model Answer' : 'Show Model Answer & Rubric'}</span>
                            </button>
                          </div>

                          {isRubricShown && (
                            <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-xs space-y-2">
                              {item.modelAnswer && (
                                <div>
                                  <span className="font-bold text-indigo-900 dark:text-indigo-200">
                                    Model Answer:
                                  </span>
                                  <p className="text-slate-700 dark:text-slate-300 mt-0.5">
                                    {item.modelAnswer}
                                  </p>
                                </div>
                              )}
                              {item.rubric && (
                                <div>
                                  <span className="font-bold text-indigo-900 dark:text-indigo-200">
                                    Scoring Rubric:
                                  </span>
                                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                                    {item.rubric}
                                  </p>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}

                  {/* Revision Activities & Next Steps */}
                  <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50">
                    <h5 className="text-xs font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <span>Next Steps & Board Revision Routine</span>
                    </h5>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      Review key formulas and diagrams in your notebook. Complete previous years' board questions for this topic and discuss challenging questions with your AI tutor Nemo.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer & Complete Progress Action */}
            <div className="p-4 md:p-5 bg-slate-100 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                {completionSuccess ? (
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Progress Saved & +20 Stars Awarded!</span>
                  </span>
                ) : (
                  <span>
                    Interactive Learning Journey · {activeModalLesson.practiceQuestions?.length || 0} questions
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveModalLesson(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={handleCompleteLessonProgress}
                  disabled={completingLessonId !== null || completionSuccess}
                  className="px-5 py-2 rounded-xl font-bold text-xs bg-indigo-600 hover:bg-indigo-700 text-white shadow-md disabled:opacity-50 flex items-center gap-2 cursor-pointer transition active:scale-95"
                >
                  {completingLessonId ? (
                    <span>Saving...</span>
                  ) : completionSuccess ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Mastery Recorded</span>
                    </>
                  ) : (
                    <>
                      <Award className="w-4 h-4" />
                      <span>Complete Lesson & Save Progress</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
