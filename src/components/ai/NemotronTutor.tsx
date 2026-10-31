import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { aiService, AiChatMessage, AiHealthStatus } from '../../services/aiService';
import { sounds } from '../../utils/audio';
import {
  Sparkles,
  Send,
  Volume2,
  RotateCcw,
  Key,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  X,
  ChevronDown,
  Bot,
  Zap,
  HelpCircle,
  Copy,
  Check,
  Cpu,
  Users,
  Mic,
  MicOff,
  BookOpen,
  Lightbulb,
  Languages,
  Award,
} from 'lucide-react';
import { ExpressiveAudioPlayer } from '../audio/ExpressiveAudioPlayer';
import {
  speechCoordinator,
  resolveVoicePreset,
  resolveTeachingProfile,
  TeachingProfileId,
} from '../../services/speechSynthesisService';
import {
  speechRecognitionService,
  getSpeechRecognitionPrivacyNotice,
} from '../../services/speechRecognitionService';

export interface NemotronTutorProps {
  isOpen: boolean;
  onClose: () => void;
  initialSubject?: string;
  initialChapterTitle?: string;
  initialLessonTitle?: string;
  initialLearningObjectives?: string[];
  initialMasteryScore?: number;
}

const THREADS_STORAGE_KEY = 'lumina_nemo_conversation_threads';
const LANGUAGE_STORAGE_KEY = 'lumina_nemo_language_pref';

