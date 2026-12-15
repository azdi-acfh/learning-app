"use client";

import * as React from "react";
import { motion } from "motion/react";
import { SPRING_SMOOTH } from "@/lib/ui/motionPresets";
import { cn } from "@/lib/utils/cn";

export type ProgressVariant = "accent" | "navy" | "success" | "warning";
export type ProgressSize = "sm" | "md";

export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  valueLabel?: string;
  variant?: ProgressVariant;
  size?: ProgressSize;
  showPercentage?: boolean;
  className?: string;
}

const fillVariants: Record<ProgressVariant, string> = {
  accent: "bg-accent-600",
  navy: "bg-navy-900",
  success: "bg-success",
  warning: "bg-warning",
};

const trackSizes: Record<ProgressSize, string> = {
  sm: "h-1.5",
  md: "h-2.5",
};

export function ProgressBar({
  value,
  max = 100,
  label,
  valueLabel,
  variant = "accent",
  size = "md",
  showPercentage = false,
  className,
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 100;
  const clampedValue = Math.min(Math.max(value, 0), safeMax);
  const percentage = Math.round((clampedValue / safeMax) * 100);

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {(label || valueLabel || showPercentage) && (
        <div className="flex items-center justify-between gap-2 text-xs">
          {label ? (
            <span className="font-medium text-ink">{label}</span>
          ) : (
            <span />
          )}
          <span className="font-medium text-ink-secondary tabular-nums">
            {valueLabel ?? (showPercentage ? `${percentage}%` : null)}
          </span>
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label ?? "Progress"}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={clampedValue}
        className={cn(
          "w-full overflow-hidden rounded-full bg-surface-subtle border border-border/60",
          trackSizes[size]
        )}
      >
        <motion.div
          initial={false}
          animate={{ scaleX: percentage / 100 }}
          transition={SPRING_SMOOTH}
          className={cn(
            "h-full w-full origin-left rounded-full transition-colors duration-200",
            fillVariants[variant]
          )}
        />
      </div>
    </div>
  );
}
