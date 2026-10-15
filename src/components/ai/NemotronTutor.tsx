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
} from 'lucide-react';

interface NemotronTutorProps {
  isOpen: boolean;
  onClose: () => void;
  initialSubject?: string;
}

export const NemotronTutor: React.FC<NemotronTutorProps> = ({
  isOpen,
  onClose,
  initialSubject,
}) => {
  const { activeStudent, readAloud } = useApp();

  const [messages, setMessages] = useState<AiChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      content:
        activeStudent.gradeLevel === 'pre-primary'
          ? `Hi ${activeStudent.name}! 🌟 I'm Nemo, your NVIDIA AI buddy! What fun animal, letter, or number shall we explore together? 🦁`
          : `Hello ${activeStudent.name}! 🚀 I'm Nemo, your Socratic AI Tutor powered by NVIDIA Nemotron. What topic or problem can I help you understand today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      model: 'nvidia/nemotron-3.5-lightning:free',
      isSimulated: true,
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [selectedSubject, setSelectedSubject] = useState(initialSubject || 'General Learning');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [healthStatus, setHealthStatus] = useState<AiHealthStatus | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [evaluating, setEvaluating] = useState(false);
  const [evalReport, setEvalReport] = useState<any | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const subjects = ['General', 'Math', 'Science', 'Reading', 'Coding', 'History'];

  // Load health & suggestions on open
  useEffect(() => {
    if (isOpen) {
      aiService.checkHealth().then(setHealthStatus);
      aiService.getSuggestions(activeStudent.gradeLevel).then(setSuggestions);
      setApiKeyInput(aiService.getStoredApiKey());
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen, activeStudent.gradeLevel]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || loading) return;

    setErrorMessage(null);
    sounds.playPop();

    const userMsg: AiChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setLoading(true);

    try {
      // Build recent history for context
      const history = messages
        .filter((m) => m.id !== 'welcome')
        .slice(-6)
        .map((m) => ({ role: m.role, content: m.content }));

      const response = await aiService.sendTutorMessage({
        message: text,
        history,
        gradeLevel: activeStudent.gradeLevel,
        subject: selectedSubject === 'General' ? undefined : selectedSubject,
        studentName: activeStudent.name,
      });

      sounds.playStarChime();

      const aiMsg: AiChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        model: response.model,
        isSimulated: response.isSimulated,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      sounds.playPop();
      setErrorMessage(err.message || 'Could not connect to NVIDIA Nemotron.');
    } finally {
      setLoading(false);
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
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'assistant',
        content: `Ready for a fresh start, ${activeStudent.name}! What would you like to explore next?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const gradeBadge = {
    'pre-primary': { label: 'Pre-K & Kindergarten Explorer', color: 'bg-amber-100 text-amber-800 border-amber-300' },
    primary: { label: 'Elementary Thinker', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
    'middle-school': { label: 'Middle School Scholar', color: 'bg-sky-100 text-sky-800 border-sky-300' },
    'high-school': { label: 'High School AP / College Prep', color: 'bg-indigo-100 text-indigo-800 border-indigo-300' },
  }[activeStudent.gradeLevel];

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
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono font-bold flex items-center gap-1">
                    <Cpu className="w-3 h-3 text-emerald-400" />
                    Nemotron 3.5 Lightning (Free)
                  </span>
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 mt-0.5">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${gradeBadge?.color}`}>
                  {gradeBadge?.label}
                </span>
                <span>·</span>
                <span className="text-slate-400 text-[11px]">{activeStudent.name}</span>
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
              title="Clear Conversation"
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
              <span
                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                  healthStatus?.configured
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                }`}
              >
                {healthStatus?.configured ? '● Live OpenRouter Active' : '○ Interactive Socratic Demo'}
              </span>
            </div>

            {/* Model Architecture Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-emerald-300/80 dark:border-emerald-700/80">
                <div className="font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <span>⚡ Primary Model (Active Default)</span>
                </div>
                <div className="font-mono text-[10px] text-slate-600 dark:text-slate-300 mt-0.5">
                  {healthStatus?.primaryModel || 'nvidia/nemotron-3.5-lightning:free'}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">Student Tutoring & Quiz Generation</div>
              </div>

              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <div className="font-extrabold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                  <span>🧠 Secondary Model (Configured)</span>
                </div>
                <div className="font-mono text-[10px] text-slate-600 dark:text-slate-300 mt-0.5">
                  {healthStatus?.secondaryModel || 'nvidia/nemotron-3-ultra:free'}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">Complex Reasoning & Lesson Planning (Auto-switch Inactive)</div>
              </div>
            </div>

            <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
              To connect live, enter your free OpenRouter API key from{' '}
              <a
                href="https://openrouter.ai/keys"
                target="_blank"
                rel="noreferrer"
                className="text-indigo-600 dark:text-indigo-400 underline font-semibold"
              >
                openrouter.ai/keys
              </a>{' '}
              or define <code className="bg-slate-200 dark:bg-slate-700 px-1 py-0.5 rounded font-mono">OPENROUTER_API_KEY</code> in <code className="font-mono">.env</code>. All credentials remain 100% server-side.
            </p>

            <div className="flex items-center gap-2">
              <input
                type="password"
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
                placeholder="sk-or-v1-..."
                className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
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
                  <span>{evaluating ? 'Running 5 Synthetic Tests...' : 'Run Benchmark Evaluation'}</span>
                </button>
              </div>

              {/* Benchmark Results Display */}
              {evalReport && (
                <div className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2 animate-fadeIn">
                  <div className="font-bold text-[11px] text-slate-800 dark:text-slate-200">
                    Measured Results ({evalReport.provider}):
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                      <div className="font-bold text-emerald-800 dark:text-emerald-300 truncate">
                        ⚡ {evalReport.primaryModel.identifier}
                      </div>
                      <div>Avg Latency: <strong>{evalReport.primaryModel.avgLatencyMs}ms</strong></div>
                      <div>Success: <strong>{evalReport.primaryModel.successRate}%</strong></div>
                      <div>Score: <strong>{evalReport.primaryModel.avgScore}/100</strong></div>
                    </div>

                    <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800">
                      <div className="font-bold text-indigo-800 dark:text-indigo-300 truncate">
                        🧠 {evalReport.secondaryModel.identifier}
                      </div>
                      <div>Avg Latency: <strong>{evalReport.secondaryModel.avgLatencyMs}ms</strong></div>
                      <div>Success: <strong>{evalReport.secondaryModel.successRate}%</strong></div>
                      <div>Score: <strong>{evalReport.secondaryModel.avgScore}/100</strong></div>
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
          {messages.map((msg) => {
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
                      {isNemo && msg.model && (
                        <>
                          <span>·</span>
                          <span className="truncate max-w-[150px] sm:max-w-xs">{msg.model}</span>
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

          {/* Typing Indicator */}
          {loading && (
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
                <span>Nemo is thinking with NVIDIA Nemotron...</span>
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
              Try asking:
            </span>
            {suggestions.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(sug)}
                className="px-3 py-1 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition cursor-pointer shrink-0 truncate max-w-xs"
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
              placeholder={`Ask Nemo anything about ${selectedSubject}...`}
              maxLength={1000}
              disabled={loading}
              className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition disabled:opacity-50"
            />

            <button
              type="submit"
              disabled={!inputMessage.trim() || loading}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs sm:text-sm transition flex items-center gap-1.5 shadow-md disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Ask</span>
            </button>
          </form>

          <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2 px-1">
            <span>Socratic guidance · Kid Safe & Privacy First</span>
            <span className="font-mono">
              Model: <strong className="text-emerald-600 dark:text-emerald-400">Nemotron-70B</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
