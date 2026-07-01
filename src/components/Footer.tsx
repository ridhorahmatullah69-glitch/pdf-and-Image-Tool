/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FileText } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer id="app-footer" className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('landing')}>
              <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-lg text-white">
                <FileText className="w-5 h-5" />
              </div>
              <span className="font-sans font-bold text-lg text-white tracking-tight">
                OmniPDF<span className="text-blue-500 underline decoration-2 underline-offset-4">Pro</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Complete, fast, secure, and intuitive web solutions for PDF files and graphics formats. No software installs required.
            </p>
            <p className="text-[10px] text-gray-500 font-mono">
              © {new Date().getFullYear()} OmniPDF. All rights reserved.
            </p>
          </div>

          {/* Links 1: PDF Tools */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">PDF Tools</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => onNavigate('dashboard')} className="hover:text-white transition-colors">Merge PDF</button></li>
              <li><button onClick={() => onNavigate('dashboard')} className="hover:text-white transition-colors">Split PDF</button></li>
              <li><button onClick={() => onNavigate('dashboard')} className="hover:text-white transition-colors">Compress PDF</button></li>
              <li><button onClick={() => onNavigate('dashboard')} className="hover:text-white transition-colors">Rotate PDF</button></li>
              <li><button onClick={() => onNavigate('dashboard')} className="hover:text-white transition-colors">Watermark PDF</button></li>
            </ul>
          </div>

          {/* Links 2: Image Tools */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Image Tools</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => onNavigate('dashboard')} className="hover:text-white transition-colors">Resize Image</button></li>
              <li><button onClick={() => onNavigate('dashboard')} className="hover:text-white transition-colors">Crop Image</button></li>
              <li><button onClick={() => onNavigate('dashboard')} className="hover:text-white transition-colors">Compress Image</button></li>
              <li><button onClick={() => onNavigate('dashboard')} className="hover:text-white transition-colors">Background Remover</button></li>
              <li><button onClick={() => onNavigate('dashboard')} className="hover:text-white transition-colors">Format Converter</button></li>
            </ul>
          </div>

          {/* Links 3: Company */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">SaaS Platform</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => onNavigate('pricing')} className="hover:text-white transition-colors">Pricing Tiers</button></li>
              <li><button onClick={() => onNavigate('blog')} className="hover:text-white transition-colors">Platform Blog</button></li>
              <li><button onClick={() => onNavigate('settings')} className="hover:text-white transition-colors">Profile Settings</button></li>
              <li><button onClick={() => onNavigate('history')} className="hover:text-white transition-colors">Conversion History</button></li>
              <li><button onClick={() => onNavigate('billing')} className="hover:text-white transition-colors">Billing & Invoices</button></li>
            </ul>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500">
          <div>
            ISO 27001 Certified • GDPR Compliant • SSL Secured Encrypted Transfers
          </div>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <span className="hover:text-gray-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-400 cursor-pointer">Security Standards</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
