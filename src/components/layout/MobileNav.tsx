"use client";

import * as React from "react";
import { X } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { SidebarNavLinks } from "@/components/layout/SidebarNavLinks";

export interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Menu navigasi LingoPath"
    >
      <div
        className="fixed inset-0 bg-navy-950/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col bg-surface border-r border-border lp-shadow-md">
        <div className="flex h-16 items-center justify-between border-b border-border px-5">
          <BrandLogo showTagline />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu navigasi"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-ink-secondary hover:bg-surface-subtle hover:text-navy-900 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5">
          <SidebarNavLinks onNavigate={onClose} />
        </div>

        <div className="border-t border-border p-4">
          <div className="rounded-xl bg-surface-subtle border border-border p-3 text-xs text-ink-secondary">
            <span className="font-semibold text-navy-900 block mb-0.5">
              Learn step by step.
            </span>
            Mulai dari Pre-A1, latihan rutin 30 menit per hari.
          </div>
        </div>
      </div>
    </div>
  );
}
