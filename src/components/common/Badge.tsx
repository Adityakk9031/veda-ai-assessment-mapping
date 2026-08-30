import React from 'react';
import { MappingStatus, EvaluationStatus } from '@/lib/types';
import { CheckCircle2, AlertTriangle, XCircle, HelpCircle, ArrowUpDown } from 'lucide-react';

interface StatusBadgeProps {
  status: MappingStatus | EvaluationStatus;
  label?: string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label, size = 'sm' }) => {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm font-medium';

  switch (status) {
    case 'mapped':
    case 'correct':
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-full font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/80 ${sizeClasses}`}
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          {label || (status === 'mapped' ? 'Mapped' : 'Correct')}
        </span>
      );

    case 'out_of_order':
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-full font-medium bg-amber-50 text-amber-700 border border-amber-200/80 ${sizeClasses}`}
        >
          <ArrowUpDown className="w-3.5 h-3.5 text-amber-600" />
          {label || 'Out of Order'}
        </span>
      );

    case 'partial':
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-full font-medium bg-blue-50 text-blue-700 border border-blue-200/80 ${sizeClasses}`}
        >
          <AlertTriangle className="w-3.5 h-3.5 text-blue-600" />
          {label || 'Partial Marks'}
        </span>
      );

    case 'incorrect':
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-full font-medium bg-rose-50 text-rose-700 border border-rose-200/80 ${sizeClasses}`}
        >
          <XCircle className="w-3.5 h-3.5 text-rose-600" />
          {label || 'Incorrect'}
        </span>
      );

    case 'unanswered':
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-full font-medium bg-gray-100 text-gray-600 border border-gray-200 ${sizeClasses}`}
        >
          <HelpCircle className="w-3.5 h-3.5 text-gray-500" />
          {label || 'Unanswered'}
        </span>
      );

    case 'extra_unmatched':
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-full font-medium bg-purple-50 text-purple-700 border border-purple-200 ${sizeClasses}`}
        >
          <AlertTriangle className="w-3.5 h-3.5 text-purple-600" />
          {label || 'Unmatched'}
        </span>
      );

    default:
      return null;
  }
};
