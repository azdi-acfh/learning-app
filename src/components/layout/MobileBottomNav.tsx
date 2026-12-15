"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { NavIcon } from "@/components/layout/NavIcon";
import { cn } from "@/lib/utils/cn";

export interface MobileBottomNavProps {
  isMenuOpen: boolean;
  onOpenMenu: () => void;
}

const MENU_ROUTE_PREFIXES = [
  "/speaking",
  "/writing",
  "/listening",
  "/reading",
  "/grammar",
  "/pronunciation",
  "/settings",
  "/about",
  "/help",
];

function matchesPrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function MobileBottomNav({
  isMenuOpen,
  onOpenMenu,
}: MobileBottomNavProps) {
  const pathname = usePathname();

  const isHomeActive = pathname === "/" || pathname === "/dashboard";
  const isPathActive =
    matchesPrefix(pathname, "/learning-path") || pathname === "/placement-test";
  const isVocabActive = matchesPrefix(pathname, "/vocabulary");
  const isToeflActive =
    matchesPrefix(pathname, "/toefl") ||
    pathname.startsWith("/grammar/toefl-simulation");

  const isInsideMenuRoute =
    !isToeflActive &&
    MENU_ROUTE_PREFIXES.some((prefix) => matchesPrefix(pathname, prefix));
  const isMenuActive = isMenuOpen || isInsideMenuRoute;

  const linkItems = [
    {
      id: "home",
      href: "/dashboard",
      label: "Home",
      icon: "dashboard" as const,
      active: isHomeActive,
    },
    {
      id: "path",
      href: "/learning-path",
      label: "Jalur",
      icon: "learning-path" as const,
      active: isPathActive,
    },
    {
      id: "vocab",
      href: "/vocabulary",
      label: "Kamus",
      icon: "vocabulary" as const,
      active: isVocabActive,
    },
    {
      id: "toefl",
      href: "/toefl",
      label: "TOEFL",
      icon: "toefl" as const,
      active: isToeflActive,
    },
  ];

  return (
    <nav
      aria-label="Navigasi cepat mobile"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border/85 bg-surface/92 backdrop-blur-md supports-[backdrop-filter]:bg-surface/80 pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5 items-center px-1.5 pt-1 pb-1.5">
        {linkItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            aria-current={item.active ? "page" : undefined}
            className={cn(
              "flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] transition-all duration-150 active:scale-[0.95]",
              item.active
                ? "font-semibold text-navy-900"
                : "font-medium text-ink-muted hover:text-navy-900"
            )}
          >
            <span
              className={cn(
                "flex h-7 w-11 items-center justify-center rounded-full transition-colors duration-150",
                item.active
                  ? "bg-navy-900 text-white dark:bg-accent-600 lp-shadow-xs"
                  : "text-current"
              )}
            >
              <NavIcon name={item.icon} className="h-4 w-4" />
            </span>
            <span className="leading-none tracking-tight">{item.label}</span>
          </Link>
        ))}

        <button
          type="button"
          onClick={onOpenMenu}
          aria-expanded={isMenuOpen}
          aria-label="Buka semua menu belajar"
          className={cn(
            "flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] transition-all duration-150 active:scale-[0.95] cursor-pointer",
            isMenuActive
              ? "font-semibold text-navy-900"
              : "font-medium text-ink-muted hover:text-navy-900"
          )}
        >
          <span
            className={cn(
              "flex h-7 w-11 items-center justify-center rounded-full transition-colors duration-150",
              isMenuActive
                ? "bg-navy-900 text-white dark:bg-accent-600 lp-shadow-xs"
                : "text-current"
            )}
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="leading-none tracking-tight">Menu</span>
        </button>
      </div>
    </nav>
  );
}
