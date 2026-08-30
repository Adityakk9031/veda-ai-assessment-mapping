'use client';

import React, { useState, useRef } from 'react';
import {
  Upload,
  FileText,
  X,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { convertPdfOrImagesToPages, ExtractedTextItem } from '@/lib/pdfUtils';

interface UploadZoneProps {
  onStartProcessing: (
    qpImages: string[],
    ansImages: string[],
    qpTextItems: ExtractedTextItem[],
    ansTextItems: ExtractedTextItem[]
  ) => void;
  onLoadSampleData: () => void;
  isProcessing: boolean;
}

export const UploadZone: React.FC<UploadZoneProps> = ({
  onStartProcessing,
  onLoadSampleData,
  isProcessing,
}) => {
  const [qpFiles, setQpFiles] = useState<File[]>([]);
  const [ansFiles, setAnsFiles] = useState<File[]>([]);
  const [qpPreviews, setQpPreviews] = useState<string[]>([]);
  const [ansPreviews, setAnsPreviews] = useState<string[]>([]);
  const [qpTextItems, setQpTextItems] = useState<ExtractedTextItem[]>([]);
  const [ansTextItems, setAnsTextItems] = useState<ExtractedTextItem[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [dragOverQp, setDragOverQp] = useState(false);
  const [dragOverAns, setDragOverAns] = useState(false);

  const qpInputRef = useRef<HTMLInputElement>(null);
  const ansInputRef = useRef<HTMLInputElement>(null);

  const handleQpUpload = async (files: FileList | null) => {
    if (!files || !files.length) return;
    const fileList = Array.from(files);
    setQpFiles(fileList);
    setIsConverting(true);
    try {
      const res = await convertPdfOrImagesToPages(fileList);
      setQpPreviews(res.pageImages);
      setQpTextItems(res.textItems);
    } catch (e) {
      console.error(e);
    } finally {
      setIsConverting(false);
    }
  };

  const handleAnsUpload = async (files: FileList | null) => {
    if (!files || !files.length) return;
    const fileList = Array.from(files);
    setAnsFiles(fileList);
    setIsConverting(true);
    try {
      const res = await convertPdfOrImagesToPages(fileList);
      setAnsPreviews(res.pageImages);
      setAnsTextItems(res.textItems);
    } catch (e) {
      console.error(e);
    } finally {
      setIsConverting(false);
    }
  };

  const handleStart = () => {
    if (!qpPreviews.length || !ansPreviews.length) return;
    onStartProcessing(qpPreviews, ansPreviews, qpTextItems, ansTextItems);
  };

  const isReady =
    qpFiles.length > 0 &&
    ansFiles.length > 0 &&
    qpPreviews.length > 0 &&
    ansPreviews.length > 0;

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 flex flex-col items-center select-none">
      {/* Title Header Matching Figma */}
      <div className="text-center mb-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight flex items-center justify-center flex-wrap gap-2">
          <span>Upload</span>
          <span className="text-orange-500 bg-orange-50/80 border border-orange-200/60 px-3 py-0.5 rounded-xl inline-block">
            Question Paper &amp; Answer Sheets
          </span>
        </h1>
        <p className="mt-2.5 text-sm text-slate-500 font-medium">
          Upload both files to get started
        </p>
      </div>

      {/* Teacher Avatar Illustration in Soft Orange Circle (Matching Figma) */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full bg-gradient-to-b from-orange-100 to-orange-200/80 flex items-center justify-center p-3 shadow-inner border border-orange-300/40">
          <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center text-orange-600 font-extrabold text-2xl">
            👩‍🏫
          </div>
        </div>
        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-orange-400/20 flex items-center justify-center">
          <Sparkles className="w-3 h-3 text-orange-500" />
        </div>
      </div>

      {/* Dual Upload Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-w-3xl mb-8">
        {/* Box 1: Question Paper */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOverQp(true);
          }}
          onDragLeave={() => setDragOverQp(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOverQp(false);
            handleQpUpload(e.dataTransfer.files);
          }}
          onClick={() => qpFiles.length === 0 && qpInputRef.current?.click()}
          className={`bg-white rounded-3xl border-2 border-dashed p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer min-h-[170px] shadow-xs relative ${
            dragOverQp
              ? 'border-orange-500 bg-orange-50/30 shadow-md'
              : qpFiles.length > 0
              ? 'border-slate-200 cursor-default bg-white'
              : 'border-slate-200/90 hover:border-orange-400 hover:bg-orange-50/10'
          }`}
        >
          {qpFiles.length === 0 ? (
            <>
              <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 mb-3 shadow-2xs">
                <Upload className="w-5 h-5" />
              </div>
              <p className="text-sm font-bold text-slate-800">
                Upload <span className="text-orange-600">Question Paper</span>
              </p>
              <p className="text-xs text-slate-400 mt-1">Max 10MB (PDF or Images)</p>
            </>
          ) : (
            <div className="w-full flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-xs shrink-0">
                  PDF
                </div>
                <div className="text-left overflow-hidden">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {qpFiles[0]?.name || 'Question_Paper.pdf'}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {((qpFiles[0]?.size || 2048 * 1024) / (1024 * 1024)).toFixed(1)}MB &bull;{' '}
                    {qpPreviews.length || 1} Pages
                  </p>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setQpFiles([]);
                  setQpPreviews([]);
                  setQpTextItems([]);
                }}
                className="w-7 h-7 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center text-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <input
            ref={qpInputRef}
            type="file"
            accept="application/pdf,image/*"
            multiple
            className="hidden"
            onChange={(e) => handleQpUpload(e.target.files)}
          />
        </div>

        {/* Box 2: Answer Sheet */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOverAns(true);
          }}
          onDragLeave={() => setDragOverAns(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOverAns(false);
            handleAnsUpload(e.dataTransfer.files);
          }}
          onClick={() => ansFiles.length === 0 && ansInputRef.current?.click()}
          className={`bg-white rounded-3xl border-2 border-dashed p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer min-h-[170px] shadow-xs relative ${
            dragOverAns
              ? 'border-orange-500 bg-orange-50/30 shadow-md'
              : ansFiles.length > 0
              ? 'border-slate-200 cursor-default bg-white'
              : 'border-slate-200/90 hover:border-orange-400 hover:bg-orange-50/10'
          }`}
        >
          {ansFiles.length === 0 ? (
            <>
              <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 mb-3 shadow-2xs">
                <Upload className="w-5 h-5" />
              </div>
              <p className="text-sm font-bold text-slate-800">
                Upload <span className="text-orange-600">Answer Sheet</span>
              </p>
              <p className="text-xs text-slate-400 mt-1">Max 10MB (PDF or Images)</p>
            </>
          ) : (
            <div className="w-full flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-xs shrink-0">
                  PDF
                </div>
                <div className="text-left overflow-hidden">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {ansFiles[0]?.name || 'student_1_answer_sheet.pdf'}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {((ansFiles[0]?.size || 4096 * 1024) / (1024 * 1024)).toFixed(1)}MB &bull;{' '}
                    {ansPreviews.length || 1} Pages
                  </p>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setAnsFiles([]);
                  setAnsPreviews([]);
                  setAnsTextItems([]);
                }}
                className="w-7 h-7 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center text-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <input
            ref={ansInputRef}
            type="file"
            accept="application/pdf,image/*"
            multiple
            className="hidden"
            onChange={(e) => handleAnsUpload(e.target.files)}
          />
        </div>
      </div>

      {/* Start Mapping Action Button */}
      <button
        disabled={!isReady || isConverting || isProcessing}
        onClick={handleStart}
        className={`px-8 py-3 rounded-full text-sm font-bold flex items-center gap-2 transition-all shadow-md active:scale-95 ${
          isReady
            ? 'bg-slate-950 hover:bg-black text-white cursor-pointer shadow-slate-900/20'
            : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
        }`}
      >
        <span>Start Mapping</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      {/* Bottom Subtext */}
      <p className="text-xs text-slate-400 mt-3 text-center">
        Once both files are uploaded, you'll able to map answers with questions
      </p>

      {/* Quick 1-Click Preset Demo Button */}
      <div className="mt-8 pt-6 border-t border-slate-200/80 w-full max-w-lg flex flex-col items-center">
        <p className="text-xs font-semibold text-slate-500 mb-2">
          Or test instantly with reference exam preset:
        </p>
        <button
          onClick={onLoadSampleData}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-orange-700 bg-orange-50 hover:bg-orange-100 border border-orange-200 rounded-full transition-all active:scale-95 shadow-2xs"
        >
          <Sparkles className="w-3.5 h-3.5 text-orange-600" />
          <span>Load Biology Exam (Photosynthesis &amp; Life Processes)</span>
        </button>
      </div>
    </div>
  );
};
