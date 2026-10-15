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
} from 'lucide-react';

interface NemotronTutorProps {
  isOpen: boolean;
  onClose: () => void;
  initialSubject?: string;
}

const THREADS_STORAGE_KEY = 'lumina_nemo_conversation_threads';

export const NemotronTutor: React.FC<NemotronTutorProps> = ({
  isOpen,
  onClose,
  initialSubject,
}) => {
  const { activeStudent, allStudents, setActiveStudentId, readAloud } = useApp();

  // Persisted conversation histories isolated per student ID + grade tier + subject
  const [threads, setThreads] = useState<Record<string, AiChatMessage[]>>(() => {
    try {
      const saved = localStorage.getItem(THREADS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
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

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const studentMenuRef = useRef<HTMLDivElement>(null);

  // In-flight request tracker to prevent cross-context race conditions
  const inFlightRequestRef = useRef<{ id: string; contextKey: string } | null>(null);

  const subjects = ['General', 'Math', 'Science', 'Reading', 'Coding', 'History'];

  // Stable conversation key: studentId:gradeLevel:subject
  const contextKey = `${activeStudent.id}:${activeStudent.gradeLevel}:${selectedSubject.toLowerCase()}`;

  // Persist threads whenever updated
  useEffect(() => {
    try {
      localStorage.setItem(THREADS_STORAGE_KEY, JSON.stringify(threads));
    } catch (err) {
      console.warn('Failed to save Nemo conversation threads:', err);
    }
  }, [threads]);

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

  const getWelcomeMessage = (
    studentName: string,
    gradeLevel: string,
    subject: string,
    studentId: string
  ): AiChatMessage => {
    let content = '';
    const subjectLabel = subject === 'General' ? 'our learning journey' : subject;
    if (gradeLevel === 'pre-primary' || gradeLevel === 'kindergarten') {
      content = `Hi ${studentName}! 🌟 I'm Nemo, your friendly AI buddy! What fun animal, letter, or counting game shall we explore in ${subjectLabel} today? 🦁`;
    } else if (gradeLevel === 'primary') {
      content = `Hello ${studentName}! 🚀 I'm Nemo, your Socratic AI tutor. What exciting questions or challenges in ${subjectLabel} would you like to explore step-by-step? 💡`;
    } else if (gradeLevel === 'middle-school') {
      content = `Welcome, ${studentName}! 🔍 I'm Nemo, your study mentor. Let's dig into the core ideas, scientific principles, and reasoning behind ${subjectLabel}. Where would you like to start? 📐`;
    } else {
      content = `Greetings, ${studentName}. 🎓 I'm Nemo, your academic AI companion. What rigorous concepts, analytical derivations, or problem sets in ${subjectLabel} can we tackle today? ⚡`;
    }

    const defaultModel =
      healthStatus?.activeDefaultModel ||
      healthStatus?.primaryModel ||
      'nvidia/nemotron-3.5-lightning:free';

    return {
      id: `welcome-${studentId}-${gradeLevel}-${subject.toLowerCase()}`,
      role: 'assistant',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      model: defaultModel,
      isSimulated: !healthStatus?.configured,
    };
  };

  // Active message thread strictly isolated to current student, grade, and subject
  const currentMessages =
    threads[contextKey] && threads[contextKey].length > 0
      ? threads[contextKey]
      : [getWelcomeMessage(activeStudent.name, activeStudent.gradeLevel, selectedSubject, activeStudent.id)];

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

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isCurrentContextLoading) return;

    // Snapshot target context parameters at the moment of send
    const targetKey = contextKey;
    const targetStudentId = activeStudent.id;
    const targetStudentName = activeStudent.name;
    const targetGradeLevel = activeStudent.gradeLevel;
    const targetSubject = selectedSubject;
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
        : [getWelcomeMessage(targetStudentName, targetGradeLevel, targetSubject, targetStudentId)];

    const updatedWithUser = [...targetExisting, userMsg];

    setThreads((prev) => ({
      ...prev,
      [targetKey]: updatedWithUser,
    }));
    setInputMessage('');
    setLoading(true);

    try {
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
      });

      const aiMsg: AiChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        model: response.model,
        isSimulated: response.isSimulated,
      };

      // CRITICAL: Always append to targetKey, NEVER to currently selected contextKey if user switched!
      setThreads((prev) => {
        const existing = prev[targetKey] || updatedWithUser;
        return {
          ...prev,
          [targetKey]: [...existing, aiMsg],
        };
      });

      // Only play celebration sound if user is still viewing this context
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
    const freshWelcome = getWelcomeMessage(
      activeStudent.name,
      activeStudent.gradeLevel,
      selectedSubject,
      activeStudent.id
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

  const gradeBadge = {
    'pre-primary': {
      label: 'Pre-K & Kindergarten Explorer',
      color: 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
    },
    primary: {
      label: 'Elementary Thinker (Grades 1-5)',
      color: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    },
    'middle-school': {
      label: 'Middle School Scholar (Grades 6-8)',
      color: 'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
    },
    'high-school': {
      label: 'High School AP / College Prep (Grades 9-12)',
      color: 'bg-indigo-100 text-indigo-800 border-indigo-300 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
    },
  }[activeStudent.gradeLevel] || {
    label: 'Learner Explorer',
    color: 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
  };

  const activeModelDisplay =
    healthStatus?.activeDefaultModel ||
    healthStatus?.primaryModel ||
    'nvidia/nemotron-3.5-lightning:free';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div className="w-full max-w-3xl h-[88vh] max-h-[780px] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* HEADER */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white flex items-center justify-between shrink-0">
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
                      healthStatus?.configured
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        healthStatus?.configured ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                      }`}
                    />
                    <Cpu className="w-3 h-3 text-emerald-400" />
                    {healthStatus?.configured
                      ? `Live OpenRouter · Nemotron 3.5 Lightning`
                      : 'Demo Mode (Simulated)'}
                  </span>
                </h3>
              </div>

              {/* Student Cohort & School Level Switcher */}
              <div className="flex items-center gap-2 text-xs text-slate-300 mt-1" ref={studentMenuRef}>
                <div className="relative">
                  <button
                    onClick={() => setStudentDropdownOpen(!studentDropdownOpen)}
                    className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-bold transition cursor-pointer"
                    title="Change Student or School Level"
                  >
                    <span>{activeStudent.avatar}</span>
                    <span>{activeStudent.name}</span>
                    <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${studentDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {studentDropdownOpen && (
                    <div className="absolute left-0 mt-1 w-64 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 py-1.5 z-50 animate-fadeIn text-slate-800 dark:text-slate-100">
                      <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Switch Learner & School Level
                      </div>
                      {allStudents.map((st) => {
                        const isCurrent = st.id === activeStudent.id;
                        return (
                          <button
                            key={st.id}
                            onClick={() => {
                              sounds.playPop();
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

                <span>·</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${gradeBadge.color}`}>
                  {gradeBadge.label}
                </span>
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
              title="Clear Current Conversation (Starts Fresh Thread for this Subject & School Level)"
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              title="Close Tutor"
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-rose-900/60 text-slate-300 hover:text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* SETTINGS DRAWER (OPENROUTER CONFIG & EVALUATION) */}
        {showSettings && (
          <div className="p-4 bg-slate-50 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 space-y-3.5 animate-fadeIn text-xs max-h-96 overflow-y-auto">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-emerald-500" />
                OpenRouter Model Configuration
              </span>
              <span className="text-[10px] text-slate-500">
                Primary: <strong>{activeModelDisplay}</strong>
              </span>
            </div>

            <p className="text-[11px] text-slate-600 dark:text-slate-300">
              Backend reads <code>OPENROUTER_API_KEY</code> from <code>.env</code>. You can also specify an optional key below for this browser session.
            </p>

            <div className="flex gap-2">
              <input
                type="password"
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
                placeholder="sk-or-v1-..."
                className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-xs focus:ring-2 focus:ring-emerald-500 outline-none text-slate-900 dark:text-white"
              />
              <button
                onClick={handleSaveApiKey}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition cursor-pointer shrink-0"
              >
                Save Key
              </button>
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

              {/* Benchmark Results Display */}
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

        {/* SUBJECT FILTER BAR */}
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 overflow-x-auto shrink-0">
          <div className="flex items-center gap-1.5">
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

          <div className="flex items-center gap-1 text-[11px] text-slate-400 shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span className="hidden sm:inline">COPPA & Kid Safe</span>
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
                  className={`max-w-[85%] sm:max-w-[78%] rounded-2xl p-4 shadow-xs text-xs sm:text-sm leading-relaxed ${
                    isNemo
                      ? 'bg-slate-100 dark:bg-slate-800/90 text-slate-900 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700'
                      : 'bg-indigo-600 text-white rounded-br-xs'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.content}</div>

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
                            <span className="truncate max-w-[150px] sm:max-w-xs opacity-75">{msg.model}</span>
                          )}
                        </>
                      )}
                    </div>

                    {isNemo && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => readAloud(msg.content)}
                          title="Read Explanation Aloud"
                          className="hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer flex items-center gap-0.5"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Listen</span>
                        </button>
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

          {/* Typing Indicator: only show if the current view's thread is in flight */}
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
                <span>Nemo is reasoning for {activeStudent.name} ({gradeBadge.label})...</span>
              </div>
            </div>
          )}

          {/* Error Banner */}
          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs flex items-start gap-2 animate-fadeIn">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block">Notice</span>
                <span>{errorMessage}</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* QUICK SUGGESTIONS CAROUSEL */}
        {suggestions.length > 0 && (
          <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 flex items-center gap-2 overflow-x-auto shrink-0">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              Suggested for {activeStudent.name.split(' ')[0]} ({selectedSubject}):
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

        {/* INPUT FORM */}
        <div className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={`Ask Nemo anything about ${selectedSubject} for ${activeStudent.name}...`}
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
            <span>Socratic guidance · Kid Safe & Privacy First</span>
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
