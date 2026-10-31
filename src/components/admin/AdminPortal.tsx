import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import { CLASS_OPTIONS, getClassDisplayLabel } from '../../utils/curriculumUtils';
import {
  Server,
  Key,
  Database,
  RefreshCw,
  CheckCircle,
  FileCheck,
  UserCheck,
  Lock,
  Activity,
  ShieldCheck,
  History,
  AlertCircle,
  UserPlus,
  GraduationCap,
  KeyRound,
  Users,
} from 'lucide-react';

interface AuditLogItem {
  id: string;
  actorRole: string;
  action: string;
  resource: string;
  details: string;
  timestamp: string;
  actorUser?: {
    username: string;
    name: string;
  };
}

interface DatabaseStats {
  totalUsers: number;
  totalStudents: number;
  totalAttempts: number;
  liveAttempts: number;
  demoAttempts: number;
  totalAuditEvents: number;
  verifiedParentLinks: number;
  databaseEngine: string;
  persistenceStatus: string;
}

export const AdminPortal: React.FC = () => {
  const { allStudents, triggerCloudSync, authFetch } = useApp();
  const [stats, setStats] = useState<DatabaseStats | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingLogs, setLoadingLogs] = useState(true);
  const [snapshots, setSnapshots] = useState<any[]>([
    { id: 'snap-init', time: '2026-10-24 07:00', records: 14, checksum: 'sha256-init-seed...' },
  ]);
  const [isCreatingSnapshot, setIsCreatingSnapshot] = useState(false);
  const [sisSyncing, setSisSyncing] = useState(false);
  const [sisStatus, setSisStatus] = useState('Standby');

  // Account Provisioning & Class Management State
  const [adminUsers, setAdminUsers] = useState<any[]>([]);
  const [adminStudents, setAdminStudents] = useState<any[]>([]);
  const [adminTeacherClasses, setAdminTeacherClasses] = useState<any[]>([]);
  const [activeAdminTab, setActiveAdminTab] = useState<'overview' | 'provision-student' | 'provision-teacher' | 'classes'>('overview');

  // Student Account Form
  const [newStudentUsername, setNewStudentUsername] = useState('');
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentGrade, setNewStudentGrade] = useState('kindergarten');
  const [newStudentPin, setNewStudentPin] = useState('');
  const [newStudentClassName, setNewStudentClassName] = useState('');
  const [newStudentBoard, setNewStudentBoard] = useState('CBSE');

  // Teacher Account Form
  const [newTeacherUsername, setNewTeacherUsername] = useState('');
  const [newTeacherName, setNewTeacherName] = useState('');
  const [newTeacherEmail, setNewTeacherEmail] = useState('');
  const [newTeacherPassword, setNewTeacherPassword] = useState('');
  const [newTeacherClassName, setNewTeacherClassName] = useState('Grade 4 - Alpha');
  const [newTeacherGradeLevel, setNewTeacherGradeLevel] = useState('grade-4');

  // Class & PIN Management
  const [manageStudentId, setManageStudentId] = useState('');
  const [updateGrade, setUpdateGrade] = useState('kindergarten');
  const [updateClassNameInput, setUpdateClassNameInput] = useState('');
  const [resetPinValue, setResetPinValue] = useState('');

  // Status alerts
  const [adminActionMsg, setAdminActionMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchAdminData = async () => {
    setLoadingStats(true);
    setLoadingLogs(true);
    try {
      const statsRes = await fetch('/api/admin/stats', { credentials: 'include' });
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        if (statsData.success) {
          setStats(statsData.stats);
        }
      }
    } catch (e) {
      console.warn('Failed to fetch admin stats:', e);
    } finally {
      setLoadingStats(false);
    }

    try {
      const logsRes = await fetch('/api/admin/audit-logs?limit=10', { credentials: 'include' });
      if (logsRes.ok) {
        const logsData = await logsRes.json();
        if (logsData.success) {
          setAuditLogs(logsData.logs || []);
        }
      }
    } catch (e) {
      console.warn('Failed to fetch audit logs:', e);
    } finally {
      setLoadingLogs(false);
    }

    try {
      const usersRes = await authFetch('/api/auth/admin-users');
      if (usersRes.ok) {
        const usersData = await usersRes.json();
        if (usersData.success) {
          setAdminUsers(usersData.users || []);
          setAdminStudents(usersData.students || []);
          setAdminTeacherClasses(usersData.teacherClasses || []);
          if (usersData.students && usersData.students.length > 0 && !manageStudentId) {
            setManageStudentId(usersData.students[0].id);
            setUpdateGrade(usersData.students[0].gradeLevel || 'kindergarten');
            setUpdateClassNameInput(usersData.students[0].className || '');
          }
        }
      }
    } catch (e) {
      console.warn('Failed to fetch admin users:', e);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleCreateSnapshot = async () => {
    sounds.playPop();
    setIsCreatingSnapshot(true);
    try {
      const res = await authFetch('/api/admin/snapshot', {
        method: 'POST',
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.snapshot) {
          setSnapshots((prev) => [data.snapshot, ...prev]);
          sounds.playCelebration();
          fetchAdminData(); // Refresh audit logs with new snapshot event
        }
      }
    } catch (err) {
      console.error('Failed to create snapshot:', err);
    } finally {
      setIsCreatingSnapshot(false);
    }
  };

  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentUsername || !newStudentName || !/^\d{4}$/.test(newStudentPin)) {
      setAdminActionMsg({ type: 'error', text: 'Username, Name, and an exact 4-digit numeric PIN are required.' });
      return;
    }
    setIsSubmitting(true);
    setAdminActionMsg(null);
    try {
      const res = await authFetch('/api/auth/student-account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: newStudentUsername.trim().toLowerCase(),
          name: newStudentName.trim(),
          gradeLevel: newStudentGrade,
          pin: newStudentPin,
          className: newStudentClassName.trim() || undefined,
          boardCode: newStudentBoard,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        sounds.playCelebration();
        setAdminActionMsg({ type: 'success', text: data.message || 'Student account provisioned successfully.' });
        setNewStudentUsername('');
        setNewStudentName('');
        setNewStudentPin('');
        setNewStudentClassName('');
        fetchAdminData();
      } else {
        setAdminActionMsg({ type: 'error', text: data.message || data.error || 'Failed to create student account.' });
      }
    } catch {
      setAdminActionMsg({ type: 'error', text: 'Network error occurred while provisioning student.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleProvisionTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeacherUsername || !newTeacherPassword || !newTeacherName) {
      setAdminActionMsg({ type: 'error', text: 'Username, password, and full name are required.' });
      return;
    }
    setIsSubmitting(true);
    setAdminActionMsg(null);
    try {
      const res = await authFetch('/api/auth/provision-teacher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: newTeacherUsername.trim().toLowerCase(),
          name: newTeacherName.trim(),
          email: newTeacherEmail.trim() || undefined,
          password: newTeacherPassword,
          className: newTeacherClassName.trim() || undefined,
          gradeLevel: newTeacherGradeLevel,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        sounds.playCelebration();
        setAdminActionMsg({ type: 'success', text: data.message || 'Teacher account provisioned successfully.' });
        setNewTeacherUsername('');
        setNewTeacherName('');
        setNewTeacherEmail('');
        setNewTeacherPassword('');
        fetchAdminData();
      } else {
        setAdminActionMsg({ type: 'error', text: data.message || data.error || 'Failed to provision teacher.' });
      }
    } catch {
      setAdminActionMsg({ type: 'error', text: 'Network error occurred while provisioning teacher.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateStudentClass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manageStudentId) return;
    setIsSubmitting(true);
    setAdminActionMsg(null);
    try {
      const res = await authFetch('/api/auth/update-student-class', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: manageStudentId,
          gradeLevel: updateGrade,
          className: updateClassNameInput.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        sounds.playCelebration();
        setAdminActionMsg({ type: 'success', text: data.message || 'Student class updated successfully.' });
        fetchAdminData();
      } else {
        setAdminActionMsg({ type: 'error', text: data.message || data.error || 'Failed to update student class.' });
      }
    } catch {
      setAdminActionMsg({ type: 'error', text: 'Network error occurred.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAdminResetPin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manageStudentId || !/^\d{4}$/.test(resetPinValue)) {
      setAdminActionMsg({ type: 'error', text: 'Please enter a valid 4-digit numeric PIN.' });
      return;
    }
    setIsSubmitting(true);
    setAdminActionMsg(null);
    try {
      const res = await authFetch('/api/auth/reset-pin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: manageStudentId,
          newPin: resetPinValue,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        sounds.playCelebration();
        setAdminActionMsg({ type: 'success', text: data.message || 'PIN reset successfully. Sessions invalidated.' });
        setResetPinValue('');
        fetchAdminData();
      } else {
        setAdminActionMsg({ type: 'error', text: data.message || data.error || 'Failed to reset PIN.' });
      }
    } catch {
      setAdminActionMsg({ type: 'error', text: 'Network error occurred.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSimulateSisSync = () => {
    sounds.playPop();
    setSisSyncing(true);
    setTimeout(() => {
      setSisSyncing(false);
      setSisStatus('Prototype Sync Complete');
      sounds.playCelebration();
    }, 1200);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
              <Server className="w-5 h-5" />
            </span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white font-fun">
              Enterprise Administrator & Security Hub
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Database Persistence (PostgreSQL / SQLite via Prisma), Strict Role Scoping, and Audit Logging.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
          <CheckCircle className="w-4 h-4" />
          <span>Active Persistent Storage</span>
        </div>
      </div>

      {/* OPERATIONAL DATABASE METRICS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>Auth Users</span>
            <UserCheck className="w-3.5 h-3.5 text-indigo-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {loadingStats ? '...' : stats?.totalUsers ?? 7}
          </div>
          <div className="text-[10px] text-slate-400 mt-1">Bcrypt Hashed (Salt 10)</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>Learners</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {loadingStats ? '...' : stats?.totalStudents ?? allStudents.length}
          </div>
          <div className="text-[10px] text-slate-400 mt-1">Profiles in Database</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>Persisted Attempts</span>
            <Activity className="w-3.5 h-3.5 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {loadingStats ? '...' : stats?.totalAttempts ?? 14}
          </div>
          <div className="text-[10px] text-slate-400 mt-1">
            {stats ? `${stats.liveAttempts} Live · ${stats.demoAttempts} Benchmark` : 'Authoritative Records'}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>Audit Events</span>
            <History className="w-3.5 h-3.5 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {loadingStats ? '...' : stats?.totalAuditEvents ?? auditLogs.length}
          </div>
          <div className="text-[10px] text-slate-400 mt-1">Immutable Security Trail</div>
        </div>
      </div>

      {/* STATUS NOTIFICATION ALERT */}
      {adminActionMsg && (
        <div
          className={`p-4 rounded-2xl text-xs font-bold flex items-center justify-between ${
            adminActionMsg.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
              : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
          }`}
        >
          <div className="flex items-center gap-2">
            {adminActionMsg.type === 'success' ? (
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{adminActionMsg.text}</span>
          </div>
          <button
            onClick={() => setAdminActionMsg(null)}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm font-bold"
          >
            ✕
          </button>
        </div>
      )}

      {/* ACCOUNT PROVISIONING & CLASS MANAGEMENT PANEL */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Users className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white font-fun">
                Account Provisioning & Class Management
              </h3>
              <p className="text-xs text-slate-500">
                Authorized provisioning for Students (Kindergarten to Grade 12), Teachers, and Secure PIN Governance.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            {[
              { id: 'overview', label: 'Roster & Oversight', icon: null },
              { id: 'provision-student', label: '+ Student Account', icon: UserPlus },
              { id: 'provision-teacher', label: '+ Teacher Staff', icon: GraduationCap },
              { id: 'classes', label: 'Class & PIN Tools', icon: KeyRound },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    sounds.playPop();
                    setActiveAdminTab(tab.id as any);
                    setAdminActionMsg(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                    activeAdminTab === tab.id
                      ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: OVERVIEW & ROSTER */}
        {activeAdminTab === 'overview' && (
          <div className="space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 uppercase font-black">
                  <tr>
                    <th className="p-3 rounded-l-xl">Learner Name</th>
                    <th className="p-3">Username</th>
                    <th className="p-3">Enrolled Class</th>
                    <th className="p-3">Section / Cohort</th>
                    <th className="p-3">Curriculum Board</th>
                    <th className="p-3 rounded-r-xl">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {(adminStudents.length > 0 ? adminStudents : allStudents).map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                      <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="text-xl">{s.avatar || '🎒'}</span>
                        <span>{s.name}</span>
                      </td>
                      <td className="p-3 font-mono text-slate-600 dark:text-slate-400">
                        {s.user?.username || s.username || s.id.replace('student-', '')}
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                          {getClassDisplayLabel(s.gradeLevel)}
                        </span>
                      </td>
                      <td className="p-3 text-slate-600 dark:text-slate-400 font-medium">
                        {s.className || 'General Cohort'}
                      </td>
                      <td className="p-3 font-bold text-slate-500">
                        {s.boardCode || 'CBSE'}
                      </td>
                      <td className="p-3">
                        <button
                          onClick={() => {
                            sounds.playPop();
                            setManageStudentId(s.id);
                            setUpdateGrade(s.gradeLevel || 'kindergarten');
                            setUpdateClassNameInput(s.className || '');
                            setActiveAdminTab('classes');
                          }}
                          className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 font-bold text-[11px] transition"
                        >
                          Manage Class & PIN
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: PROVISION STUDENT ACCOUNT */}
        {activeAdminTab === 'provision-student' && (
          <form onSubmit={handleCreateStudent} className="space-y-4 max-w-2xl animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Unique Learner Username / Code *
                </label>
                <input
                  type="text"
                  required
                  value={newStudentUsername}
                  onChange={(e) => setNewStudentUsername(e.target.value)}
                  placeholder="e.g. priya.kumar"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Learner Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  placeholder="e.g. Priya Kumar"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Enrolled Class (Select Class: KG to Grade 12) *
                </label>
                <select
                  value={newStudentGrade}
                  onChange={(e) => setNewStudentGrade(e.target.value)}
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
                  value={newStudentBoard}
                  onChange={(e) => setNewStudentBoard(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                >
                  <option value="CBSE">CBSE (National Curriculum Framework)</option>
                  <option value="NCERT">NCERT Standard Guidelines</option>
                  <option value="EYFS">EYFS (Early Years Foundation)</option>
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
                  value={newStudentClassName}
                  onChange={(e) => setNewStudentClassName(e.target.value)}
                  placeholder="e.g. Grade 4 - Alpha"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Initial 4-Digit Numeric PIN *
                </label>
                <input
                  type="password"
                  maxLength={4}
                  required
                  value={newStudentPin}
                  onChange={(e) => setNewStudentPin(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 1234"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono tracking-widest text-center font-bold"
                />
                <span className="text-[10px] text-slate-400 mt-0.5 block">
                  Encrypted with HMAC secret pepper + bcrypt salt 10.
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? 'Creating Learner Profile...' : 'Create Student Account'}
            </button>
          </form>
        )}

        {/* TAB 3: PROVISION TEACHER STAFF */}
        {activeAdminTab === 'provision-teacher' && (
          <form onSubmit={handleProvisionTeacher} className="space-y-4 max-w-2xl animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Teacher Staff Username *
                </label>
                <input
                  type="text"
                  required
                  value={newTeacherUsername}
                  onChange={(e) => setNewTeacherUsername(e.target.value)}
                  placeholder="e.g. teacher.patel"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Teacher Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={newTeacherName}
                  onChange={(e) => setNewTeacherName(e.target.value)}
                  placeholder="e.g. Mr. Rajesh Patel"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Staff Email Address
                </label>
                <input
                  type="email"
                  value={newTeacherEmail}
                  onChange={(e) => setNewTeacherEmail(e.target.value)}
                  placeholder="e.g. rpatel@luminalearn.org"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Initial Password *
                </label>
                <input
                  type="password"
                  required
                  value={newTeacherPassword}
                  onChange={(e) => setNewTeacherPassword(e.target.value)}
                  placeholder="Strong temporary password"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Assigned Teaching Section *
                </label>
                <input
                  type="text"
                  required
                  value={newTeacherClassName}
                  onChange={(e) => setNewTeacherClassName(e.target.value)}
                  placeholder="e.g. Grade 4 - Alpha"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Assigned Grade Level *
                </label>
                <select
                  value={newTeacherGradeLevel}
                  onChange={(e) => setNewTeacherGradeLevel(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                >
                  {CLASS_OPTIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label} ({c.band})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md transition disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? 'Provisioning Staff...' : 'Provision Teacher Account'}
            </button>
          </form>
        )}

        {/* TAB 4: CLASS & PIN MANAGEMENT TOOLS */}
        {activeAdminTab === 'classes' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
            {/* Class Enrollment Update */}
            <form onSubmit={handleUpdateStudentClass} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
              <h4 className="text-xs font-black uppercase text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-indigo-500" />
                <span>Update Student Class Enrollment</span>
              </h4>

              <div>
                <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-1">
                  Target Student
                </label>
                <select
                  value={manageStudentId}
                  onChange={(e) => {
                    setManageStudentId(e.target.value);
                    const match = (adminStudents.length > 0 ? adminStudents : allStudents).find((s) => s.id === e.target.value);
                    if (match) {
                      setUpdateGrade(match.gradeLevel || 'kindergarten');
                      setUpdateClassNameInput(match.className || '');
                    }
                  }}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white font-bold"
                >
                  {(adminStudents.length > 0 ? adminStudents : allStudents).map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({getClassDisplayLabel(s.gradeLevel)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-1">
                  New Class (Kindergarten to Grade 12)
                </label>
                <select
                  value={updateGrade}
                  onChange={(e) => setUpdateGrade(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white font-bold"
                >
                  {CLASS_OPTIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label} ({c.band})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-1">
                  Classroom Section Name
                </label>
                <input
                  type="text"
                  value={updateClassNameInput}
                  onChange={(e) => setUpdateClassNameInput(e.target.value)}
                  placeholder="e.g. Grade 4 - Alpha"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition"
              >
                Apply Class Enrollment Update
              </button>
            </form>

            {/* Admin Student PIN Reset */}
            <form onSubmit={handleAdminResetPin} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
              <h4 className="text-xs font-black uppercase text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-purple-500" />
                <span>Administrator Student PIN Reset</span>
              </h4>

              <div>
                <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-1">
                  Target Student
                </label>
                <select
                  value={manageStudentId}
                  onChange={(e) => setManageStudentId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white font-bold"
                >
                  {(adminStudents.length > 0 ? adminStudents : allStudents).map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.id})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-1">
                  New 4-Digit Security PIN
                </label>
                <input
                  type="password"
                  maxLength={4}
                  required
                  value={resetPinValue}
                  onChange={(e) => setResetPinValue(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 4 digits"
                  className="w-full px-4 py-2 rounded-xl text-center font-mono tracking-widest text-base font-bold bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white"
                />
                <span className="text-[10px] text-slate-400 block mt-1">
                  HMAC-SHA256 Peppered + Bcrypt Salted. Invalidates all active sessions for this learner.
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || resetPinValue.length !== 4}
                className="w-full py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-xs transition disabled:opacity-50"
              >
                Reset Learner PIN & Invalidate Sessions
              </button>
            </form>
          </div>
        )}
      </div>

      {/* RBAC MATRIX */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white font-fun flex items-center gap-2">
            <Key className="w-5 h-5 text-indigo-500" />
            <span>Role-Based Access Control (RBAC) Data Scoping</span>
          </h3>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Strict Middleware Enforced</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 uppercase font-black">
              <tr>
                <th className="p-3 rounded-l-xl">Role</th>
                <th className="p-3">Primary Functions</th>
                <th className="p-3">Data Access Scope</th>
                <th className="p-3 rounded-r-xl">Security Enforcement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  Administrator
                </td>
                <td className="p-3 text-slate-600 dark:text-slate-400">
                  User administration, database snapshots, audit log inspection
                </td>
                <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">
                  Global Tenant
                </td>
                <td className="p-3 text-slate-500">HTTP-Only Signed Session + Audit Event Logging</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-500" />
                  Instructor
                </td>
                <td className="p-3 text-slate-600 dark:text-slate-400">
                  Assigned class analytics, student mastery, intervention flags
                </td>
                <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">
                  Assigned Classes Only (e.g. Grade 3 - Alpha)
                </td>
                <td className="p-3 text-slate-500">TeacherClass & ClassEnrollment DB Checks</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  Parent
                </td>
                <td className="p-3 text-slate-600 dark:text-slate-400">
                  Child learning progress, screen limits, milestone tracking
                </td>
                <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">
                  Verified Linked Children Only (Leo & Maya)
                </td>
                <td className="p-3 text-slate-500">Verified ParentChildRelation Table Validation</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  Student
                </td>
                <td className="p-3 text-slate-600 dark:text-slate-400">
                  Curriculum quests, AI tutor, adaptive exercises
                </td>
                <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">
                  Strictly Own Profile & Records
                </td>
                <td className="p-3 text-slate-500">Cross-student access rejected with 403 Forbidden</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* REAL AUDIT EVENT TRAIL & PERSISTENT SNAPSHOTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* AUDIT LOG TABLE */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-fun flex items-center gap-2">
              <History className="w-4 h-4 text-purple-500" />
              <span>Database Audit Log (Recent Events)</span>
            </h3>
            <button
              onClick={fetchAdminData}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Refresh</span>
            </button>
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto">
            {loadingLogs ? (
              <div className="text-xs text-slate-400 py-6 text-center">Loading audit log entries...</div>
            ) : auditLogs.length === 0 ? (
              <div className="text-xs text-slate-400 py-6 text-center">No recent audit events.</div>
            ) : (
              auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 text-xs flex items-center justify-between"
                >
                  <div>
                    <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                      <span className="px-1.5 py-0.5 rounded text-[10px] uppercase font-mono font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                        {log.action}
                      </span>
                      <span className="text-[11px] text-slate-500">({log.actorRole})</span>
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate max-w-xs">
                      {log.resource}
                    </div>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono text-right">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* CLOUD SNAPSHOTS */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-fun">
              Auditable Database Snapshots
            </h3>
            <button
              onClick={handleCreateSnapshot}
              disabled={isCreatingSnapshot}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition cursor-pointer"
            >
              {isCreatingSnapshot ? 'Creating...' : '+ Create Snapshot'}
            </button>
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto">
            {snapshots.map((snap) => (
              <div
                key={snap.id}
                className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    {snap.time || snap.createdAt?.slice(0, 16) || 'Just now'}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">{snap.checksum}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-500">{snap.records} records</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                    SHA-256
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-800 dark:text-amber-300 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Every administrative snapshot generates a cryptographic SHA-256 integrity digest and is permanently logged to the audit table.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
