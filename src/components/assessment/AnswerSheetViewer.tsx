'use client';

import React, { useState, useEffect, useRef } from 'react';
import { QuestionItem } from '@/lib/types';
import { BoundingBoxOverlay } from './BoundingBoxOverlay';
import { ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';
import {
  generateBiologyAnswerSheetPage1,
  generateBiologyAnswerSheetPage2,
} from '@/data/sampleAssessments';

interface AnswerSheetViewerProps {
  answerSheetPages: string[];
  questions: QuestionItem[];
  selectedQuestionId: string | null;
  onSelectQuestion: (id: string) => void;
  activePageNumber: number;
  onPageChange: (page: number) => void;
}

// Dedicated Canvas Renderer for base64 PDFs to prevent blank iframe sandboxing
const PdfCanvasRenderer: React.FC<{ pdfData: string; pageNumber: number }> = ({
  pdfData,
  pageNumber,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let isCancelled = false;
    async function renderPage() {
      try {
        const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
        const base64 = pdfData
          .replace(/^data:application\/pdf;base64,/, '')
          .replace(/^data:[^;]+;base64,/, '');
        const binary = atob(base64);
        const len = binary.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
          bytes[i] = binary.charCodeAt(i);
        }

        const pdf = await pdfjs.getDocument({
          data: bytes,
          useSystemFonts: true,
          disableFontFace: false,
        } as any).promise;

        const page = await pdf.getPage(Math.min(Math.max(pageNumber, 1), pdf.numPages));
        const viewport = page.getViewport({ scale: 2.0 });

        if (canvasRef.current && !isCancelled) {
          const canvas = canvasRef.current;
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            await page.render({ canvasContext: ctx, viewport } as any).promise;
          }
        }
      } catch (err) {
        console.warn('PdfCanvasRenderer fallback to object/embed:', err);
        setLoadError(true);
      }
    }
    renderPage();
    return () => {
      isCancelled = true;
    };
  }, [pdfData, pageNumber]);

  if (loadError) {
    return (
      <object
        data={pdfData}
        type="application/pdf"
        className="w-full h-full border-0 pointer-events-none"
      >
        <iframe src={pdfData} className="w-full h-full border-0 pointer-events-none" />
      </object>
    );
  }

  return <canvas ref={canvasRef} className="w-full h-full object-contain pointer-events-none" />;
};

