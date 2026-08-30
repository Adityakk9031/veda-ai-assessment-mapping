'use client';

import React from 'react';
import { UnmatchedAnswer } from '@/lib/types';
import { X, AlertCircle, FileText, ArrowRight } from 'lucide-react';

interface UnmatchedAnswersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  unmatchedAnswers: UnmatchedAnswer[];
  onFocusPage: (page: number) => void;
}

export const UnmatchedAnswersDrawer: React.FC<UnmatchedAnswersDrawerProps> = ({
  isOpen,
  onClose,
  unmatchedAnswers,
  onFocusPage,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl border-l border-slate-200 flex flex-col animate-in slide-in-from-right duration-200">
      {/* Header */}
      <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-200 font-bold">
            <AlertCircle className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Unmatched Content ({unmatchedAnswers.length})</h3>
            <p className="text-[11px] text-slate-500">Student answers or notes not matching question paper</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Content List */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {unmatchedAnswers.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs">
            No unmatched student answers detected. All handwritten content corresponds to printed questions!
          </div>
        ) : (
          unmatchedAnswers.map((item, idx) => (
            <div
              key={item.id || idx}
              className="p-4 rounded-2xl border border-purple-200 bg-purple-50/30 space-y-2.5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-purple-800 rounded-md">
                  Found on Page {item.pageNumber}
                </span>
                <button
                  onClick={() => {
                    onFocusPage(item.pageNumber);
                    onClose();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700 hover:text-purple-900 hover:underline"
                >
                  <span>View on Sheet</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <FileText className="w-3 h-3" /> Transcribed Handwriting:
                </div>
                <p className="font-serif italic text-xs text-slate-800 bg-white p-2.5 rounded-xl border border-slate-200/80 leading-relaxed">
                  "{item.transcribedText}"
                </p>
              </div>

              {item.notes && (
                <div className="text-[11px] text-slate-600">
                  <strong className="text-slate-800">AI Observation: </strong>
                  {item.notes}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
