/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ToolDefinition, BlogPost, InvoiceItem, SystemLog } from './types';

export const TOOLS_LIST: ToolDefinition[] = [
  // DOCUMENT TOOLS
  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    category: 'document',
    description: 'Combine multiple PDFs into a single, perfectly structured document in seconds.',
    iconName: 'Merge',
    badge: 'Popular'
  },
  {
    id: 'split-pdf',
    name: 'Split PDF',
    category: 'document',
    description: 'Extract specific page ranges or split each page into independent PDF documents.',
    iconName: 'Scissors'
  },
  {
    id: 'rotate-pdf',
    name: 'Rotate PDF',
    category: 'document',
    description: 'Rotate all or specific pages of your PDF document (90°, 180°, or 270°).',
    iconName: 'RotateCw'
  },
  {
    id: 'compress-pdf',
    name: 'Compress PDF',
    category: 'document',
    description: 'Reduce file size while keeping perfect visual resolution and layout metrics.',
    iconName: 'FileDown',
    badge: 'Core'
  },
  {
    id: 'unlock-pdf',
    name: 'Unlock PDF',
    category: 'document',
    description: 'Remove password protection, owners encryption restrictions, and security limits.',
    iconName: 'Unlock'
  },
  {
    id: 'protect-pdf',
    name: 'Protect PDF',
    category: 'document',
    description: 'Secure sensitive documents with bulletproof owner passwords and layout locks.',
    iconName: 'Lock'
  },
  {
    id: 'watermark-pdf',
    name: 'Watermark PDF',
    category: 'document',
    description: 'Apply high-fidelity professional text or layout stamps across your PDF pages.',
    iconName: 'Stamp'
  },
  {
    id: 'number-pages',
    name: 'Number Pages',
    category: 'document',
    description: 'Insert fully formatted page numbers (e.g., "Page 1 of 5") automatically.',
    iconName: 'Hash'
  },
  {
    id: 'pdf-to-word',
    name: 'PDF to Word',
    category: 'document',
    description: 'Extract text layout formats and tables back into highly editable Microsoft Word files.',
    iconName: 'FileText'
  },
  {
    id: 'word-to-pdf',
    name: 'Word to PDF',
    category: 'document',
    description: 'Convert DOC/DOCX files into clean, professional, universal PDF files.',
    iconName: 'FileText'
  },
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG',
    category: 'document',
    description: 'Convert PDF pages into premium high-definition standalone JPG image structures.',
    iconName: 'Image'
  },
  {
    id: 'jpg-to-pdf',
    name: 'JPG to PDF',
    category: 'document',
    description: 'Convert JPG, JPEG, and PNG images into elegant standard PDF documents.',
    iconName: 'FileImage'
  },
  {
    id: 'powerpoint-to-pdf',
    name: 'PowerPoint to PDF',
    category: 'document',
    description: 'Convert your presentation slide decks into structured portable document files.',
    iconName: 'Presentation'
  },
  {
    id: 'excel-to-pdf',
    name: 'Excel to PDF',
    category: 'document',
    description: 'Render complex spreadsheets, formulas, and cells into clear visual printable PDFs.',
    iconName: 'Spreadsheet'
  },
  {
    id: 'html-to-pdf',
    name: 'HTML to PDF',
    category: 'document',
    description: 'Convert HTML source files, structures, or layouts into beautifully rendered PDFs.',
    iconName: 'Code'
  },

  // IMAGE TOOLS
  {
    id: 'resize-img',
    name: 'Resize Image',
    category: 'image',
    description: 'Change pixel dimensions of your images precisely with perfect aspect ratios.',
    iconName: 'Maximize2'
  },
  {
    id: 'crop-img',
    name: 'Crop Image',
    category: 'image',
    description: 'Trim canvas edges and isolate focal parts of graphics with standard preset ratios.',
    iconName: 'Crop'
  },
  {
    id: 'compress-img',
    name: 'Compress Image',
    category: 'image',
    description: 'Optimize Web, PNG, or JPG sizes with a responsive compression-quality control slider.',
    iconName: 'Shrink'
  },
  {
    id: 'convert-format',
    name: 'Convert Format',
    category: 'image',
    description: 'Instantly convert graphics assets among PNG, JPEG, and high-efficiency structures.',
    iconName: 'Replace'
  },
  {
    id: 'bg-remover',
    name: 'Background Remover',
    category: 'image',
    description: 'Remove solid colored backgrounds or create fine masks with color keys.',
    iconName: 'Sparkles',
    badge: 'AI Smart'
  },
  {
    id: 'heic-converter',
    name: 'HEIC Converter',
    category: 'image',
    description: 'Convert high-efficiency iOS HEIC captures into universally readable JPEGs.',
    iconName: 'FileImage'
  },
  {
    id: 'webp-converter',
    name: 'WebP Converter',
    category: 'image',
    description: 'Convert graphics models to highly optimized modern WebP vector-like streams.',
    iconName: 'Zap'
  }
];

