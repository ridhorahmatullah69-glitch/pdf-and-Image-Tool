/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TOOLS_LIST, FAQS } from '../data';
import { ToolDefinition } from '../types';
import { 
  FileText, ArrowRight, ShieldCheck, Zap, Heart, Check, 
  ChevronRight, ArrowUpRight, HelpCircle, Star, Sparkles, Image, MessageSquare 
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

// Map icon string names to actual Lucide component instances dynamically
import * as Icons from 'lucide-react';

interface LandingPageProps {
  onSelectTool: (tool: ToolDefinition) => void;
  onNavigate: (view: string) => void;
}

export default function LandingPage({ onSelectTool, onNavigate }: LandingPageProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Group tools by categories
  const docTools = TOOLS_LIST.filter(t => t.category === 'document');
  const imgTools = TOOLS_LIST.filter(t => t.category === 'image');

  const renderIcon = (iconName: string, colorClass: string = "text-red-500") => {
    const IconComponent = (Icons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className={`w-5 h-5 ${colorClass}`} />;
    }
    return <FileText className={`w-5 h-5 ${colorClass}`} />;
  };

  return (
    <div id="landing-page" className="bg-slate-50 min-h-screen">
      
      {/* 1. HERO BANNER SECTION */}
      <section className="relative overflow-hidden pt-20 pb-16 sm:pb-24 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            
            <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold border border-blue-100/50">
              <Sparkles className="w-3.5 h-3.5 fill-blue-100 text-blue-600" />
              100% Client-Side Private Document Compilation
            </div>

            <h1 className="font-sans font-extrabold text-4xl sm:text-6xl text-slate-900 tracking-tight leading-none">
              Supercharge your <br />
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent underline decoration-blue-500 decoration-wavy decoration-3 underline-offset-8">
                PDF & Image Workflows
              </span>
            </h1>

            <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
              OmniPDF is a premium client-side toolkit that converts, merges, splits, secures, watermarks, and resizes your documents and images directly in your browser. Fast, private, and secure.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => onNavigate('dashboard')}
                className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                Launch Tools Workspace
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('pricing')}
                className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-xl font-bold shadow-sm transition-colors flex items-center justify-center gap-1 text-sm cursor-pointer"
              >
                Unlock Unlimited Pro
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Performance tags */}
            <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto text-xs font-semibold text-slate-400">
              <div className="flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-green-500" /> GDPR Secure
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <Zap className="w-4 h-4 text-blue-500 animate-pulse" /> Direct Browser Speeds
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <Star className="w-4 h-4 text-amber-500 fill-amber-100" /> 4.9/5 Trust Score
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <Heart className="w-4 h-4 text-blue-600 fill-blue-50" /> Loved by 12k+ Users
              </div>
            </div>

          </div>
        </div>
        
        {/* Subtle decorative background blur shapes */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-100/30 blur-[100px] rounded-full -z-10" />
      </section>

      {/* 2. DYNAMIC TOOLS LISTING GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        
        {/* Document tools header */}
        <div className="border-b border-slate-200 pb-5">
          <h2 className="font-sans font-bold text-2xl text-slate-900 tracking-tight flex items-center gap-2">
            <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg"><FileText className="w-5 h-5" /></span>
            Advanced PDF & Document Utilities
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Convert, edit, restructure, and secure standard files locally in seconds.
          </p>
        </div>

        {/* Document Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {docTools.map((tool) => (
            <div 
              key={tool.id}
              onClick={() => onSelectTool(tool)}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-500 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-blue-50/50 text-blue-600 rounded-xl group-hover:bg-blue-50 transition-colors">
                    {renderIcon(tool.iconName, "text-blue-600")}
                  </div>
                  {tool.badge && (
                    <span className="bg-blue-50 text-blue-700 border border-blue-100 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                      {tool.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-sans font-bold text-slate-800 mt-4 group-hover:text-blue-600 transition-colors text-base">
                  {tool.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  {tool.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1 text-[11px] font-bold text-blue-600 group-hover:translate-x-1 transition-transform">
                Configure tool <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

        {/* Image Tools Header */}
        <div className="border-b border-slate-200 pb-5 pt-12">
          <h2 className="font-sans font-bold text-2xl text-slate-900 tracking-tight flex items-center gap-2">
            <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg"><Image className="w-5 h-5" /></span>
            High-Performance Graphics & Image Tools
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Optimize, resize, crop, convert, and erase background keys without formatting losses.
          </p>
        </div>

        {/* Image Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {imgTools.map((tool) => (
            <div 
              key={tool.id}
              onClick={() => onSelectTool(tool)}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-500 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-blue-50/50 text-blue-600 rounded-xl group-hover:bg-blue-50 transition-colors">
                    {renderIcon(tool.iconName, "text-blue-600")}
                  </div>
                  {tool.badge && (
                    <span className="bg-blue-50 text-blue-700 border border-blue-100 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                      {tool.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-sans font-bold text-slate-800 mt-4 group-hover:text-blue-600 transition-colors text-base">
                  {tool.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  {tool.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1 text-[11px] font-bold text-blue-600 group-hover:translate-x-1 transition-transform">
                Configure tool <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* 3. CORE PLATFORM COMPARISON MATRIX */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="font-sans font-extrabold text-3xl text-slate-900 tracking-tight">
              Compare Platform Capabilities
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Unlock maximum speeds, unlimited operations, and cloud sync features by stepping up.
            </p>
          </div>

          <div className="max-w-3xl mx-auto border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-500 uppercase tracking-wider">
                  <th className="p-4">Feature Profile</th>
                  <th className="p-4 text-center">Guest Mode</th>
                  <th className="p-4 text-center text-blue-600 bg-blue-50/30">Pro Member</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr>
                  <td className="p-4 font-semibold text-slate-900">Daily Operations Count</td>
                  <td className="p-4 text-center">Max 3 / Day</td>
                  <td className="p-4 text-center text-blue-600 font-bold bg-blue-50/10">Unlimited</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-900">Processing Speed Rate</td>
                  <td className="p-4 text-center">Standard Priority</td>
                  <td className="p-4 text-center text-blue-600 font-bold bg-blue-50/10">High-Speed Threads</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-900">Batch Upload Capabilities</td>
                  <td className="p-4 text-center">Disabled (Single)</td>
                  <td className="p-4 text-center text-blue-600 font-bold bg-blue-50/10">Up to 50 Files</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-900">Cloud Storage Sync (Drive/Dropbox)</td>
                  <td className="p-4 text-center">No Storage</td>
                  <td className="p-4 text-center text-blue-600 font-bold bg-blue-50/10">Enabled Sync</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-900">Conversion Log History</td>
                  <td className="p-4 text-center">Not Saved</td>
                  <td className="p-4 text-center text-blue-600 font-bold bg-blue-50/10">Lifetime Log</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-900">Premium Operations Badge</td>
                  <td className="p-4 text-center">None</td>
                  <td className="p-4 text-center text-blue-600 font-bold bg-blue-50/10">Verified Badge</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-4xl mx-auto px-4 py-16 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="font-sans font-bold text-3xl text-slate-900 tracking-tight flex items-center justify-center gap-2">
            <HelpCircle className="w-7 h-7 text-blue-500" />
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-500">
            Everything you need to know about processing files safely online.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div 
              key={i} 
              className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs transition-all duration-200"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                className="w-full text-left px-6 py-4 flex justify-between items-center font-bold text-slate-800 hover:bg-slate-50/50 transition-colors text-sm cursor-pointer"
              >
                <span>{faq.question}</span>
                <span className="text-blue-500 font-bold text-lg select-none">
                  {activeFaq === i ? '−' : '+'}
                </span>
              </button>
              
              {activeFaq === i && (
                <div className="px-6 pb-4 pt-1 text-xs text-slate-500 leading-relaxed border-t border-slate-100 bg-slate-50/30">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 5. NEWSLETTER / PROMOTION CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-gradient-to-tr from-slate-900 via-slate-800 to-blue-950 rounded-3xl p-8 sm:p-12 text-center text-white relative overflow-hidden shadow-lg">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h3 className="font-sans font-extrabold text-2xl sm:text-4xl text-white tracking-tight">
              Ready to automate your documents?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Unlock a faster, more secure way to edit and convert. Start with 3 free conversions daily, or step up to Pro Monthly for ultimate power.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
              <button
                onClick={() => onNavigate('dashboard')}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md hover:shadow-lg hover:shadow-blue-500/20 transition-colors text-xs sm:text-sm cursor-pointer"
              >
                Start Converting Now
              </button>
              <button
                onClick={() => onNavigate('pricing')}
                className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 rounded-xl font-bold transition-colors text-xs sm:text-sm cursor-pointer"
              >
                View Premium Plans
              </button>
            </div>
          </div>
          
          {/* Backdrop effect */}
          <div className="absolute top-0 right-0 w-[400px] h-[300px] bg-blue-500/10 blur-[80px] rounded-full" />
        </div>
      </section>

    </div>
  );
}
