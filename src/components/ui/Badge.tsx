import * as React from "react";
import { cn } from "@/lib/utils/cn";

export type BadgeVariant =
  | "neutral"
  | "navy"
  | "accent"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "glass"
  | "indigo";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dot?: boolean;
}

const badgeVariants: Record<BadgeVariant, string> = {
  neutral: "bg-surface-subtle text-ink-secondary border-border",
  navy: "bg-navy-100 text-navy-900 border-navy-100",
  accent: "bg-accent-50 text-accent-700 border-accent-100",
  success: "bg-success-bg text-success border-success-border",
  warning: "bg-warning-bg text-warning border-warning-border",
  error: "bg-error-bg text-error border-error-border",
  info: "bg-info-bg text-info border-info-border",
  glass: "border-white/20 bg-white/10 text-white",
  indigo: "border-indigo-300/35 bg-indigo-500/25 text-indigo-100",
};

const dotColors: Record<BadgeVariant, string> = {
  neutral: "bg-ink-muted",
  navy: "bg-navy-900",
  accent: "bg-accent-600",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
  info: "bg-info",
  glass: "bg-white",
  indigo: "bg-indigo-200",
};

export function Badge({
  className,
  variant = "neutral",
  dot = false,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-tight",
        badgeVariants[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full", dotColors[variant])}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
