'use client';

import React from 'react';
import {
  Sparkles,
  Home,
  Users,
  FileText,
  BookOpen,
  Library,
  GraduationCap,
  ChevronRight,
  School,
} from 'lucide-react';

interface SidebarProps {
  onNewEvaluation: () => void;
  onOpenSettings: () => void;
  currentView?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  onNewEvaluation,
  onOpenSettings,
  currentView = 'exams',
}) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'classroom', label: 'My Classroom', icon: Users },
    { id: 'assignments', label: 'Assignments', icon: FileText },
    { id: 'exams', label: 'Exams', icon: BookOpen, active: true },
    { id: 'library', label: 'My Library', icon: Library },
  ];

  return (
    <aside className="w-60 bg-white border-r border-slate-200/80 flex flex-col justify-between h-screen shrink-0 sticky top-0 select-none">
      {/* Top Section */}
      <div className="p-4">
        {/* Brand Logo */}
        <div className="flex items-center justify-between mb-5 px-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white font-extrabold text-base shadow-sm">
              V
            </div>
            <span className="font-bold text-lg text-slate-900 tracking-tight">VedaAI</span>
          </div>
          <button
            onClick={onOpenSettings}
            title="Settings & API Key"
            className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-100 transition-colors"
          >
            <div className="w-4 h-4 border border-slate-300 rounded flex items-center justify-center text-[10px] font-bold">
              ⊞
            </div>
          </button>
        </div>

        {/* AI Teacher's Toolkit Pill Button */}
        <button
          onClick={onNewEvaluation}
          className="w-full mb-6 py-2.5 px-4 rounded-full bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 hover:opacity-95 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md border border-orange-500/30 active:scale-[0.98] transition-all group"
        >
          <Sparkles className="w-3.5 h-3.5 text-orange-400 group-hover:rotate-12 transition-transform" />
          <span>AI Teacher's Toolkit</span>
        </button>

        {/* Navigation Links */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.active || currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={onNewEvaluation}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-slate-100 text-slate-900 font-bold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-slate-900' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom School Badge (Matching Figma) */}
      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 flex items-center gap-3 shadow-2xs">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
            <School className="w-5 h-5" />
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-slate-900 truncate">Delhi Public School</p>
            <p className="text-[11px] text-slate-500 truncate">Bokaro Steel City</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