export const FAQS = [
  {
    question: 'How many free conversions can I perform daily?',
    answer: 'Guest users are allowed up to 3 conversions/operations daily completely free. Registered users enjoy expanded limits up to 10 daily with cloud tracking, while Premium members get completely unlimited operations.'
  },
  {
    question: 'Are my uploaded documents safe and private?',
    answer: 'Yes, absolutely. We use industry-standard SSL encryption for all data transfers. Furthermore, our client-side tools execute directly inside your browser container, meaning files are processed locally on your device and are never sent to external servers unless required.'
  },
  {
    question: 'How does the direct client-side processing operate?',
    answer: 'For privacy, core tools (Merge, Split, Rotate, Compress, Page Numbers, Watermarks, Resize, Crop) run directly inside your browser canvas and sandbox via WebAssembly and pdf-lib. Your files never leave your system, making it incredibly secure.'
  },
  {
    question: 'What is included in the Premium Membership?',
    answer: 'Premium Membership unlocks completely unlimited daily operations, ultra-high-speed processing, batch uploads (up to 50 files concurrently), integration with Cloud Storage (Google Drive, Dropbox simulation), and prioritized support channels.'
  },
  {
    question: 'Can I cancel my Premium subscription at any time?',
    answer: 'Yes. You can manage and cancel your active subscription directly under the "Billing" panel inside your dashboard. There are no cancellation fees, and your premium access remains active until the end of your billing cycle.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Client-Side PDF Operations: A Paradigm Shift in User Document Privacy',
    slug: 'clientside-pdf-privacy',
    category: 'Technology',
    excerpt: 'Explore how modern browser sandboxes, WebAssembly, and libraries like pdf-lib allow secure processing of confidential documents locally without server uploads.',
    content: `Historically, converting or editing PDFs online required uploading confidential files to remote cloud servers. This approach presented substantial data privacy risks for enterprises, legal groups, and individuals. 
    
    With the emergence of powerful JavaScript execution environments and tools like pdf-lib, we can now complete heavy tasks (like merging, page rotations, and adding security locks) directly on the client side. Your document never leaves your machine. This article covers:
    
    1. The architecture of sandboxed browser compilation.
    2. Preventing data leaks using offline-ready page assemblies.
    3. How OmniPDF designs local-first workflows for Zero-Trust enterprise setups.`,
    date: 'June 28, 2026',
    author: 'Dr. Sarah Vance',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=60',
    readTime: '5 min read'
  },
  {
    id: 'blog-2',
    title: 'Optimizing Graphic Assets for Core Web Vitals with WebP and HEIC Conversions',
    slug: 'optimizing-graphics-webvitals',
    category: 'Design & Code',
    excerpt: 'Learn the exact mathematical trade-offs between legacy JPG formats and modern WebP/AVIF graphics compression models to boost your page speeds.',
    content: `Images account for over 60% of average page weight. Under Google's Core Web Vitals guidelines, parameters like Largest Contentful Paint (LCP) are heavily affected by large, slow-loading visual banners. 
    
    Using modern converters to batch-process high-definition photographs down into WebP structures lets developers maintain sharp resolutions while cutting visual loads by 45%. We explore standard tools, batch automation, and dynamic quality limits.`,
    date: 'June 14, 2026',
    author: 'Alex Mercer',
    image: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?w=500&auto=format&fit=crop&q=60',
    readTime: '4 min read'
  },
  {
    id: 'blog-3',
    title: 'Securing Confidential Financial Statements with PDF Passwords and Encryption Standards',
    slug: 'securing-confidential-statements',
    category: 'Security',
    excerpt: 'A practical, step-by-step security outline for utilizing owner restrictions and user password hashes to enforce layout authorization locks.',
    content: `Not all PDF security structures are created equal. This post reviews the encryption levels required for banking reports, standard legal folders, and personal tax sheets. Learn how passwords lock document page trees, and how to verify that your PDF parser correctly restricts actions like copying, editing, or printing.`,
    date: 'May 30, 2026',
    author: 'Elena Rostova',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&auto=format&fit=crop&q=60',
    readTime: '6 min read'
  }
];

export const INITIAL_INVOICES: InvoiceItem[] = [
  { id: 'INV-2026-001', date: '2026-06-01', amount: 9.00, plan: 'Pro Monthly', status: 'paid' },
  { id: 'INV-2026-002', date: '2026-05-01', amount: 9.00, plan: 'Pro Monthly', status: 'paid' },
  { id: 'INV-2026-003', date: '2026-04-01', amount: 9.00, plan: 'Pro Monthly', status: 'paid' }
];

export const INITIAL_SYSTEM_LOGS: SystemLog[] = [
  { id: 'log-1', timestamp: '2026-06-30T20:10:00Z', level: 'info', message: 'Sandbox environment initialized with local storage mapping', category: 'System' },
  { id: 'log-2', timestamp: '2026-06-30T20:12:35Z', level: 'info', message: 'Guest daily operations quota counter reset to default limits', category: 'Quota' },
  { id: 'log-3', timestamp: '2026-06-30T20:14:12Z', level: 'info', message: 'Client-side pdf-lib engine compiled and verified successfully', category: 'Assembly' },
  { id: 'log-4', timestamp: '2026-06-30T20:15:55Z', level: 'warning', message: 'Guest user hit daily quota threshold (3/3 Operations)', category: 'Quota' },
  { id: 'log-5', timestamp: '2026-06-30T20:16:04Z', level: 'info', message: 'User simulated a seamless conversion with JPG-to-PDF pipeline', category: 'Conversion' }
];
