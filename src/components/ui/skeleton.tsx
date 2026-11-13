"use client";

import { cn } from "@/lib/utils/cn";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "circular" | "rectangular" | "card";
  width?: string | number;
  height?: string | number;
  lines?: number;
}

export function Skeleton({
  className,
  variant = "text",
  width,
  height,
  lines,
  ...props
}: SkeletonProps) {
  const variants = {
    text: "h-4 rounded",
    circular: "rounded-full",
    rectangular: "rounded-lg",
    card: "rounded-xl",
  };

  if (variant === "text" && lines && lines > 1) {
    return (
      <div className={cn("space-y-3", className)} {...props}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "bg-neutral-200 animate-pulse rounded",
              i === lines - 1 ? "w-3/4" : "w-full",
              "h-4"
            )}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "bg-neutral-200 animate-pulse",
        variants[variant],
        className
      )}
      style={{ width, height }}
      {...props}
    />
  );
}