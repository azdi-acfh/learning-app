"use client";

import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { findNavItemByPath } from "@/config/navigation";
import { Badge } from "@/components/ui/Badge";

export interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export function Header({ onOpenMobileMenu }: HeaderProps) {
  const pathname = usePathname();
  const activeItem = findNavItemByPath(pathname);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Buka menu navigasi"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-navy-900 hover:bg-surface-subtle lg:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="min-w-0">
            <h1 className="font-display text-base sm:text-lg font-bold text-navy-900 truncate">
              {activeItem?.label ?? "LingoPath"}
            </h1>
            {activeItem?.description && (
              <p className="hidden sm:block text-xs text-ink-muted truncate">
                {activeItem.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Badge variant="navy" className="hidden sm:inline-flex">
            CEFR Pre-A1 — C2
          </Badge>
          <Badge variant="accent" dot>
            Personal MVP
          </Badge>
        </div>
      </div>
    </header>
  );
}
