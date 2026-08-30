'use client';

import React, { useState } from 'react';
import { AssessmentResult } from '@/lib/types';
import { QuestionsList } from './QuestionsList';
import { AnswerSheetViewer } from './AnswerSheetViewer';

interface AssessmentSplitViewProps {
  assessment: AssessmentResult;
  onReset: () => void;
  onUpdateAssessment: (updated: AssessmentResult) => void;
}

export const AssessmentSplitView: React.FC<AssessmentSplitViewProps> = ({
  assessment,
  onReset,
}) => {
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(
    assessment.questions[1]?.id || assessment.questions[0]?.id || null // Default expand Q2 like in Figma!
  );
  const [activePageNumber, setActivePageNumber] = useState<number>(1);
  const [mobileTab, setMobileTab] = useState<'questions' | 'sheet'>('questions');

  const handleSelectQuestion = (id: string) => {
    setSelectedQuestionId(id === selectedQuestionId ? null : id);
    const q = assessment.questions.find((item) => item.id === id);
    if (q && q.answerRegions.length > 0) {
      setActivePageNumber(q.answerRegions[0].pageNumber);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] overflow-hidden bg-white">
      {/* Mobile Segmented Toggle Matching Figma (Phone view) */}
      <div className="lg:hidden flex justify-center bg-slate-100 p-2 border-b border-slate-200">
        <div className="flex bg-slate-200/80 p-1 rounded-full w-full max-w-xs">
          <button
            onClick={() => setMobileTab('questions')}
            className={`flex-1 py-1.5 text-xs font-bold rounded-full transition-all ${
              mobileTab === 'questions'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Questions
          </button>
          <button
            onClick={() => setMobileTab('sheet')}
            className={`flex-1 py-1.5 text-xs font-bold rounded-full transition-all ${
              mobileTab === 'sheet'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Answer Sheet
          </button>
        </div>
      </div>

      {/* Main Split-Screen Container Matching Figma */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Column: Extracted Questions (50% on desktop) */}
        <div
          className={`w-full lg:w-1/2 h-full flex flex-col ${
            mobileTab === 'questions' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <QuestionsList
            questions={assessment.questions}
            selectedQuestionId={selectedQuestionId}
            onSelectQuestion={handleSelectQuestion}
            onClearAll={onReset}
          />
        </div>

        {/* Right Column: Answer Sheet Viewer (50% on desktop) */}
        <div
          className={`w-full lg:w-1/2 h-full flex flex-col ${
            mobileTab === 'sheet' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <AnswerSheetViewer
            answerSheetPages={assessment.answerSheetPages}
            questions={assessment.questions}
            selectedQuestionId={selectedQuestionId}
            onSelectQuestion={handleSelectQuestion}
            activePageNumber={activePageNumber}
            onPageChange={setActivePageNumber}
          />
        </div>
      </div>
    </div>
  );
};
