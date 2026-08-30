'use client';

import React from 'react';
import { AssessmentResult } from '@/lib/types';
import {
  X,
  Award,
  Sparkles,
  Download,
  Printer,
  CheckCircle2,
  TrendingUp,
  AlertCircle,
  FileSpreadsheet,
} from 'lucide-react';

interface GradingSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  assessment: AssessmentResult;
}

export const GradingSummaryModal: React.FC<GradingSummaryModalProps> = ({
  isOpen,
  onClose,
  assessment,
}) => {
  if (!isOpen) return null;

  const totalMax = assessment.totalMaxMarks;
  const totalAwarded = assessment.questions.reduce((acc, q) => acc + q.awardedMarks, 0);
  const percentage = totalMax > 0 ? Math.round((totalAwarded / totalMax) * 100) : 0;

  const handleDownloadJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(assessment, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `${assessment.studentName || 'student'}_assessment_report.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 border border-slate-100 max-h-[90vh] flex flex-col overflow-hidden relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Title */}
        <div className="flex items-center gap-3 mb-6 shrink-0">
          <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-200 shadow-inner">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">{assessment.title}</h2>
            <p className="text-xs text-slate-500">
              Student: <strong className="text-slate-700">{assessment.studentName}</strong> (Roll: {assessment.rollNumber}) &bull; Subject: {assessment.subject}
            </p>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-1">
          {/* Overall Marks Banner */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white flex items-center justify-between shadow-lg">
            <div>
              <span className="text-xs font-semibold text-orange-400 uppercase tracking-wider">
                Overall AI Grading Score
              </span>
              <div className="text-3xl font-black mt-1">
                {totalAwarded} <span className="text-slate-400 text-lg font-normal">/ {totalMax} Marks</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-black text-emerald-400">{percentage}%</div>
              <span className="text-xs text-slate-300">Performance Grade: {percentage >= 80 ? 'A (Excellent)' : percentage >= 60 ? 'B (Good)' : 'C (Average)'}</span>
            </div>
          </div>

          {/* AI Comprehensive Feedback */}
          {assessment.overallFeedback && (
            <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200/80">
              <div className="flex items-center gap-2 text-xs font-bold text-orange-950 mb-1.5">
                <Sparkles className="w-4 h-4 text-orange-600" />
                Comprehensive AI Performance Evaluation:
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{assessment.overallFeedback}</p>
            </div>
          )}

          {/* Strengths & Areas for Improvement */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {assessment.strengths && assessment.strengths.length > 0 && (
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200/70 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Key Strengths:
                </div>
                <ul className="text-xs text-slate-700 space-y-1 pl-4 list-disc">
                  {assessment.strengths.map((s, i) => (
                    <li key={i} className="leading-snug">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {assessment.areasForImprovement && assessment.areasForImprovement.length > 0 && (
              <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/70 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                  <TrendingUp className="w-4 h-4 text-amber-600" />
                  Areas for Improvement:
                </div>
                <ul className="text-xs text-slate-700 space-y-1 pl-4 list-disc">
                  {assessment.areasForImprovement.map((a, i) => (
                    <li key={i} className="leading-snug">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Question-wise Marks Breakdown Table */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              Question-wise Marks Breakdown
            </h4>
            <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold">
                  <tr>
                    <th className="p-2.5">Q.No</th>
                    <th className="p-2.5">Question Summary</th>
                    <th className="p-2.5">Status</th>
                    <th className="p-2.5 text-right">Awarded / Max</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {assessment.questions.map((q) => (
                    <tr key={q.id} className="hover:bg-slate-50/50">
                      <td className="p-2.5 font-bold font-mono text-slate-900">Q{q.questionNumber}</td>
                      <td className="p-2.5 text-slate-700 truncate max-w-xs">{q.text}</td>
                      <td className="p-2.5 capitalize font-medium text-slate-600">
                        {q.status === 'out_of_order' ? 'Out of Order' : q.status}
                      </td>
                      <td className="p-2.5 text-right font-mono font-bold text-slate-900">
                        <span className="text-orange-600">{q.awardedMarks}</span> / {q.maxMarks}m
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-400">Processed with {assessment.modelUsed}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Report</span>
            </button>
            <button
              onClick={handleDownloadJSON}
              className="px-4 py-2 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-xl shadow-md shadow-orange-600/20 flex items-center gap-1.5 transition-all active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON Report</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
