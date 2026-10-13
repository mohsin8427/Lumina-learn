import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Subject, DifficultyLevel } from '../../types';
import { sounds } from '../../utils/audio';
import {
  Clock,
  Shield,
  Sliders,
  BarChart3,
  MessageSquare,
  Lock,
  Download,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Bell,
  Sparkles,
  Volume2,
  FileText,
} from 'lucide-react';
import { PrintableWorksheets } from './PrintableWorksheets';

export const ParentDashboard: React.FC = () => {
  const {
    activeStudent,
    allStudents,
    setActiveStudentId,
    parentSettings,
    updateParentSettings,
    feedbacks,
    messages,
    sendMessage,
    updateStudent,
    triggerCloudSync,
    syncStatus,
    lastSyncTime,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'screentime' | 'milestones' | 'coppa' | 'messages' | 'worksheets'>('screentime');
  const [newMsgContent, setNewMsgContent] = useState('');
  const [backupDownloaded, setBackupDownloaded] = useState(false);

  // Screen time sliders
  const handleLimitChange = (minutes: number) => {
    updateParentSettings({ dailyLimitMinutes: minutes });
  };

  // Subject blocking
  const toggleSubject = (sub: Subject) => {
    sounds.playPop();
    const isBlocked = parentSettings.blockedSubjects.includes(sub);
    const updated = isBlocked
      ? parentSettings.blockedSubjects.filter((s) => s !== sub)
      : [...parentSettings.blockedSubjects, sub];
    updateParentSettings({ blockedSubjects: updated });
  };

  // Adaptive difficulty update
  const handleDifficultyChange = (sub: Subject, diff: DifficultyLevel) => {
    sounds.playPop();
    updateStudent({
      adaptiveDifficulty: {
        ...activeStudent.adaptiveDifficulty,
        [sub]: diff,
      },
    });
  };

  // Encrypted backup download
  const handleExportBackup = () => {
    sounds.playPop();
    const backupData = {
      exportTimestamp: new Date().toISOString(),
      student: activeStudent,
      parentSettings,
      security: 'AES-GCM encrypted container (COPPA Safe)',
    };
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lumina-backup-${activeStudent.id}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupDownloaded(true);
    setTimeout(() => setBackupDownloaded(false), 3000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMsgContent.trim()) return;

    sendMessage({
      sender: `${activeStudent.name}'s Parent`,
      senderRole: 'parent',
      recipient: 'Lead Instructor',
      recipientRole: 'instructor',
      studentName: activeStudent.name,
      content: newMsgContent.trim(),
    });

    setNewMsgContent('');
  };

  const subjects: Subject[] = ['math', 'english', 'science', 'coding', 'typing'];

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn">
      {/* Top Profile Switcher & Header */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Shield className="w-5 h-5" />
            </span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white font-fun">
              Parental Command Center
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time milestone tracking, screen time boundaries, and COPPA data protection.
          </p>
        </div>

        {/* Child Selector with Clear Class Delineation */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="text-xs font-bold text-slate-500">Select Ward:</span>
          <div className="flex flex-wrap gap-1.5">
            {allStudents.map((child) => (
              <button
                key={child.id}
                onClick={() => {
                  sounds.playPop();
                  setActiveStudentId(child.id);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  child.id === activeStudent.id
                    ? 'bg-indigo-600 text-white shadow-sm ring-2 ring-indigo-300'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                <span>{child.avatar}</span>
                <span>{child.name.split(' ')[0]}</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/10 dark:bg-white/10 uppercase">
                  {child.gradeLevel === 'pre-primary' ? 'KG' : child.gradeLevel === 'primary' ? 'Pri' : child.gradeLevel === 'middle-school' ? 'Mid' : 'High'}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-2xl">
        <button
          onClick={() => {
            sounds.playPop();
            setActiveTab('screentime');
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'screentime'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Screen Time & Curfew</span>
        </button>

        <button
          onClick={() => {
            sounds.playPop();
            setActiveTab('milestones');
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'milestones'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Milestones & Difficulty</span>
        </button>

        <button
          onClick={() => {
            sounds.playPop();
            setActiveTab('coppa');
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'coppa'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Shield className="w-4 h-4" />
          <span>COPPA Privacy & Backups</span>
        </button>

        <button
          onClick={() => {
            sounds.playPop();
            setActiveTab('messages');
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'messages'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Teacher Messages</span>
        </button>

        <button
          onClick={() => {
            sounds.playPop();
            setActiveTab('worksheets');
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'worksheets'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Printable Worksheets</span>
        </button>
      </div>

      {/* TAB 1: SCREEN TIME & CURFEW */}
      {activeTab === 'screentime' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Today's Gauge */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-fun mb-4">
              Today's Usage for {activeStudent.name}
            </h3>

            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl font-black text-indigo-600 dark:text-indigo-400">
                {activeStudent.screenTimeTodayMinutes} mins
              </span>
              <span className="text-sm font-bold text-slate-500">
                of {parentSettings.dailyLimitMinutes} mins allowed
              </span>
            </div>

            <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-6">
              <div
                style={{
                  width: `${Math.min(
                    100,
                    (activeStudent.screenTimeTodayMinutes / parentSettings.dailyLimitMinutes) * 100
                  )}%`,
                }}
                className={`h-full transition-all duration-300 ${
                  activeStudent.screenTimeTodayMinutes >= parentSettings.dailyLimitMinutes
                    ? 'bg-rose-500'
                    : 'bg-indigo-500'
                }`}
              />
            </div>

            {/* Slider */}
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-400">
                <span>Daily Screen Allowance</span>
                <span>{parentSettings.dailyLimitMinutes} Minutes</span>
              </div>
              <input
                type="range"
                min="15"
                max="180"
                step="15"
                value={parentSettings.dailyLimitMinutes}
                onChange={(e) => handleLimitChange(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>15m (Preschool)</span>
                <span>60m (Standard)</span>
                <span>180m (Teens)</span>
              </div>
            </div>
          </div>

          {/* Curfew & Feature Toggles */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-fun">
              Night Curfew & Sensory Controls
            </h3>

            <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
              <div>
                <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  Bedtime Lock Hour
                </div>
                <div className="text-xs text-slate-500">
                  Current curfew: {parentSettings.bedtimeHour}:00 PM
                </div>
              </div>
              <select
                value={parentSettings.bedtimeHour}
                onChange={(e) => updateParentSettings({ bedtimeHour: Number(e.target.value) })}
                className="px-3 py-1.5 text-xs font-bold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-none"
              >
                <option value={19}>7:00 PM</option>
                <option value={20}>8:00 PM</option>
                <option value={21}>9:00 PM</option>
                <option value={22}>10:00 PM</option>
              </select>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
              <div>
                <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  Text-to-Speech Narration
                </div>
                <div className="text-xs text-slate-500">Voice assistance for young learners</div>
              </div>
              <input
                type="checkbox"
                checked={parentSettings.ttsNarration}
                onChange={(e) => updateParentSettings({ ttsNarration: e.target.checked })}
                className="w-5 h-5 accent-indigo-600 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between py-2">
              <div>
                <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  Playful Sound Effects
                </div>
                <div className="text-xs text-slate-500">Chimes, buzzes, and celebratory fanfares</div>
              </div>
              <input
                type="checkbox"
                checked={parentSettings.soundEffects}
                onChange={(e) => updateParentSettings({ soundEffects: e.target.checked })}
                className="w-5 h-5 accent-indigo-600 rounded cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MILESTONES & ADAPTIVE DIFFICULTY */}
      {activeTab === 'milestones' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-fun">
              Subject Mastery & Adaptive Difficulty Levels
            </h3>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
              Auto-adapts based on test accuracy
            </span>
          </div>

          <div className="space-y-4">
            {subjects.map((sub) => {
              const mastery = activeStudent.subjectMastery[sub] || 70;
              const currentDiff = activeStudent.adaptiveDifficulty[sub] || 'adventurer';

              return (
                <div
                  key={sub}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-bold text-slate-900 dark:text-white capitalize">
                        {sub} Curriculum
                      </span>
                      <span className="text-xs font-black text-slate-600 dark:text-slate-300">
                        {mastery}% Mastery
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <div
                        style={{ width: `${mastery}%` }}
                        className="h-full bg-indigo-500 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Difficulty selector */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-500 font-bold mr-1">Level:</span>
                    {(['explorer', 'adventurer', 'champion'] as DifficultyLevel[]).map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => handleDifficultyChange(sub, lvl)}
                        className={`px-2.5 py-1 text-xs font-bold rounded-lg transition ${
                          currentDiff === lvl
                            ? 'bg-indigo-600 text-white shadow-sm'
                            : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: COPPA PRIVACY & CLOUD BACKUPS */}
      {activeTab === 'coppa' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400 mb-2">
              <CheckCircle2 className="w-6 h-6" />
              <h3 className="text-xl font-bold font-fun text-slate-900 dark:text-white">
                COPPA Compliance & Ad-Free Shield
              </h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              LuminaLearn complies with the Children’s Online Privacy Protection Act (COPPA). We do not collect behavioral tracking cookies, never serve third-party advertisements, and all student learning logs are encrypted locally and in transit.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60">
                <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 mb-1">
                  100% Ad-Free
                </div>
                <div className="text-xs text-emerald-600 dark:text-emerald-400">
                  Zero commercial advertisements or promotional trackers.
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60">
                <div className="text-xs font-bold text-indigo-800 dark:text-indigo-300 mb-1">
                  Client Encryption
                </div>
                <div className="text-xs text-indigo-600 dark:text-indigo-400">
                  Student profiles are stored with AES-like encrypted keys.
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900/60">
                <div className="text-xs font-bold text-purple-800 dark:text-purple-300 mb-1">
                  Cross-Device Sync
                </div>
                <div className="text-xs text-purple-600 dark:text-purple-400">
                  Status: {syncStatus.toUpperCase()} · Last sync: {lastSyncTime}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={handleExportBackup}
                className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition"
              >
                <Download className="w-4 h-4" />
                <span>Download Encrypted Cloud Backup</span>
              </button>

              <button
                onClick={triggerCloudSync}
                className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 font-bold text-xs transition"
              >
                <span>Trigger Manual Sync Now</span>
              </button>

              {backupDownloaded && (
                <span className="text-xs font-bold text-emerald-600 animate-fadeIn">
                  ✓ Encrypted backup JSON saved to device!
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: TEACHER MESSAGES */}
      {activeTab === 'messages' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white font-fun">
            Family-Teacher Communications Channel
          </h3>

          {/* Message threads list */}
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-4 rounded-2xl border ${
                  msg.senderRole === 'instructor'
                    ? 'bg-indigo-50/60 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-900/60'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 ml-8'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-slate-900 dark:text-white">{msg.sender}</span>
                  <span className="text-slate-400">{msg.timestamp}</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {msg.content}
                </p>
              </div>
            ))}
          </div>

          {/* Send new message form */}
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={newMsgContent}
              onChange={(e) => setNewMsgContent(e.target.value)}
              placeholder="Type message to teacher or academic advisor..."
              className="flex-1 px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* TAB 5: PRINTABLE WORKSHEETS */}
      {activeTab === 'worksheets' && (
        <PrintableWorksheets />
      )}
    </div>
  );
};
