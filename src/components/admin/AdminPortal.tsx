import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import {
  ShieldAlert,
  Server,
  Key,
  Database,
  RefreshCw,
  CheckCircle,
  FileCheck,
  UserCheck,
  Lock,
} from 'lucide-react';

export const AdminPortal: React.FC = () => {
  const { allStudents, syncStatus, lastSyncTime, triggerCloudSync } = useApp();
  const [sisSyncing, setSisSyncing] = useState(false);
  const [sisLastSync, setSisLastSync] = useState('Today at 07:15 AM');
  const [snapshots, setSnapshots] = useState([
    { id: 'snap-1', time: '2026-10-12 23:00', records: 142, checksum: 'sha256-8f3a9e...' },
    { id: 'snap-2', time: '2026-10-11 23:00', records: 138, checksum: 'sha256-4c1b2d...' },
  ]);

  const handleSyncSIS = () => {
    sounds.playPop();
    setSisSyncing(true);
    setTimeout(() => {
      setSisSyncing(false);
      setSisLastSync('Just now');
      sounds.playCelebration();
    }, 1500);
  };

  const handleCreateSnapshot = () => {
    sounds.playPop();
    const newSnap = {
      id: `snap-${Date.now()}`,
      time: new Date().toISOString().replace('T', ' ').slice(0, 16),
      records: allStudents.length * 15,
      checksum: `sha256-${Math.random().toString(36).substring(2, 10)}...`,
    };
    setSnapshots([newSnap, ...snapshots]);
    triggerCloudSync();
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
            Role-Based Access Control (RBAC), LMS Integrations, and Encrypted Cloud Snapshots.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
          <CheckCircle className="w-4 h-4" />
          <span>COPPA & FERPA Audited</span>
        </div>
      </div>

      {/* RBAC MATRIX */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white font-fun flex items-center gap-2">
            <Key className="w-5 h-5 text-indigo-500" />
            <span>Role-Based Access Control (RBAC) Privileges</span>
          </h3>
          <span className="text-xs font-bold text-slate-400">Strict Least-Privilege Standard</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 uppercase font-black">
              <tr>
                <th className="p-3 rounded-l-xl">Role</th>
                <th className="p-3">Primary Functions</th>
                <th className="p-3">Data Access Scope</th>
                <th className="p-3 rounded-r-xl">Security Guardrail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  Administrator
                </td>
                <td className="p-3 text-slate-600 dark:text-slate-400">
                  User provisioning, SIS / LMS sync, encrypted audit logs
                </td>
                <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">
                  Global School Tenant
                </td>
                <td className="p-3 text-slate-500">Biometric / Multi-Factor Enforced</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-500" />
                  Instructor
                </td>
                <td className="p-3 text-slate-600 dark:text-slate-400">
                  Curriculum adjustments, performance tracking, feedback notes
                </td>
                <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">
                  Assigned Class Cohorts
                </td>
                <td className="p-3 text-slate-500">Classroom Scoped Only</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  Parent / Guardian
                </td>
                <td className="p-3 text-slate-600 dark:text-slate-400">
                  Screen time management, bedtime curfews, teacher communication
                </td>
                <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">
                  Only Registered Family Wards
                </td>
                <td className="p-3 text-slate-500">4-Digit Parent PIN Gate</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Student Learner
                </td>
                <td className="p-3 text-slate-600 dark:text-slate-400">
                  Interactive gameplay, badge achievements, peer study sessions
                </td>
                <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">
                  Own Learning Profile
                </td>
                <td className="p-3 text-slate-500">Ad-Free COPPA Protected</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* LMS & SCHOOL PLATFORM INTEGRATION CONNECTORS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-fun">
              School Management System (SIS / LMS) Sync
            </h3>
            <span className="text-xs font-bold text-emerald-600">Connected</span>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🏫</span>
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Google Classroom Sync
                  </div>
                  <div className="text-[11px] text-slate-500">Auto-sync course rosters and assignments</div>
                </div>
              </div>
              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded-lg">
                Active
              </span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎓</span>
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Canvas LMS Integration
                  </div>
                  <div className="text-[11px] text-slate-500">Gradebook standard pass-through API</div>
                </div>
              </div>
              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded-lg">
                Active
              </span>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
            <span>Last automated sync: {sisLastSync}</span>
            <button
              onClick={handleSyncSIS}
              disabled={sisSyncing}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-bold transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${sisSyncing ? 'animate-spin' : ''}`} />
              <span>{sisSyncing ? 'Syncing...' : 'Sync SIS Now'}</span>
            </button>
          </div>
        </div>

        {/* CLOUD BACKUP SNAPSHOTS */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-fun">
              Encrypted Cloud Backup Snapshots
            </h3>
            <button
              onClick={handleCreateSnapshot}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition"
            >
              + Create Snapshot
            </button>
          </div>

          <div className="space-y-2 max-h-48 overflow-y-auto">
            {snapshots.map((snap) => (
              <div
                key={snap.id}
                className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    {snap.time}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">{snap.checksum}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-500">{snap.records} records</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                    AES-256
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
