"use client";

import Image from "next/image";
import { cn } from "@/lib/utils/cn";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string | null;
  alt?: string;
  fallback?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  shape?: "circle" | "square";
}

export function Avatar({
  className,
  src,
  alt,
  fallback,
  size = "md",
  shape = "circle",
  ...props
}: AvatarProps) {
  const sizes = {
    xs: "w-6 h-6 text-xs",
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-12 h-12 text-lg",
    xl: "w-16 h-16 text-xl",
    "2xl": "w-24 h-24 text-2xl",
  };

  const shapes = {
    circle: "rounded-full",
    square: "rounded-lg",
  };

  if (src) {
    return (
      <div
        className={cn("relative overflow-hidden bg-neutral-100 flex-shrink-0", sizes[size], shapes[shape], className)}
        {...props}
      >
        <Image
          fill
          src={src}
          alt={alt || "Avatar"}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const initials = fallback
    ? fallback
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  return (
    <div
      className={cn(
        "flex items-center justify-center bg-primary-100 text-primary-700 font-medium flex-shrink-0",
        sizes[size],
        shapes[shape],
        className
      )}
      {...props}
    >
      {initials}
    </div>
  );
}