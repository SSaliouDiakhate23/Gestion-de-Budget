import React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps {
  value: number;
  max?: number;
  variant?: "default" | "success" | "danger" | "warning";
  animated?: boolean;
  showLabel?: boolean;
  className?: string;
}

export function Progress({
  value,
  max = 100,
  variant = "default",
  animated = false,
  showLabel = false,
  className,
}: ProgressProps) {
  const percentage = Math.min((value / max) * 100, 100);

  const variants = {
    default: "bg-primary",
    success: "bg-success",
    danger: "bg-danger",
    warning: "bg-warning",
  };

  return (
    <div className={cn("w-full", className)}>
      <div className="relative w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full transition-all duration-300 ease-out",
            variants[variant],
            animated && "animate-pulse"
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && <p className="text-xs text-muted-foreground mt-1">{Math.round(percentage)}%</p>}
    </div>
  );
}
