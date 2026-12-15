import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", hasError = false, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        aria-invalid={hasError || undefined}
        className={cn(
          "flex h-10 w-full rounded-xl border bg-surface px-3.5 py-2 text-base sm:text-sm text-ink placeholder:text-ink-muted",
          "transition-colors duration-150",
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

Input.displayName = "Input";
