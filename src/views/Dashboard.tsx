/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TOOLS_LIST } from '../data';
import { ToolDefinition, UserProfile } from '../types';
import { 
  Search, Grid, FileText, Image, Star, Sparkles, ChevronRight, 
  Crown, ArrowUpRight, Zap, RefreshCw, Layers 
} from 'lucide-react';
import React, { useState } from 'react';

// Map icon string names to actual Lucide component instances dynamically
import * as Icons from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
  onSelectTool: (tool: ToolDefinition) => void;
  onNavigate: (view: string) => void;
}

export default function Dashboard({ user, onSelectTool, onNavigate }: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'document' | 'image' | 'favorites'>('all');
  const [starredTools, setStarredTools] = useState<string[]>(['merge-pdf', 'compress-pdf', 'bg-remover']);

  const toggleStar = (toolId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setStarredTools((prev) => 
      prev.includes(toolId) ? prev.filter(id => id !== toolId) : [...prev, toolId]
    );
  };

  const renderIcon = (iconName: string, category: 'document' | 'image', isStarred: boolean) => {
    const IconComponent = (Icons as any)[iconName];
    const colorClass = 'text-blue-600 bg-blue-50/60';
    
    if (IconComponent) {
      return (
        <div className={`p-3 rounded-xl transition-all ${colorClass}`}>
          <IconComponent className="w-5 h-5" />
        </div>
      );
    }
    return (
      <div className={`p-3 rounded-xl transition-all ${colorClass}`}>
        <FileText className="w-5 h-5" />
      </div>
    );
  };

  // Filter tools logic
  const filteredTools = TOOLS_LIST.filter((tool) => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;
    
    if (activeCategory === 'all') return true;
    if (activeCategory === 'favorites') return starredTools.includes(tool.id);
    return tool.category === activeCategory;
  });

  return (
    <div id="dashboard-workspace" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* 1. SAAS METRIC CARDS OVERVIEW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Tier status Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Operational Plan</span>
            <h3 className="font-sans font-bold text-lg text-slate-800 mt-1 flex items-center gap-1.5">
              {user.role === 'premium' ? (
                <>
                  <Crown className="w-5 h-5 text-blue-600 fill-blue-100" />
                  Premium Enterprise Access
                </>
              ) : user.role === 'admin' ? (
                <>
                  <Layers className="w-5 h-5 text-blue-700" />
                  Global Administrator
                </>
              ) : (
                <>
                  <RefreshCw className="w-5 h-5 text-blue-600 animate-spin-hover" />
                  Free Sandbox Account
                </>
              )}
            </h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              {user.role === 'premium' ? 'Unlimited daily operations with full 50-file batch uploading enabled.' : 'Unlock unlimited parallel threads, batch modes, and cloud-drive synchronizations.'}
            </p>
          </div>
          {user.role !== 'premium' && user.role !== 'admin' && (
            <button
              onClick={() => onNavigate('pricing')}
              className="mt-4 w-full py-2 px-4 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-100 rounded-xl text-xs font-bold tracking-tight transition-colors flex items-center justify-center gap-1 cursor-pointer"
            >
              Step Up to Pro Unlimited
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Operational usage stats card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Usage Meter Today</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-sans font-black text-3xl text-slate-800 tracking-tight">
                {user.dailyOperationsCount}
              </span>
              <span className="text-sm font-semibold text-slate-400">
                / {user.maxDailyOperations === Infinity || user.role === 'premium' ? 'Unlimited' : `${user.maxDailyOperations} operations`}
              </span>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-3">
              <div 
                className={`h-1.5 rounded-full transition-all duration-300 ${user.dailyOperationsCount >= user.maxDailyOperations ? 'bg-amber-500' : 'bg-blue-600'}`}
                style={{ width: user.role === 'premium' || user.role === 'admin' ? '100%' : `${(user.dailyOperationsCount / user.maxDailyOperations) * 100}%` }}
              />
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-4 leading-normal">
            Your quota resets daily at 00:00 UTC. Sandbox testing roles can be updated in the top bar.
          </p>
        </div>

        {/* Private security status card */}
        <div className="bg-slate-900 text-slate-300 rounded-2xl p-6 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Privacy Sandbox</span>
            <h3 className="font-sans font-bold text-lg text-white mt-1 flex items-center gap-1.5">
              <Zap className="w-5 h-5 text-amber-400" />
              100% Secure & Client-Side
            </h3>
            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
              Calculations and document alignments are fully compiled inside your local browser storage using WebAssembly structures. Your personal folders never leave your device.
            </p>
          </div>
          <div className="mt-4 flex items-center gap-1 text-[9px] text-slate-400 font-mono">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full" /> No server cache uploads active
          </div>
        </div>

      </div>

      {/* 2. SEARCH & FILTER CONTROLLER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        
        {/* Category filters */}
        <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-xl self-start">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${activeCategory === 'all' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
          >
            All Tools ({TOOLS_LIST.length})
          </button>
          <button
            onClick={() => setActiveCategory('document')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${activeCategory === 'document' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Documents
          </button>
          <button
            onClick={() => setActiveCategory('image')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${activeCategory === 'image' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Images
          </button>
          <button
            onClick={() => setActiveCategory('favorites')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1 ${activeCategory === 'favorites' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
          >
            <Star className={`w-3.5 h-3.5 ${activeCategory === 'favorites' ? 'fill-white text-white' : 'fill-amber-400 text-amber-400'}`} />
            Favorites ({starredTools.length})
          </button>
        </div>

        {/* Dynamic search bar */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search converter tools (e.g. merge)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all font-semibold text-slate-700"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
        </div>

      </div>

      {/* 3. BENTO GRID LISTINGS */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {filteredTools.map((tool) => {
            const isStarred = starredTools.includes(tool.id);
            return (
              <div
                key={tool.id}
                onClick={() => onSelectTool(tool)}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-500 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex justify-between items-start">
                    {renderIcon(tool.iconName, tool.category, isStarred)}
                    <div className="flex items-center gap-1.5">
                      {tool.badge && (
                        <span className="text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border bg-blue-50 border-blue-100 text-blue-700">
                          {tool.badge}
                        </span>
                      )}
                      <button
                        onClick={(e) => toggleStar(tool.id, e)}
                        className="p-1 hover:bg-slate-50 rounded-md transition-colors text-slate-300 hover:text-amber-500"
                      >
                        <Star className={`w-4 h-4 ${isStarred ? 'fill-amber-400 text-amber-400' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-sans font-bold text-slate-800 mt-4 group-hover:text-blue-600 transition-colors text-base">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-mono font-semibold text-slate-400 uppercase tracking-wider">
                    {tool.category === 'document' ? 'PDF UTILITY' : 'GRAPHICS COMPRESSION'}
                  </span>
                  <div className="text-[11px] font-bold text-slate-600 group-hover:text-blue-600 transition-colors flex items-center gap-0.5">
                    Launch <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-white border border-slate-200 rounded-3xl p-8 max-w-md mx-auto space-y-3 shadow-xs">
          <Grid className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-sans font-bold text-slate-800 text-base">No matching tools found</h3>
          <p className="text-xs text-slate-500">
            We couldn't find any tools matching your search query. Please try searching another term or change your active category tab.
          </p>
          <button
            onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
            className="text-xs font-bold text-blue-600 hover:text-blue-800 underline"
          >
            Reset Filters
          </button>
        </div>
      )}

    </div>
  );
}
