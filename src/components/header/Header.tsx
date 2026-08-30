'use client';

import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  HelpCircle,
  Bell,
  Plus,
  ChevronDown,
} from 'lucide-react';

interface HeaderProps {
  onBack?: () => void;
  hasAssessment: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onBack,
}) => {
  return (
    <header className="h-16 border-b border-slate-200/80 bg-white px-6 flex items-center justify-between sticky top-0 z-30 select-none">
      {/* Left: Back & Exams Title matching Figma */}
      <div className="flex items-center gap-3">
        {onBack && (
          <button
            onClick={onBack}
            className="p-1.5 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        )}
        <div className="flex items-center gap-2 text-sm">
          <BookOpen className="w-4 h-4 text-slate-500" />
          <span className="font-bold text-slate-800">Exams</span>
        </div>
      </div>

      {/* Right: Help, Notification, Plus, and User Profile (Exact Figma specification) */}
      <div className="flex items-center gap-3">
        {/* Help Icon */}
        <button
          className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
          title="Help"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* Bell Icon with orange notification badge */}
        <button className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="w-2 h-2 bg-orange-500 rounded-full absolute top-1.5 right-1.5 ring-2 ring-white" />
        </button>

        {/* Plus Action */}
        <button
          onClick={onBack}
          className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
          title="New Upload"
        >
          <Plus className="w-4 h-4" />
        </button>

        {/* User Profile matching Figma: Madhur Rastogi */}
        <div className="flex items-center gap-2 pl-2 cursor-pointer hover:opacity-85 transition-opacity">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center text-white font-bold text-xs shadow-inner">
            MR
          </div>
          <span className="hidden md:inline-block text-xs font-bold text-slate-800">
            Madhur Rastogi
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </div>
      </div>
    </header>
  );
};
