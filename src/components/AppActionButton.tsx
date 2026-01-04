'use client';

import React from 'react';
import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface AppActionButtonProps extends ButtonProps {
  isLoading?: boolean;
}

export const AppActionButton = ({
  children,
  isLoading,
  className,
  disabled,
  type = "button", // Default for actions
  ...props
}: AppActionButtonProps) => {
  return (
    <Button
      type={type}
      className={cn(
        "h-10 px-4 text-sm font-medium transition-all shadow-sm", // Compact size
        !props.variant && "bg-brand-600 hover:bg-brand-500 text-white shadow-brand-900/20", // Slightly lighter/smaller shadow
        className
      )}
      disabled={isLoading || disabled}
      {...props}
    >
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </Button>
  );
};
