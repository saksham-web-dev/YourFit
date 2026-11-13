"use client";

import { cn } from "@/lib/utils/cn";

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
}

export const Separator = ({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: SeparatorProps) => (
  <div
    className={cn(
      "bg-neutral-200",
      orientation === "horizontal" ? "w-full h-px" : "h-full w-px",
      className
    )}
    role={decorative ? "none" : "separator"}
    aria-orientation={orientation}
    {...props}
  />
);