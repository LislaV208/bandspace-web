import { cn } from "@/lib/utils";
import React from "react";
import { AppLoadingContent } from "../AppLoadingContent";

interface AppPageProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
  isLoading?: boolean;
  error?: string | null;
}

export const AppPage: React.FC<AppPageProps> = ({
  children,
  title,
  subtitle,
  icon,
  actions,
  className,
  isLoading = false,
  error,
}) => {
  return (
    <div className={cn("relative h-full max-w-5xl mx-auto px-2", className)}>
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
            {icon && <span className="text-brand-500">{icon}</span>}
            {title}
          </h2>
          {subtitle && <p className="text-slate-400 text-sm">{subtitle}</p>}
        </div>

        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>

      {/* Content Body with standardized loading/error handling */}
      <AppLoadingContent isLoading={isLoading} error={error}>
        {children}
      </AppLoadingContent>
    </div>
  );
};
