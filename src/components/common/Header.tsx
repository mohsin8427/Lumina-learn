import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import {
  Sparkles,
  Moon,
  Sun,
  Wifi,
  WifiOff,
  Bell,
  Trophy,
  Volume2,
  ChevronDown,
  Check,
  User,
  Menu,
  X,
  LogOut,
  GraduationCap,
  Shield,
  Settings,
} from 'lucide-react';
import { NotificationPanel } from './NotificationPanel';

interface HeaderProps {
  onOpenBadges?: () => void;
  onOpenStudySession?: () => void;
}

export const Header: React.FC<HeaderProps> = () => {
  const {
    activeStudent,
    allStudents,
    setActiveStudentId,
    isDarkMode,
    setIsDarkMode,
    isOffline,
    toggleOfflineSimulation,
    readAloud,
    notifications,
    currentView,
    setCurrentView,
    openAiTutor,
    currentUser,
    logout,
    currentPath,
    navigate,
  } = useApp();

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [cohortDropdownOpen, setCohortDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cohortMenuRef = useRef<HTMLDivElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const unreadNotifsCount = notifications.filter((n) => !n.read).length;

  // Determine if current screen is public landing or login page
  const isPublicPage =
    !currentUser ||
    currentPath === '/' ||
    currentPath === '/login' ||
    currentPath === '/login/student' ||
    currentPath === '/login/parent';

  const isStudentPortal = !isPublicPage && currentUser?.role === 'student';
  const isParentPortal = !isPublicPage && currentUser?.role === 'parent';
  const isStaffPortal = !isPublicPage && (currentUser?.role === 'instructor' || currentUser?.role === 'admin');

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

  // =========================================================================
  // 1. MINIMAL PUBLIC HEADER (Unauthenticated, /, /login, /login/student, /login/parent)
  // Zero learner name, zero avatar, zero class selector, zero points, zero student tabs, zero role dropdown
  // =========================================================================
  if (isPublicPage) {
    return (
      <>
        <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 md:h-18 gap-4">
              {/* Brand Logo */}
              <button
                onClick={() => {
                  sounds.playPop();
                  navigate('/');
                }}
                className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
              >
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-tr from-amber-400 via-rose-400 to-indigo-500 flex items-center justify-center text-white text-xl shadow-sm group-hover:scale-105 transition">
                  ✨
                </div>
                <div>
                  <div className="text-lg md:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white font-fun leading-none">
                    Lumina<span className="text-indigo-600 dark:text-indigo-400">Learn</span>
                  </div>
                  <div className="text-[10px] font-semibold text-slate-400 tracking-wide mt-0.5">
                    Pre-K to Grade 12
                  </div>
                </div>
              </button>

              {/* Public Portal Visual Indicator (Desktop only) */}
              <div className="hidden md:flex items-center gap-2">
                {currentPath === '/login/student' && (
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 flex items-center gap-1.5 shadow-xs">
                    <span>🎒</span> Student Academy Login
                  </span>
                )}
                {currentPath === '/login/parent' && (
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5 shadow-xs">
                    <span>🛡️</span> Parent Portal Login
                  </span>
                )}
                {currentPath === '/login' && (
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 flex items-center gap-1.5 shadow-xs">
                    <span>🔐</span> Faculty & Staff Login
                  </span>
                )}
                {currentPath === '/' && (
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Adaptive Learning Gateway</span>
                  </span>
                )}
              </div>

              {/* Public Navigation Utilities */}
              <div className="flex items-center gap-2 sm:gap-3">
                {/* Contextual portal switch buttons */}
                {currentPath === '/login/student' && (
                  <button
                    onClick={() => {
                      sounds.playPop();
                      navigate('/login/parent');
                    }}
                    className="text-xs font-bold px-3 py-1.5 rounded-xl text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 border border-emerald-200 dark:border-emerald-800 transition cursor-pointer"
                  >
                    Parent Portal →
                  </button>
                )}
                {currentPath === '/login/parent' && (
                  <button
                    onClick={() => {
                      sounds.playPop();
                      navigate('/login/student');
                    }}
                    className="text-xs font-bold px-3 py-1.5 rounded-xl text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 border border-indigo-200 dark:border-indigo-800 transition cursor-pointer"
                  >
                    Student Academy →
                  </button>
                )}
                {(currentPath === '/' || currentPath === '/login') && (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        sounds.playPop();
                        navigate('/login/student');
                      }}
                      className="text-xs font-bold px-2.5 py-1.5 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                    >
                      Student Login
                    </button>
                    <button
                      onClick={() => {
                        sounds.playPop();
                        navigate('/login/parent');
                      }}
                      className="text-xs font-bold px-2.5 py-1.5 rounded-xl text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 border border-emerald-200/60 dark:border-emerald-800 transition cursor-pointer"
                    >
                      Parent Login
                    </button>
                  </div>
                )}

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

                {/* Network Connectivity */}
                <button
                  onClick={() => {
                    sounds.playPop();
                    toggleOfflineSimulation();
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold transition border cursor-pointer ${
                    isOffline
                      ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800'
                      : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                  }`}
                  title={isOffline ? 'Offline mode active (Click to test online)' : 'Online mode active (Click to test offline)'}
                >
                  {isOffline ? (
                    <>
                      <WifiOff className="w-3.5 h-3.5 text-rose-500" />
                      <span className="hidden sm:inline">Offline</span>
                    </>
                  ) : (
                    <>
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <Wifi className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span className="hidden sm:inline">Online</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Offline Notice Banner */}
        {isOffline && (
          <div className="bg-rose-500 text-white text-xs font-bold py-1.5 px-4 text-center flex items-center justify-center gap-2 shadow-inner">
            <WifiOff className="w-4 h-4 shrink-0" />
            <span>Offline Mode Active: Local features available; server synchronization deferred.</span>
            <button
              onClick={toggleOfflineSimulation}
              className="underline hover:text-rose-100 ml-2 font-black cursor-pointer"
            >
              Reconnect
            </button>
          </div>
        )}
      </>
    );
  }

  // =========================================================================
  // 2. AUTHENTICATED PORTALS (Student, Parent, Faculty, Administrator)
  // Strictly role-isolated based on authoritative currentUser.role
  // =========================================================================
  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18 gap-4">
            {/* LEFT: BRAND & ROLE BADGE */}
            <div className="flex items-center gap-3 shrink-0">
              {/* Brand Logo */}
              <button
                onClick={() => {
                  sounds.playPop();
                  if (isStudentPortal) {
                    setCurrentView('main');
                    navigate('/student');
                  } else if (isParentPortal) {
                    navigate('/parent');
                  } else if (currentUser?.role === 'instructor') {
                    navigate('/teacher');
                  } else if (currentUser?.role === 'admin') {
                    navigate('/admin');
                  } else {
                    navigate('/');
                  }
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

              {/* 2.1 STUDENT ROLE: LOCKED PERSONAL LEARNER BADGE (Zero Peer Dropdown) */}
              {isStudentPortal && (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/50 border border-indigo-200/70 dark:border-indigo-800/60 select-none shadow-xs">
                  <span className="text-lg select-none">{activeStudent.avatar}</span>
                  <div className="text-left">
                    <div className="leading-tight font-extrabold text-xs text-indigo-950 dark:text-indigo-200">
                      {activeStudent.name}
                    </div>
                    <div className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 leading-none">
                      {activeStudent.className || activeStudent.gradeLevel.replace('-', ' ')}
                    </div>
                  </div>
                </div>
              )}

              {/* 2.2 PARENT ROLE: GUARDIAN BADGE */}
              {isParentPortal && (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-800/60 select-none shadow-xs">
                  <span className="text-lg select-none">🛡️</span>
                  <div className="text-left">
                    <div className="leading-tight font-extrabold text-xs text-emerald-950 dark:text-emerald-200">
                      {currentUser?.name || 'Guardian'}
                    </div>
                    <div className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 leading-none">
                      Parent Portal · Family Oversight
                    </div>
                  </div>
                </div>
              )}

              {/* 2.3 INSTRUCTOR / ADMIN ROLES: CLASSROOM COHORT ROSTER SELECTOR */}
              {isStaffPortal && (() => {
                const teacherAssignedClasses = currentUser?.assignedClasses || [];
                const teacherClassNames = Array.isArray(teacherAssignedClasses)
                  ? teacherAssignedClasses.map((c: any) => c.className || c)
                  : [];
                const staffAccessibleStudents =
                  currentUser?.role === 'instructor' && teacherClassNames.length > 0
                    ? allStudents.filter((st) => teacherClassNames.includes(st.className))
                    : allStudents;

                return (
                  <div className="relative" ref={cohortMenuRef}>
                    <button
                      onClick={() => {
                        sounds.playPop();
                        setCohortDropdownOpen(!cohortDropdownOpen);
                      }}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/70 dark:hover:bg-slate-700/70 text-slate-700 dark:text-slate-200 transition text-xs font-bold border border-slate-200/60 dark:border-slate-700 cursor-pointer"
                      title="Switch Class Roster"
                    >
                      <span className="text-base select-none">{activeStudent.avatar}</span>
                      <div className="text-left hidden md:block">
                        <div className="leading-tight font-extrabold text-slate-900 dark:text-white">
                          {activeStudent.className ? activeStudent.className.split('·')[0].trim() : activeStudent.name}
                        </div>
                        <div className="text-[10px] text-slate-500 font-normal leading-none">
                          Roster: {activeStudent.name.split(' ')[0]}
                        </div>
                      </div>
                      <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${cohortDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Dropdown Menu */}
                    {cohortDropdownOpen && (
                      <div className="absolute left-0 mt-2 w-72 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 py-2 z-50 animate-fadeIn">
                        <div className="px-3.5 py-1.5 text-[11px] font-bold uppercase text-slate-400 tracking-wider">
                          {currentUser?.role === 'instructor' ? 'Assigned Class Rosters' : 'Authorized Class Rosters'}
                        </div>

                        <div className="space-y-1 px-1.5">
                          {staffAccessibleStudents.length === 0 ? (
                            <div className="p-3 text-xs text-slate-500 italic text-center">
                              No assigned class rosters available.
                            </div>
                          ) : (
                            staffAccessibleStudents.map((st) => {
                              const isSelected = st.id === activeStudent.id;
                              return (
                                <button
                                  key={st.id}
                                  onClick={() => handleCohortSelect(st.id)}
                                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition cursor-pointer ${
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
                            })
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>

            {/* CENTER: ROLE-SPECIFIC NAVIGATION */}
            {/* Student Navigation Tabs */}
            {isStudentPortal && (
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

            {/* Parent Portal Center Label (No child games/distractions) */}
            {isParentPortal && (
              <div className="hidden lg:flex items-center gap-2 text-xs font-extrabold text-slate-600 dark:text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Parent Oversight Dashboard</span>
              </div>
            )}

            {/* Staff Portal Center Label */}
            {isStaffPortal && (
              <div className="hidden lg:flex items-center gap-2 text-xs font-extrabold text-slate-600 dark:text-slate-300">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                <span>{currentUser?.role === 'admin' ? 'Administrative Oversight Portal' : 'Educator Classroom Hub'}</span>
              </div>
            )}

            {/* RIGHT: COMPACT UTILITIES & ROLE PROFILE */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* Student Utilities */}
              {isStudentPortal && (
                <>
                  {/* NVIDIA Nemotron AI Tutor Launcher */}
                  <button
                    onClick={() => openAiTutor()}
                    title="Ask Nemo (NVIDIA Nemotron AI Tutor)"
                    className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-indigo-500/10 hover:from-emerald-500/20 hover:to-teal-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs font-bold transition cursor-pointer shadow-xs"
                  >
                    <span className="text-base leading-none">🦉</span>
                    <span className="hidden sm:inline">Ask Nemo</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse hidden sm:inline" />
                  </button>

                  {/* Stars Trophy Badge */}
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

                  {/* Quiet Voice Guide */}
                  <button
                    onClick={() =>
                      readAloud(
                        `LuminaLearn Academy. Welcome ${activeStudent.name}, ${activeStudent.className || activeStudent.gradeLevel}. Select a lesson to begin!`
                      )
                    }
                    title="Voice Guidance (Read Page Aloud)"
                    className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center transition cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </>
              )}

              {/* Notification Bell (for all authenticated portals) */}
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

              {/* Network Connectivity */}
              <button
                onClick={() => {
                  sounds.playPop();
                  toggleOfflineSimulation();
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold transition border cursor-pointer ${
                  isOffline
                    ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800'
                    : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                }`}
                title={isOffline ? 'Offline mode active (Click to test online)' : 'Live Online (Click to test offline)'}
              >
                {isOffline ? (
                  <>
                    <WifiOff className="w-3.5 h-3.5 text-rose-500" />
                    <span className="hidden sm:inline">Offline</span>
                  </>
                ) : (
                  <>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <Wifi className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="hidden sm:inline">Online</span>
                  </>
                )}
              </button>

              {/* AUTHENTICATED USER MENU (Shows role and reliable sign out) */}
              <div className="relative" ref={profileMenuRef}>
                <button
                  onClick={() => {
                    sounds.playPop();
                    setProfileDropdownOpen(!profileDropdownOpen);
                  }}
                  className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition text-xs font-bold border border-slate-200/60 dark:border-slate-700 cursor-pointer"
                  title="User Profile Menu"
                >
                  <span className="text-base select-none">
                    {isStudentPortal ? '🎒' : isParentPortal ? '🛡️' : currentUser?.role === 'instructor' ? '🎓' : '⚙️'}
                  </span>
                  <span className="hidden sm:inline font-bold">
                    {currentUser?.name ? currentUser.name.split(' ')[0] : 'Account'}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${profileDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Profile Dropdown Menu */}
                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 py-2 z-50 animate-fadeIn">
                    <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800">
                      <div className="text-xs font-black text-slate-900 dark:text-white">
                        {currentUser?.name}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Username: <strong className="text-indigo-600 dark:text-indigo-400">{currentUser?.username}</strong>
                      </div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mt-0.5">
                        Role: {currentUser?.role}
                      </div>
                    </div>

                    <div className="p-2 border-t border-slate-100 dark:border-slate-800">
                      <button
                        onClick={async () => {
                          sounds.playPop();
                          setProfileDropdownOpen(false);
                          await logout();
                        }}
                        className="w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-900/40 text-rose-600 dark:text-rose-300 font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out ({currentUser?.username})</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Hamburger (Student Navigation tabs only) */}
              {isStudentPortal && (
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="xl:hidden w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center transition cursor-pointer"
                  title="Navigation Menu"
                >
                  {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
              )}
            </div>
          </div>

          {/* MOBILE DRAWER (For student navigation tabs) */}
          {mobileMenuOpen && isStudentPortal && (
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

      {/* Offline Notice Banner */}
      {isOffline && (
        <div className="bg-rose-500 text-white text-xs font-bold py-1.5 px-4 text-center flex items-center justify-center gap-2 shadow-inner">
          <WifiOff className="w-4 h-4 shrink-0" />
          <span>
            Offline Mode Active: Live server synchronization deferred. Local learning activity is cached.
          </span>
          <button
            onClick={toggleOfflineSimulation}
            className="underline hover:text-rose-100 ml-2 font-black cursor-pointer"
          >
            Reconnect
          </button>
        </div>
      )}

      {/* Notifications Drawer */}
      <NotificationPanel
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />
    </>
  );
};
