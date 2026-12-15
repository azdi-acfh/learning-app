"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { PANEL_TRANSITION } from "@/lib/ui/motionPresets";
import { cn } from "@/lib/utils/cn";

export interface ExpandablePanelProps {
  isOpen: boolean;
  children: React.ReactNode;
  className?: string;
}

/**
 * Smooth collapsible container for studio drawers and optional panels.
 * Respects `MotionConfig reducedMotion="user"` via motion/react.
 */
export function ExpandablePanel({
  isOpen,
  children,
  className,
}: ExpandablePanelProps) {
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0, y: -6 }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0, y: -6 }}
          transition={PANEL_TRANSITION}
          className={cn("overflow-hidden", className)}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
