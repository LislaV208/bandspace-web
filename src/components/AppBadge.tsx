import React from 'react';
import { cn } from '@/lib/utils';

export type BadgeVariant = 'default' | 'outline' | 'secondary' | 'destructive' | 'admin' | 'member';

interface AppBadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export const AppBadge: React.FC<AppBadgeProps> = ({ children, variant = 'default', className }) => {
  let baseStyles = "px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full border transition-colors";
  let variantStyles = "";

  switch (variant) {
    case 'admin':
      variantStyles = "border-brand-500/50 text-brand-400 bg-brand-500/10";
      break;
    case 'member':
      variantStyles = "border-slate-700 text-slate-400 bg-slate-800/50";
      break;
    case 'destructive':
      variantStyles = "border-red-500/50 text-red-400 bg-red-500/10";
      break;
    case 'secondary':
      variantStyles = "border-slate-600 text-slate-300 bg-slate-700/50";
      break;
    case 'outline':
      variantStyles = "border-slate-700 text-slate-400 bg-transparent";
      break;
    default:
      variantStyles = "border-slate-700 text-slate-300 bg-slate-800";
      break;
  }

  return (
    <span className={cn(baseStyles, variantStyles, className)}>
      {children}
    </span>
  );
};