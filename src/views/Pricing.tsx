/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserRole, UserProfile } from '../types';
import { Check, ShieldCheck, Crown, Loader2, CreditCard, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

interface PricingProps {
  user: UserProfile;
  onChangeRole: (role: UserRole) => void;
}

export default function Pricing({ user, onChangeRole }: PricingProps) {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const simulateCheckout = (planName: string, targetRole: UserRole) => {
    setLoadingPlan(planName);
    
    // Simulate high-fidelity stripe sandbox checkout latency
    setTimeout(() => {
      setLoadingPlan(null);
      onChangeRole(targetRole);
      
      confetti({
        particleCount: 150,
        spread: 80,
        colors: ['#2563eb', '#38bdf8', '#10b981']
      });
    }, 1500);
  };

  const PLANS = [
    {
      name: 'Free Basic',
      price: '$0',
      period: 'forever',
      desc: 'Perfect for quick, casual file rotations or single-file conversions.',
      role: 'guest' as UserRole,
      features: [
        '3 operations daily limit',
        'Standard conversion priority',
        'Single-file uploads (No batching)',
        'Local browser canvas execution',
        'No cloud backup integrations',
        'Standard community support'
      ],
      buttonText: 'Current Active Plan',
      popular: false
    },
    {
      name: 'Pro Premium',
      price: '$9',
      period: 'per month',
      desc: 'The complete toolkit for professionals, researchers, and active creators.',
      role: 'premium' as UserRole,
      features: [
        'Unlimited daily operations',
        'Ultra-high-speed priority compilation',
        'Batch uploads (Up to 50 files)',
        'Lifetime conversion log histories',
        'Google Drive & Dropbox backups',
        'Priority 24/7 dedicated support'
      ],
      buttonText: 'Upgrade to Pro Premium',
      popular: true
    },
    {
      name: 'System Admin',
      price: '$0',
      period: 'admin sandbox',
      desc: 'Administrative sandbox account for system overrides and operations logs.',
      role: 'admin' as UserRole,
      features: [
        'Unlimited operations access',
        'Administrative traffic overview panel',
        'Dynamic user-database editor',
        'System limits & thresholds config',
        'System activity logs audit list',
        'Lifetime premium tools access'
      ],
      buttonText: 'Access Admin Sandbox',
      popular: false
    }
  ];

  return (
    <div id="pricing-portal" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Pricing Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-[10px] font-bold text-blue-700 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100/50">
          Flexible Subscriptions
        </span>
        <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-800 tracking-tight">
          Supercharge your workflow limits
        </h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          Upgrade to unlock high-speed background compile pipelines, massive parallel batch actions, and secured integrations.
        </p>
      </div>

      {/* Pricing cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start max-w-5xl mx-auto">
        {PLANS.map((plan) => {
          const isActive = user.role === plan.role;
          const isPro = plan.role === 'premium';
          
          return (
            <div 
              key={plan.name}
              className={`bg-white rounded-3xl p-8 border relative flex flex-col justify-between h-full transition-all duration-200 ${plan.popular ? 'border-2 border-blue-600 shadow-md ring-4 ring-blue-500/5 scale-[1.02]' : 'border-slate-200 hover:border-slate-300'}`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-blue-600 text-white font-bold text-[9px] uppercase tracking-widest px-3 py-1 rounded-full shadow-xs flex items-center gap-1">
                  <Crown className="w-3 h-3 fill-white" /> Most Popular
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="font-sans font-bold text-slate-800 text-xl">{plan.name}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{plan.desc}</p>
                </div>

                <div className="flex items-baseline gap-1 border-b border-slate-100 pb-5">
                  <span className="font-sans font-black text-4xl text-slate-800 tracking-tight">{plan.price}</span>
                  <span className="text-xs text-slate-400 font-medium">/ {plan.period}</span>
                </div>

                {/* Features listing */}
                <ul className="space-y-3 text-xs text-slate-500">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <div className={`p-0.5 rounded-full shrink-0 mt-0.5 ${isPro ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                        <Check className="w-3.5 h-3.5 stroke-[3px]" />
                      </div>
                      <span className="leading-tight">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action purchase buttons */}
              <div className="pt-8 mt-6 border-t border-slate-100">
                {isActive ? (
                  <div className="w-full py-3 text-center text-xs font-bold text-green-600 bg-green-50 rounded-xl border border-green-100 flex items-center justify-center gap-1">
                    <Check className="w-4 h-4 stroke-[3px]" />
                    Current Active Account
                  </div>
                ) : (
                  <button
                    onClick={() => simulateCheckout(plan.name, plan.role)}
                    disabled={loadingPlan !== null}
                    className={`w-full py-3 px-4 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-2 ${plan.popular ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg hover:shadow-blue-500/10' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}
                  >
                    {loadingPlan === plan.name ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Processing Stripe Sandbox...
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-4 h-4" />
                        {plan.buttonText}
                      </>
                    )}
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Trust guarantees footer */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 animate-fade-in">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-green-500" />
          <span><b>SSL Encrypted Transactions</b> • Stripe Sandbox Enabled</span>
        </div>
        <div className="flex items-center gap-1.5 font-bold text-slate-500">
          <Sparkles className="w-4 h-4 text-blue-600 fill-blue-50 animate-pulse" />
          No Credit Card Required for Sandbox Overrides
        </div>
      </div>

    </div>
  );
}
