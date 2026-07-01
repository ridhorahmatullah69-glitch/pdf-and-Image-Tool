/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserRole, UserProfile } from '../types';
import { FileText, Shield, User, Crown, Settings, LogOut, CheckCircle, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface NavbarProps {
  user: UserProfile;
  onChangeRole: (role: UserRole) => void;
  onNavigate: (view: string) => void;
  currentView: string;
}

export default function Navbar({ user, onChangeRole, onNavigate, currentView }: NavbarProps) {
  const [showRoleSelector, setShowRoleSelector] = useState(false);

  return (
    <nav id="app-navbar" className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 backdrop-blur-md/90 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="flex items-center justify-center w-9 h-9 bg-blue-600 rounded-lg text-white shadow-xs">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="font-sans font-bold text-lg tracking-tight text-slate-800">
                OmniPDF<span className="text-blue-600 underline decoration-2 underline-offset-4">Pro</span>
              </span>
              <span className="block text-[9px] font-mono tracking-widest text-slate-400 font-bold uppercase">
                & Image Suite
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-600">
            <button
              onClick={() => onNavigate('dashboard')}
              className={`hover:text-blue-600 transition-colors ${currentView === 'dashboard' ? 'text-blue-600 font-bold underline decoration-2 underline-offset-4' : ''}`}
            >
              Tools Dashboard
            </button>
            <button
              onClick={() => onNavigate('pricing')}
              className={`hover:text-blue-600 transition-colors ${currentView === 'pricing' ? 'text-blue-600 font-bold underline decoration-2 underline-offset-4' : ''}`}
            >
              Pricing
            </button>
            <button
              onClick={() => onNavigate('blog')}
              className={`hover:text-blue-600 transition-colors ${currentView === 'blog' ? 'text-blue-600 font-bold underline decoration-2 underline-offset-4' : ''}`}
            >
              Blog
            </button>
            {user.role === 'admin' && (
              <button
                onClick={() => onNavigate('admin')}
                className={`flex items-center gap-1 hover:text-blue-600 transition-colors ${currentView === 'admin' ? 'text-blue-600 font-bold underline decoration-2 underline-offset-4' : ''}`}
              >
                <Shield className="w-4 h-4 text-blue-600" />
                Admin Panel
              </button>
            )}
            <button
              onClick={() => onNavigate('history')}
              className={`hover:text-blue-600 transition-colors ${currentView === 'history' ? 'text-blue-600 font-bold underline decoration-2 underline-offset-4' : ''}`}
            >
              History
            </button>
          </div>

          {/* Right Controls */}
          <div className="flex items-center space-x-4">
            
            {/* Usage quota indicator */}
            {user.role === 'guest' ? (
              <div className="hidden sm:flex flex-col items-end mr-2">
                <div className="text-xs text-slate-500 font-medium">
                  Daily Limit: <span className="text-slate-900 font-bold">{user.dailyOperationsCount}/{user.maxDailyOperations}</span>
                </div>
                <div className="w-24 bg-slate-100 rounded-full h-1.5 mt-1 overflow-hidden">
                  <div 
                    className="bg-blue-600 h-1.5 rounded-full transition-all duration-300" 
                    style={{ width: `${(user.dailyOperationsCount / user.maxDailyOperations) * 100}%` }}
                  />
                </div>
              </div>
            ) : user.role === 'premium' ? (
              <div className="hidden sm:flex items-center gap-1 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100 text-xs font-semibold text-blue-700 shadow-2xs">
                <Crown className="w-3.5 h-3.5 fill-blue-500 text-blue-600" />
                Premium Active
              </div>
            ) : user.role === 'registered' ? (
              <div className="hidden sm:flex flex-col items-end mr-2">
                <div className="text-xs text-slate-500 font-medium">
                  Daily Limit: <span className="text-slate-900 font-bold">{user.dailyOperationsCount}/{user.maxDailyOperations}</span>
                </div>
                <div className="w-24 bg-slate-100 rounded-full h-1.5 mt-1 overflow-hidden">
                  <div 
                    className="bg-blue-600 h-1.5 rounded-full transition-all duration-300" 
                    style={{ width: `${(user.dailyOperationsCount / user.maxDailyOperations) * 100}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-full text-xs font-semibold text-slate-700">
                <Shield className="w-3.5 h-3.5 text-slate-600" />
                System Admin
              </div>
            )}

            {/* Simulated Role Selection for Sandbox Testing */}
            <div className="relative">
              <button
                onClick={() => setShowRoleSelector(!showRoleSelector)}
                className="flex items-center gap-1.5 bg-white hover:bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 transition-all cursor-pointer shadow-2xs"
              >
                <RefreshCw className="w-3.5 h-3.5 text-slate-500 animate-spin-hover" />
                <span>Test Role: <b className="capitalize text-blue-600">{user.role}</b></span>
              </button>

              <AnimatePresence>
                {showRoleSelector && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg z-50 p-1"
                  >
                    <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Switch Sandbox Role
                    </div>
                    {(['guest', 'registered', 'premium', 'admin'] as UserRole[]).map((role) => (
                      <button
                        key={role}
                        onClick={() => {
                          onChangeRole(role);
                          setShowRoleSelector(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 rounded-lg text-xs capitalize flex items-center justify-between hover:bg-slate-50 transition-colors ${user.role === role ? 'font-bold text-blue-600 bg-blue-50/50' : 'text-slate-600'}`}
                      >
                        {role}
                        {user.role === role && <CheckCircle className="w-3.5 h-3.5 text-blue-600" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Avatar / Settings Dropdown */}
            <button 
              onClick={() => onNavigate('settings')}
              className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 border border-gray-200 hover:border-gray-300 transition-colors cursor-pointer"
            >
              <User className="w-4 h-4 text-gray-600" />
            </button>

          </div>
        </div>
      </div>
    </nav>
  );
}
