import Link from "next/link";
import { cn } from "@/lib/utils/cn";

export interface BrandLogoProps {
  className?: string;
  showTagline?: boolean;
}

export function BrandLogo({ className, showTagline = false }: BrandLogoProps) {
  return (
    <Link
      href="/dashboard"
      className={cn(
        "inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600",
        className
      )}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-navy-900 via-navy-800 to-accent-700 text-white ring-1 ring-white/15 lp-shadow-sm">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M5 17.5C5 14.5 7.5 12 10.5 12H13.5C16.5 12 19 9.5 19 6.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="5" cy="17.5" r="2.2" fill="#818CF8" />
          <circle cx="19" cy="6.5" r="2.2" fill="#FFFFFF" />
        </svg>
      </span>
      <span className="flex flex-col">
        <span className="font-display text-lg font-bold tracking-tight text-navy-900">
          LingoPath
        </span>
        {showTagline && (
          <span className="text-[11px] font-medium text-ink-muted">
            Personal English Companion
          </span>
        )}
      </span>
    </Link>
  );
}