export const AnswerSheetViewer: React.FC<AnswerSheetViewerProps> = ({
  answerSheetPages,
  questions,
  selectedQuestionId,
  onSelectQuestion,
  activePageNumber,
  onPageChange,
}) => {
  const [zoomLevel, setZoomLevel] = useState(1.0);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  
  const totalPages = Math.max(answerSheetPages.length, 1);
  const safePageNumber = Math.min(Math.max(activePageNumber, 1), totalPages);

  const selectedQuestion = questions.find((q) => q.id === selectedQuestionId);

  const activePageRegions: {
    question: QuestionItem;
    bbox: any;
    isSelected: boolean;
    isOutOfOrder: boolean;
  }[] = [];

  questions.forEach((q) => {
    q.answerRegions.forEach((region) => {
      if (region.pageNumber === safePageNumber) {
        activePageRegions.push({
          question: q,
          bbox: region.bbox,
          isSelected: q.id === selectedQuestionId,
          isOutOfOrder: q.status === 'out_of_order',
        });
      }
    });
  });

  // Switch page and auto-scroll to the selected question
  useEffect(() => {
    if (selectedQuestion && selectedQuestion.answerRegions.length > 0) {
      const region = selectedQuestion.answerRegions[0];
      const targetPage = Math.min(region.pageNumber, totalPages);
      if (targetPage !== activePageNumber) {
        onPageChange(targetPage);
      }

      if (containerRef.current && canvasRef.current) {
        const canvasHeight = canvasRef.current.offsetHeight;
        if (selectedQuestion.orderIndex === 1) {
          containerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const targetY = (region.bbox.ymin / 100) * canvasHeight;
          const containerHeight = containerRef.current.clientHeight;
          const scrollTo = Math.max(0, targetY - containerHeight / 3);
          containerRef.current.scrollTo({ top: scrollTo, behavior: 'smooth' });
        }
      }
    }
  }, [selectedQuestionId, safePageNumber, totalPages]);

  // Retrieve current page data with automatic fallback
  let currentPageData = answerSheetPages[safePageNumber - 1];
  if (!currentPageData) {
    currentPageData =
      safePageNumber === 1
        ? generateBiologyAnswerSheetPage1()
        : generateBiologyAnswerSheetPage2();
  }

  // Check if current page is PDF
  const isPdf =
    typeof currentPageData === 'string' &&
    (currentPageData.startsWith('data:application/pdf') ||
      currentPageData.toLowerCase().endsWith('.pdf'));

  // Extract raw SVG text if it is an SVG data URI
  let rawSvgContent: string | null = null;
  if (currentPageData && !isPdf) {
    if (currentPageData.startsWith('data:image/svg+xml;base64,')) {
      try {
        const base64 = currentPageData.replace('data:image/svg+xml;base64,', '');
        if (typeof window !== 'undefined' && typeof atob !== 'undefined') {
          rawSvgContent = decodeURIComponent(escape(atob(base64)));
        }
      } catch (e) {
        console.warn('Base64 SVG decode error:', e);
      }
    } else if (
      currentPageData.startsWith('data:image/svg+xml;utf8,') ||
      currentPageData.startsWith('data:image/svg+xml;charset=utf-8,')
    ) {
      rawSvgContent = decodeURIComponent(
        currentPageData.replace(/^data:image\/svg\+xml;[^,]*,/, '')
      );
    } else if (currentPageData.trim().startsWith('<svg')) {
      rawSvgContent = currentPageData;
    }
  }

  return (
    <div className="flex flex-col h-full bg-[#18181B] overflow-hidden relative select-none">
      {/* Top Header Matching Figma */}
      <div className="h-12 bg-[#27272A] px-4 flex items-center justify-between z-20 shrink-0 border-b border-zinc-800">
        <div className="text-xs font-bold text-zinc-200">Answer Sheet</div>

        <div className="flex items-center gap-3">
          {/* Zoom Controls */}
          <div className="flex items-center gap-1.5 bg-zinc-800/80 px-2 py-1 rounded-lg text-xs text-zinc-300">
            <button
              onClick={() => setZoomLevel((z) => Math.max(z - 0.1, 0.5))}
              className="hover:text-white p-0.5"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="font-mono text-[11px] w-9 text-center">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(z + 0.1, 2.0))}
              className="hover:text-white p-0.5"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Page Navigator */}
          <div className="flex items-center gap-1 bg-zinc-800/80 px-2 py-1 rounded-lg text-xs text-zinc-300">
            <button
              disabled={safePageNumber <= 1}
              onClick={() => onPageChange(Math.max(safePageNumber - 1, 1))}
              className="hover:text-white disabled:opacity-30 p-0.5"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="font-medium text-[11px] px-1">
              Page {safePageNumber} of {totalPages}
            </span>
            <button
              disabled={safePageNumber >= totalPages}
              onClick={() => onPageChange(Math.min(safePageNumber + 1, totalPages))}
              className="hover:text-white disabled:opacity-30 p-0.5"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Canvas Scroll Area (items-start ensures top is never cut off) */}
      <div
        ref={containerRef}
        className="flex-1 overflow-auto p-4 sm:p-6 flex items-start justify-center bg-[#18181B] scroll-smooth"
      >
        <div
          ref={canvasRef}
          style={{
            transform: `scale(${zoomLevel})`,
            transformOrigin: 'top center',
            transition: 'transform 0.15s ease-out',
          }}
          className="relative bg-[#fffdfa] shadow-2xl rounded-lg overflow-hidden max-w-[750px] w-full aspect-[800/1130] shrink-0 border border-zinc-700 my-2"
        >
          {/* Answer Sheet Rendering: High-Res PDF Canvas / SVG / Image */}
          {isPdf ? (
            <PdfCanvasRenderer pdfData={currentPageData} pageNumber={safePageNumber} />
          ) : rawSvgContent ? (
            <div
              className="w-full h-full [&>svg]:w-full [&>svg]:h-full pointer-events-none"
              dangerouslySetInnerHTML={{ __html: rawSvgContent }}
            />
          ) : (
            <img
              src={currentPageData}
              alt={`Answer Sheet Page ${safePageNumber}`}
              className="w-full h-full object-contain pointer-events-none"
            />
          )}

          {/* Bounding Box Overlays */}
          {activePageRegions.map((item, idx) => (
            <BoundingBoxOverlay
              key={`${item.question.id}-${idx}`}
              bbox={item.bbox}
              questionNumber={item.question.questionNumber}
              isSelected={item.isSelected}
              isOutOfOrder={item.isOutOfOrder}
              onClick={() => onSelectQuestion(item.question.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
