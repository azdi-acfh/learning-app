import * as React from "react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";

export interface ModuleHeroCardProps {
  /** Badge pills rendered above the title inside the navy header strip. */
  badges?: React.ReactNode;
  /** Main module heading displayed in crisp white display typography. */
  title: React.ReactNode;
  /** Concise 1–2 line summary explaining how to use the module. */
  description?: React.ReactNode;
  /** Action buttons, mode toggles, or primary CTA rendered on the right of the navy strip. */
  actions?: React.ReactNode;
  /** Optional control bar body (level pills, search/topic form, progress bar, drawer) on neutral surface. */
  children?: React.ReactNode;
  /** Uses tighter vertical padding on studios that have rich interactive workspaces immediately below. */
  compact?: boolean;
  className?: string;
  bodyClassName?: string;
}

/**
 * Unified Split Editorial Hero card used across LingoPath modules:
 * crisp `.lp-navy-surface` top strip + clean `bg-surface` control body.
 */
export function ModuleHeroCard({
  badges,
  title,
  description,
  actions,
  children,
  compact = false,
  className,
  bodyClassName,
}: ModuleHeroCardProps) {
  return (
    <Card
      variant="elevated"
      className={cn("overflow-hidden border-border", className)}
    >
      <div
        className={cn(
          "lp-navy-surface text-white",
          compact ? "px-5 py-4 sm:px-6 sm:py-5" : "p-5 sm:p-6"
        )}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5 max-w-2xl min-w-0">
            {badges && (
              <div className="flex flex-wrap items-center gap-2">{badges}</div>
            )}
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight !text-white">
              {title}
            </h2>
            {description && (
              <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                {description}
              </p>
            )}
          </div>

          {actions && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {actions}
            </div>
          )}
        </div>
      </div>

      {children && (
        <div
          className={cn(
            "border-t border-border bg-surface px-5 py-4 sm:px-6",
            bodyClassName
          )}
        >
          {children}
        </div>
      )}
    </Card>
  );
}
