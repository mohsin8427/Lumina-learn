import React, { useState, useRef, useEffect } from 'react';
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
  Users,
  ChevronDown,
  Check,
  Settings,
  User,
  Music,
  Target,
  Heart,
  FileText,
  Menu,
  X,
} from 'lucide-react';
import { BiometricModal } from './BiometricModal';
import { NotificationPanel } from './NotificationPanel';

interface HeaderProps {
  onOpenBadges?: () => void;
  onOpenStudySession?: () => void;
}

export const Header: React.FC<HeaderProps> = () => {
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
    readAloud,
    notifications,
    currentView,
    setCurrentView,
    openAiTutor,
  } = useApp();

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingRole, setPendingRole] = useState<UserRole | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [cohortDropdownOpen, setCohortDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cohortMenuRef = useRef<HTMLDivElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const unreadNotifsCount = notifications.filter((n) => !n.read).length;

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cohortMenuRef.current && !cohortMenuRef.current.contains(event.target as Node)) {
        setCohortDropdownOpen(false);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleRoleSelect = (targetRole: UserRole) => {
    sounds.playPop();
    setProfileDropdownOpen(false);
    setMobileMenuOpen(false);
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

  const handleCohortSelect = (studentId: string) => {
    sounds.playPop();
    setActiveStudentId(studentId);
    setCohortDropdownOpen(false);
    setMobileMenuOpen(false);
    setCurrentView('main');
    const matched = allStudents.find((s) => s.id === studentId);
    if (matched) {
      readAloud(`Switched to ${matched.name}'s class, ${matched.className || matched.gradeLevel}.`);
    }
  };

  const navItems = [
    { id: 'main', label: 'Curriculum', icon: null },
    { id: 'rhymes', label: 'Rhymes & Audio', icon: '🎵' },
    { id: 'quests', label: 'Daily Quests', icon: '🎯' },
    { id: 'pet-room', label: 'Study Pet', icon: '🐾' },
    { id: 'study-session', label: 'Group Study', icon: '👥' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18 gap-4">
            {/* LEFT: BRAND & CLASS COHORT DROPDOWN */}
            <div className="flex items-center gap-3 shrink-0">
              {/* Brand Logo */}
              <button
                onClick={() => {
                  sounds.playPop();
                  setActiveRole('student');
                  setCurrentView('main');
                }}
                className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
              >
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-tr from-amber-400 via-rose-400 to-indigo-500 flex items-center justify-center text-white text-xl shadow-sm group-hover:scale-105 transition">
                  ✨
                </div>
                <div className="hidden sm:block">
                  <div className="text-lg md:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white font-fun leading-none">
                    Lumina<span className="text-indigo-600 dark:text-indigo-400">Learn</span>
                  </div>
                  <div className="text-[10px] font-semibold text-slate-400 tracking-wide mt-0.5">
                    Pre-K to Grade 12
                  </div>
                </div>
              </button>

              {/* Class Cohort Switcher Dropdown (Replaces the bulky 4-pill cluster) */}
              {activeRole === 'student' && (
                <div className="relative" ref={cohortMenuRef}>
                  <button
                    onClick={() => {
                      sounds.playPop();
                      setCohortDropdownOpen(!cohortDropdownOpen);
                    }}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/70 dark:hover:bg-slate-700/70 text-slate-700 dark:text-slate-200 transition text-xs font-bold border border-slate-200/60 dark:border-slate-700 cursor-pointer"
                    title="Switch Class Cohort"
                  >
                    <span className="text-base select-none">{activeStudent.avatar}</span>
                    <div className="text-left hidden md:block">
                      <div className="leading-tight font-extrabold text-slate-900 dark:text-white">
                        {activeStudent.className ? activeStudent.className.split('·')[0].trim() : activeStudent.name}
                      </div>
                      <div className="text-[10px] text-slate-500 font-normal leading-none">
                        {activeStudent.name.split(' ')[0]} · {activeStudent.gradeLevel.replace('-', ' ')}
                      </div>
                    </div>
                    <span className="md:hidden font-bold">{activeStudent.name.split(' ')[0]}</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${cohortDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {cohortDropdownOpen && (
                    <div className="absolute left-0 mt-2 w-72 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 py-2 z-50 animate-fadeIn">
                      <div className="px-3.5 py-1.5 text-[11px] font-bold uppercase text-slate-400 tracking-wider">
                        Select Classroom Cohort
                      </div>

                      <div className="space-y-1 px-1.5">
                        {allStudents.map((st) => {
                          const isSelected = st.id === activeStudent.id;
                          return (
                            <button
                              key={st.id}
                              onClick={() => handleCohortSelect(st.id)}
                              className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition ${
                                isSelected
                                  ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold'
                                  : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-2xl">{st.avatar}</span>
                                <div>
                                  <div className="text-xs font-extrabold leading-tight">
                                    {st.name}
                                  </div>
                                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                    {st.className || st.gradeLevel}
                                  </div>
                                </div>
                              </div>
                              {isSelected && <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* CENTER: CLEAN NAVIGATION TABS (Zero-Pill Discipline, Subtle Underline) */}
            {activeRole === 'student' && (
              <nav className="hidden xl:flex items-center gap-1">
                {navItems.map((item) => {
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        sounds.playPop();
                        setCurrentView(item.id as any);
                      }}
                      className={`px-3.5 py-2 text-xs font-bold transition-colors relative flex items-center gap-1.5 cursor-pointer ${
                        isActive
                          ? 'text-indigo-600 dark:text-indigo-400 font-black'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {item.icon && <span>{item.icon}</span>}
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-indigo-600 dark:bg-indigo-400 rounded-full" />
                      )}
                    </button>
                  );
                })}
              </nav>
            )}

            {/* RIGHT: COMPACT, PROFESSIONAL UTILITY CLUSTER */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* NVIDIA Nemotron AI Tutor Launcher */}
              <button
                onClick={openAiTutor}
                title="Ask Nemo (NVIDIA Nemotron AI Tutor)"
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-indigo-500/10 hover:from-emerald-500/20 hover:to-teal-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs font-bold transition cursor-pointer shadow-xs"
              >
                <span className="text-base leading-none">🦉</span>
                <span className="hidden sm:inline">Ask Nemo</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse hidden sm:inline" />
              </button>

              {/* Stars Trophy Badge (Clickable to open cabinet) */}
              {activeRole === 'student' && (
                <button
                  onClick={() => {
                    sounds.playPop();
                    setCurrentView('badges');
                  }}
                  title="View Badge Cabinet & Honors"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 hover:bg-amber-100 transition border border-amber-200/70 dark:border-amber-800/60 text-xs font-black cursor-pointer"
                >
                  <Trophy className="w-3.5 h-3.5 text-amber-500" />
                  <span>{activeStudent.stars}</span>
                  <span className="text-[10px] text-amber-500 font-normal">⭐</span>
                </button>
              )}

              {/* Quiet Voice Guide Icon Button (Takes 36px instead of massive text button) */}
              <button
                onClick={() =>
                  readAloud(
                    `LuminaLearn Academy. Current student is ${activeStudent.name}, ${activeStudent.className || activeStudent.gradeLevel}. Select a lesson to begin!`
                  )
                }
                title="Voice Guidance (Read Page Aloud)"
                className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center transition cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>

              {/* Notification Bell */}
              <button
                onClick={() => {
                  sounds.playPop();
                  setNotificationsOpen(true);
                }}
                className="relative w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center transition cursor-pointer"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifsCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
                )}
              </button>

              {/* Theme Toggle */}
              <button
                onClick={() => {
                  sounds.playPop();
                  setIsDarkMode(!isDarkMode);
                }}
                className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center transition cursor-pointer"
                title={isDarkMode ? 'Light Mode' : 'Night Mode (Dark)'}
              >
                {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-500" />}
              </button>

              {/* USER PROFILE & ROLE DROPDOWN (Replaces the 4 bulky role buttons and standalone online button) */}
              <div className="relative" ref={profileMenuRef}>
                <button
                  onClick={() => {
                    sounds.playPop();
                    setProfileDropdownOpen(!profileDropdownOpen);
                  }}
                  className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition text-xs font-bold border border-slate-200/60 dark:border-slate-700 cursor-pointer"
                  title="Switch Role or Portal"
                >
                  <span className="text-base select-none">
                    {activeRole === 'student' ? '🎒' : activeRole === 'parent' ? '🛡️' : activeRole === 'instructor' ? '🎓' : '⚙️'}
                  </span>
                  <span className="hidden sm:inline font-bold capitalize">
                    {activeRole === 'instructor' ? 'Teacher' : activeRole}
                  </span>
                  {/* Subtle online connectivity dot */}
                  <span
                    className={`w-2 h-2 rounded-full ${isOffline ? 'bg-rose-500' : 'bg-emerald-500'}`}
                    title={isOffline ? 'Offline mode active' : 'Online mode'}
                  />
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${profileDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Profile & Role Dropdown Menu */}
                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 py-2 z-50 animate-fadeIn">
                    <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800">
                      <div className="text-xs font-black text-slate-900 dark:text-white">
                        {activeStudent.name}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Current Mode: <strong className="capitalize text-indigo-600 dark:text-indigo-400">{activeRole}</strong>
                      </div>
                    </div>

                    <div className="px-3.5 py-1.5 text-[10px] font-bold uppercase text-slate-400 tracking-wider">
                      Switch Portal
                    </div>

                    <div className="space-y-0.5 px-1.5">
                      {[
                        { id: 'student', label: 'Learner Mode', sub: 'Interactive lessons & games', icon: '🎒' },
                        { id: 'parent', label: 'Parent Dashboard', sub: 'Screen time & COPPA settings', icon: '🛡️' },
                        { id: 'instructor', label: 'Teacher Dashboard', sub: 'Rosters, mastery & feedback', icon: '🎓' },
                        { id: 'admin', label: 'Admin Portal', sub: 'RBAC & institution controls', icon: '⚙️' },
                      ].map((r) => {
                        const isCurrent = activeRole === r.id;
                        return (
                          <button
                            key={r.id}
                            onClick={() => handleRoleSelect(r.id as UserRole)}
                            className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition ${
                              isCurrent
                                ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold'
                                : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="text-xl">{r.icon}</span>
                              <div>
                                <div className="text-xs font-bold leading-tight">{r.label}</div>
                                <div className="text-[10px] text-slate-400">{r.sub}</div>
                              </div>
                            </div>
                            {isCurrent && <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 px-3 flex items-center justify-between text-xs">
                      <button
                        onClick={toggleOfflineSimulation}
                        className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1.5 cursor-pointer"
                      >
                        {isOffline ? <WifiOff className="w-3.5 h-3.5 text-rose-500" /> : <Wifi className="w-3.5 h-3.5 text-emerald-500" />}
                        <span>{isOffline ? 'Offline Mode (Click to test online)' : 'Online (Click to test offline)'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Hamburger Menu Button (for small viewports) */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center transition"
                title="Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* MOBILE NAVIGATION DRAWER (Collapses gracefully on small screens) */}
          {mobileMenuOpen && (
            <div className="xl:hidden py-3 border-t border-slate-100 dark:border-slate-800 space-y-1 animate-fadeIn">
              {navItems.map((item) => {
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      sounds.playPop();
                      setCurrentView(item.id as any);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition text-left ${
                      isActive
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item.icon && <span>{item.icon}</span>}
                    <span>{item.label}</span>
                  </button>
                );
              })}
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
