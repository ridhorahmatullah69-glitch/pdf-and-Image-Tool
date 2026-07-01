/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserProfile, InvoiceItem } from '../types';
import { INITIAL_INVOICES } from '../data';
import { 
  CreditCard, Calendar, CheckCircle, ShieldCheck, Download, 
  HelpCircle, AlertTriangle, RefreshCw, FileText, Crown 
} from 'lucide-react';
import { useState } from 'react';

interface BillingProps {
  user: UserProfile;
  onChangeRole: (role: any) => void;
  onNavigate: (view: string) => void;
}

export default function Billing({ user, onChangeRole, onNavigate }: BillingProps) {
  const [invoices, setInvoices] = useState<InvoiceItem[]>(INITIAL_INVOICES);
  const [cancelling, setCancelling] = useState(false);

  const handleCancel = () => {
    setCancelling(true);
    setTimeout(() => {
      onChangeRole('guest');
      setCancelling(false);
    }, 1000);
  };

  const isPremium = user.role === 'premium' || user.role === 'admin';

  return (
    <div id="billing-management" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <h2 className="font-sans font-extrabold text-2xl text-slate-900 tracking-tight">
          Billing & Subscriptions
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Manage your active SaaS payment options, billing history, and PDF limits.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Col: Subscription Summary & Meters (Col 7) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Active Plan Card */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-start gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Current Plan Status</span>
                <h3 className="font-sans font-black text-2xl text-slate-800 tracking-tight flex items-center gap-1.5">
                  {isPremium ? (
                    <>
                      <Crown className="w-6 h-6 text-blue-600 fill-blue-100 shrink-0" />
                      Pro Premium Monthly
                    </>
                  ) : (
                    <>
                      <FileText className="w-6 h-6 text-slate-400 shrink-0" />
                      Free Sandbox Tier
                    </>
                  )}
                </h3>
                <p className="text-xs text-slate-500 leading-normal max-w-sm pt-1">
                  {isPremium ? 'Your next monthly renewal is scheduled for July 30, 2026. Processed via credit card.' : 'Casually convert single files with 3 free daily operations quotas.'}
                </p>
              </div>

              <div className="text-right">
                <span className="font-sans font-black text-3xl text-slate-800 tracking-tight">
                  {isPremium ? '$9.00' : '$0.00'}
                </span>
                <span className="text-xs text-slate-400 block">/ month</span>
              </div>
            </div>

            {/* Plan benefits quick checklist */}
            <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Infinite Daily Conversions</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>50-File Parallel Batch Mode</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Google Drive Cloud Backups</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Priority Thread Processing</span>
              </div>
            </div>

            {/* Cancel Action buttons */}
            {isPremium && (
              <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
                <button
                  onClick={handleCancel}
                  disabled={cancelling}
                  className="text-xs font-semibold text-slate-400 hover:text-red-500 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {cancelling ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Reverting Plan...
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Cancel Subscription Renewal
                    </>
                  )}
                </button>
              </div>
            )}
            
            {!isPremium && (
              <button
                onClick={() => onNavigate('pricing')}
                className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
              >
                <Crown className="w-4 h-4 text-white" />
                Unlock Infinite Operations Pro Plan
              </button>
            )}

          </div>

          {/* Quota Usage Counter Card */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-4">
            <h4 className="font-sans font-bold text-slate-800 text-sm">Monthly Quota Breakdown</h4>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-400 uppercase tracking-wider">Parallel Threads Traffic</span>
                <span className="font-semibold text-slate-800">{isPremium ? '50 / 50 Batch' : '1 / 1 Single'}</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                  style={{ width: isPremium ? '100%' : '20%' }}
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-400 uppercase tracking-wider">Cloud Space Occupancy</span>
                <span className="font-semibold text-slate-800">{isPremium ? '142 MB / 10 GB' : '0 MB / 0 GB'}</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                  style={{ width: isPremium ? '2%' : '0%' }}
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Col: Invoice History logs (Col 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="font-sans font-bold text-slate-800 text-base flex items-center gap-2 border-b border-slate-100 pb-3">
              <FileText className="w-4 h-4 text-slate-400" />
              Invoice History
            </h3>

            {isPremium ? (
              <div className="divide-y divide-slate-100">
                {invoices.map((inv) => (
                  <div key={inv.id} className="py-3.5 flex items-center justify-between hover:bg-slate-50/50 transition-colors rounded-lg px-2">
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-slate-800">{inv.id}</p>
                      <p className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        {inv.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-slate-800">${inv.amount.toFixed(2)}</span>
                      <button className="text-slate-400 hover:text-blue-600 transition-colors p-1 cursor-pointer">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-xs text-slate-400 leading-normal">
                No subscription payments have been processed on this Sandbox Free Account.
              </div>
            )}

            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-[10px] text-slate-400 leading-relaxed flex gap-2">
              <ShieldCheck className="w-4 h-4 text-green-500 shrink-0" />
              <span>Payments secured dynamically. Simulated with standard Stripe dev models. All logs are sandbox-safe.</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
