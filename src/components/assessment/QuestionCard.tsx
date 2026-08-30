'use client';

import React from 'react';
import { QuestionItem } from '@/lib/types';
import { ChevronDown, ChevronUp, X, Sparkles } from 'lucide-react';

interface QuestionCardProps {
  question: QuestionItem;
  isSelected: boolean;
  onSelect: () => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  isSelected,
  onSelect,
}) => {
  const isCorrect = question.evaluation === 'correct';
  const isPartial = question.evaluation === 'partial';

  return (
    <div
      onClick={onSelect}
      id={`question-card-${question.id}`}
      className={`rounded-2xl border transition-all cursor-pointer p-4 relative ${
        isSelected
          ? 'border-orange-500 bg-white shadow-sm ring-1 ring-orange-500'
          : 'border-slate-200/80 bg-white hover:border-slate-300 hover:shadow-2xs'
      }`}
    >
      {/* Top Header Row */}
      <div className="flex items-start justify-between gap-3">
        {/* Left: Number circle & Question text */}
        <div className="flex items-start gap-3 flex-1 overflow-hidden">
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 transition-colors ${
              isSelected
                ? 'bg-orange-600 text-white'
                : 'bg-slate-900 text-white'
            }`}
          >
            {question.questionNumber}
          </div>
          <p className="text-xs sm:text-[13px] font-medium text-slate-800 leading-snug">
            {question.text}
          </p>
        </div>

        {/* Right: Score Pill & Chevron */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`px-2 py-0.5 text-xs font-bold rounded-full ${
              isCorrect
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                : isPartial
                ? 'bg-orange-50 text-orange-700 border border-orange-200/80'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {question.awardedMarks}/{question.maxMarks}
          </span>
          {isSelected ? (
            <X className="w-4 h-4 text-slate-400 hover:text-slate-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </div>
      </div>

      {/* Expanded AI Feedback Box Matching Figma */}
      {isSelected && (
        <div className="mt-3 pt-3 border-t border-slate-100 animate-in fade-in duration-150">
          <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/70 text-xs">
            <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>AI Feedback</span>
            </div>
            <p className="text-slate-600 leading-relaxed font-sans">
              {question.aiFeedback ||
                'Correct answer. The thylakoid membrane is the exact site for light reaction, responsible for the photolysis of water.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