export const NemotronTutor: React.FC<NemotronTutorProps> = ({
  isOpen,
  onClose,
  initialSubject,
  initialChapterTitle,
  initialLessonTitle,
  initialLearningObjectives,
  initialMasteryScore,
}) => {
  const { activeStudent, allStudents, setActiveStudentId, readAloud, isOffline, currentUser } = useApp();

  // Persisted conversation histories isolated per student ID + grade tier + subject
  const [threads, setThreads] = useState<Record<string, AiChatMessage[]>>(() => {
    try {
      const saved = localStorage.getItem(THREADS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Language preference: 'hinglish' (default), 'english', 'hindi'
  const [languagePreference, setLanguagePreference] = useState<'hinglish' | 'english' | 'hindi'>(() => {
    try {
      return (localStorage.getItem(LANGUAGE_STORAGE_KEY) as any) || 'hinglish';
    } catch {
      return 'hinglish';
    }
  });

  const [inputMessage, setInputMessage] = useState('');
  const [selectedSubject, setSelectedSubject] = useState(initialSubject || 'General');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [healthStatus, setHealthStatus] = useState<AiHealthStatus | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [evaluating, setEvaluating] = useState(false);
  const [evalReport, setEvalReport] = useState<any | null>(null);
  const [studentDropdownOpen, setStudentDropdownOpen] = useState(false);

  // Speech-to-Text (STT) state
  const [isListening, setIsListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [sttError, setSttError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const studentMenuRef = useRef<HTMLDivElement>(null);

  // In-flight request tracker to prevent cross-context race conditions
  const inFlightRequestRef = useRef<{ id: string; contextKey: string } | null>(null);

  const subjects = ['General', 'Math', 'Science', 'Reading', 'Coding', 'History'];

  // Stable conversation key: studentId:gradeLevel:subject:language
  const contextKey = `${activeStudent.id}:${activeStudent.gradeLevel}:${selectedSubject.toLowerCase()}:${languagePreference}`;

  const teachingProfile = resolveTeachingProfile(activeStudent.gradeLevel);
  const voicePreset = resolveVoicePreset(activeStudent.gradeLevel);

  // Persist threads whenever updated
  useEffect(() => {
    try {
      localStorage.setItem(THREADS_STORAGE_KEY, JSON.stringify(threads));
    } catch (err) {
      console.warn('Failed to save Nemo conversation threads:', err);
    }
  }, [threads]);

  // Persist language preference
  const handleLanguageChange = (lang: 'hinglish' | 'english' | 'hindi') => {
    sounds.playPop();
    setLanguagePreference(lang);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch (err) {
      console.warn('Failed to save language preference:', err);
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (studentMenuRef.current && !studentMenuRef.current.contains(e.target as Node)) {
        setStudentDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Cleanup speech resources when closed
  const handleCloseTutor = () => {
    speechCoordinator.stopAll();
    speechRecognitionService.abort();
    setIsListening(false);
    setInterimTranscript('');
    onClose();
  };

  // Speech recognition listener setup
  useEffect(() => {
    const unListenTranscript = speechRecognitionService.onTranscript(({ transcript, isFinal }) => {
      if (isFinal) {
        setInputMessage((prev) => (prev ? `${prev.trim()} ${transcript}` : transcript));
        setInterimTranscript('');
      } else {
        setInterimTranscript(transcript);
      }
    });

    const unListenState = speechRecognitionService.onStateChange((state) => {
      setIsListening(state === 'listening');
      if (state === 'idle') {
        setInterimTranscript('');
      }
    });

    const unListenError = speechRecognitionService.onError(({ message }) => {
      setSttError(message);
      setTimeout(() => setSttError(null), 5000);
    });

    return () => {
      unListenTranscript();
      unListenState();
      unListenError();
      speechRecognitionService.abort();
    };
  }, []);

  const toggleVoiceInput = () => {
    sounds.playPop();
    setSttError(null);

    if (isListening) {
      speechRecognitionService.stop();
      if (interimTranscript) {
        setInputMessage((prev) => (prev ? `${prev.trim()} ${interimTranscript}` : interimTranscript));
        setInterimTranscript('');
      }
      return;
    }

    if (!speechRecognitionService.isSupported()) {
      setSttError('Voice recognition is not supported in this browser. You can type your question in the text box!');
      return;
    }

    // Set recognition language based on current preference
    const langCode = languagePreference === 'hindi' ? 'hi-IN' : 'en-IN';
    speechRecognitionService.setLanguage(langCode);

    const started = speechRecognitionService.start();
    if (!started) {
      setSttError('Could not start microphone. Please check browser microphone permissions.');
    }
  };

  const getWelcomeMessage = (
    studentName: string,
    gradeLevel: string,
    subject: string,
    studentId: string,
    langPref: 'hinglish' | 'english' | 'hindi'
  ): AiChatMessage => {
    let content = '';
    const subjectLabel = subject === 'General' ? 'our learning journey' : subject;

    if (langPref === 'hinglish') {
      if (teachingProfile === 'profile-a') {
        content = `Namaste ${studentName}! 🌟 Main hoon Nemo, tumhara friendly AI buddy! Chalo ${subjectLabel} mein fun animals, letters aur counting games explore karte hain! 🦁✨`;
      } else if (teachingProfile === 'profile-b') {
        content = `Hello ${studentName}! 🚀 Main hoon Nemo, tumhara Socratic AI tutor. ${subjectLabel} mein aaj kaun sa exciting challenge step-by-step explore karein? 💡`;
      } else if (teachingProfile === 'profile-c') {
        content = `Welcome, ${studentName}! 🔍 Main hoon Nemo. ${subjectLabel} ke core concepts, formulas aur scientific reasoning ko explore karte hain. Kahan se start karein? 📐`;
      } else if (teachingProfile === 'profile-d') {
        content = `Namaste ${studentName}! 🎓 Main hoon Nemo. ${(activeStudent as any).boardCode || 'CBSE'} Class 10 ${subjectLabel} ke board derivations, numericals aur exam-oriented concepts solve karne ke liye ready ho? ⚡`;
      } else {
        content = `Greetings, ${studentName}. 🎓 Main hoon Nemo. Senior Secondary ${(activeStudent as any).academicStream || 'Academic'} track ke rigorous problems aur conceptual derivations step-by-step master karte hain. ⚡`;
      }
    } else if (langPref === 'hindi') {
      if (teachingProfile === 'profile-a') {
        content = `नमस्ते ${studentName}! 🌟 मैं हूँ नीमो, आपका प्यारा एआई मित्र! आइए ${subjectLabel} में खेल-खेल में मजेदार चीजें सीखें! 🦁`;
      } else if (teachingProfile === 'profile-b') {
        content = `नमस्ते ${studentName}! 🚀 मैं हूँ नीमो। ${subjectLabel} में आज कौन सा विषय चरणबद्ध तरीके से समझें? 💡`;
      } else {
        content = `नमस्कार ${studentName}। 🎓 मैं नीमो हूँ। ${subjectLabel} के मुख्य सिद्धांतों और अवधारणाओं को समझें। ⚡`;
      }
    } else {
      // English
      if (teachingProfile === 'profile-a') {
        content = `Hi ${studentName}! 🌟 I'm Nemo, your friendly AI buddy! What fun animal, letter, or counting game shall we explore in ${subjectLabel} today? 🦁`;
      } else if (teachingProfile === 'profile-b') {
        content = `Hello ${studentName}! 🚀 I'm Nemo, your Socratic AI tutor. What exciting questions or challenges in ${subjectLabel} would you like to explore step-by-step? 💡`;
      } else if (teachingProfile === 'profile-c') {
        content = `Welcome, ${studentName}! 🔍 I'm Nemo, your study mentor. Let's dig into the core ideas, scientific principles, and reasoning behind ${subjectLabel}. Where would you like to start? 📐`;
      } else {
        content = `Greetings, ${studentName}. 🎓 I'm Nemo, your academic AI companion. What rigorous concepts, analytical derivations, or problem sets in ${subjectLabel} can we tackle today? ⚡`;
      }
    }

    const defaultModel =
      healthStatus?.activeDefaultModel ||
      healthStatus?.primaryModel ||
      'nvidia/nemotron-3.5-lightning:free';

    return {
      id: `welcome-${studentId}-${gradeLevel}-${subject.toLowerCase()}-${langPref}`,
      role: 'assistant',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      model: defaultModel,
      isSimulated: !healthStatus?.configured,
    };
  };

  // Active message thread strictly isolated to current student, grade, subject, and language
  const currentMessages =
    threads[contextKey] && threads[contextKey].length > 0
      ? threads[contextKey]
      : [getWelcomeMessage(activeStudent.name, activeStudent.gradeLevel, selectedSubject, activeStudent.id, languagePreference)];

  // Sync initialSubject if changed from parent
  useEffect(() => {
    if (initialSubject && initialSubject !== selectedSubject) {
      setSelectedSubject(initialSubject);
    }
  }, [initialSubject]);

  // Load health & grade/subject-adaptive suggestions on open or when context changes
  useEffect(() => {
    if (isOpen) {
      aiService.checkHealth().then(setHealthStatus);
      aiService.getSuggestions(activeStudent.gradeLevel, selectedSubject).then(setSuggestions);
      setApiKeyInput(aiService.getStoredApiKey());
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen, activeStudent.id, activeStudent.gradeLevel, selectedSubject]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages, loading]);

  if (!isOpen) return null;

  // Determine if current visible thread is waiting for an in-flight response
  const isCurrentContextLoading = loading && inFlightRequestRef.current?.contextKey === contextKey;

  const handleSendMessage = async (textToSend?: string, teachingMode?: 'explain' | 'hint' | 'deep_dive' | 'practice') => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isCurrentContextLoading) return;

    // Snapshot target context parameters at the moment of send
    const targetKey = contextKey;
    const targetStudentId = activeStudent.id;
    const targetStudentName = activeStudent.name;
    const targetGradeLevel = activeStudent.gradeLevel;
    const targetSubject = selectedSubject;
    const targetLang = languagePreference;
    const requestId = `req-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

    inFlightRequestRef.current = { id: requestId, contextKey: targetKey };

    setErrorMessage(null);
    sounds.playPop();

    const userMsg: AiChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const targetExisting =
      threads[targetKey] && threads[targetKey].length > 0
        ? threads[targetKey]
        : [getWelcomeMessage(targetStudentName, targetGradeLevel, targetSubject, targetStudentId, targetLang)];

    const updatedWithUser = [...targetExisting, userMsg];

    setThreads((prev) => ({
      ...prev,
      [targetKey]: updatedWithUser,
    }));
    setInputMessage('');
    setLoading(true);

    try {
      if (isOffline) {
        // Honest offline response - Never imply live Nemotron when disconnected
        const offlineReply: AiChatMessage = {
          id: `offline-${Date.now()}`,
          role: 'assistant',
          content: `[Offline Notice] Network is currently disconnected. Live NVIDIA Nemotron AI calls cannot be reached while offline.\n\nHere is a verified offline study tip for ${targetSubject || 'your lesson'}: Review your previous questions carefully, break problems down step-by-step, and reconnect to the network whenever you want interactive Socratic guidance from Nemo!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          model: 'Local Curriculum Fallback (Offline)',
          isSimulated: true,
        };

        setThreads((prev) => {
          const existing = prev[targetKey] || updatedWithUser;
          return {
            ...prev,
            [targetKey]: [...existing, offlineReply],
          };
        });

        if (contextKey === targetKey) {
          sounds.playStarChime();
        }
        return;
      }

      // Build recent history strictly isolated to the target student/grade/subject thread
      const history = updatedWithUser
        .filter((m) => !m.id.startsWith('welcome'))
        .slice(-6)
        .map((m) => ({ role: m.role, content: m.content }));

      const response = await aiService.sendTutorMessage({
        message: text,
        history,
        gradeLevel: targetGradeLevel,
        subject: targetSubject === 'General' ? undefined : targetSubject,
        studentName: targetStudentName,
        studentId: targetStudentId,
        languagePreference: targetLang,
        boardCode: (activeStudent as any).boardCode || 'CBSE',
        academicStream: (activeStudent as any).academicStream,
        chapterTitle: initialChapterTitle,
        lessonTitle: initialLessonTitle,
        learningObjectives: initialLearningObjectives,
        masteryScore: initialMasteryScore,
        teachingMode,
      });

      const aiMsg: AiChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        model: response.model,
        isSimulated: response.isSimulated,
      };

      // Always append to targetKey, NEVER to currently selected contextKey if user switched!
      setThreads((prev) => {
        const existing = prev[targetKey] || updatedWithUser;
        return {
          ...prev,
          [targetKey]: [...existing, aiMsg],
        };
      });

      if (contextKey === targetKey) {
        sounds.playStarChime();
      }
    } catch (err: any) {
      if (contextKey === targetKey) {
        sounds.playPop();
        setErrorMessage(err.message || 'Could not connect to NVIDIA Nemotron.');
      }
    } finally {
      if (inFlightRequestRef.current?.id === requestId) {
        inFlightRequestRef.current = null;
        setLoading(false);
      }
    }
  };

  const lastUserMessage = [...currentMessages].reverse().find((m) => m.role === 'user');

  const handleRetryLast = () => {
    if (!lastUserMessage || isCurrentContextLoading) return;
    setErrorMessage(null);
    setThreads((prev) => ({
      ...prev,
      [contextKey]: (prev[contextKey] || []).filter((m) => m.id !== lastUserMessage.id),
    }));
    handleSendMessage(lastUserMessage.content);
  };

  const handleSaveApiKey = () => {
    aiService.saveStoredApiKey(apiKeyInput);
    aiService.checkHealth().then(setHealthStatus);
    setShowSettings(false);
    sounds.playStarChime();
  };

  const handleRunEvaluation = async () => {
    setEvaluating(true);
    setErrorMessage(null);
    sounds.playPop();
    try {
      const data = await aiService.fetchEvaluationReport();
      setEvalReport(data.report);
      sounds.playStarChime();
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to complete evaluation');
    } finally {
      setEvaluating(false);
    }
  };

  const handleClearChat = () => {
    sounds.playPop();
    speechCoordinator.stopAll();
    const freshWelcome = getWelcomeMessage(
      activeStudent.name,
      activeStudent.gradeLevel,
      selectedSubject,
      activeStudent.id,
      languagePreference
    );
    setThreads((prev) => ({
      ...prev,
      [contextKey]: [freshWelcome],
    }));
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Profile-specific styling and descriptors
  const profileDetails: Record<TeachingProfileId, { label: string; badgeClass: string; icon: string }> = {
    'profile-a': {
      label: 'Profile A: Little Learner (K–2)',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
      icon: '🧸',
    },
    'profile-b': {
      label: 'Profile B: Curious Explorer (3–5)',
      badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
      icon: '🌱',
    },
    'profile-c': {
      label: 'Profile C: Focused Scholar (6–8)',
      badgeClass: 'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
      icon: '📐',
    },
    'profile-d': {
      label: 'Profile D: Board Exam Prep (9–10)',
      badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-300 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
      icon: '🎯',
    },
    'profile-e': {
      label: 'Profile E: Advanced Collegiate (11–12)',
      badgeClass: 'bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800',
      icon: '⚡',
    },
  };

  const currentProfile = profileDetails[teachingProfile] || profileDetails['profile-c'];

  const activeModelDisplay =
    healthStatus?.activeDefaultModel ||
    healthStatus?.primaryModel ||
    'nvidia/nemotron-3.5-lightning:free';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div className="w-full max-w-3xl h-[90vh] max-h-[820px] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* HEADER */}
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-indigo-500 flex items-center justify-center text-2xl shadow-md">
                🦉
              </div>
              <span
                className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center text-[8px] font-bold"
                title="Powered by NVIDIA Nemotron via OpenRouter"
              >
                ⚡
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold tracking-tight font-fun flex items-center gap-1.5">
                  <span>Nemo</span>
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full border font-mono font-bold flex items-center gap-1.5 ${
                      isOffline
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                        : healthStatus?.configured
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isOffline
                          ? 'bg-rose-400'
                          : healthStatus?.configured
                          ? 'bg-emerald-400 animate-pulse'
                          : 'bg-amber-400'
                      }`}
                    />
                    <Cpu className="w-3 h-3 text-emerald-400" />
                    {isOffline
                      ? 'Offline Mode'
                      : healthStatus?.configured
                      ? 'Live Nemotron 3.5'
                      : 'Demo Mode (Simulated)'}
                  </span>
                </h3>
              </div>

              {/* Student Identity & Educational Profile Badge */}
              <div className="flex items-center gap-2 text-xs text-slate-300 mt-1" ref={studentMenuRef}>
                {currentUser && currentUser.role === 'student' ? (
                  <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-slate-800/90 text-slate-200 border border-slate-700 text-[11px] font-bold select-none">
                    <span>{activeStudent.avatar}</span>
                    <span>{activeStudent.name}</span>
                    <span className="text-slate-400 font-normal">· {activeStudent.className || activeStudent.gradeLevel}</span>
                  </div>
                ) : (
                  <div className="relative">
                    <button
                      onClick={() => setStudentDropdownOpen(!studentDropdownOpen)}
                      className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-bold transition cursor-pointer"
                      title="Change Student"
                    >
                      <span>{activeStudent.avatar}</span>
                      <span>{activeStudent.name}</span>
                      <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${studentDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {studentDropdownOpen && (
                      <div className="absolute left-0 mt-1 w-64 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 py-1.5 z-50 animate-fadeIn text-slate-800 dark:text-slate-100">
                        <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Class Learners
                        </div>
                        {allStudents.map((st) => {
                          const isCurrent = st.id === activeStudent.id;
                          return (
                            <button
                              key={st.id}
                              onClick={() => {
                                sounds.playPop();
                                speechCoordinator.stopAll();
                                setActiveStudentId(st.id);
                                setStudentDropdownOpen(false);
                              }}
                              className={`w-full flex items-center justify-between px-3 py-2 text-left transition ${
                                isCurrent
                                  ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 font-bold'
                                  : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <span className="text-lg">{st.avatar}</span>
                                <div>
                                  <div className="text-xs font-bold leading-tight">{st.name}</div>
                                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                                    {st.className || st.gradeLevel.replace('-', ' ')}
                                  </div>
                                </div>
                              </div>
                              {isCurrent && <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                <span>·</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${currentProfile.badgeClass}`}>
                  {currentProfile.icon} {currentProfile.label}
                </span>

                {(activeStudent as any).boardCode && (
                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-950/80 text-indigo-300 border border-indigo-700/50">
                    {(activeStudent as any).boardCode}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSettings(!showSettings)}
              title="Configure OpenRouter Models & Benchmarks"
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
            >
              <Key className="w-4 h-4" />
            </button>
            <button
              onClick={handleClearChat}
              title="Clear Current Conversation"
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={handleCloseTutor}
              title="Close Tutor"
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-rose-900/60 text-slate-300 hover:text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Honest Offline Warning Banner */}
        {isOffline && (
          <div className="bg-rose-600/90 text-white text-xs font-semibold py-1.5 px-5 flex items-center justify-between shadow-sm shrink-0">
            <span>Offline Mode: Live NVIDIA Nemotron AI calls cannot be reached while disconnected. Verified curriculum fallback tips will be provided.</span>
          </div>
        )}

        {/* SETTINGS DRAWER (OPENROUTER CONFIG & EVALUATION) */}
        {showSettings && (
          <div className="p-4 bg-slate-50 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 space-y-3.5 animate-fadeIn text-xs max-h-96 overflow-y-auto shrink-0">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-emerald-500" />
                OpenRouter Model Configuration
              </span>
              <span className="text-[10px] text-slate-500">
                Primary: <strong>{activeModelDisplay}</strong>
              </span>
            </div>

            {/* Server-Managed Security Disclosure */}
            <div className="p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-[11px] text-emerald-900 dark:text-emerald-200 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Server-Managed Credentials
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 font-bold text-[10px]">
                  Protected
                </span>
              </div>
              <p className="text-[11px] text-emerald-700 dark:text-emerald-300/90 leading-relaxed">
                NVIDIA Nemotron credentials are configured securely on the backend server. Insecure browser-side key entry and local storage have been removed for student safety and data isolation.
              </p>
            </div>

            {/* Voice & Microphone Privacy Notice */}
            <div className="p-3 rounded-2xl bg-slate-100/80 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-[11px] text-slate-700 dark:text-slate-300 space-y-1">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1">
                <Mic className="w-3.5 h-3.5 text-indigo-500" />
                Microphone Privacy Notice
              </span>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {getSpeechRecognitionPrivacyNotice().notice}
              </p>
            </div>

            {/* Benchmark Evaluation Suite Button */}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[11px] text-slate-700 dark:text-slate-300">
                  🧪 Comparative Model Benchmark
                </span>
                <button
                  onClick={handleRunEvaluation}
                  disabled={evaluating}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] transition cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{evaluating ? 'Running 12 Synthetic Tests...' : 'Run Benchmark Evaluation (12 Tests)'}</span>
                </button>
              </div>

              {evalReport && (
                <div className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2 animate-fadeIn">
                  <div className="font-bold text-[11px] text-slate-800 dark:text-slate-200">
                    Measured Results:
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                      <div className="font-bold text-emerald-800 dark:text-emerald-300 truncate">
                        ⚡ {evalReport.models?.primary?.identifier || 'Nemotron 3.5 Lightning'}
                      </div>
                      <div>Avg Latency: <strong>{evalReport.models?.primary?.avgLatencyMs}ms</strong></div>
                      <div>Success: <strong>{evalReport.models?.primary?.liveSuccessRate}%</strong></div>
                      <div>Score: <strong>{evalReport.models?.primary?.avgScore}/100</strong></div>
                    </div>

                    <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800">
                      <div className="font-bold text-indigo-800 dark:text-indigo-300 truncate">
                        🧠 {evalReport.models?.secondary?.identifier || 'Nemotron 3 Ultra'}
                      </div>
                      <div>Avg Latency: <strong>{evalReport.models?.secondary?.avgLatencyMs}ms</strong></div>
                      <div>Success: <strong>{evalReport.models?.secondary?.liveSuccessRate}%</strong></div>
                      <div>Score: <strong>{evalReport.models?.secondary?.avgScore}/100</strong></div>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-500 italic">
                    Recommendation: {evalReport.recommendation}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ACTIVE LESSON CONTEXT BANNER */}
        {(initialLessonTitle || initialChapterTitle) && (
          <div className="px-5 py-2 bg-indigo-50/90 dark:bg-indigo-950/40 border-b border-indigo-100 dark:border-indigo-900/60 flex items-center justify-between text-xs shrink-0">
            <div className="flex items-center gap-2 truncate text-indigo-900 dark:text-indigo-200">
              <BookOpen className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              <span className="font-bold">Active Lesson:</span>
              <span className="truncate font-semibold text-slate-700 dark:text-slate-300">
                {initialLessonTitle || initialChapterTitle}
              </span>
            </div>
            {initialMasteryScore !== undefined && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-200 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 shrink-0">
                Mastery: {initialMasteryScore}%
              </span>
            )}
          </div>
        )}

        {/* SUBJECT & LANGUAGE SELECTOR BAR */}
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0">
              Subject:
            </span>
            {subjects.map((sub) => (
              <button
                key={sub}
                onClick={() => {
                  sounds.playPop();
                  setSelectedSubject(sub);
                }}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 ${
                  selectedSubject === sub
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/60 dark:border-slate-700'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          {/* LANGUAGE POLICY SELECTOR */}
          <div className="flex items-center gap-1 shrink-0 bg-slate-200/70 dark:bg-slate-700/60 p-0.5 rounded-xl">
            <button
              onClick={() => handleLanguageChange('hinglish')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer flex items-center gap-1 ${
                languagePreference === 'hinglish'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Natural Hindi in Latin script with preserved English technical terms"
            >
              <span>🇮🇳</span>
              <span>Hinglish</span>
            </button>
            <button
              onClick={() => handleLanguageChange('english')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer flex items-center gap-1 ${
                languagePreference === 'english'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Standard curriculum English"
            >
              <span>🇬🇧</span>
              <span>English</span>
            </button>
            <button
              onClick={() => handleLanguageChange('hindi')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer flex items-center gap-1 ${
                languagePreference === 'hindi'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Devanagari Hindi"
            >
              <span>🇮🇳</span>
              <span>हिन्दी</span>
            </button>
          </div>
        </div>

        {/* CHAT MESSAGES THREAD */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {currentMessages.map((msg) => {
            const isNemo = msg.role === 'assistant';

            return (
              <div
                key={msg.id}
                className={`flex gap-3 items-start animate-fadeIn ${
                  isNemo ? 'justify-start' : 'justify-end'
                }`}
              >
                {isNemo && (
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-indigo-500 flex items-center justify-center text-lg shrink-0 shadow-xs">
                    🦉
                  </div>
                )}

                <div
                  className={`max-w-[88%] sm:max-w-[82%] rounded-2xl p-4 shadow-xs text-xs sm:text-sm leading-relaxed ${
                    isNemo
                      ? 'bg-slate-100 dark:bg-slate-800/90 text-slate-900 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700'
                      : 'bg-indigo-600 text-white rounded-br-xs'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.content}</div>

                  {/* NATURAL EXPRESSIVE AUDIO PLAYER (Zero overlap, technical pronunciation) */}
                  {isNemo && (
                    <div className="mt-3 pt-2 border-t border-slate-200/70 dark:border-slate-700/60">
                      <ExpressiveAudioPlayer
                        text={msg.content}
                        preset={voicePreset}
                        subject={selectedSubject}
                        language={languagePreference}
                        profile={teachingProfile}
                        compact={teachingProfile === 'profile-d' || teachingProfile === 'profile-e'}
                        label={teachingProfile === 'profile-a' ? 'Listen with Nemo 🦉' : 'Play Narration'}
                      />
                    </div>
                  )}

                  <div
                    className={`mt-2 pt-2 flex items-center justify-between text-[10px] border-t gap-2 ${
                      isNemo
                        ? 'border-slate-200/60 dark:border-slate-700/60 text-slate-400'
                        : 'border-indigo-500/50 text-indigo-200'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-mono">
                      <span>{msg.timestamp}</span>
                      {isNemo && (
                        <>
                          <span>·</span>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[9px] font-sans font-bold border ${
                              msg.isSimulated
                                ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30'
                                : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                            }`}
                          >
                            {msg.isSimulated ? 'Demo Response' : '● Live NVIDIA'}
                          </span>
                          {msg.model && (
                            <span className="truncate max-w-[130px] sm:max-w-xs opacity-75">{msg.model}</span>
                          )}
                        </>
                      )}
                    </div>

                    {isNemo && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => copyToClipboard(msg.content, msg.id)}
                          title="Copy text"
                          className="hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer flex items-center gap-0.5"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span className="hidden sm:inline">Copy</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {!isNemo && (
                  <div className="w-9 h-9 rounded-2xl bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center text-lg shrink-0 select-none">
                    {activeStudent.avatar}
                  </div>
                )}
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isCurrentContextLoading && (
            <div className="flex gap-3 items-start animate-fadeIn">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-indigo-500 flex items-center justify-center text-lg shrink-0 animate-pulse">
                🦉
              </div>
              <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs flex items-center gap-2">
                <span className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                </span>
                <span>Nemo is reasoning for {activeStudent.name} ({currentProfile.label})...</span>
              </div>
            </div>
          )}

          {/* Error Banner */}
          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs flex items-start justify-between gap-3 animate-fadeIn">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">Notice</span>
                  <span>{errorMessage}</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {lastUserMessage && (
                  <button
                    onClick={handleRetryLast}
                    disabled={isCurrentContextLoading}
                    className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] transition cursor-pointer flex items-center gap-1 disabled:opacity-50"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Retry
                  </button>
                )}
                <button
                  onClick={() => setErrorMessage(null)}
                  className="p-1 rounded-lg hover:bg-rose-100 dark:hover:bg-rose-900/50 text-rose-500 transition cursor-pointer"
                  title="Dismiss"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* SOCRATIC TEACHING ACTION CHIPS */}
        <div className="px-4 py-1.5 bg-slate-100/70 dark:bg-slate-800/60 border-t border-slate-200/60 dark:border-slate-800 flex items-center gap-2 overflow-x-auto shrink-0">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0">
            Guide Me:
          </span>
          <button
            type="button"
            onClick={() => handleSendMessage('Can you give me a progressive hint to help me think through this?', 'hint')}
            disabled={isCurrentContextLoading}
            className="px-2.5 py-1 rounded-xl text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:hover:bg-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800 transition cursor-pointer shrink-0 flex items-center gap-1 disabled:opacity-50"
          >
            <Lightbulb className="w-3 h-3 text-amber-500" />
            <span>💡 Give me a hint</span>
          </button>
          <button
            type="button"
            onClick={() => handleSendMessage('Please explain this in simple words with an everyday example.', 'explain')}
            disabled={isCurrentContextLoading}
            className="px-2.5 py-1 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:hover:bg-emerald-900 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 transition cursor-pointer shrink-0 flex items-center gap-1 disabled:opacity-50"
          >
            <BookOpen className="w-3 h-3 text-emerald-500" />
            <span>📖 Simple explanation</span>
          </button>
          <button
            type="button"
            onClick={() => handleSendMessage('Can you show me a step-by-step worked example?', 'practice')}
            disabled={isCurrentContextLoading}
            className="px-2.5 py-1 rounded-xl text-xs font-bold bg-sky-50 hover:bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:hover:bg-sky-900 dark:text-sky-300 border border-sky-200 dark:border-sky-800 transition cursor-pointer shrink-0 flex items-center gap-1 disabled:opacity-50"
          >
            <Sparkles className="w-3 h-3 text-sky-500" />
            <span>🔍 Worked example</span>
          </button>
          <button
            type="button"
            onClick={() => handleSendMessage('Can you provide a deeper conceptual derivation and explain why this holds true?', 'deep_dive')}
            disabled={isCurrentContextLoading}
            className="px-2.5 py-1 rounded-xl text-xs font-bold bg-purple-50 hover:bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:hover:bg-purple-900 dark:text-purple-300 border border-purple-200 dark:border-purple-800 transition cursor-pointer shrink-0 flex items-center gap-1 disabled:opacity-50"
          >
            <Zap className="w-3 h-3 text-purple-500" />
            <span>⚡ Deeper derivation</span>
          </button>
        </div>

        {/* QUICK SUGGESTIONS CAROUSEL */}
        {suggestions.length > 0 && (
          <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 flex items-center gap-2 overflow-x-auto shrink-0">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              Suggested for {activeStudent.name.split(' ')[0]}:
            </span>
            {suggestions.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(sug)}
                disabled={isCurrentContextLoading}
                className="px-3 py-1 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition cursor-pointer shrink-0 truncate max-w-xs disabled:opacity-50"
              >
                {sug}
              </button>
            ))}
          </div>
        )}

        {/* INPUT FORM WITH VOICE STT AND PRIVACY CONTROLS */}
        <div className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0">
          {/* Live Recording / Speech Recognition Preview */}
          {(isListening || interimTranscript) && (
            <div className="mb-2 p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 space-y-1.5 text-xs animate-fadeIn">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 truncate">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping shrink-0" />
                  <span className="font-bold shrink-0">Listening ({getSpeechRecognitionPrivacyNotice().engine}):</span>
                  <span className="italic truncate">{interimTranscript || 'Speak your question in English or Hinglish...'}</span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      speechRecognitionService.stop();
                      if (interimTranscript) {
                        setInputMessage((prev) => (prev ? `${prev.trim()} ${interimTranscript}` : interimTranscript));
                        setInterimTranscript('');
                      }
                    }}
                    className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold cursor-pointer"
                  >
                    Done
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      speechRecognitionService.abort();
                      setInterimTranscript('');
                    }}
                    className="px-2 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-[11px] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
              <p className="text-[10px] text-indigo-600/80 dark:text-indigo-400/80">
                Voice input is processed by your browser service. LuminaLearn servers never store or record voice audio.
              </p>
            </div>
          )}

          {/* STT Error Notification */}
          {sttError && (
            <div className="mb-2 p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center justify-between animate-fadeIn">
              <div className="flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                <span>{sttError}</span>
              </div>
              <button
                onClick={() => setSttError(null)}
                className="text-amber-600 hover:text-amber-800 dark:hover:text-amber-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            {/* Microphone Button (Optional STT with Text Fallback) */}
            <button
              type="button"
              onClick={toggleVoiceInput}
              disabled={isCurrentContextLoading}
              title={
                isListening
                  ? 'Stop listening'
                  : 'Speak to Nemo using voice input (Web Speech API)'
              }
              className={`p-3 rounded-2xl transition flex items-center justify-center cursor-pointer shrink-0 ${
                isListening
                  ? 'bg-rose-500 text-white animate-pulse shadow-md'
                  : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <input
              ref={inputRef}
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={`Ask Nemo anything about ${selectedSubject} in ${languagePreference === 'hinglish' ? 'Hinglish or English' : languagePreference === 'hindi' ? 'Hindi' : 'English'}...`}
              maxLength={1000}
              disabled={isCurrentContextLoading}
              className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition disabled:opacity-50"
            />

            <button
              type="submit"
              disabled={!inputMessage.trim() || isCurrentContextLoading}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs sm:text-sm transition flex items-center gap-1.5 shadow-md disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Ask</span>
            </button>
          </form>

          <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2 px-1">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-500" />
              <span>Socratic guidance · COPPA Child-Safe · Zero Voice Recording</span>
            </span>
            <span className="font-mono flex items-center gap-1.5">
              <span>Model:</span>
              <strong className="text-emerald-600 dark:text-emerald-400 font-bold">
                {activeModelDisplay}
              </strong>
              <span
                className={`text-[9px] px-1.5 py-0.5 rounded font-sans font-bold border ${
                  healthStatus?.configured
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                    : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30'
                }`}
              >
                {healthStatus?.configured ? '● Live API' : 'Demo Mode (Simulated)'}
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
