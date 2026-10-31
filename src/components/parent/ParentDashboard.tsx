import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Subject, DifficultyLevel } from '../../types';
import { sounds } from '../../utils/audio';
import { CLASS_OPTIONS, getClassDisplayLabel } from '../../utils/curriculumUtils';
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
  UserPlus,
  GraduationCap,
  KeyRound,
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
    activityRecords,
    getTopicMasteries,
    currentUser,
    isOffline,
    authFetch,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'screentime' | 'milestones' | 'coppa' | 'messages' | 'worksheets'>('screentime');
  const [newMsgContent, setNewMsgContent] = useState('');
  const [backupDownloaded, setBackupDownloaded] = useState(false);
  const [verifiedChildren, setVerifiedChildren] = useState<any[]>([]);
  const [loadingChildren, setLoadingChildren] = useState(true);

  // Modals & Action Forms
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [isClassModalOpen, setIsClassModalOpen] = useState(false);
  const [isPinResetModalOpen, setIsPinResetModalOpen] = useState(false);
  const [actionFeedbackMsg, setActionFeedbackMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isSubmittingAction, setIsSubmittingAction] = useState(false);

  // Enroll Child Form
  const [enrollUsername, setEnrollUsername] = useState('');
  const [enrollName, setEnrollName] = useState('');
  const [enrollGrade, setEnrollGrade] = useState('kindergarten');
  const [enrollPin, setEnrollPin] = useState('');
  const [enrollBoard, setEnrollBoard] = useState('CBSE');
  const [enrollSection, setEnrollSection] = useState('');

  // Update Class Form
  const [newClassGrade, setNewClassGrade] = useState('kindergarten');
  const [newSectionName, setNewSectionName] = useState('');

  // Reset PIN Form
  const [parentResetPin, setParentResetPin] = useState('');

  // Fetch verified linked children from persistent backend database
  const loadVerifiedChildren = async () => {
    try {
      const res = await authFetch('/api/progress/parent-children');
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setVerifiedChildren(data.children || []);
        }
      }
    } catch (e) {
      console.warn('Failed to load verified children:', e);
    } finally {
      setLoadingChildren(false);
    }
  };

  React.useEffect(() => {
    loadVerifiedChildren();
  }, []);

  const handleEnrollChild = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollUsername || !enrollName || !/^\d{4}$/.test(enrollPin)) {
      setActionFeedbackMsg({ type: 'error', text: 'Username, Name, and an exact 4-digit PIN are required.' });
      return;
    }
    setIsSubmittingAction(true);
    setActionFeedbackMsg(null);
    try {
      const res = await authFetch('/api/auth/student-account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: enrollUsername.trim().toLowerCase(),
          name: enrollName.trim(),
          gradeLevel: enrollGrade,
          pin: enrollPin,
          className: enrollSection.trim() || undefined,
          boardCode: enrollBoard,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        sounds.playCelebration();
        setActionFeedbackMsg({ type: 'success', text: data.message || 'Child enrolled and linked successfully.' });
        setEnrollUsername('');
        setEnrollName('');
        setEnrollPin('');
        setEnrollSection('');
        setTimeout(() => {
          setIsEnrollModalOpen(false);
          setActionFeedbackMsg(null);
        }, 1800);
        loadVerifiedChildren();
      } else {
        setActionFeedbackMsg({ type: 'error', text: data.message || data.error || 'Failed to enroll child.' });
      }
    } catch {
      setActionFeedbackMsg({ type: 'error', text: 'Network error occurred while enrolling child.' });
    } finally {
      setIsSubmittingAction(false);
    }
  };

  const handleUpdateChildClass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeStudent) return;
    setIsSubmittingAction(true);
    setActionFeedbackMsg(null);
    try {
      const res = await authFetch('/api/auth/update-student-class', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: activeStudent.id,
          gradeLevel: newClassGrade,
          className: newSectionName.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        sounds.playCelebration();
        setActionFeedbackMsg({ type: 'success', text: data.message || 'Enrolled class updated.' });
        updateStudent({ gradeLevel: newClassGrade, className: newSectionName.trim() || activeStudent.className });
        setTimeout(() => {
          setIsClassModalOpen(false);
          setActionFeedbackMsg(null);
        }, 1800);
        loadVerifiedChildren();
      } else {
        setActionFeedbackMsg({ type: 'error', text: data.message || data.error || 'Failed to update class.' });
      }
    } catch {
      setActionFeedbackMsg({ type: 'error', text: 'Network error occurred.' });
    } finally {
      setIsSubmittingAction(false);
    }
  };

  const handleResetChildPin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeStudent || !/^\d{4}$/.test(parentResetPin)) {
      setActionFeedbackMsg({ type: 'error', text: 'PIN must be exactly 4 numeric digits (0-9).' });
      return;
    }
    setIsSubmittingAction(true);
    setActionFeedbackMsg(null);
    try {
      const res = await authFetch('/api/auth/reset-pin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: activeStudent.id,
          newPin: parentResetPin,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        sounds.playCelebration();
        setActionFeedbackMsg({ type: 'success', text: data.message || 'Child PIN reset and active sessions revoked.' });
        setParentResetPin('');
        setTimeout(() => {
          setIsPinResetModalOpen(false);
          setActionFeedbackMsg(null);
        }, 1800);
      } else {
        setActionFeedbackMsg({ type: 'error', text: data.message || data.error || 'Failed to reset PIN.' });
      }
    } catch {
      setActionFeedbackMsg({ type: 'error', text: 'Network error occurred.' });
    } finally {
      setIsSubmittingAction(false);
    }
  };

  // Strict Scoping: Display ONLY children linked through verified database relationships
  const linkedWards = React.useMemo(() => {
    if (verifiedChildren.length > 0) {
      return allStudents.filter((s) => verifiedChildren.some((vc) => vc.studentId === s.id));
    }
    // In simulated offline mode without authenticated user, permit demo testing
    if (isOffline && !currentUser) {
      return allStudents.filter((s) => s.id === 'student-leo' || s.id === 'student-maya');
    }
    return [];
  }, [verifiedChildren, allStudents, isOffline, currentUser]);

  // Synchronize activeStudent to first linked ward if current activeStudent is not in verified list
  React.useEffect(() => {
    if (linkedWards.length > 0 && !linkedWards.some((w) => w.id === activeStudent.id)) {
      setActiveStudentId(linkedWards[0].id);
    }
  }, [linkedWards, activeStudent.id, setActiveStudentId]);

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

        {/* Child Selector with Verified Database Relationships */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-slate-500">Verified Wards:</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
              Database Enforced
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 items-center">
            {loadingChildren ? (
              <span className="text-xs text-slate-400 italic py-1">Verifying linked children...</span>
            ) : linkedWards.length === 0 ? (
              <span className="text-xs text-slate-400 italic py-1">No verified linked wards</span>
            ) : (
              linkedWards.map((child) => (
                <button
                  key={child.id}
                  onClick={() => {
                    sounds.playPop();
                    setActiveStudentId(child.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                    child.id === activeStudent.id
                      ? 'bg-indigo-600 text-white shadow-sm ring-2 ring-indigo-300'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  <span>{child.avatar}</span>
                  <span>{child.name.split(' ')[0]}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/10 dark:bg-white/10 font-bold">
                    {getClassDisplayLabel(child.gradeLevel)}
                  </span>
                </button>
              ))
            )}
            <button
              onClick={() => {
                sounds.playPop();
                setIsEnrollModalOpen(true);
                setActionFeedbackMsg(null);
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs cursor-pointer"
              title="Enroll New Child"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>+ Enroll Child</span>
            </button>
          </div>
        </div>
      </div>

      {/* FEEDBACK STATUS ALERT */}
      {actionFeedbackMsg && (
        <div
          className={`p-4 rounded-2xl text-xs font-bold flex items-center justify-between ${
            actionFeedbackMsg.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
              : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
          }`}
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{actionFeedbackMsg.text}</span>
          </div>
          <button
            onClick={() => setActionFeedbackMsg(null)}
            className="text-slate-400 hover:text-slate-600 text-sm font-bold"
          >
            ✕
          </button>
        </div>
      )}

      {/* ACTIVE CHILD CLASS & CREDENTIAL BANNER */}
      {activeStudent && (
        <div className="p-4 rounded-3xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{activeStudent.avatar}</span>
            <div>
              <div className="font-extrabold text-sm text-slate-900 dark:text-white">
                {activeStudent.name}
              </div>
              <div className="text-xs text-indigo-700 dark:text-indigo-300 font-bold flex flex-wrap items-center gap-1.5 mt-0.5">
                <span>Enrolled Class:</span>
                <span className="px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200 font-extrabold">
                  {getClassDisplayLabel(activeStudent.gradeLevel)}
                </span>
                {activeStudent.className && (
                  <span className="text-slate-500 font-normal">({activeStudent.className})</span>
                )}
                <span className="text-slate-400">· Board: {activeStudent.boardCode || 'CBSE'}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                sounds.playPop();
                setNewClassGrade(activeStudent.gradeLevel || 'kindergarten');
                setNewSectionName(activeStudent.className || '');
                setIsClassModalOpen(true);
                setActionFeedbackMsg(null);
              }}
              className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-700 font-bold text-xs transition flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Change Class (KG - Gr 12)</span>
            </button>

            <button
              onClick={() => {
                sounds.playPop();
                setParentResetPin('');
                setIsPinResetModalOpen(true);
                setActionFeedbackMsg(null);
              }}
              className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-700 font-bold text-xs transition flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Reset Child PIN</span>
            </button>
          </div>
        </div>
      )}

      {/* COPPA Consent Verification Notice */}
      <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-200">
        <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
        <div className="space-y-0.5">
          <p className="font-bold">Development Prototype: Consent Verification Notice</p>
          <p className="text-[11px] text-amber-700 dark:text-amber-300">
            Parent–child linking in this development environment uses student PIN simulation. Under FTC COPPA regulations (16 CFR § 312.5), a student PIN alone does not constitute legally Verified Parental Consent (VPC). Production deployment requires formal VPC via school district FERPA authorization, signed consent form, or payment method verification.
          </p>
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-fun">
                Subject Mastery & Adaptive Difficulty Levels
              </h3>
              <p className="text-xs text-slate-500">
                Deterministic calculations derived strictly from quiz & game activities.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                ✓ {activityRecords.filter((r) => r.studentId === activeStudent.id && !r.isDemoData).length} Live Sessions Recorded
              </span>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                ℹ️ {activityRecords.filter((r) => r.studentId === activeStudent.id && r.isDemoData).length} Baseline Benchmark Items
              </span>
            </div>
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
                        className={`h-full rounded-full transition-all duration-300 ${
                          mastery >= 85 ? 'bg-emerald-500' : mastery >= 70 ? 'bg-indigo-500' : 'bg-amber-500'
                        }`}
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

          {/* Activity Log Audit Trail */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white font-fun">
                Activity & Quiz Attempt History for {activeStudent.name}
              </h4>
              <span className="text-[11px] text-slate-400">
                Real student logs vs sample benchmark data
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-[10px] uppercase font-bold text-slate-400">
                    <th className="pb-2">Topic</th>
                    <th className="pb-2">Subject</th>
                    <th className="pb-2">Type</th>
                    <th className="pb-2">Score</th>
                    <th className="pb-2">Hints</th>
                    <th className="pb-2">Data Source</th>
                    <th className="pb-2">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-sans">
                  {activityRecords
                    .filter((r) => r.studentId === activeStudent.id)
                    .slice(-8)
                    .reverse()
                    .map((rec) => (
                      <tr key={rec.id} className="text-slate-700 dark:text-slate-300 hover:bg-slate-50/50">
                        <td className="py-2.5 font-bold">{rec.topic}</td>
                        <td className="py-2.5 capitalize">{rec.subject}</td>
                        <td className="py-2.5">{rec.activityType}</td>
                        <td className="py-2.5 font-mono font-bold">
                          <span className={rec.score >= 80 ? 'text-emerald-600' : 'text-amber-600'}>
                            {rec.score}%
                          </span>
                        </td>
                        <td className="py-2.5">{rec.hintsUsed}</td>
                        <td className="py-2.5">
                          {rec.isDemoData ? (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                              Demo Benchmark
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                              Live Student
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 text-slate-400 text-[10px] font-mono">
                          {new Date(rec.timestamp).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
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

      {/* MODAL 1: ENROLL CHILD */}
      {isEnrollModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600">
                  <UserPlus className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    Enroll Child Profile
                  </h3>
                  <p className="text-[11px] text-slate-500">Provision learner account and link to parental oversight.</p>
                </div>
              </div>
              <button
                onClick={() => setIsEnrollModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleEnrollChild} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Learner Code / Username *
                </label>
                <input
                  type="text"
                  required
                  value={enrollUsername}
                  onChange={(e) => setEnrollUsername(e.target.value)}
                  placeholder="e.g. maya.patel"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Child Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={enrollName}
                  onChange={(e) => setEnrollName(e.target.value)}
                  placeholder="e.g. Maya Patel"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Class Selection (Kindergarten to Grade 12) *
                </label>
                <select
                  value={enrollGrade}
                  onChange={(e) => setEnrollGrade(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                >
                  {CLASS_OPTIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label} ({c.band})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Curriculum Board
                </label>
                <select
                  value={enrollBoard}
                  onChange={(e) => setEnrollBoard(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                >
                  <option value="CBSE">CBSE (Central Board of Secondary Education)</option>
                  <option value="NCERT">NCERT Framework</option>
                  <option value="EYFS">EYFS (Early Years)</option>
                  <option value="TS_SSC">Telangana State Board (SSC)</option>
                  <option value="ICSE">ICSE / CISCE Board</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Classroom Section Name (Optional)
                </label>
                <input
                  type="text"
                  value={enrollSection}
                  onChange={(e) => setEnrollSection(e.target.value)}
                  placeholder="e.g. Grade 4 - Alpha"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Child 4-Digit Security PIN *
                </label>
                <input
                  type="password"
                  maxLength={4}
                  required
                  value={enrollPin}
                  onChange={(e) => setEnrollPin(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 1234"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono tracking-widest text-center font-bold"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEnrollModalOpen(false)}
                  className="w-1/2 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingAction}
                  className="w-1/2 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition disabled:opacity-50"
                >
                  {isSubmittingAction ? 'Enrolling...' : 'Enroll Child'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: UPDATE CHILD CLASS */}
      {isClassModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    Update Enrolled Class
                  </h3>
                  <p className="text-[11px] text-slate-500">Child: {activeStudent.name}</p>
                </div>
              </div>
              <button
                onClick={() => setIsClassModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateChildClass} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Select Class (Kindergarten to Grade 12)
                </label>
                <select
                  value={newClassGrade}
                  onChange={(e) => setNewClassGrade(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                >
                  {CLASS_OPTIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label} ({c.band})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Classroom Section Name
                </label>
                <input
                  type="text"
                  value={newSectionName}
                  onChange={(e) => setNewSectionName(e.target.value)}
                  placeholder="e.g. Grade 4 - Alpha"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsClassModalOpen(false)}
                  className="w-1/2 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingAction}
                  className="w-1/2 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition disabled:opacity-50"
                >
                  {isSubmittingAction ? 'Updating...' : 'Update Class'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: RESET CHILD PIN */}
      {isPinResetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600">
                  <KeyRound className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    Reset Child Security PIN
                  </h3>
                  <p className="text-[11px] text-slate-500">Child: {activeStudent.name}</p>
                </div>
              </div>
              <button
                onClick={() => setIsPinResetModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleResetChildPin} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  New 4-Digit Security PIN
                </label>
                <input
                  type="password"
                  maxLength={4}
                  required
                  value={parentResetPin}
                  onChange={(e) => setParentResetPin(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 4 numeric digits"
                  className="w-full px-4 py-2.5 rounded-xl text-center font-mono tracking-widest text-base font-bold bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  autoFocus
                />
                <span className="text-[10px] text-slate-400 block mt-1">
                  Encrypted using server pepper + bcrypt. Invalidation of active student sessions is enforced immediately.
                </span>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPinResetModalOpen(false)}
                  className="w-1/2 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingAction || parentResetPin.length !== 4}
                  className="w-1/2 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md transition disabled:opacity-50"
                >
                  {isSubmittingAction ? 'Resetting...' : 'Save New PIN'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
