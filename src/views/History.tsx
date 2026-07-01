/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ConversionHistoryItem, UserProfile } from '../types';
import { 
  FileText, Search, Download, Trash2, Calendar, FileDown, 
  HelpCircle, ChevronRight, RefreshCw, AlertCircle, Sparkles 
} from 'lucide-react';
import { useState } from 'react';

interface HistoryProps {
  user: UserProfile;
  history: ConversionHistoryItem[];
  onClearHistory: () => void;
  onNavigate: (view: string) => void;
}

export default function History({ user, history, onClearHistory, onNavigate }: HistoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'document' | 'image'>('all');

  const filteredHistory = history.filter((item) => {
    const matchesSearch = item.toolName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.outputName.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;
    if (categoryFilter === 'all') return true;
    return item.category === categoryFilter;
  });

  return (
    <div id="conversion-history" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h2 className="font-sans font-extrabold text-2xl text-slate-900 tracking-tight">
            Conversion Logs History
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {user.role === 'guest' ? 'Temporary session log tracker.' : 'Lifetime operational logs stored securely in cloud-backed indexes.'}
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={onClearHistory}
            className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1.5 border border-blue-100 bg-blue-50 px-3 py-2 rounded-xl cursor-pointer shadow-2xs"
          >
            <Trash2 className="w-3.5 h-3.5 text-blue-600" />
            Clear Log History
          </button>
        )}
      </div>

      {/* FREE GUEST WARNING AT TOP */}
      {user.role === 'guest' && history.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3 text-xs text-amber-850 shadow-2xs">
          <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
          <div>
            <span className="font-bold">Sandbox Warning:</span> You are currently viewing history in <b>Guest Mode</b>. Guest history persists temporarily in your browser tab's local scope. <button onClick={() => onNavigate('pricing')} className="font-bold underline text-amber-900 hover:text-blue-600 transition-colors">Sign up or Upgrade to Pro</button> to save a permanent, lifetime cloud ledger.
          </div>
        </div>
      )}

      {/* FILTER SEARCH AREA (Only active if items exist) */}
      {history.length > 0 && (
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Categorical select */}
          <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-xl self-start">
            <button
              onClick={() => setCategoryFilter('all')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${categoryFilter === 'all' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
            >
              All Runs ({history.length})
            </button>
            <button
              onClick={() => setCategoryFilter('document')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${categoryFilter === 'document' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Documents
            </button>
            <button
              onClick={() => setCategoryFilter('image')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${categoryFilter === 'image' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Images
            </button>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Filter by file name or tool..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all font-semibold text-slate-700"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </div>
      )}

      {/* RECENT RUNS TABLE */}
      {filteredHistory.length > 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="p-4">Conversion Event</th>
                  <th className="p-4">Source Files</th>
                  <th className="p-4">Output Filename</th>
                  <th className="p-4">Generated Size</th>
                  <th className="p-4">Timestamp</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {filteredHistory.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/30 transition-colors">
                    
                    {/* Event Tool */}
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-600" />
                        <span className="font-bold text-slate-800">{item.toolName}</span>
                      </div>
                    </td>

                    {/* Source file count/size */}
                    <td className="p-4">
                      <span className="font-mono text-slate-500 truncate block max-w-[160px]">
                        {item.inputFiles[0]?.name || 'Unknown Upload'}
                        {item.inputFiles.length > 1 && ` (+${item.inputFiles.length - 1} files)`}
                      </span>
                    </td>

                    {/* Output filename */}
                    <td className="p-4 font-semibold text-slate-800 truncate max-w-[180px]">
                      {item.outputName}
                    </td>

                    {/* Output Size */}
                    <td className="p-4 font-mono font-medium text-slate-500">
                      {(item.outputSize / 1024).toFixed(1)} KB
                    </td>

                    {/* Date Time */}
                    <td className="p-4 text-slate-400 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>

                    {/* Status badge */}
                    <td className="p-4 text-center">
                      <span className="bg-green-50 text-green-750 border border-green-100 px-2 py-0.5 rounded-full font-bold">
                        Success
                      </span>
                    </td>

                    {/* Download button anchor */}
                    <td className="p-4 text-center">
                      {item.downloadUrl ? (
                        <a
                          href={item.downloadUrl}
                          download={item.outputName}
                          className="inline-flex items-center gap-1 bg-blue-50 hover:bg-blue-100 border border-blue-100 text-blue-700 font-bold px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                        >
                          <Download className="w-3 h-3 text-blue-700" />
                          Re-Download
                        </a>
                      ) : (
                        <span className="text-slate-400">Expired</span>
                      )}
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* BLANK HISTORY STATE */
        <div className="text-center py-20 bg-white border border-slate-200 rounded-3xl p-8 max-w-md mx-auto space-y-4 shadow-sm">
          <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 mx-auto border border-slate-100">
            <FileDown className="w-7 h-7 text-slate-400" />
          </div>
          <div>
            <h3 className="font-sans font-bold text-slate-800 text-base">History is currently blank</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto leading-relaxed">
              When you perform document merges, image crops, rotations, or formats conversions, your success logs and outputs will be securely itemized here.
            </p>
          </div>
          <button
            onClick={() => onNavigate('dashboard')}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm hover:shadow-md transition-all inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 fill-blue-100 text-white" />
            Launch First Conversion
          </button>
        </div>
      )}

    </div>
  );
}
