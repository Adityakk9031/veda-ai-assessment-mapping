'use client';

import React from 'react';
import { BoundingBox } from '@/lib/types';

interface BoundingBoxOverlayProps {
  bbox: BoundingBox;
  questionNumber: string;
  isSelected: boolean;
  isOutOfOrder?: boolean;
  segmentLabel?: string;
  onClick: () => void;
}

export const BoundingBoxOverlay: React.FC<BoundingBoxOverlayProps> = ({
  bbox,
  questionNumber,
  isSelected,
  isOutOfOrder,
  onClick,
}) => {
  const top = `${bbox.ymin}%`;
  const left = `${bbox.xmin}%`;
  const width = `${Math.max(bbox.xmax - bbox.xmin, 4)}%`;
  const height = `${Math.max(bbox.ymax - bbox.ymin, 3)}%`;

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      style={{
        top,
        left,
        width,
        height,
      }}
      className={`absolute cursor-pointer rounded-xl transition-all duration-200 z-10 ${
        isSelected
          ? 'border-2 border-emerald-500 bg-emerald-500/10 ring-2 ring-emerald-400/60 shadow-md'
          : 'border-0 bg-transparent hover:bg-emerald-500/3'
      }`}
    >
      {/* Green Tag Pinned to Top Left of Bounding Box (Only Visible When Selected) */}
      {isSelected && (
        <div className="absolute -top-3.5 left-1 px-2 py-0.5 rounded text-[11px] font-black bg-emerald-600 text-white shadow-sm flex items-center pointer-events-none ring-1.5 ring-white z-20">
          <span>Q{questionNumber.replace(/^Q/i, '')}</span>
        </div>
      )}
    </div>
  );
};
