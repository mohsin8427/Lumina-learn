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
} from 'lucide-react';

export const TeacherDashboard: React.FC = () => {
  const {
    allStudents,
    feedbacks,
    addTeacherFeedback,
    addNotification,
    unlockBadge,
    badges,
  } = useApp();

  const [selectedStudentId, setSelectedStudentId] = useState(allStudents[0].id);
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

  const filteredStudents = allStudents.filter((st) => {
    if (classFilter === 'all') return true;
    return st.gradeLevel === classFilter;
  });

  const selectedStudent = allStudents.find((s) => s.id === selectedStudentId) || allStudents[0];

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

              <div className="text-[10px] text-slate-400 italic mb-3">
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
            </div>
          </div>
        ))}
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
    </div>
  );
};
