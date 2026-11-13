"use client";

import { cn } from "@/lib/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "error" | "info" | "outline";
  size?: "sm" | "md" | "lg";
  dot?: boolean;
}

export const Badge = ({
  className,
  variant = "default",
  size = "md",
  dot,
  children,
  ...props
}: BadgeProps) => {
  const variants = {
    default: "bg-canvas text-ink border border-hairline rounded-[30px]",
    success: "bg-success-light text-success",
    warning: "bg-warning-light text-warning",
    error: "bg-error-light text-error",
    info: "bg-info-light text-info",
    outline: "bg-transparent border border-hairline text-mute",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-[9px] gap-1",
    md: "px-3 py-1 text-xs gap-1.5",
    lg: "px-4 py-1.5 text-sm gap-2",
  };

  return (
      <span
        className={cn(
          "inline-flex items-center font-medium",
          variants[variant],
          sizes[size],
          className
        )}
      {...props}
    >
      {dot && <span className={cn("w-1.5 h-1.5 rounded-full", variant === "outline" && "bg-neutral-400")} />}
      {children}
    </span>
  );
};