/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserProfile, UserRole } from '../types';
import React, { useState } from 'react';
import { 
  User, Settings2, ShieldCheck, Mail, Database, Cloud, 
  Trash2, Save, Key, ToggleLeft, ToggleRight, Sparkles, CheckCircle2 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface SettingsProps {
  user: UserProfile;
  onChangeProfile: (updatedProfile: Partial<UserProfile>) => void;
  onNavigate: (view: string) => void;
}

export default function Settings({ user, onChangeProfile, onNavigate }: SettingsProps) {
  const [displayName, setDisplayName] = useState(user.displayName);
  const [email, setEmail] = useState(user.email);
  const [googleDriveSync, setGoogleDriveSync] = useState(true);
  const [dropboxSync, setDropboxSync] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onChangeProfile({
      displayName,
      email
    });
    setSaveSuccess(true);
    
    confetti({
      particleCount: 50,
      spread: 40,
      colors: ['#2563eb', '#10b981']
    });

    setTimeout(() => {
      setSaveSuccess(false);
    }, 2500);
  };

  const handleResetSandbox = () => {
    onChangeProfile({
      displayName: 'Guest Sandbox User',
      email: 'guest@omnipdf.com',
      role: 'guest',
      dailyOperationsCount: 0,
      maxDailyOperations: 3
    });
    setDisplayName('Guest Sandbox User');
    setEmail('guest@omnipdf.com');
    setGoogleDriveSync(false);
    setDropboxSync(false);
    
    confetti({
      particleCount: 30,
      spread: 30,
      colors: ['#475569']
    });
  };

  return (
    <div id="settings-view" className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <h2 className="font-sans font-extrabold text-2xl text-slate-900 tracking-tight">
          Settings & Configurations
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Customize your profile metrics, parameters, and sandbox storage behaviors.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Form: Profile Metadata (Cols 7) */}
        <form onSubmit={handleSave} className="md:col-span-7 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
          <h3 className="font-sans font-bold text-slate-800 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
            <User className="w-4 h-4 text-slate-400" />
            Profile Information
          </h3>

          <div className="space-y-4 text-xs">
            {/* Display Name */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-400 uppercase tracking-wider block">Full Name / Tag</label>
              <div className="relative">
                <input 
                  type="text" 
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none font-semibold text-slate-800"
                  required
                />
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-400 uppercase tracking-wider block">Email Address</label>
              <div className="relative">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none font-semibold text-slate-800"
                  required
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            {/* Account Role Non-editable from settings */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-400 uppercase tracking-wider block">Membership Group</label>
              <div className="py-2.5 px-3 bg-slate-50 border border-slate-100 rounded-xl text-xs font-semibold text-slate-700 capitalize flex items-center justify-between">
                <span>{user.role} Member</span>
                {user.role === 'premium' && <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border border-blue-100">Pro Active</span>}
                {user.role === 'guest' && <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border border-slate-200">Sandbox Limit</span>}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            {saveSuccess ? (
              <span className="text-xs font-bold text-green-600 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                Profile updated successfully!
              </span>
            ) : (
              <span className="text-xs text-slate-400 font-medium">Safe in browser localStorage sandbox</span>
            )}
            
            <button
              type="submit"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              Save Modifications
            </button>
          </div>
        </form>

        {/* Right Col: Integrations & Resets (Cols 5) */}
        <div className="md:col-span-5 space-y-6">
          
          {/* Cloud sync integration card */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="font-sans font-bold text-slate-800 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
              <Cloud className="w-4 h-4 text-slate-400" />
              Backup Integrations
            </h3>

            {user.role === 'premium' || user.role === 'admin' ? (
              <div className="space-y-4 text-xs text-slate-600">
                {/* Google Drive sync toggle */}
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-800">Google Drive Sync</p>
                    <p className="text-[10px] text-slate-400">Save conversions automatically.</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setGoogleDriveSync(!googleDriveSync)}
                    className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    {googleDriveSync ? (
                      <ToggleRight className="w-9 h-9 text-blue-600" />
                    ) : (
                      <ToggleLeft className="w-9 h-9 text-slate-300" />
                    )}
                  </button>
                </div>

                {/* Dropbox sync toggle */}
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-800">Dropbox Sync</p>
                    <p className="text-[10px] text-slate-400">Sync output documents to Dropbox folders.</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setDropboxSync(!dropboxSync)}
                    className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    {dropboxSync ? (
                      <ToggleRight className="w-9 h-9 text-blue-600" />
                    ) : (
                      <ToggleLeft className="w-9 h-9 text-slate-300" />
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 text-xs text-slate-400 leading-normal space-y-3">
                <p>Cloud Storage Integrations are exclusive to Pro Premium members.</p>
                <button
                  type="button"
                  onClick={() => onNavigate('pricing')}
                  className="px-4 py-2 bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-xl text-blue-700 font-bold text-[10px] uppercase tracking-wide cursor-pointer transition-colors"
                >
                  Unlock Drive Sync
                </button>
              </div>
            )}
          </div>

          {/* Sandbox Overrides Reset card */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="font-sans font-bold text-slate-800 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
              <Database className="w-4 h-4 text-slate-400" />
              System Controls
            </h3>
            
            <p className="text-[10px] text-slate-400 leading-relaxed">
              Resetting the sandbox clears local storage configurations, operational history tables, and reverts your active testing account back to Guest basic status.
            </p>

            <button
              type="button"
              onClick={handleResetSandbox}
              className="w-full py-2.5 px-4 bg-slate-50 hover:bg-red-50 text-slate-500 hover:text-red-600 border border-slate-200 hover:border-red-100 rounded-xl text-xs font-bold tracking-tight transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Reset Sandbox Environment
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
