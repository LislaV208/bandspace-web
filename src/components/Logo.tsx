'use client';

import React from 'react';
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Logo: React.FC<LogoProps> = ({ className, size = 'md' }) => {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  return (
    <h1 className={cn(
      "font-black tracking-tight text-white",
      sizeClasses[size],
      className
    )}>
      Band<span className="text-brand-500">Space</span>
    </h1>
  );
};
