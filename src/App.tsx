/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { UserProfile, UserRole, ToolDefinition, ConversionHistoryItem, SystemLog } from './types';
import { INITIAL_SYSTEM_LOGS } from './data';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToolWrapper from './components/ToolWrapper';
import LandingPage from './views/LandingPage';
import Dashboard from './views/Dashboard';
import Pricing from './views/Pricing';
import History from './views/History';
import Billing from './views/Billing';
import Settings from './views/Settings';
import AdminDashboard from './views/AdminDashboard';
import Blog from './views/Blog';
import { Crown, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const LOCAL_STORAGE_USER_KEY = 'omnipdf_user_profile';
const LOCAL_STORAGE_HIST_KEY = 'omnipdf_history_logs';

export default function App() {
  // 1. Core State
  const [currentView, setCurrentView] = useState<string>('landing');
  const [selectedTool, setSelectedTool] = useState<ToolDefinition | null>(null);
  const [history, setHistory] = useState<ConversionHistoryItem[]>([]);
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false);

  // Default Guest Profile
  const defaultProfile: UserProfile = {
    uid: 'sandbox-guest',
    email: 'guest@omnipdf.com',
    displayName: 'Sandbox Guest User',
    role: 'guest',
    dailyOperationsCount: 0,
    maxDailyOperations: 3,
    joinedDate: new Date().toLocaleDateString()
  };

  const [user, setUser] = useState<UserProfile>(defaultProfile);

  // 2. Load configurations on boot
  useEffect(() => {
    const storedUser = localStorage.getItem(LOCAL_STORAGE_USER_KEY);
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse stored user profile", e);
      }
    }

    const storedHist = localStorage.getItem(LOCAL_STORAGE_HIST_KEY);
    if (storedHist) {
      try {
        setHistory(JSON.parse(storedHist));
      } catch (e) {
        console.error("Failed to parse stored conversion history", e);
      }
    }
  }, []);

  // Persist user profile updates
  const saveUserProfile = (updatedUser: UserProfile) => {
    setUser(updatedUser);
    localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(updatedUser));
  };

  // 3. System Actions
  const handleRoleChange = (targetRole: UserRole) => {
    let limits = 3;
    if (targetRole === 'registered') limits = 10;
    if (targetRole === 'premium' || targetRole === 'admin') limits = Infinity;

    const updatedUser: UserProfile = {
      ...user,
      role: targetRole,
      maxDailyOperations: limits,
      dailyOperationsCount: targetRole === 'guest' ? Math.min(user.dailyOperationsCount, 3) : user.dailyOperationsCount
    };
    saveUserProfile(updatedUser);
  };

  const handleProfileChange = (profileData: Partial<UserProfile>) => {
    const updatedUser = {
      ...user,
      ...profileData
    } as UserProfile;
    saveUserProfile(updatedUser);
  };

  // Increment operations daily limit checking
  const handleIncrementQuota = (): boolean => {
    if (user.role === 'premium' || user.role === 'admin') {
      return true; // Premium has unlimited runs
    }

    if (user.dailyOperationsCount >= user.maxDailyOperations) {
      return false; // Blocked due to limit reached
    }

    // Increment
    const updatedUser: UserProfile = {
      ...user,
      dailyOperationsCount: user.dailyOperationsCount + 1
    };
    saveUserProfile(updatedUser);
    return true;
  };

  const handleAddHistoryItem = (itemData: Omit<ConversionHistoryItem, 'id' | 'userId' | 'timestamp'>) => {
    const newItem: ConversionHistoryItem = {
      ...itemData,
      id: `run-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      userId: user.uid,
      timestamp: new Date().toISOString()
    };

    const updatedHistory = [newItem, ...history];
    setHistory(updatedHistory);
    localStorage.setItem(LOCAL_STORAGE_HIST_KEY, JSON.stringify(updatedHistory));
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem(LOCAL_STORAGE_HIST_KEY);
  };

  const handleUpdateLogs = (newLog: SystemLog) => {
    console.log(`[Admin Audit Log] ${newLog.message}`);
  };

  const handleSelectTool = (tool: ToolDefinition) => {
    setSelectedTool(tool);
    setCurrentView('tool-workspace');
  };

  const handleNavigateView = (view: string) => {
    setSelectedTool(null);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-gray-800 antialiased selection:bg-blue-600 selection:text-white">
      
      {/* Dynamic Headers */}
      <Navbar 
        user={user} 
        onChangeRole={handleRoleChange} 
        onNavigate={handleNavigateView}
        currentView={currentView}
      />

      {/* Main viewport sections */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {currentView === 'landing' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="landing">
              <LandingPage onSelectTool={handleSelectTool} onNavigate={handleNavigateView} />
            </motion.div>
          )}

          {currentView === 'dashboard' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="dashboard">
              <Dashboard user={user} onSelectTool={handleSelectTool} onNavigate={handleNavigateView} />
            </motion.div>
          )}

          {currentView === 'pricing' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="pricing">
              <Pricing user={user} onChangeRole={handleRoleChange} />
            </motion.div>
          )}

          {currentView === 'history' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="history">
              <History user={user} history={history} onClearHistory={handleClearHistory} onNavigate={handleNavigateView} />
            </motion.div>
          )}

          {currentView === 'billing' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="billing">
              <Billing user={user} onChangeRole={handleRoleChange} onNavigate={handleNavigateView} />
            </motion.div>
          )}

          {currentView === 'settings' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="settings">
              <Settings user={user} onChangeProfile={handleProfileChange} onNavigate={handleNavigateView} />
            </motion.div>
          )}

          {currentView === 'admin' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="admin">
              <AdminDashboard user={user} onChangeRole={handleRoleChange} onUpdateLogs={handleUpdateLogs} />
            </motion.div>
          )}

          {currentView === 'blog' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="blog">
              <Blog onNavigate={handleNavigateView} />
            </motion.div>
          )}

          {currentView === 'tool-workspace' && selectedTool && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} key="tool-workspace">
              <ToolWrapper 
                tool={selectedTool} 
                user={user} 
                onBack={() => handleNavigateView('dashboard')} 
                onAddHistory={handleAddHistoryItem}
                onIncrementQuota={handleIncrementQuota}
                onUpgradePrompt={() => setShowUpgradePrompt(true)}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Dynamic Footers */}
      <Footer onNavigate={handleNavigateView} />

      {/* 4. MODAL UPGRADE RECOMMENDATION OVERLAY */}
      <AnimatePresence>
        {showUpgradePrompt && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full border border-slate-200 shadow-2xl relative space-y-6 text-center"
            >
              <button
                onClick={() => setShowUpgradePrompt(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-sm">
                <Crown className="w-8 h-8 fill-blue-100" />
              </div>

              <div className="space-y-2">
                <h3 className="font-sans font-extrabold text-slate-800 text-xl tracking-tight">Upgrade limits to Premium</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  You have hit the sandbox Free operational daily limits or attempted a feature exclusive to Pro Premium members (like batch uploads).
                </p>
              </div>

              <div className="pt-2 grid grid-cols-2 gap-2 text-xs text-slate-500 text-left bg-slate-50 p-4 rounded-2xl border border-slate-100/50">
                <div className="flex items-center gap-1.5 font-bold">✓ Unlimited operations</div>
                <div className="flex items-center gap-1.5 font-bold">✓ 50-file batch mode</div>
                <div className="flex items-center gap-1.5 font-bold">✓ Cloud Backup sync</div>
                <div className="flex items-center gap-1.5 font-bold">✓ Max priority threads</div>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button
                  onClick={() => {
                    setShowUpgradePrompt(false);
                    handleNavigateView('pricing');
                  }}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs hover:shadow-md transition-shadow cursor-pointer flex items-center justify-center gap-1"
                >
                  <Sparkles className="w-4 h-4 fill-white" />
                  Explore Pro Plans
                </button>
                <button
                  onClick={() => setShowUpgradePrompt(false)}
                  className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Return to Sandbox
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
