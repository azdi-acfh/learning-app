import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, hasError = false, children, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          ref={ref}
          aria-invalid={hasError || undefined}
          className={cn(
            "flex h-10 w-full appearance-none rounded-xl border bg-surface pl-3.5 pr-9 py-2 text-sm text-ink",
            "transition-colors duration-150 cursor-pointer",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600/25 focus-visible:border-accent-600",
            "disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:opacity-60",
            hasError
              ? "border-error focus-visible:border-error focus-visible:ring-error/20"
              : "border-border-strong hover:border-navy-700/50",
            className
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
          aria-hidden="true"
        />
      </div>
    );
  }
);

Select.displayName = "Select";
