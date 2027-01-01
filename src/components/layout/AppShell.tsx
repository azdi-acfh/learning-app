"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { MotionConfig, motion } from "motion/react";
import { Sidebar } from "@/components/layout/Sidebar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { MobileNav } from "@/components/layout/MobileNav";
import { Header } from "@/components/layout/Header";
import { ReturnToLessonBanner } from "@/components/layout/ReturnToLessonBanner";
import { PAGE_TRANSITION } from "@/lib/ui/motionPresets";

export interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-background text-ink flex">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Lewati ke konten utama
        </a>

        <Sidebar />
        <MobileNav
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header />
          <main
            id="main-content"
            className="mx-auto w-full max-w-[1380px] flex-1 px-4 pt-6 pb-[calc(5.75rem+env(safe-area-inset-bottom))] sm:px-6 sm:pt-8 lg:px-8 lg:py-8"
          >
            <ReturnToLessonBanner />
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={PAGE_TRANSITION}
            >
              {children}
            </motion.div>
          </main>
        </div>

        <MobileBottomNav
          isMenuOpen={mobileMenuOpen}
          onOpenMenu={() => setMobileMenuOpen(true)}
        />
      </div>
    </MotionConfig>
  );
}
