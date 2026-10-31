import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Subject, TeacherFeedback } from '../../types';
import { sounds } from '../../utils/audio';
import {
  GraduationCap,
  Users,
  Award,
  Send,
  Bell,
  BarChart,
  CheckCircle,
  Sparkles,
  TrendingUp,
  FileSpreadsheet,
  BrainCircuit,
  AlertTriangle,
  Activity,
  Target,
  RotateCcw,
} from 'lucide-react';

export const TeacherDashboard: React.FC = () => {
  const {
    currentUser,
    authFetch,
    allStudents,
    feedbacks,
    addTeacherFeedback,
    addNotification,
    unlockBadge,
    badges,
    activityRecords,
    getTopicMasteries,
    resetStudentProgress,
  } = useApp();

  const [assignedClasses, setAssignedClasses] = useState<{ id: string; className: string; gradeLevel: string }[]>([]);
  const [selectedAssignedClass, setSelectedAssignedClass] = useState<string>('all');
  const [isLoadingClasses, setIsLoadingClasses] = useState(true);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<Subject>('math');
  const [rating, setRating] = useState(5);
  const [feedbackNote, setFeedbackNote] = useState('');
  const [selectedBadge, setSelectedBadge] = useState<string>('badge-math-whiz');

  // Announcement state
  const [announcementTitle, setAnnouncementTitle] = useState('');
  const [announcementMsg, setAnnouncementMsg] = useState('');
  const [announcementType, setAnnouncementType] = useState<'curriculum' | 'deadline' | 'performance'>('curriculum');
  const [sentSuccess, setSentSuccess] = useState(false);
  const [classFilter, setClassFilter] = useState<'all' | 'pre-primary' | 'primary' | 'middle-school' | 'high-school'>('all');
  const [overviewData, setOverviewData] = useState<{
    totalRecords: number;
    liveStudentAttemptsCount: number;
    demoBenchmarkAttemptsCount: number;
    recentLiveActivity: any[];
  } | null>(null);

  // Student PIN Reset modal state
  const [resetPinTarget, setResetPinTarget] = useState<any | null>(null);
  const [newPinInput, setNewPinInput] = useState('');
  const [pinResetMsg, setPinResetMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isResettingPin, setIsResettingPin] = useState(false);

  // Fetch teacher assigned classes and genuine scoped overview from backend
  React.useEffect(() => {
    let isMounted = true;
    async function fetchTeacherData() {
      try {
        const [overviewRes, classesRes] = await Promise.all([
          fetch('/api/progress/teacher-overview', { credentials: 'include' }),
          authFetch('/api/auth/teacher-classes'),
        ]);

        if (overviewRes.ok) {
          const data = await overviewRes.json();
          if (data.success && isMounted) {
            setOverviewData(data);
          }
        }

        if (classesRes.ok) {
          const classesData = await classesRes.json();
          if (classesData.success && isMounted) {
            const cls = classesData.classes || [];
            setAssignedClasses(cls);
            if (cls.length > 0) {
              setSelectedAssignedClass(cls[0].className);
            }
          }
        }
      } catch (err) {
        console.warn('Teacher data fetch:', err);
      } finally {
        if (isMounted) setIsLoadingClasses(false);
      }
    }
    fetchTeacherData();
    return () => {
      isMounted = false;
    };
  }, []);

  const isInstructor = currentUser?.role === 'instructor';
  const assignedClassNames = assignedClasses.map((c) => c.className);

  // Filter students strictly by teacher's assigned classes if instructor
  const teacherAuthorizedStudents = isInstructor
    ? allStudents.filter((st) => assignedClassNames.includes(st.className || ''))
    : allStudents;

  const filteredStudents = teacherAuthorizedStudents.filter((st) => {
    if (selectedAssignedClass !== 'all') {
      return st.className === selectedAssignedClass;
    }
    if (classFilter === 'all') return true;
    return st.gradeLevel === classFilter;
  });

  const selectedStudent =
    filteredStudents.find((s) => s.id === selectedStudentId) ||
    filteredStudents[0] ||
    teacherAuthorizedStudents[0] ||
    allStudents[0];

  // Keep selectedStudentId in sync
  React.useEffect(() => {
    if (filteredStudents.length > 0 && !filteredStudents.some((s) => s.id === selectedStudentId)) {
      setSelectedStudentId(filteredStudents[0].id);
    }
  }, [filteredStudents, selectedStudentId]);

  // Phase 2: Live Activity & Adaptive Mastery Stats
  const studentRecords = selectedStudent ? activityRecords.filter((r) => r.studentId === selectedStudent.id) : [];
  const studentLiveRecords = studentRecords.filter((r) => !r.isDemoData);
  const studentDemoRecords = studentRecords.filter((r) => r.isDemoData);
  const cohortLiveRecords = activityRecords.filter((r) => !r.isDemoData);
  const cohortDemoRecords = activityRecords.filter((r) => r.isDemoData);
  const studentMasteries = selectedStudent ? getTopicMasteries(selectedStudent.id) : [];

  const interventionNeeded = studentMasteries.filter(
    (m) => m.masteryLevel === 'novice' || (m.attemptsCount > 0 && m.hintsUsedTotal / m.attemptsCount >= 2.0)
  );

  const handleResetPinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetPinTarget || !/^\d{4}$/.test(newPinInput)) {
      setPinResetMsg({ type: 'error', text: 'PIN must be exactly 4 digits (0-9).' });
      return;
    }
    setIsResettingPin(true);
    setPinResetMsg(null);
    try {
      const res = await authFetch('/api/auth/reset-pin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: resetPinTarget.id,
          newPin: newPinInput,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        sounds.playCelebration();
        setPinResetMsg({ type: 'success', text: data.message || 'PIN successfully updated.' });
        setNewPinInput('');
        setTimeout(() => {
          setResetPinTarget(null);
          setPinResetMsg(null);
        }, 2000);
      } else {
        setPinResetMsg({ type: 'error', text: data.message || data.error || 'Failed to reset PIN.' });
      }
    } catch {
      setPinResetMsg({ type: 'error', text: 'Network error occurred while resetting PIN.' });
    } finally {
      setIsResettingPin(false);
    }
  };

  const handleSendFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackNote.trim()) return;

    sounds.playStarChime();
    addTeacherFeedback({
      studentId: selectedStudentId,
      instructorName: 'Prof. Helen Zhao (Lead Academic Advisor)',
      subject: selectedSubject,
      rating,
      note: feedbackNote.trim(),
      badgeAwarded: badges.find((b) => b.id === selectedBadge)?.title,
    });

    if (selectedBadge) {
      unlockBadge(selectedBadge);
    }

    setFeedbackNote('');
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 3000);
  };

  const handleBroadcastAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementTitle.trim() || !announcementMsg.trim()) return;

    sounds.playCelebration();
    addNotification({
      title: announcementTitle.trim(),
      message: announcementMsg.trim(),
      type: announcementType,
    });

    setAnnouncementTitle('');
    setAnnouncementMsg('');
    alert('Announcement broadcasted to all students and parents!');
  };

  const handleExportRosterCSV = () => {
    sounds.playPop();
    const rows = [
      ['Student Name', 'Grade Level', 'Stars', 'Level', 'Daily Screen (min)', 'Math %', 'English %', 'Science %', 'Coding %', 'Typing %'],
      ...allStudents.map((s) => [
        s.name,
        s.gradeLevel,
        s.stars,
        s.level,
        s.screenTimeTodayMinutes,
        s.subjectMastery.math,
        s.subjectMastery.english,
        s.subjectMastery.science,
        s.subjectMastery.coding,
        s.subjectMastery.typing,
      ]),
    ];
    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map((e) => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `lumina-student-roster-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400">
              <GraduationCap className="w-5 h-5" />
            </span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white font-fun">
              Instructor Analytics & Mentorship Hub
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Monitor learning velocities, issue personalized feedback, and broadcast curriculum alerts.
          </p>
        </div>

        <button
          onClick={handleExportRosterCSV}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold text-xs transition"
        >
          <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
          <span>Export Student Analytics (CSV)</span>
        </button>
      </div>

      {/* Alert Banner: Missing Class Assignments */}
      {isInstructor && !isLoadingClasses && assignedClasses.length === 0 && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600" />
          <div>
            <div className="font-extrabold text-sm">No Assigned Classes Found</div>
            <div>Your instructor profile currently does not have any authorized classes assigned. Please contact your school administrator to configure your teaching roster.</div>
          </div>
        </div>
      )}

      {/* Assigned Teaching Classes Bar (Instructors) */}
      {isInstructor && assignedClasses.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-purple-50/60 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/60 rounded-2xl">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span className="text-xs font-black uppercase text-purple-900 dark:text-purple-300">
              Assigned Teaching Classes:
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {assignedClasses.length > 1 && (
              <button
                onClick={() => {
                  sounds.playPop();
                  setSelectedAssignedClass('all');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  selectedAssignedClass === 'all'
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                }`}
              >
                All My Classes ({assignedClasses.length})
              </button>
            )}
            {assignedClasses.map((ac) => (
              <button
                key={ac.id || ac.className}
                onClick={() => {
                  sounds.playPop();
                  setSelectedAssignedClass(ac.className);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  selectedAssignedClass === ac.className
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                }`}
              >
                {ac.className} ({ac.gradeLevel})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Cohort / Class Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2 bg-slate-100 dark:bg-slate-800/80 rounded-2xl">
        <span className="text-xs font-bold text-slate-500 uppercase px-2">Differentiated Class Cohorts:</span>
        <div className="flex flex-wrap gap-1">
          {[
            { id: 'all', label: 'All Classes' },
            { id: 'pre-primary', label: '🌱 Kindergarten' },
            { id: 'primary', label: '🚀 Primary 1-5' },
            { id: 'middle-school', label: '🔬 Middle 6-8' },
            { id: 'high-school', label: '🎓 High School 9-12' },
          ].map((c) => (
            <button
              key={c.id}
              onClick={() => {
                sounds.playPop();
                setClassFilter(c.id as any);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                classFilter === c.id
                  ? 'bg-white dark:bg-slate-700 text-purple-600 dark:text-purple-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Class Roster Summary Cards */}
      {filteredStudents.length === 0 ? (
        <div className="p-8 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl text-slate-500 text-xs font-medium">
          No students are currently enrolled in this assigned class section.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredStudents.map((st) => (
            <div
              key={st.id}
              onClick={() => {
                sounds.playPop();
                setSelectedStudentId(st.id);
              }}
              className={`p-5 rounded-3xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                st.id === selectedStudentId
                  ? 'bg-purple-50/50 dark:bg-purple-950/30 border-purple-500 shadow-sm scale-[1.01]'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {st.gradeLevel.replace('-', ' ')}
                  </span>
                  <span className="text-xs font-black text-amber-500">⭐ {st.stars}</span>
                </div>

                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{st.avatar}</span>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{st.name}</h4>
                    <div className="text-[11px] font-bold text-purple-600 dark:text-purple-400">
                      {st.className || 'General Cohort'}
                    </div>
                  </div>
                </div>

                <div className="text-[10px] text-slate-400 italic mb-2">
                  Teacher: {st.teacherLead || 'Assigned Lead'}
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex justify-between">
                  <span>Math Mastery:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{st.subjectMastery.math}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Reading Fluency:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{st.subjectMastery.english}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Coding Logic:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{st.subjectMastery.coding}%</span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    sounds.playPop();
                    setResetPinTarget(st);
                    setNewPinInput('');
                    setPinResetMsg(null);
                  }}
                  className="w-full mt-2 py-1 px-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-purple-100 dark:hover:bg-purple-900/50 text-slate-600 dark:text-slate-300 hover:text-purple-700 font-bold text-[11px] transition text-center flex items-center justify-center gap-1.5"
                  title="Reset Learner PIN"
                >
                  <span>🔑</span>
                  <span>Reset PIN</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PHASE 2: ADAPTIVE LEARNING & COHORT MASTERY INTELLIGENCE */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-2xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <BrainCircuit className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white font-fun">
                Adaptive Mastery & Intervention Engine
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Deterministic topic tracking, prerequisite mapping, and real-time difficulty adaptation.
              </p>
            </div>
          </div>

          {/* Live vs Demo Distinction Pill */}
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              <span>DB Live Attempts: {overviewData ? overviewData.liveStudentAttemptsCount : cohortLiveRecords.length}</span>
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border border-amber-300 dark:border-amber-800">
              🧪 Benchmark Records: {overviewData ? overviewData.demoBenchmarkAttemptsCount : cohortDemoRecords.length}
            </span>
          </div>
        </div>

        {/* Selected Student Banner */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{selectedStudent.avatar}</span>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{selectedStudent.name}</h4>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
                  {selectedStudent.gradeLevel.replace('-', ' ')}
                </span>
                {studentLiveRecords.length > 0 ? (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    {studentLiveRecords.length} Live Activity Records
                  </span>
                ) : (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                    Demo Benchmark Data
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Targeted recommendations update dynamically as quizzes and lessons are completed.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              if (confirm(`Reset progress history for ${selectedStudent.name}?`)) {
                sounds.playPop();
                resetStudentProgress(selectedStudent.id);
              }
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold transition self-start md:self-auto"
            title="Reset student attempts back to clean initial state"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Progress</span>
          </button>
        </div>

        {/* Intervention Alert Banner if any topics are novice or high-hint */}
        {interventionNeeded.length > 0 && (
          <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs">
              <span className="font-bold text-amber-800 dark:text-amber-300">
                Intervention Recommended ({interventionNeeded.length} topic{interventionNeeded.length > 1 ? 's' : ''}):
              </span>
              <p className="text-amber-700 dark:text-amber-400 mt-0.5">
                {interventionNeeded.map((m) => m.topic).join(', ')} — Mastery is developing/novice or hints exceeded 2.0/attempt. Adaptive challenge difficulty has been held or stepped down to reinforcement.
              </p>
            </div>
          </div>
        )}

        {/* Topic Mastery Grid Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-2.5 px-3">Curriculum Topic</th>
                <th className="py-2.5 px-3">Subject</th>
                <th className="py-2.5 px-3">Attempts</th>
                <th className="py-2.5 px-3">Avg Hints</th>
                <th className="py-2.5 px-3">Recent / Lifetime</th>
                <th className="py-2.5 px-3">Mastery Score</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Adaptive Level</th>
                <th className="py-2.5 px-3">Data Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
              {studentMasteries.map((m) => {
                const isLive = studentLiveRecords.some((r) => r.topic === m.topic);
                const avgHints = m.attemptsCount > 0 ? (m.hintsUsedTotal / m.attemptsCount).toFixed(1) : '0.0';
                return (
                  <tr key={m.topic} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                    <td className="py-2.5 px-3 font-bold text-slate-800 dark:text-slate-200">
                      {m.topic}
                    </td>
                    <td className="py-2.5 px-3 uppercase text-[10px] text-slate-500 font-bold">
                      {m.subject}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-slate-700 dark:text-slate-300">
                      {m.attemptsCount}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 dark:text-slate-400">
                      {avgHints}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="font-bold text-slate-800 dark:text-slate-200">{m.recentAccuracy}%</span>
                      <span className="text-[10px] text-slate-400 ml-1">({m.averageAccuracy}%)</span>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-slate-900 dark:text-white">{m.masteryScore}%</span>
                        <div className="w-16 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              m.masteryScore >= 90
                                ? 'bg-emerald-500'
                                : m.masteryScore >= 75
                                ? 'bg-blue-500'
                                : m.masteryScore >= 60
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                            }`}
                            style={{ width: `${m.masteryScore}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          m.masteryLevel === 'mastered'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                            : m.masteryLevel === 'proficient'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300'
                            : m.masteryLevel === 'developing'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                            : m.masteryLevel === 'novice'
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {m.masteryLevel.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 font-bold uppercase text-[9px]">
                        {m.recommendedDifficulty}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      {isLive ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Live Real
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
                          🧪 Demo
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
          <span>Formula: 60% Recent Accuracy (last 3) + 30% Lifetime Accuracy - Hint Penalty (2%/hint) + Consistency Bonus (5%).</span>
          <span className="font-semibold text-slate-500">Mastery thresholds: Novice &lt;60% | Developing 60-74% | Proficient 75-89% | Mastered &ge;90%</span>
        </div>
      </div>

      {/* TWO COLUMNS: FEEDBACK COMPOSER & CURRICULUM BROADCAST */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personalized Feedback Composer */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Send className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-fun">
              Send Personalized Feedback & Medals
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Recipient: <strong className="text-slate-800 dark:text-slate-200">{selectedStudent.name}</strong>
          </p>

          <form onSubmit={handleSendFeedback} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-1">
                  Target Subject
                </label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value as Subject)}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold"
                >
                  <option value="math">Mathematics</option>
                  <option value="english">Reading & English</option>
                  <option value="science">Science Lab</option>
                  <option value="coding">Robo-Coding</option>
                  <option value="typing">Typing Fluency</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-1">
                  Award Badge
                </label>
                <select
                  value={selectedBadge}
                  onChange={(e) => setSelectedBadge(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold"
                >
                  {badges.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.icon} {b.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-1">
                Star Rating
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((st) => (
                  <button
                    type="button"
                    key={st}
                    onClick={() => setRating(st)}
                    className={`text-xl ${st <= rating ? 'text-amber-500' : 'text-slate-300'}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-1">
                Encouragement / Feedback Note
              </label>
              <textarea
                rows={3}
                value={feedbackNote}
                onChange={(e) => setFeedbackNote(e.target.value)}
                placeholder="Write specific feedback on student's problem solving, pacing, or areas of curiosity..."
                className="w-full p-3 rounded-2xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition"
            >
              Post Feedback & Notify Family
            </button>

            {sentSuccess && (
              <p className="text-xs font-bold text-emerald-600 text-center animate-fadeIn">
                ✓ Feedback successfully dispatched!
              </p>
            )}
          </form>
        </div>

        {/* Curriculum Announcement Broadcaster */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-fun">
              Broadcast Curriculum Updates
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Pushes instant notifications to students and parents across all devices.
          </p>

          <form onSubmit={handleBroadcastAnnouncement} className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-1">
                Alert Category
              </label>
              <select
                value={announcementType}
                onChange={(e) => setAnnouncementType(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold"
              >
                <option value="curriculum">Curriculum / Lesson Release</option>
                <option value="deadline">Project Deadline Alert</option>
                <option value="performance">Class-wide Performance Honor</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-1">
                Announcement Headline
              </label>
              <input
                type="text"
                value={announcementTitle}
                onChange={(e) => setAnnouncementTitle(e.target.value)}
                placeholder="e.g. New STEM Lab Released for Grades 3-8"
                className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-1">
                Message Body
              </label>
              <textarea
                rows={3}
                value={announcementMsg}
                onChange={(e) => setAnnouncementMsg(e.target.value)}
                placeholder="Details of the curriculum update or academic milestone..."
                className="w-full p-3 rounded-2xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md transition"
            >
              Broadcast Notification
            </button>
          </form>
        </div>
      </div>

      {/* Student Security PIN Reset Modal (Teacher-authorized for assigned students) */}
      {resetPinTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{resetPinTarget.avatar}</span>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    Reset Security PIN
                  </h3>
                  <p className="text-xs text-slate-500">
                    Learner: {resetPinTarget.name} ({resetPinTarget.className || resetPinTarget.gradeLevel})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setResetPinTarget(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-lg p-1"
              >
                ✕
              </button>
            </div>

            {pinResetMsg && (
              <div
                className={`p-3 rounded-xl text-xs font-bold ${
                  pinResetMsg.type === 'success'
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                    : 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
                }`}
              >
                {pinResetMsg.text}
              </div>
            )}

            <form onSubmit={handleResetPinSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-1">
                  New 4-Digit PIN
                </label>
                <input
                  type="password"
                  maxLength={4}
                  value={newPinInput}
                  onChange={(e) => setNewPinInput(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 5678"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-center font-mono tracking-widest text-lg font-bold focus:ring-2 focus:ring-purple-500"
                  required
                  autoFocus
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  PIN will be salted, peppered, and hashed before saving. Active sessions will be revoked.
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setResetPinTarget(null)}
                  className="w-1/2 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isResettingPin || newPinInput.length !== 4}
                  className="w-1/2 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow disabled:opacity-50"
                >
                  {isResettingPin ? 'Updating...' : 'Save New PIN'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
