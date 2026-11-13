"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils/cn";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg" | "xl";
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, disabled, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-full";

    const variants = {
      primary: "bg-ink text-on-primary active:scale-[0.5] active:opacity-50",
      secondary: "bg-soft-cloud text-ink active:scale-[0.5] active:opacity-50",
      outline: "bg-canvas text-ink border border-ink active:scale-[0.5] active:opacity-50",
      ghost: "bg-transparent text-ink active:scale-[0.5] active:opacity-50",
      destructive: "bg-sale text-on-primary active:scale-[0.5] active:opacity-50",
    };

    const sizes = {
      sm: "h-10 px-4 text-[14px] gap-1.5",
      md: "h-12 px-8 text-[16px] gap-2",
      lg: "h-12 px-8 text-[24px] gap-2",
      xl: "h-12 px-10 text-[24px] gap-2",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";