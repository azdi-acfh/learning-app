import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError = false, rows = 4, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        rows={rows}
        aria-invalid={hasError || undefined}
        className={cn(
          "flex w-full rounded-xl border bg-surface px-3.5 py-2.5 text-base sm:text-sm leading-relaxed text-ink placeholder:text-ink-muted",
          "transition-colors duration-150 resize-y",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600/25 focus-visible:border-accent-600",
          "disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:opacity-60",
          hasError
            ? "border-error focus-visible:border-error focus-visible:ring-error/20"
            : "border-border-strong hover:border-navy-700/50",
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";
