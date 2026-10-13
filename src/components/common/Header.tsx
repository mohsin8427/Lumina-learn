import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole, GradeLevel } from '../../types';
import { sounds } from '../../utils/audio';
import {
  Sparkles,
  Moon,
  Sun,
  Wifi,
  WifiOff,
  Bell,
  Trophy,
  Shield,
  GraduationCap,
  Volume2,
  VolumeX,
  RefreshCw,
  Fingerprint,
  Users,
  Compass,
} from 'lucide-react';
import { BiometricModal } from './BiometricModal';
import { NotificationPanel } from './NotificationPanel';

interface HeaderProps {
  onOpenBadges?: () => void;
  onOpenStudySession?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBadges, onOpenStudySession }) => {
  const {
    activeRole,
    setActiveRole,
    activeStudent,
    allStudents,
    setActiveStudentId,
    updateStudent,
    isDarkMode,
    setIsDarkMode,
    isOffline,
    toggleOfflineSimulation,
    syncStatus,
    triggerCloudSync,
    parentSettings,
    updateParentSettings,
    readAloud,
    notifications,
    setCurrentView,
  } = useApp();

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingRole, setPendingRole] = useState<UserRole | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const unreadNotifsCount = notifications.filter((n) => !n.read).length;

  const handleRoleClick = (targetRole: UserRole) => {
    sounds.playPop();
    if (targetRole === activeRole) return;

    if (targetRole === 'parent' || targetRole === 'admin' || targetRole === 'instructor') {
      setPendingRole(targetRole);
      setAuthModalOpen(true);
    } else {
      setActiveRole(targetRole);
    }
  };

  const handleAuthSuccess = () => {
    if (pendingRole) {
      setActiveRole(pendingRole);
      setPendingRole(null);
    }
    setAuthModalOpen(false);
  };

  const handleGradeLevelChange = (newGrade: GradeLevel) => {
    sounds.playPop();
    const matchingStudent = allStudents.find((s) => s.gradeLevel === newGrade);
    if (matchingStudent) {
      setActiveStudentId(matchingStudent.id);
    } else {
      updateStudent({ gradeLevel: newGrade });
    }
    setCurrentView('main');
    readAloud(`Switched learning path to ${newGrade.replace('-', ' ')} tier.`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20 gap-2">
            {/* Logo and Brand */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  sounds.playPop();
                  setActiveRole('student');
                  setCurrentView('main');
                }}
                className="flex items-center gap-2.5 text-left group cursor-pointer"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-400 to-indigo-500 flex items-center justify-center text-white text-2xl shadow-md group-hover:scale-105 transition">
                  ✨
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-black tracking-tight text-slate-900 dark:text-white font-fun">
                    Lumina<span className="text-indigo-600 dark:text-indigo-400">Learn</span>
                  </div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider hidden sm:block">
                    Adaptive Academy · Pre-K to Grade 12
                  </div>
                </div>
              </button>

              {/* Read Aloud button for non-readers */}
              <button
                onClick={() =>
                  readAloud(
                    `LuminaLearn Academy. Current student is ${activeStudent.name}, ${activeStudent.gradeLevel.replace(
                      '-',
                      ' '
                    )}. Tap a module to start!`
                  )
                }
                title="Read Page Aloud (Voice Guidance)"
                className="p-2 rounded-xl bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 transition flex items-center gap-1 text-xs font-bold"
              >
                <Volume2 className="w-4 h-4" />
                <span className="hidden md:inline">Voice Assistant</span>
              </button>
            </div>

            {/* Centered Developmental Grade Selector (when in student role) */}
            {activeRole === 'student' && (
              <div className="hidden lg:flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
                {(
                  [
                    { id: 'pre-primary', label: '🌱 Kindergarten', sub: 'Leo' },
                    { id: 'primary', label: '🚀 Primary (1–5)', sub: 'Maya' },
                    { id: 'middle-school', label: '🔬 Middle (6–8)', sub: 'Samir' },
                    { id: 'high-school', label: '🎓 High School (9–12)', sub: 'Elena' },
                  ] as { id: GradeLevel; label: string; sub: string }[]
                ).map((g) => (
                  <button
                    key={g.id}
                    onClick={() => handleGradeLevelChange(g.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black transition flex items-center gap-1.5 ${
                      activeStudent.gradeLevel === g.id
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm ring-1 ring-slate-300 dark:ring-slate-600'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    <span>{g.label}</span>
                    <span className="text-[10px] font-semibold text-slate-400">({g.sub})</span>
                  </button>
                ))}
              </div>
            )}

            {/* Right Action Icons & Role Switcher */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* Kids Rhymes Sing-Along Button */}
              {activeRole === 'student' && (
                <button
                  onClick={() => {
                    sounds.playPop();
                    setCurrentView('rhymes');
                  }}
                  title="Sing-Along Nursery Rhymes"
                  className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900 transition flex items-center gap-1 text-xs font-bold cursor-pointer"
                >
                  <span>🎵</span>
                  <span className="hidden xl:inline">Rhymes</span>
                </button>
              )}

              {/* Companion Pet Sanctuary Button */}
              {activeRole === 'student' && (
                <button
                  onClick={() => {
                    sounds.playPop();
                    setCurrentView('pet-room');
                  }}
                  title="Companion Pet Sanctuary"
                  className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900 transition flex items-center gap-1 text-xs font-bold cursor-pointer"
                >
                  <span>🐾</span>
                  <span className="hidden xl:inline">My Pet</span>
                </button>
              )}

              {/* Daily Quests Button */}
              {activeRole === 'student' && (
                <button
                  onClick={() => {
                    sounds.playPop();
                    setCurrentView('quests');
                  }}
                  title="Daily Quests & Mystery Chest"
                  className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900 transition flex items-center gap-1 text-xs font-bold cursor-pointer"
                >
                  <span>🎯</span>
                  <span className="hidden xl:inline">Quests</span>
                </button>
              )}

              {/* Group Study Session Button */}
              {activeRole === 'student' && (
                <button
                  onClick={() => {
                    sounds.playPop();
                    setCurrentView('study-session');
                  }}
                  title="Peer Collaboration Room"
                  className="p-2 rounded-xl bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900 transition flex items-center gap-1 text-xs font-bold cursor-pointer"
                >
                  <Users className="w-4 h-4" />
                  <span className="hidden xl:inline">Group Study</span>
                </button>
              )}

              {/* Badges Cabinet Button */}
              {activeRole === 'student' && (
                <button
                  onClick={() => {
                    sounds.playPop();
                    setCurrentView('badges');
                  }}
                  title="View Badge Cabinet"
                  className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900 transition flex items-center gap-1.5 text-xs font-black cursor-pointer"
                >
                  <Trophy className="w-4 h-4" />
                  <span>{activeStudent.stars} ⭐</span>
                </button>
              )}

              {/* Offline mode button */}
              <button
                onClick={toggleOfflineSimulation}
                title={isOffline ? 'Offline mode active - Click to reconnect' : 'Online - Click to test offline mode'}
                className={`p-2 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                  isOffline
                    ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border border-rose-300'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {isOffline ? <WifiOff className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
                <span className="hidden sm:inline">{isOffline ? 'Offline' : 'Online'}</span>
              </button>

              {/* Notifications Button */}
              <button
                onClick={() => {
                  sounds.playPop();
                  setNotificationsOpen(true);
                }}
                className="relative p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 transition"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center">
                    {unreadNotifsCount}
                  </span>
                )}
              </button>

              {/* Dark mode toggle */}
              <button
                onClick={() => {
                  sounds.playPop();
                  setIsDarkMode(!isDarkMode);
                }}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 transition"
                title={isDarkMode ? 'Switch to Light Mode' : 'Night Mode (Dark)'}
              >
                {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-500" />}
              </button>

              {/* Role Switcher Pill Container */}
              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl ml-1">
                {(
                  [
                    { id: 'student', label: 'Learner', icon: '🎒' },
                    { id: 'parent', label: 'Parent', icon: '🛡️' },
                    { id: 'instructor', label: 'Teacher', icon: '🎓' },
                    { id: 'admin', label: 'Admin', icon: '⚙️' },
                  ] as { id: UserRole; label: string; icon: string }[]
                ).map((r) => (
                  <button
                    key={r.id}
                    onClick={() => handleRoleClick(r.id)}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                      activeRole === r.id
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <span>{r.icon}</span>
                    <span className="hidden sm:inline">{r.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Grade Level Bar */}
          {activeRole === 'student' && (
            <div className="flex lg:hidden items-center justify-between pb-3 overflow-x-auto gap-2">
              <span className="text-[11px] font-bold text-slate-400 shrink-0">Stage:</span>
              <div className="flex gap-1">
                {(
                  [
                    { id: 'pre-primary', label: '🌱 Kindergarten' },
                    { id: 'primary', label: '🚀 Primary (1–5)' },
                    { id: 'middle-school', label: '🔬 Middle (6–8)' },
                    { id: 'high-school', label: '🎓 High (9–12)' },
                  ] as { id: GradeLevel; label: string }[]
                ).map((g) => (
                  <button
                    key={g.id}
                    onClick={() => handleGradeLevelChange(g.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 transition ${
                      activeStudent.gradeLevel === g.id
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Security Biometric / PIN Auth Modal */}
      <BiometricModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        targetRole={pendingRole || 'parent'}
        onSuccess={handleAuthSuccess}
      />

      {/* Notifications Drawer */}
      <NotificationPanel
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />
    </>
  );
};
