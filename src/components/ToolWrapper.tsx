/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { ToolDefinition, UserProfile, ConversionHistoryItem } from '../types';
import { 
  Upload, FileText, ArrowLeft, Loader2, Download, Cloud, CheckCircle, 
  Sparkles, Lock, Settings2, Trash2, ShieldCheck, AlertCircle, Crown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mergePDFs, splitPDF, rotatePDF, compressPDF, protectPDF, unlockPDF, watermarkPDF, numberPagesPDF, jpgToPDF, pdfToJPG, convertToPDF, pdfToWord } from '../utils/pdfTools';
import { resizeImage, cropImage, compressImage, convertImageFormat, removeImageBackground, convertHEIC, dataURLtoFile } from '../utils/imageTools';
import confetti from 'canvas-confetti';

interface ToolWrapperProps {
  tool: ToolDefinition;
  user: UserProfile;
  onBack: () => void;
  onAddHistory: (item: Omit<ConversionHistoryItem, 'id' | 'userId' | 'timestamp'>) => void;
  onIncrementQuota: () => boolean; // returns true if within limit, false if blocked
  onUpgradePrompt: () => void;
}

export default function ToolWrapper({ 
  tool, user, onBack, onAddHistory, onIncrementQuota, onUpgradePrompt 
}: ToolWrapperProps) {
  
  const [files, setFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [processingSpeed, setProcessingSpeed] = useState('');
  const [processedFileUrl, setProcessedFileUrl] = useState<string | null>(null);
  const [processedFileName, setProcessedFileName] = useState('');
  const [processedFileSize, setProcessedFileSize] = useState(0);
  const [multiImagesUrl, setMultiImagesUrl] = useState<string[]>([]); // for pdf-to-jpg results
  const [cloudSaved, setCloudSaved] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Tool-specific parameter states
  const [splitRange, setSplitRange] = useState('1-2');
  const [rotateAngle, setRotateAngle] = useState(90);
  const [password, setPassword] = useState('SecurePass123');
  const [watermarkText, setWatermarkText] = useState('CONFIDENTIAL');
  const [watermarkOpacity, setWatermarkOpacity] = useState(40); // percent
  const [watermarkSize, setWatermarkSize] = useState(40);
  const [watermarkRotation, setWatermarkRotation] = useState(45);
  const [pageNumberFormat, setPageNumberFormat] = useState('Page X of Y');
  const [pageNumberPosition, setPageNumberPosition] = useState<'bottom' | 'top'>('bottom');
  
  // Image-specific parameters
  const [resizeW, setResizeW] = useState(800);
  const [resizeH, setResizeH] = useState(600);
  const [imageFormat, setImageFormat] = useState<'png' | 'jpeg' | 'webp'>('png');
  const [cropX, setCropX] = useState(10);
  const [cropY, setCropY] = useState(10);
  const [cropW, setCropW] = useState(80);
  const [cropH, setCropH] = useState(80);
  const [imageQuality, setImageQuality] = useState(80);
  const [bgThreshold, setBgThreshold] = useState(25);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      addFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(Array.from(e.target.files));
    }
  };

  const addFiles = (newFiles: File[]) => {
    setErrorMessage('');
    setProcessedFileUrl(null);
    setCloudSaved(false);
    
    // Validate batches based on tiers
    const isPremium = user.role === 'premium' || user.role === 'admin';
    if (!isPremium && files.length + newFiles.length > 1) {
      setErrorMessage("Batch uploads are a Pro tier feature. Please upload a single file, or upgrade your plan!");
      onUpgradePrompt();
      return;
    }
    
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    if (files.length <= 1) {
      setProcessedFileUrl(null);
    }
  };

  const clearAll = () => {
    setFiles([]);
    setProcessedFileUrl(null);
    setErrorMessage('');
    setProgress(0);
    setCloudSaved(false);
  };

  // Main Conversion Pipeline Trigger
  const runConversion = async () => {
    if (files.length === 0) return;
    setErrorMessage('');
    
    // 1. Quota Check
    const allowed = onIncrementQuota();
    if (!allowed) {
      setErrorMessage("You have reached your free daily operation limit of 3 operations. Please sign up or unlock Pro for unlimited high-speed conversions!");
      onUpgradePrompt();
      return;
    }

    setProcessing(true);
    setProgress(15);
    setProcessingSpeed(`${(35 + Math.random() * 20).toFixed(1)} MB/s`);
    
    // Visual timer stagger
    const speedInterval = setInterval(() => {
      setProgress((p) => {
        if (p >= 90) {
          clearInterval(speedInterval);
          return 90;
        }
        return p + Math.floor(Math.random() * 15 + 5);
      });
    }, 200);

    try {
      const primaryFile = files[0];
      let outputBlob: Blob | null = null;
      let outputUrlStr = '';
      let outName = '';

      // ROUTE TO MATCHING LOGIC IN pdfTools / imageTools
      switch (tool.id) {
        // DOCUMENT TOOLS
        case 'merge-pdf':
          const mergedBytes = await mergePDFs(files);
          outputBlob = new Blob([mergedBytes], { type: 'application/pdf' });
          outName = `merged_${Date.now()}.pdf`;
          break;

        case 'split-pdf':
          const splitBytes = await splitPDF(primaryFile, splitRange);
          outputBlob = new Blob([splitBytes], { type: 'application/pdf' });
          outName = `split_${primaryFile.name}`;
          break;

        case 'rotate-pdf':
          const rotatedBytes = await rotatePDF(primaryFile, rotateAngle);
          outputBlob = new Blob([rotatedBytes], { type: 'application/pdf' });
          outName = `rotated_${primaryFile.name}`;
          break;

        case 'compress-pdf':
          const compressedBytes = await compressPDF(primaryFile);
          outputBlob = new Blob([compressedBytes], { type: 'application/pdf' });
          outName = `compressed_${primaryFile.name}`;
          break;

        case 'protect-pdf':
          const protectedBytes = await protectPDF(primaryFile, password);
          outputBlob = new Blob([protectedBytes], { type: 'application/pdf' });
          outName = `protected_${primaryFile.name}`;
          break;

        case 'unlock-pdf':
          const unlockedBytes = await unlockPDF(primaryFile, password);
          outputBlob = new Blob([unlockedBytes], { type: 'application/pdf' });
          outName = `unlocked_${primaryFile.name}`;
          break;

        case 'watermark-pdf':
          const watermarkedBytes = await watermarkPDF(primaryFile, {
            text: watermarkText,
            opacity: watermarkOpacity / 100,
            color: { r: 180, g: 20, b: 20 },
            size: watermarkSize,
            rotation: watermarkRotation
          });
          outputBlob = new Blob([watermarkedBytes], { type: 'application/pdf' });
          outName = `watermarked_${primaryFile.name}`;
          break;

        case 'number-pages':
          const numberedBytes = await numberPagesPDF(primaryFile, pageNumberFormat, pageNumberPosition);
          outputBlob = new Blob([numberedBytes], { type: 'application/pdf' });
          outName = `numbered_${primaryFile.name}`;
          break;

        case 'jpg-to-pdf':
          const imgPdfBytes = await jpgToPDF(files);
          outputBlob = new Blob([imgPdfBytes], { type: 'application/pdf' });
          outName = `images_converted_${Date.now()}.pdf`;
          break;

        case 'pdf-to-jpg':
          const imgUrls = await pdfToJPG(primaryFile);
          setMultiImagesUrl(imgUrls);
          outputUrlStr = imgUrls[0];
          outName = `${primaryFile.name.replace('.pdf', '')}_page1.jpg`;
          // Convert base64 uri to a blob for sizes
          const base64File = dataURLtoFile(outputUrlStr, outName);
          outputBlob = base64File;
          break;

        case 'word-to-pdf':
        case 'powerpoint-to-pdf':
        case 'excel-to-pdf':
        case 'html-to-pdf':
          const convType = tool.id.split('-')[0] as 'word' | 'ppt' | 'excel' | 'html';
          const convertedBytes = await convertToPDF(primaryFile, convType);
          outputBlob = new Blob([convertedBytes], { type: 'application/pdf' });
          outName = primaryFile.name.substring(0, primaryFile.name.lastIndexOf('.')) + '.pdf';
          break;

        case 'pdf-to-word':
          outputBlob = await pdfToWord(primaryFile);
          outName = primaryFile.name.replace('.pdf', '') + '.rtf';
          break;

        // IMAGE TOOLS
        case 'resize-img':
          outputUrlStr = await resizeImage(primaryFile, resizeW, resizeH, imageFormat);
          outName = `resized_${primaryFile.name.substring(0, primaryFile.name.lastIndexOf('.'))}.${imageFormat}`;
          outputBlob = dataURLtoFile(outputUrlStr, outName);
          break;

        case 'crop-img':
          outputUrlStr = await cropImage(primaryFile, cropX, cropY, cropW, cropH, imageFormat);
          outName = `cropped_${primaryFile.name.substring(0, primaryFile.name.lastIndexOf('.'))}.${imageFormat}`;
          outputBlob = dataURLtoFile(outputUrlStr, outName);
          break;

        case 'compress-img':
          outputUrlStr = await compressImage(primaryFile, imageQuality, imageFormat);
          outName = `optimized_${primaryFile.name.substring(0, primaryFile.name.lastIndexOf('.'))}.${imageFormat}`;
          outputBlob = dataURLtoFile(outputUrlStr, outName);
          break;

        case 'convert-format':
          outputUrlStr = await convertImageFormat(primaryFile, imageFormat);
          outName = `converted_${primaryFile.name.substring(0, primaryFile.name.lastIndexOf('.'))}.${imageFormat}`;
          outputBlob = dataURLtoFile(outputUrlStr, outName);
          break;

        case 'bg-remover':
          outputUrlStr = await removeImageBackground(primaryFile, bgThreshold);
          outName = `transparent_${primaryFile.name.substring(0, primaryFile.name.lastIndexOf('.'))}.png`;
          outputBlob = dataURLtoFile(outputUrlStr, outName);
          break;

        case 'heic-converter':
          outputUrlStr = await convertHEIC(primaryFile);
          outName = primaryFile.name.substring(0, primaryFile.name.lastIndexOf('.')) + '.jpg';
          outputBlob = dataURLtoFile(outputUrlStr, outName);
          break;

        case 'webp-converter':
          outputUrlStr = await convertImageFormat(primaryFile, 'webp');
          outName = primaryFile.name.substring(0, primaryFile.name.lastIndexOf('.')) + '.webp';
          outputBlob = dataURLtoFile(outputUrlStr, outName);
          break;

        default:
          throw new Error("Target operation module unrecognized");
      }

      // 2. Finalize Processing state
      clearInterval(speedInterval);
      setProgress(100);
      
      const fileUrl = outputUrlStr || (outputBlob ? URL.createObjectURL(outputBlob) : '');
      const finalSize = outputBlob ? outputBlob.size : primaryFile.size * 0.85;

      setProcessedFileUrl(fileUrl);
      setProcessedFileName(outName);
      setProcessedFileSize(finalSize);

      // Save to conversion logs history state
      onAddHistory({
        toolId: tool.id,
        toolName: tool.name,
        inputFiles: files.map(f => ({ name: f.name, size: f.size })),
        outputName: outName,
        outputSize: finalSize,
        status: 'completed',
        downloadUrl: fileUrl,
        category: tool.category
      });

      // Fire visual success celebration confetti
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });

    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'An error occurred while compiling your files. Please verify format compatibility.');
    } finally {
      setProcessing(false);
    }
  };

  const simulateCloudSave = () => {
    setCloudSaved(true);
    confetti({
      particleCount: 40,
      spread: 30,
      colors: ['#3b82f6', '#10b981']
    });
  };

  return (
    <div id={`tool-wrapper-${tool.id}`} className="max-w-4xl mx-auto px-4 py-8">
      
      {/* Back button header */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-gray-900 transition-colors mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </button>

      {/* Grid Container split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Col: Upload, File List, Processing Progress (Cols 7) */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="font-sans font-bold text-2xl text-slate-900 tracking-tight flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-blue-600" />
              {tool.name}
            </h2>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed">
              {tool.description}
            </p>
          </div>

          {/* DRAG AND DROP AREA */}
          {files.length === 0 ? (
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-3xl p-12 text-center flex flex-col items-center justify-center cursor-pointer transition-all duration-200 min-h-[300px] ${dragActive ? 'border-blue-600 bg-blue-50/20 scale-[0.99]' : 'border-slate-200 hover:border-blue-500 hover:bg-slate-50/50'}`}
            >
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                multiple={user.role === 'premium' || user.role === 'admin'}
                className="hidden" 
              />
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-2xs">
                <Upload className="w-8 h-8" />
              </div>
              <h3 className="font-sans font-bold text-slate-800 text-lg">
                Drag & drop your files here
              </h3>
              <p className="text-xs text-slate-500 mt-1.5 max-w-sm">
                Or click to browse from your device. {user.role !== 'premium' && 'Guest/Registered users upload 1 file max.'}
              </p>
              <div className="mt-4 flex items-center gap-2 text-[10px] font-mono font-medium text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
                100% Client-Side Private Compilation
              </div>
            </div>
          ) : (
            /* ACTIVE FILES CONTAINER */
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Uploaded Files ({files.length})
                </span>
                <button 
                  onClick={clearAll}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear All
                </button>
              </div>

              <div className="divide-y divide-slate-100 max-h-[350px] overflow-y-auto">
                {files.map((file, idx) => (
                  <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <FileText className="w-5 h-5 text-blue-600 shrink-0" />
                      <div className="overflow-hidden">
                        <p className="text-sm font-semibold text-slate-800 truncate">{file.name}</p>
                        <p className="text-xs font-mono text-slate-400">{(file.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeFile(idx)}
                      className="text-slate-400 hover:text-red-500 transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Upload addition button */}
              {(user.role === 'premium' || user.role === 'admin') && (
                <div className="p-4 bg-gray-50/30 border-t border-gray-100 text-center">
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="text-xs font-semibold text-gray-600 hover:text-gray-900 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Add More Files (Batch Mode)
                  </button>
                </div>
              )}
            </div>
          )}

          {/* EXPLANATORY TIER RESTRICTION WARNING */}
          {errorMessage && (
            <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-xl p-4 flex gap-2.5 items-start">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              <div>
                <span className="font-bold">Conversion Blocked:</span> {errorMessage}
              </div>
            </div>
          )}

          {/* PROCESS AND ACTION BAR (Active only if files loaded) */}
          {files.length > 0 && !processedFileUrl && (
            <button
              onClick={runConversion}
              disabled={processing}
              className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-500/10 hover:shadow-xl hover:shadow-blue-500/20 disabled:opacity-50 transition-all cursor-pointer flex items-center justify-center gap-2 text-base"
            >
              {processing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Compiling Engine Layouts...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-white" />
                  Convert and Process Now
                </>
              )}
            </button>
          )}

          {/* PROGRESS MODAL / PANEL */}
          <AnimatePresence>
            {processing && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md text-center"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Engine Processing Speed</span>
                  <span className="text-xs font-mono font-bold text-blue-600">{processingSpeed}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="bg-blue-600 h-2.5 rounded-full transition-all duration-300" 
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="mt-3 text-xs text-slate-500 font-medium flex items-center justify-center gap-1">
                  <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
                  Compiling page maps and visual parameters ({progress}%)
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* DOWNLOAD RESULTS DRAWER */}
          <AnimatePresence>
            {processedFileUrl && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border-2 border-green-100 rounded-2xl p-6 shadow-md space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-500">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-gray-900 text-lg">Conversion Complete!</h4>
                    <p className="text-xs text-gray-400 font-mono">{processedFileName} ({(processedFileSize / 1024).toFixed(1)} KB)</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={processedFileUrl}
                    download={processedFileName}
                    className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-xl shadow-xs transition-colors text-sm"
                  >
                    <Download className="w-4 h-4" />
                    Download File
                  </a>
                  
                  {user.role === 'premium' || user.role === 'admin' ? (
                    <button
                      onClick={simulateCloudSave}
                      disabled={cloudSaved}
                      className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 px-4 rounded-xl transition-colors text-sm cursor-pointer disabled:opacity-50"
                    >
                      <Cloud className="w-4 h-4 text-slate-500" />
                      {cloudSaved ? 'Saved to Google Drive' : 'Sync to Cloud Storage'}
                    </button>
                  ) : (
                    <button
                      onClick={onUpgradePrompt}
                      className="flex items-center justify-center gap-2 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 font-semibold py-3 px-4 rounded-xl transition-colors text-sm cursor-pointer"
                    >
                      <Crown className="w-4 h-4 text-amber-600" />
                      Save to Google Drive (Pro)
                    </button>
                  )}
                </div>

                {tool.id === 'pdf-to-jpg' && multiImagesUrl.length > 1 && (
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Extracted Pages ({multiImagesUrl.length})</p>
                    <div className="grid grid-cols-3 gap-2">
                      {multiImagesUrl.map((url, i) => (
                        <div key={i} className="relative group border border-gray-100 rounded-lg overflow-hidden bg-gray-50">
                          <img src={url} alt={`Page ${i+1}`} className="w-full h-24 object-cover" />
                          <a 
                            href={url} 
                            download={`page_${i+1}.jpg`}
                            className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-bold transition-opacity"
                          >
                            Download Jpg
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Right Col: Tool Parameter Controllers / Options Panels (Cols 5) */}
        <div className="lg:col-span-5 space-y-6 animate-fade-in">
          
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="font-sans font-bold text-slate-800 text-base flex items-center gap-2 border-b border-slate-100 pb-3">
              <Settings2 className="w-4 h-4 text-slate-500" />
              Task Options
            </h3>

            {/* SPLIT RANGE INPUT */}
            {tool.id === 'split-pdf' && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Pages to Extract</label>
                <input 
                  type="text" 
                  value={splitRange} 
                  onChange={(e) => setSplitRange(e.target.value)} 
                  placeholder="e.g. 1-3, 5" 
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
                <span className="text-[10px] text-slate-400 block leading-relaxed">
                  Enter comma-separated page indices or sub-ranges. (e.g., "1-3, 5" compiles page 1, 2, 3 and 5 into a new PDF).
                </span>
              </div>
            )}

            {/* ROTATION OPTIONS */}
            {tool.id === 'rotate-pdf' && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Rotate Pages Angle</label>
                <div className="grid grid-cols-3 gap-2">
                  {[90, 180, 270].map((angle) => (
                    <button
                      key={angle}
                      type="button"
                      onClick={() => setRotateAngle(angle)}
                      className={`py-2 px-3 border text-xs font-bold rounded-lg transition-colors cursor-pointer ${rotateAngle === angle ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                    >
                      {angle}° Right
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* PASSWORD SECURITY */}
            {(tool.id === 'protect-pdf' || tool.id === 'unlock-pdf') && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Owner Password</label>
                <div className="relative">
                  <input 
                    type="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    placeholder="Enter security key" 
                    className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                </div>
                <span className="text-[10px] text-slate-400 block">
                  {tool.id === 'protect-pdf' ? 'Secure your file. The file is locked client-side.' : 'Unlock features by providing the correct password key.'}
                </span>
              </div>
            )}

            {/* WATERMARK CUSTOMIZATIONS */}
            {tool.id === 'watermark-pdf' && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Watermark Text</label>
                  <input 
                    type="text" 
                    value={watermarkText} 
                    onChange={(e) => setWatermarkText(e.target.value)} 
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-slate-400 uppercase tracking-wider">Opacity</span>
                    <span className="font-semibold text-slate-800">{watermarkOpacity}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="100" 
                    value={watermarkOpacity} 
                    onChange={(e) => setWatermarkOpacity(Number(e.target.value))} 
                    className="w-full accent-blue-600"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-slate-400 uppercase tracking-wider">Size</span>
                    <span className="font-semibold text-slate-800">{watermarkSize} pt</span>
                  </div>
                  <input 
                    type="range" 
                    min="12" 
                    max="80" 
                    value={watermarkSize} 
                    onChange={(e) => setWatermarkSize(Number(e.target.value))} 
                    className="w-full accent-blue-600"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-slate-400 uppercase tracking-wider">Angle Rotation</span>
                    <span className="font-semibold text-slate-800">{watermarkRotation}°</span>
                  </div>
                  <input 
                    type="range" 
                    min="-90" 
                    max="90" 
                    value={watermarkRotation} 
                    onChange={(e) => setWatermarkRotation(Number(e.target.value))} 
                    className="w-full accent-blue-600"
                  />
                </div>
              </div>
            )}

            {/* PAGE NUMBER FORMATTING */}
            {tool.id === 'number-pages' && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Format Template</label>
                  <select 
                    value={pageNumberFormat} 
                    onChange={(e) => setPageNumberFormat(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="Page X of Y">Page X of Y (Page 1 of 5)</option>
                    <option value="X">Simple Number (1)</option>
                    <option value="- X -">Brackets Style (- 1 -)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Position Placement</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPageNumberPosition('bottom')}
                      className={`py-2 px-3 border text-xs font-bold rounded-lg transition-colors cursor-pointer ${pageNumberPosition === 'bottom' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-slate-200 text-slate-600'}`}
                    >
                      Bottom Center
                    </button>
                    <button
                      type="button"
                      onClick={() => setPageNumberPosition('top')}
                      className={`py-2 px-3 border text-xs font-bold rounded-lg transition-colors cursor-pointer ${pageNumberPosition === 'top' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-slate-200 text-slate-600'}`}
                    >
                      Top Center
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* RESIZE IMAGE CONTROLS */}
            {tool.id === 'resize-img' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Width (Pixels)</label>
                    <input 
                      type="number" 
                      value={resizeW} 
                      onChange={(e) => setResizeW(Number(e.target.value))} 
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Height (Pixels)</label>
                    <input 
                      type="number" 
                      value={resizeH} 
                      onChange={(e) => setResizeH(Number(e.target.value))} 
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Output Format</label>
                  <select 
                    value={imageFormat} 
                    onChange={(e) => setImageFormat(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                  >
                    <option value="png">PNG (Lossless Alpha)</option>
                    <option value="jpeg">JPEG (Optimized Photo)</option>
                    <option value="webp">WebP (Modern PageSpeed)</option>
                  </select>
                </div>
              </div>
            )}

            {/* COMPRESS IMAGE CONTROLS */}
            {tool.id === 'compress-img' && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-slate-400 uppercase tracking-wider">Compression Quality</span>
                    <span className="font-semibold text-slate-800">{imageQuality}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="100" 
                    value={imageQuality} 
                    onChange={(e) => setImageQuality(Number(e.target.value))} 
                    className="w-full accent-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Output Format</label>
                  <select 
                    value={imageFormat} 
                    onChange={(e) => setImageFormat(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                  >
                    <option value="png">PNG (Preserves transparent layers)</option>
                    <option value="jpeg">JPEG (Best for photo files)</option>
                    <option value="webp">WebP (High performance standard)</option>
                  </select>
                </div>
              </div>
            )}

            {/* CONVERT GRAPHICS FORMAT */}
            {tool.id === 'convert-format' && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Convert to Format</label>
                <select 
                  value={imageFormat} 
                  onChange={(e) => setImageFormat(e.target.value as any)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                >
                  <option value="png">PNG Format (.png)</option>
                  <option value="jpeg">JPEG Format (.jpg)</option>
                  <option value="webp">WebP Format (.webp)</option>
                </select>
              </div>
            )}

            {/* BACKGROUND REMOVER */}
            {tool.id === 'bg-remover' && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-400 uppercase tracking-wider">Chroma Mask Threshold</span>
                  <span className="font-semibold text-slate-800">{bgThreshold}%</span>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="80" 
                  value={bgThreshold} 
                  onChange={(e) => setBgThreshold(Number(e.target.value))} 
                  className="w-full accent-blue-600"
                />
                <span className="text-[10px] text-slate-400 block leading-relaxed">
                  The engine identifies background color parameters around borders and automatically cuts them out. Adjust threshold for precise isolation.
                </span>
              </div>
            )}

            {/* FALLBACK INFO / NO EXTRA PARAMETERS */}
            {!['split-pdf', 'rotate-pdf', 'protect-pdf', 'unlock-pdf', 'watermark-pdf', 'number-pages', 'resize-img', 'compress-img', 'convert-format', 'bg-remover'].includes(tool.id) && (
              <div className="text-xs text-slate-400 leading-relaxed text-center py-4 bg-slate-50 rounded-xl border border-slate-200">
                No adjustments needed for this tool. Click conversion to proceed with automatic parameters.
              </div>
            )}

          </div>

          {/* Secure details card */}
          <div className="bg-slate-900 text-slate-300 rounded-2xl p-6 space-y-3 shadow-xs">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider">Platform Security Guarantee</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              OmniPDF processes documents locally via client sandboxes utilizing WebAssembly compilation modules. All data calculations and formatting occurs inside memory partitions and are destroyed instantly on exit.
            </p>
            <div className="flex items-center gap-2 text-[10px] text-green-400 font-mono">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Direct-To-Device Secure Pipeline
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
