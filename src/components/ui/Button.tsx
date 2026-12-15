import * as React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export type ButtonVariant =
  | "primary"
  | "accent"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-navy-900 text-white hover:bg-navy-800 hover:-translate-y-px hover:lp-shadow-sm active:bg-navy-950 dark:bg-accent-600 dark:hover:bg-accent-500 border border-transparent lp-shadow-xs",
  accent:
    "bg-accent-600 text-white hover:bg-accent-700 hover:-translate-y-px hover:lp-shadow-sm active:bg-accent-700 dark:bg-violet-600 dark:hover:bg-accent-500 border border-transparent lp-shadow-xs",
  secondary:
    "bg-surface-subtle text-navy-900 hover:bg-surface-muted hover:-translate-y-px border border-border",
  outline:
    "bg-surface text-navy-900 hover:bg-surface-subtle hover:-translate-y-px hover:border-navy-700/40 border border-border-strong",
  ghost:
    "bg-transparent text-ink-secondary hover:bg-surface-subtle hover:text-navy-900 border border-transparent",
  danger:
    "bg-error text-white hover:opacity-95 hover:-translate-y-px hover:lp-shadow-sm border border-transparent lp-shadow-xs",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-lg",
  md: "h-10 px-4 text-sm gap-2 rounded-xl",
  lg: "h-11 px-5 text-sm gap-2 rounded-xl",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      fullWidth = false,
      disabled,
      type = "button",
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={isLoading || undefined}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all duration-150 ease-out active:scale-[0.98] active:translate-y-0 disabled:active:scale-100 disabled:hover:translate-y-0 cursor-pointer select-none",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
