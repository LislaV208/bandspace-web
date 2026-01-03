'use client';

import React from 'react';
import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface AppButtonProps extends ButtonProps {
  isLoading?: boolean;
}

export const AppButton = ({
  children,
  isLoading,
  className,
  disabled,
  type = "button",
  ...props
}: AppButtonProps) => {
  return (
    <Button
      type={type}
      className={cn(
        "h-12 text-base font-bold transition-all",
        // Default style for BandSpace if no variant is provided
        !props.variant && "bg-cyan-700 hover:bg-cyan-600 text-white shadow-md",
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