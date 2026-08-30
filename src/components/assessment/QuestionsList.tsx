'use client';

import React from 'react';
import { QuestionItem } from '@/lib/types';
import { QuestionCard } from './QuestionCard';

interface QuestionsListProps {
  questions: QuestionItem[];
  selectedQuestionId: string | null;
  onSelectQuestion: (id: string) => void;
  onClearAll?: () => void;
}

export const QuestionsList: React.FC<QuestionsListProps> = ({
  questions,
  selectedQuestionId,
  onSelectQuestion,
  onClearAll,
}) => {
  return (
    <div className="flex flex-col h-full bg-slate-50/50 border-r border-slate-200/80">
      {/* Top Header Matching Figma */}
      <div className="p-4 bg-white border-b border-slate-200/80 flex items-center justify-between shrink-0">
        <h2 className="text-sm font-extrabold text-slate-900 tracking-tight">
          Extracted Questions from question paper
        </h2>
        <button
          onClick={onClearAll}
          className="px-3 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
        >
          Clear All
        </button>
      </div>

      {/* Scrollable Question Cards List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
        {questions.map((q) => (
          <QuestionCard
            key={q.id}
            question={q}
            isSelected={selectedQuestionId === q.id}
            onSelect={() => onSelectQuestion(q.id)}
          />
        ))}
      </div>
    </div>
  );
};
