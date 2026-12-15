"use client";

import * as React from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useDialogAccessibility } from "@/hooks/useDialogAccessibility";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { SidebarNavLinks } from "@/components/layout/SidebarNavLinks";
import { SPRING_SMOOTH } from "@/lib/ui/motionPresets";

export interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const drawerRef = React.useRef<HTMLDivElement>(null);
  useDialogAccessibility(isOpen, drawerRef, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi LingoPath"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={drawerRef}
            tabIndex={-1}
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={SPRING_SMOOTH}
            className="fixed inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col bg-surface/95 backdrop-blur-md border-r border-border lp-shadow-md"
          >
            <div className="flex h-16 items-center justify-between border-b border-border px-5">
              <BrandLogo showTagline />
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup menu navigasi"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-ink-secondary hover:bg-surface-subtle hover:text-navy-900 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
              <SidebarNavLinks onNavigate={onClose} layoutPrefix="mobile" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
