'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';

export const ProcessingOverlay: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 select-none">
      {/* Orange Glowing Star Sparkles Illustration Matching Figma */}
      <div className="relative mb-6 animate-pulse">
        <div className="relative flex items-center justify-center">
          {/* Main big sparkle */}
          <svg
            width="80"
            height="80"
            viewBox="0 0 24 24"
            fill="none"
            className="text-orange-500 drop-shadow-md"
          >
            <path
              d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z"
              fill="#FF6B35"
            />
          </svg>
          {/* Small top-left sparkle */}
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            className="absolute -top-3 -left-4 text-orange-400 opacity-90 animate-bounce"
          >
            <path
              d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z"
              fill="#FB923C"
            />
          </svg>
          {/* Small bottom-right sparkle */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="absolute -bottom-2 -right-3 text-amber-400 opacity-80"
          >
            <path
              d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z"
              fill="#FBBF24"
            />
          </svg>
        </div>
      </div>

      {/* Loading Titles Matching Figma */}
      <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Extracting...</h2>
      <p className="mt-2 text-sm text-slate-400 font-medium">This may take a while</p>
    </div>
  );
};
