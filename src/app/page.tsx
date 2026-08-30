'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/sidebar/Sidebar';
import { Header } from '@/components/header/Header';
import { UploadZone } from '@/components/upload/UploadZone';
import { ProcessingOverlay } from '@/components/processing/ProcessingOverlay';
import { AssessmentSplitView } from '@/components/assessment/AssessmentSplitView';
import { AssessmentResult } from '@/lib/types';
import { ExtractedTextItem } from '@/lib/pdfUtils';
import { analyzeDocumentToAssessment } from '@/lib/documentParser';
import { FIGMA_BIOLOGY_ASSESSMENT } from '@/data/sampleAssessments';

export default function Home() {
  const [view, setView] = useState<'upload' | 'processing' | 'results'>('upload');
  const [assessment, setAssessment] = useState<AssessmentResult | null>(null);

  // Start processing uploaded files
  const handleStartProcessing = async (
    qpImages: string[],
    ansImages: string[],
    qpTextItems: ExtractedTextItem[],
    ansTextItems: ExtractedTextItem[]
  ) => {
    setView('processing');

    try {
      // 1. Direct in-memory parsing if text items were extracted in browser
      if (ansTextItems.length > 0 || qpTextItems.length > 0) {
        const parsed = analyzeDocumentToAssessment(
          ansTextItems,
          qpTextItems,
          ansImages.length > 0 ? ansImages : qpImages
        );
        if (parsed.questions.length > 0) {
          setAssessment(parsed);
          setTimeout(() => setView('results'), 900);
          return;
        }
      }

      // 2. Call backend route
      const res = await fetch('/api/process-assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionPaperImages: qpImages,
          answerSheetImages: ansImages,
          qpTextItems,
          ansTextItems,
          isMock: false,
        }),
      });

      const json = await res.json();
      if (json.data && json.data.questions && json.data.questions.length > 0) {
        setAssessment(json.data);
      } else {
        setAssessment(analyzeDocumentToAssessment([], [], ansImages.length > 0 ? ansImages : qpImages));
      }
    } catch (err: any) {
      console.warn('Processing caught fallback:', err);
      setAssessment(analyzeDocumentToAssessment([], [], ansImages.length > 0 ? ansImages : qpImages));
    } finally {
      setTimeout(() => {
        setView('results');
      }, 1000);
    }
  };

  // Load sample assessment instantly
  const handleLoadSample = () => {
    setView('processing');
    setTimeout(() => {
      setAssessment(FIGMA_BIOLOGY_ASSESSMENT);
      setView('results');
    }, 900);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F8FAFC]">
      {/* Sidebar Navigation Matching Figma */}
      <Sidebar
        onNewEvaluation={() => setView('upload')}
        onOpenSettings={() => {}}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Header Matching Figma Exactly */}
        <Header
          onBack={view !== 'upload' ? () => setView('upload') : undefined}
          hasAssessment={view === 'results' && !!assessment}
        />

        {/* Dynamic Viewport */}
        <main className="flex-1 overflow-y-auto">
          {view === 'upload' && (
            <UploadZone
              onStartProcessing={handleStartProcessing}
              onLoadSampleData={handleLoadSample}
              isProcessing={false}
            />
          )}

          {view === 'processing' && <ProcessingOverlay />}

          {view === 'results' && assessment && (
            <AssessmentSplitView
              assessment={assessment}
              onReset={() => setView('upload')}
              onUpdateAssessment={setAssessment}
            />
          )}
        </main>
      </div>
    </div>
  );
}
