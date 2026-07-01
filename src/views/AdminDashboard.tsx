/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserProfile, UserRole, SystemLog } from '../types';
import { INITIAL_SYSTEM_LOGS } from '../data';
import { 
  Shield, Users, Activity, Sliders, RefreshCw, CheckCircle, 
  AlertTriangle, Settings2, Trash2, Edit3, UserCheck, ShieldCheck 
} from 'lucide-react';
import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface AdminDashboardProps {
  user: UserProfile;
  onChangeRole: (role: UserRole) => void;
  onUpdateLogs: (newLog: SystemLog) => void;
}

export default function AdminDashboard({ user, onChangeRole, onUpdateLogs }: AdminDashboardProps) {
  const [logs, setLogs] = useState<SystemLog[]>(INITIAL_SYSTEM_LOGS);
  const [globalGuestLimit, setGlobalGuestLimit] = useState(3);
  const [globalRegLimit, setGlobalRegLimit] = useState(10);
  const [systemSpeedMultiplier, setSystemSpeedMultiplier] = useState(1.0);
  const [systemHealth, setSystemHealth] = useState<'healthy' | 'degraded' | 'maintenance'>('healthy');

  // Interactive mock users registry
  const [mockUsers, setMockUsers] = useState<UserProfile[]>([
    { uid: 'u1', email: 'ridhorahmatullah69@gmail.com', displayName: 'Ridho Rahmatullah', role: 'admin', dailyOperationsCount: 1, maxDailyOperations: Infinity, joinedDate: '2026-06-01' },
    { uid: 'u2', email: 'vance@omnipdf.com', displayName: 'Sarah Vance', role: 'premium', dailyOperationsCount: 12, maxDailyOperations: Infinity, joinedDate: '2026-06-12' },
    { uid: 'u3', email: 'alex@mercer.com', displayName: 'Alex Mercer', role: 'registered', dailyOperationsCount: 4, maxDailyOperations: 10, joinedDate: '2026-06-20' },
    { uid: 'u4', email: 'jane.doe@guest.com', displayName: 'Jane Doe', role: 'guest', dailyOperationsCount: 3, maxDailyOperations: 3, joinedDate: '2026-06-29' }
  ]);

  // Analytics graph coordinates
  const graphData = [
    { name: '08:00', load: 12, speed: 42, conversions: 120 },
    { name: '10:00', load: 34, speed: 45, conversions: 245 },
    { name: '12:00', load: 56, speed: 41, conversions: 512 },
    { name: '14:00', load: 78, speed: 38, conversions: 610 },
    { name: '16:00', load: 45, speed: 44, conversions: 432 },
    { name: '18:00', load: 22, speed: 46, conversions: 204 },
    { name: '20:00', load: 15, speed: 48, conversions: 110 }
  ];

  const handleUpdateUserRole = (uid: string, targetRole: UserRole) => {
    setMockUsers((prev) => 
      prev.map((usr) => {
        if (usr.uid === uid) {
          const limits = targetRole === 'guest' ? globalGuestLimit : targetRole === 'registered' ? globalRegLimit : Infinity;
          return {
            ...usr,
            role: targetRole,
            maxDailyOperations: limits
          };
        }
        return usr;
      })
    );
    
    // Add an audit log dynamically!
    const updatedUser = mockUsers.find(u => u.uid === uid);
    if (updatedUser) {
      const newAuditLog: SystemLog = {
        id: `log-audit-${Date.now()}`,
        timestamp: new Date().toISOString(),
        level: 'info',
        message: `Admin modified role of ${updatedUser.displayName} to ${targetRole.toUpperCase()}`,
        category: 'RBAC'
      };
      setLogs((prev) => [newAuditLog, ...prev]);
      onUpdateLogs(newAuditLog);
    }
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  return (
    <div id="admin-panel" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <h2 className="font-sans font-extrabold text-2xl text-slate-900 tracking-tight flex items-center gap-2">
          <Shield className="w-6 h-6 text-blue-600" />
          Admin Control Center
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Monitor system load parameters, enforce compliance thresholds, and manage sandbox user profiles.
        </p>
      </div>

      {/* 1. ROW STATS OVERVIEW */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Total Conversions */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Operations Runs</span>
          <div className="flex justify-between items-baseline mt-2">
            <span className="font-sans font-black text-2xl text-slate-800 tracking-tight">2,341</span>
            <span className="text-[10px] text-green-500 font-bold font-mono">+12% Today</span>
          </div>
        </div>

        {/* Server Speed */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Avg Execution Speed</span>
          <div className="flex justify-between items-baseline mt-2">
            <span className="font-sans font-black text-2xl text-slate-800 tracking-tight">42.4 MB/s</span>
            <span className="text-[10px] text-green-500 font-bold font-mono">Optimal</span>
          </div>
        </div>

        {/* System Load */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Active Container Load</span>
          <div className="flex justify-between items-baseline mt-2">
            <span className="font-sans font-black text-2xl text-slate-800 tracking-tight">18.4%</span>
            <span className="text-[10px] text-slate-400 font-mono">3 CPU Nodes Active</span>
          </div>
        </div>

        {/* Active System Health */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">System Status Flag</span>
          <div className="flex items-center gap-2 mt-2">
            <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
            <span className="font-sans font-bold text-base text-slate-900 uppercase">HEALTHY OPERATIONAL</span>
          </div>
        </div>

      </div>

      {/* 2. SYSTEM ANALYTICS CHART & THRESHOLDS (Split Row) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Graph load chart (Cols 8) */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h3 className="font-sans font-bold text-slate-800 text-sm flex items-center gap-2">
              <Activity className="w-4 h-4 text-blue-600" />
              Real-time Processing Traffic (Conversions/Hour)
            </h3>
            <span className="text-[10px] text-slate-400 font-mono">Updated 10s ago</span>
          </div>

          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={graphData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="conversions" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="load" stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Limits & Parameters Tweak Controls (Cols 4) */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
          <h3 className="font-sans font-bold text-slate-800 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
            <Sliders className="w-4 h-4 text-slate-400" />
            Global Rate Limits Config
          </h3>

          <div className="space-y-4 text-xs">
            {/* Guest Quota Slider */}
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="font-bold text-slate-400 uppercase tracking-wider">Guest Daily Operations</span>
                <span className="font-bold text-slate-800">{globalGuestLimit} runs</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="10" 
                value={globalGuestLimit} 
                onChange={(e) => setGlobalGuestLimit(Number(e.target.value))} 
                className="w-full accent-blue-600"
              />
            </div>

            {/* Registered Quota Slider */}
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="font-bold text-slate-400 uppercase tracking-wider">Registered Daily Operations</span>
                <span className="font-bold text-slate-800">{globalRegLimit} runs</span>
              </div>
              <input 
                type="range" 
                min="5" 
                max="30" 
                value={globalRegLimit} 
                onChange={(e) => setGlobalRegLimit(Number(e.target.value))} 
                className="w-full accent-blue-600"
              />
            </div>

            {/* Performance Multiplier */}
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="font-bold text-slate-400 uppercase tracking-wider">Performance Engine Multiplier</span>
                <span className="font-bold text-slate-800">{systemSpeedMultiplier.toFixed(1)}x speed</span>
              </div>
              <input 
                type="range" 
                min="0.5" 
                max="2.0" 
                step="0.1" 
                value={systemSpeedMultiplier} 
                onChange={(e) => setSystemSpeedMultiplier(Number(e.target.value))} 
                className="w-full accent-blue-600"
              />
            </div>
          </div>
        </div>

      </div>

      {/* 3. INTERACTIVE MOCK USERS MANAGEMENT GRID */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="font-sans font-bold text-slate-800 text-sm flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-400" />
              Dynamic Users Registry Database (RBAC Controls)
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Edit user permissions dynamically to trigger guest limits blocks, premium unlimited configurations, or cloud drive sync activations.</p>
          </div>
        </div>

        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                <th className="p-4">User Details</th>
                <th className="p-4">Current Role</th>
                <th className="p-4">Daily Operations Usage</th>
                <th className="p-4">Account Creation Date</th>
                <th className="p-4 text-center">Actions / Demote / Promote</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              {mockUsers.map((mockUsr) => (
                <tr key={mockUsr.uid} className="hover:bg-slate-50/30 transition-colors">
                  
                  {/* Name email details */}
                  <td className="p-4">
                    <div className="space-y-0.5">
                      <p className="font-bold text-slate-800">{mockUsr.displayName}</p>
                      <p className="text-[10px] text-slate-400">{mockUsr.email}</p>
                    </div>
                  </td>

                  {/* Role badge */}
                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[9px] border ${
                      mockUsr.role === 'admin' ? 'bg-indigo-50 border-indigo-100 text-indigo-700' :
                      mockUsr.role === 'premium' ? 'bg-blue-50 border-blue-100 text-blue-700' :
                      mockUsr.role === 'registered' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' :
                      'bg-slate-50 border-slate-100 text-slate-500'
                    }`}>
                      {mockUsr.role}
                    </span>
                  </td>

                  {/* Usage Counter progress */}
                  <td className="p-4 font-mono font-medium">
                    {mockUsr.dailyOperationsCount} / {mockUsr.maxDailyOperations === Infinity ? 'Unlimited' : mockUsr.maxDailyOperations}
                  </td>

                  {/* Joined Date */}
                  <td className="p-4 text-slate-400">
                    {mockUsr.joinedDate}
                  </td>

                  {/* Promotion options */}
                  <td className="p-4 text-center">
                    <div className="inline-flex gap-1.5">
                      <button
                        onClick={() => handleUpdateUserRole(mockUsr.uid, 'guest')}
                        className={`px-2 py-1 rounded text-[10px] font-bold border transition-colors cursor-pointer ${mockUsr.role === 'guest' ? 'bg-slate-100 text-slate-700 font-black' : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-500'}`}
                      >
                        Guest
                      </button>
                      <button
                        onClick={() => handleUpdateUserRole(mockUsr.uid, 'registered')}
                        className={`px-2 py-1 rounded text-[10px] font-bold border transition-colors cursor-pointer ${mockUsr.role === 'registered' ? 'bg-emerald-100 border-emerald-200 text-emerald-700' : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-500'}`}
                      >
                        Reg
                      </button>
                      <button
                        onClick={() => handleUpdateUserRole(mockUsr.uid, 'premium')}
                        className={`px-2 py-1 rounded text-[10px] font-bold border transition-colors cursor-pointer ${mockUsr.role === 'premium' ? 'bg-blue-100 border-blue-200 text-blue-700' : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-500'}`}
                      >
                        Premium
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. SYSTEM & COMPLIANCE LOGS AUDIT TRAIL */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <h3 className="font-sans font-bold text-slate-800 text-sm flex items-center gap-2">
            <Activity className="w-4 h-4 text-slate-400" />
            Admin Audit Trail / Live Logs
          </h3>
          <button 
            onClick={handleClearLogs}
            className="text-[10px] font-bold text-blue-600 hover:text-blue-800 uppercase"
          >
            Clear logs
          </button>
        </div>

        {logs.length > 0 ? (
          <div className="font-mono text-[11px] text-slate-600 bg-slate-50 p-4 rounded-xl max-h-[220px] overflow-y-auto space-y-2 border border-slate-100 leading-relaxed">
            {logs.map((log) => (
              <div key={log.id} className="flex gap-2">
                <span className="text-slate-400">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                <span className={`font-bold ${
                  log.level === 'error' ? 'text-red-500' :
                  log.level === 'warning' ? 'text-amber-500' :
                  'text-blue-600'
                }`}>
                  [{log.category.toUpperCase()}]
                </span>
                <span>{log.message}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 text-xs text-slate-400 font-medium">
            No audit logs have been registered. Run operations to generate tracking logs.
          </div>
        )}

        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-[10px] text-slate-400 leading-relaxed flex gap-2">
          <ShieldCheck className="w-4 h-4 text-green-500 shrink-0" />
          <span>Admin sandbox audit trail logs. These track permissions adjustments, rate limit updates, and sandbox operations actions.</span>
        </div>
      </div>

    </div>
  );
}
