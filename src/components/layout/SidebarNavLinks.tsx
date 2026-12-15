"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import {
  NAVIGATION_SECTIONS,
  isNavItemActive,
  isNavSubItemActive,
} from "@/config/navigation";
import { NavIcon } from "@/components/layout/NavIcon";
import { SPRING_SNAPPY } from "@/lib/ui/motionPresets";
import { cn } from "@/lib/utils/cn";
import type { NavItem, NavSection } from "@/types/navigation";

export interface SidebarNavLinksProps {
  onNavigate?: () => void;
  layoutPrefix?: string;
}

interface ToggleState {
  pathname: string;
  overrides: Record<string, boolean>;
}

function SidebarNavLeaf({
  item,
  pathname,
  isNestedExpanded,
  layoutPrefix,
  onToggleNested,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  isNestedExpanded: boolean;
  layoutPrefix: string;
  onToggleNested: (itemId: string, currentOpen: boolean) => void;
  onNavigate?: () => void;
}) {
  const isActive = isNavItemActive(pathname, item);
  const hasChildren = Boolean(item.children && item.children.length > 0);
  const nestedPanelId = `nav-submenu-${item.id}`;

  if (hasChildren && item.children) {
    return (
      <li>
        <button
          type="button"
          aria-expanded={isNestedExpanded}
          aria-controls={nestedPanelId}
          onClick={() => onToggleNested(item.id, isNestedExpanded)}
          className={cn(
            "group flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-sm font-medium transition-all duration-150 cursor-pointer",
            isActive
              ? "bg-surface-subtle text-navy-900 font-semibold ring-1 ring-border"
              : "text-ink-secondary hover:bg-surface-subtle/80 hover:text-navy-900"
          )}
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors",
                isActive
                  ? "bg-accent-50 text-accent-700"
                  : "bg-surface-subtle text-ink-muted group-hover:bg-accent-50/70 group-hover:text-accent-700"
              )}
            >
              <NavIcon name={item.icon} className="h-3.5 w-3.5" />
            </span>
            <span className="truncate">{item.label}</span>
          </span>

          <span className="flex items-center gap-1.5 shrink-0">
            {item.badge && (
              <span
                className={cn(
                  "rounded-md px-1.5 py-0.5 text-[10px] font-semibold tracking-wide",
                  isActive
                    ? "bg-accent-100 text-accent-700"
                    : "bg-accent-50 text-accent-700"
                )}
              >
                {item.badge}
              </span>
            )}
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 text-ink-muted transition-transform duration-200",
                isNestedExpanded ? "rotate-180 text-navy-900" : ""
              )}
              aria-hidden="true"
            />
          </span>
        </button>

        <div
          id={nestedPanelId}
          aria-hidden={!isNestedExpanded}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
            isNestedExpanded
              ? "grid-rows-[1fr] opacity-100 mt-1"
              : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div
            className={cn(
              isNestedExpanded ? "overflow-visible" : "overflow-hidden invisible"
            )}
          >
            <ul className="ml-5 space-y-1 border-l border-border pl-3 py-0.5">
              {item.children.map((subItem) => {
                const subActive = isNavSubItemActive(pathname, subItem);
                return (
                  <li key={subItem.id}>
                    <Link
                      href={subItem.href}
                      onClick={onNavigate}
                      aria-current={subActive ? "page" : undefined}
                      className={cn(
                        "relative flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors duration-150",
                        subActive
                          ? "text-accent-700 font-semibold"
                          : "text-ink-secondary hover:bg-surface-subtle hover:text-navy-900"
                      )}
                    >
                      {subActive && (
                        <motion.span
                          layoutId={`${layoutPrefix}-subnav-active-pill`}
                          transition={SPRING_SNAPPY}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-lg bg-accent-50 ring-1 ring-accent-100"
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-2 min-w-0">
                        <span
                          className={cn(
                            "h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
                            subActive ? "bg-accent-600" : "bg-border-strong"
                          )}
                          aria-hidden="true"
                        />
                        <span className="truncate">{subItem.label}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </li>
    );
  }

  return (
    <li>
      <Link
        href={item.href}
        onClick={onNavigate}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "relative group flex items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-sm font-medium transition-colors duration-150",
          isActive
            ? "text-white"
            : "text-ink-secondary hover:bg-surface-subtle/80 hover:text-navy-900"
        )}
      >
        {isActive && (
          <motion.span
            layoutId={`${layoutPrefix}-nav-active-pill`}
            transition={SPRING_SNAPPY}
            aria-hidden="true"
            className="absolute inset-0 rounded-xl bg-navy-900 lp-shadow-xs"
          />
        )}
        <span className="relative z-10 flex items-center gap-2.5 min-w-0">
          <span
            className={cn(
              "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors",
              isActive
                ? "bg-white/15 text-accent-100"
                : "bg-surface-subtle text-ink-muted group-hover:bg-accent-50/70 group-hover:text-accent-700"
            )}
          >
            <NavIcon name={item.icon} className="h-3.5 w-3.5" />
          </span>
          <span className="truncate">{item.label}</span>
        </span>

        {isActive ? (
          <span
            className="relative z-10 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500"
            aria-hidden="true"
          />
        ) : item.availability === "planned" ? (
          <span className="relative z-10 shrink-0 rounded-full bg-surface-subtle px-1.5 py-0.5 text-[10px] font-medium text-ink-muted group-hover:bg-surface-muted">
            Soon
          </span>
        ) : null}
      </Link>
    </li>
  );
}

function SidebarNavSection({
  section,
  pathname,
  overrides,
  layoutPrefix,
  onToggleSection,
  onToggleNested,
  onNavigate,
}: {
  section: NavSection;
  pathname: string;
  overrides: Record<string, boolean>;
  layoutPrefix: string;
  onToggleSection: (sectionId: string, currentOpen: boolean) => void;
  onToggleNested: (itemId: string, currentOpen: boolean) => void;
  onNavigate?: () => void;
}) {
  const sectionHasActiveItem = section.items.some((item) =>
    isNavItemActive(pathname, item)
  );
  const isSectionOpen = section.collapsible
    ? (overrides[section.id] ?? (section.defaultOpen || sectionHasActiveItem))
    : true;
  const panelId = `nav-section-${section.id}`;

  return (
    <div className="space-y-1.5">
      {section.collapsible ? (
        <button
          type="button"
          aria-expanded={isSectionOpen}
          aria-controls={panelId}
          onClick={() => onToggleSection(section.id, isSectionOpen)}
          className={cn(
            "group flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left transition-colors cursor-pointer",
            "hover:bg-surface-subtle/70"
          )}
        >
          <span className="flex items-center gap-2 min-w-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted group-hover:text-navy-900 transition-colors">
              {section.title}
            </span>
            {!isSectionOpen && sectionHasActiveItem && (
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent-600"
                title="Halaman aktif ada di submenu ini"
              />
            )}
          </span>

          <span className="flex items-center gap-1.5 shrink-0">
            {section.subtitle && (
              <span className="rounded-full bg-surface-subtle px-1.5 py-0.5 text-[10px] font-medium text-ink-muted">
                {section.subtitle}
              </span>
            )}
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 text-ink-muted transition-transform duration-200",
                isSectionOpen ? "rotate-180 text-navy-900" : ""
              )}
              aria-hidden="true"
            />
          </span>
        </button>
      ) : (
        <p className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
          {section.title}
        </p>
      )}

      <div
        id={panelId}
        aria-hidden={!isSectionOpen}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isSectionOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div
          className={cn(
            isSectionOpen ? "overflow-visible" : "overflow-hidden invisible"
          )}
        >
          <ul
            className={cn(
              "space-y-1",
              section.collapsible && "ml-2 border-l border-border/80 pl-2"
            )}
          >
            {section.items.map((item) => {
              const itemActive = isNavItemActive(pathname, item);
              const nestedKey = `item:${item.id}`;
              const isNestedExpanded =
                overrides[nestedKey] ?? itemActive;

              return (
                <SidebarNavLeaf
                  key={item.id}
                  item={item}
                  pathname={pathname}
                  isNestedExpanded={isNestedExpanded}
                  layoutPrefix={layoutPrefix}
                  onToggleNested={(itemId, curr) =>
                    onToggleNested(`item:${itemId}`, curr)
                  }
                  onNavigate={onNavigate}
                />
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function SidebarNavLinks({
  onNavigate,
  layoutPrefix = "desktop",
}: SidebarNavLinksProps) {
  const pathname = usePathname();
  const [toggleState, setToggleState] = React.useState<ToggleState>(() => ({
    pathname,
    overrides: {},
  }));

  const activeOverrides =
    toggleState.pathname === pathname ? toggleState.overrides : {};

  const handleToggle = (key: string, currentOpen: boolean) => {
    setToggleState((prev) => {
      const base = prev.pathname === pathname ? prev.overrides : {};
      return {
        pathname,
        overrides: {
          ...base,
          [key]: !currentOpen,
        },
      };
    });
  };

  return (
    <nav aria-label="Navigasi utama" className="space-y-4">
      {NAVIGATION_SECTIONS.map((section) => (
        <SidebarNavSection
          key={section.id}
          section={section}
          pathname={pathname}
          overrides={activeOverrides}
          layoutPrefix={layoutPrefix}
          onToggleSection={handleToggle}
          onToggleNested={handleToggle}
          onNavigate={onNavigate}
        />
      ))}
    </nav>
  );
}
