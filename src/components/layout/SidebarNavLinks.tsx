"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_NAVIGATION, SECONDARY_NAVIGATION } from "@/config/navigation";
import { NavIcon } from "@/components/layout/NavIcon";
import { cn } from "@/lib/utils/cn";
import type { NavItem } from "@/types/navigation";

export interface SidebarNavLinksProps {
  onNavigate?: () => void;
}

function NavGroup({
  title,
  items,
  pathname,
  onNavigate,
}: {
  title: string;
  items: NavItem[];
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <div className="space-y-1.5">
      <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
        {title}
      </p>
      <ul className="space-y-1">
        {items.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href === "/dashboard" && pathname === "/");

          return (
            <li key={item.id}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group flex items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-150",
                  isActive
                    ? "bg-navy-900 text-white lp-shadow-xs"
                    : "text-ink-secondary hover:bg-surface-subtle hover:text-navy-900"
                )}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <NavIcon
                    name={item.icon}
                    className={cn(
                      "h-4 w-4 shrink-0 transition-colors",
                      isActive
                        ? "text-accent-100"
                        : "text-ink-muted group-hover:text-navy-900"
                    )}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.availability === "planned" && (
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-medium",
                      isActive
                        ? "bg-white/15 text-white"
                        : "bg-surface-subtle text-ink-muted group-hover:bg-surface-muted"
                    )}
                  >
                    Soon
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function SidebarNavLinks({ onNavigate }: SidebarNavLinksProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Navigasi utama" className="space-y-6">
      <NavGroup
        title="Menu Belajar"
        items={MAIN_NAVIGATION}
        pathname={pathname}
        onNavigate={onNavigate}
      />
      <NavGroup
        title="Informasi & Pengaturan"
        items={SECONDARY_NAVIGATION}
        pathname={pathname}
        onNavigate={onNavigate}
      />
    </nav>
  );
}
