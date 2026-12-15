import * as React from "react";
import { cn } from "@/lib/utils/cn";

export type CardVariant = "default" | "elevated" | "subtle" | "navy";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  interactive?: boolean;
}

const cardVariants: Record<CardVariant, string> = {
  default: "bg-surface border border-border lp-shadow-xs",
  elevated: "bg-surface border border-border lp-shadow-md",
  subtle: "bg-surface-subtle border border-border",
  navy: "lp-navy-surface text-white border border-navy-800/90 dark:border-border-strong lp-shadow-md",
};

export function Card({
  className,
  variant = "default",
  interactive = false,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl transition-all duration-200 ease-out",
        cardVariants[variant],
        interactive &&
          "hover:-translate-y-0.5 hover:lp-shadow-md hover:border-border-strong active:translate-y-0",
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col gap-1.5 px-6 pt-6", className)}
      {...props}
    />
  );
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "font-display text-base font-semibold leading-snug tracking-tight",
        className
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm leading-relaxed text-ink-secondary", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-6 py-5", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 border-t border-border/70 px-6 py-4",
        className
      )}
      {...props}
    />
  );
}
