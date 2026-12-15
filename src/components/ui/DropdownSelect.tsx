"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/ui/motionPresets";
import { cn } from "@/lib/utils/cn";

export interface DropdownOption {
  value: string;
  label: string;
  description?: string;
  badge?: string;
  disabled?: boolean;
}

export type DropdownSelectVariant = "default" | "navy-pill" | "compact-pill";

export interface DropdownSelectProps {
  id?: string;
  name?: string;
  value: string;
  onValueChange: (value: string) => void;
  options: DropdownOption[];
  placeholder?: string;
  ariaLabel?: string;
  ariaInvalid?: boolean;
  disabled?: boolean;
  variant?: DropdownSelectVariant;
  align?: "left" | "right";
  minMenuWidth?: number;
  triggerLabel?: string;
  className?: string;
  menuClassName?: string;
}

interface MenuPosition {
  top: number;
  bottom: number;
  left: number;
  width: number;
  placement: "bottom" | "top";
}

const emptySubscribe = () => () => {};

function useIsClient(): boolean {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const triggerVariantClasses: Record<DropdownSelectVariant, string> = {
  default:
    "flex h-10 w-full items-center justify-between gap-2 rounded-xl border bg-surface px-3.5 py-2 text-sm text-ink transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600/25 focus-visible:border-accent-600",
  "navy-pill":
    "inline-flex h-7 items-center justify-between gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 text-[11px] font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:border-white/40 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400",
  "compact-pill":
    "inline-flex h-7 items-center justify-between gap-1.5 rounded-lg border border-border bg-surface-subtle px-2.5 text-[11px] font-semibold text-navy-900 transition-all duration-150 hover:border-border-strong hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600/25",
};

export const DropdownSelect = React.forwardRef<
  HTMLButtonElement,
  DropdownSelectProps
>(
  (
    {
      id,
      value,
      onValueChange,
      options,
      placeholder = "Pilih...",
      ariaLabel,
      ariaInvalid = false,
      disabled = false,
      variant = "default",
      align = "left",
      minMenuWidth,
      triggerLabel,
      className,
      menuClassName,
    },
    forwardedRef
  ) => {
    const isClient = useIsClient();
    const generatedId = React.useId();
    const listboxId = `${id ?? generatedId}-listbox`;

    const triggerRef = React.useRef<HTMLButtonElement | null>(null);
    const menuRef = React.useRef<HTMLDivElement | null>(null);
    const optionRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

    const [open, setOpen] = React.useState(false);
    const [position, setPosition] = React.useState<MenuPosition | null>(null);
    const [highlightedIndex, setHighlightedIndex] = React.useState(-1);

    React.useImperativeHandle(
      forwardedRef,
      () => triggerRef.current as HTMLButtonElement
    );

    const selectedOption = React.useMemo(
      () => options.find((opt) => opt.value === value),
      [options, value]
    );

    const selectedIndex = React.useMemo(
      () => options.findIndex((opt) => opt.value === value),
      [options, value]
    );

    const updatePosition = React.useCallback(() => {
      const triggerEl = triggerRef.current;
      if (!triggerEl || typeof window === "undefined") return;

      const rect = triggerEl.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        setOpen(false);
        return;
      }

      const viewportW = window.innerWidth;
      const viewportH = window.innerHeight;
      const margin = 12;
      const maxAvailableW = Math.max(160, viewportW - margin * 2);

      const defaultMinW =
        variant === "default" ? rect.width : Math.max(rect.width, 188);
      const desiredWidth = Math.min(
        maxAvailableW,
        Math.max(rect.width, minMenuWidth ?? defaultMinW)
      );

      let left = align === "right" ? rect.right - desiredWidth : rect.left;
      left = Math.max(margin, Math.min(left, viewportW - desiredWidth - margin));

      const spaceBelow = viewportH - rect.bottom - margin;
      const spaceAbove = rect.top - margin;
      const estimatedMenuH = Math.min(288, options.length * 42 + 16);
      const openAbove =
        spaceBelow < Math.min(220, estimatedMenuH) && spaceAbove > spaceBelow;

      const top = rect.bottom + 6;
      const bottom = viewportH - rect.top + 6;

      setPosition({
        top,
        bottom,
        left,
        width: desiredWidth,
        placement: openAbove ? "top" : "bottom",
      });
    }, [align, minMenuWidth, options.length, variant]);

    const openMenu = React.useCallback(() => {
      if (disabled || options.length === 0) return;
      updatePosition();
      const firstValid = options.findIndex((opt) => !opt.disabled);
      setHighlightedIndex(
        selectedIndex >= 0 && !options[selectedIndex]?.disabled
          ? selectedIndex
          : firstValid
      );
      setOpen(true);
    }, [disabled, options, selectedIndex, updatePosition]);

    const closeMenu = React.useCallback((restoreFocus = false) => {
      setOpen(false);
      if (restoreFocus) {
        triggerRef.current?.focus();
      }
    }, []);

    const selectOption = React.useCallback(
      (option: DropdownOption) => {
        if (option.disabled) return;
        onValueChange(option.value);
        closeMenu(true);
      },
      [closeMenu, onValueChange]
    );

    const moveHighlight = React.useCallback(
      (direction: 1 | -1) => {
        if (options.length === 0) return;
        let idx = highlightedIndex;
        for (let step = 0; step < options.length; step += 1) {
          idx =
            idx < 0
              ? direction === 1
                ? 0
                : options.length - 1
              : (idx + direction + options.length) % options.length;
          if (!options[idx]?.disabled) {
            setHighlightedIndex(idx);
            optionRefs.current[idx]?.scrollIntoView({ block: "nearest" });
            return;
          }
        }
      },
      [highlightedIndex, options]
    );

    React.useEffect(() => {
      if (!open) return;

      const handlePointerDown = (event: PointerEvent) => {
        const target = event.target as Node | null;
        if (!target) return;
        if (
          triggerRef.current?.contains(target) ||
          menuRef.current?.contains(target)
        ) {
          return;
        }
        closeMenu(false);
      };

      const handleScrollOrResize = (event: Event) => {
        const target = event.target as Node | null;
        if (target && menuRef.current?.contains(target)) {
          return;
        }
        updatePosition();
      };

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          event.preventDefault();
          closeMenu(true);
          return;
        }
        if (event.key === "Tab") {
          closeMenu(false);
          return;
        }
        if (event.key === "ArrowDown") {
          event.preventDefault();
          moveHighlight(1);
          return;
        }
        if (event.key === "ArrowUp") {
          event.preventDefault();
          moveHighlight(-1);
          return;
        }
        if (event.key === "Home") {
          event.preventDefault();
          const first = options.findIndex((o) => !o.disabled);
          if (first >= 0) {
            setHighlightedIndex(first);
            optionRefs.current[first]?.scrollIntoView({ block: "nearest" });
          }
          return;
        }
        if (event.key === "End") {
          event.preventDefault();
          for (let i = options.length - 1; i >= 0; i -= 1) {
            if (!options[i]?.disabled) {
              setHighlightedIndex(i);
              optionRefs.current[i]?.scrollIntoView({ block: "nearest" });
              break;
            }
          }
          return;
        }
        if (event.key === "Enter" || event.key === " ") {
          const active = options[highlightedIndex];
          if (active && !active.disabled) {
            event.preventDefault();
            selectOption(active);
          }
        }
      };

      window.addEventListener("pointerdown", handlePointerDown);
      window.addEventListener("resize", handleScrollOrResize);
      window.addEventListener("scroll", handleScrollOrResize, true);
      window.addEventListener("keydown", handleKeyDown);

      return () => {
        window.removeEventListener("pointerdown", handlePointerDown);
        window.removeEventListener("resize", handleScrollOrResize);
        window.removeEventListener("scroll", handleScrollOrResize, true);
        window.removeEventListener("keydown", handleKeyDown);
      };
    }, [
      closeMenu,
      highlightedIndex,
      moveHighlight,
      open,
      options,
      selectOption,
      updatePosition,
    ]);

    const handleTriggerKeyDown = (
      event: React.KeyboardEvent<HTMLButtonElement>
    ) => {
      if (disabled) return;
      if (
        !open &&
        (event.key === "ArrowDown" ||
          event.key === "ArrowUp" ||
          event.key === "Enter" ||
          event.key === " ")
      ) {
        event.preventDefault();
        openMenu();
      }
    };

    const displayLabel =
      triggerLabel ?? selectedOption?.label ?? placeholder;

    const chevronTone =
      variant === "navy-pill" ? "text-white/80" : "text-ink-muted";

    return (
      <>
        <button
          ref={triggerRef}
          id={id}
          type="button"
          role="combobox"
          disabled={disabled}
          aria-label={ariaLabel}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-invalid={ariaInvalid || undefined}
          onClick={() => {
            if (open) {
              closeMenu(false);
            } else {
              openMenu();
            }
          }}
          onKeyDown={handleTriggerKeyDown}
          className={cn(
            "cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-55",
            triggerVariantClasses[variant],
            variant === "default" &&
              (ariaInvalid
                ? "border-error focus-visible:border-error focus-visible:ring-error/20"
                : "border-border-strong hover:border-navy-700/50"),
            open &&
              variant === "default" &&
              "border-accent-600 ring-2 ring-accent-600/20",
            open && variant === "navy-pill" && "border-white/45 bg-white/20",
            open &&
              variant === "compact-pill" &&
              "border-accent-600/60 bg-surface ring-2 ring-accent-600/15",
            className
          )}
        >
          <span className="truncate text-left">{displayLabel}</span>
          <ChevronDown
            className={cn(
              "shrink-0 transition-transform duration-200",
              variant === "default" ? "h-4 w-4" : "h-3 w-3",
              chevronTone,
              open && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>

        {isClient &&
          createPortal(
            <AnimatePresence>
              {open && position && (
                <motion.div
                  ref={menuRef}
                  id={listboxId}
                  role="listbox"
                  aria-label={ariaLabel ?? "Pilihan"}
                  aria-activedescendant={
                    highlightedIndex >= 0
                      ? `${listboxId}-opt-${highlightedIndex}`
                      : undefined
                  }
                  initial={{
                    opacity: 0,
                    y: position.placement === "bottom" ? -4 : 4,
                    scale: 0.98,
                  }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    y: position.placement === "bottom" ? -4 : 4,
                    scale: 0.98,
                  }}
                  transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                  style={{
                    position: "fixed",
                    top: position.placement === "bottom" ? position.top : undefined,
                    bottom:
                      position.placement === "top" ? position.bottom : undefined,
                    left: position.left,
                    width: position.width,
                  }}
                  className={cn(
                    "z-[80] max-h-72 overflow-y-auto rounded-xl border border-border-strong/90 bg-surface/95 p-1.5 backdrop-blur-md lp-shadow-md",
                    menuClassName
                  )}
                >
                  <div className="space-y-0.5">
                    {options.map((opt, idx) => {
                      const isSelected = opt.value === value;
                      const isHighlighted = idx === highlightedIndex;

                      return (
                        <button
                          key={opt.value}
                          ref={(el) => {
                            optionRefs.current[idx] = el;
                          }}
                          id={`${listboxId}-opt-${idx}`}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          disabled={opt.disabled}
                          onMouseEnter={() => {
                            if (!opt.disabled) setHighlightedIndex(idx);
                          }}
                          onClick={() => selectOption(opt)}
                          className={cn(
                            "flex w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors duration-100 cursor-pointer",
                            "disabled:cursor-not-allowed disabled:opacity-45",
                            isSelected
                              ? "bg-accent-50 text-accent-700 font-semibold"
                              : isHighlighted
                              ? "bg-surface-subtle text-navy-900"
                              : "text-ink-secondary hover:bg-surface-subtle hover:text-navy-900"
                          )}
                        >
                          <div className="min-w-0 flex-1 flex items-center gap-2">
                            {opt.badge && (
                              <span
                                className={cn(
                                  "shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold tracking-tight tabular-nums",
                                  isSelected
                                    ? "bg-accent-600 text-white"
                                    : "bg-surface-muted text-navy-900"
                                )}
                              >
                                {opt.badge}
                              </span>
                            )}
                            <div className="min-w-0">
                              <p
                                className={cn(
                                  "truncate text-xs sm:text-[13px] leading-snug",
                                  isSelected
                                    ? "font-semibold text-accent-700"
                                    : "font-medium text-navy-900"
                                )}
                              >
                                {opt.label}
                              </p>
                              {opt.description && (
                                <p className="truncate text-[11px] font-normal text-ink-muted">
                                  {opt.description}
                                </p>
                              )}
                            </div>
                          </div>

                          {isSelected && (
                            <Check
                              className="h-3.5 w-3.5 shrink-0 text-accent-600"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )}
      </>
    );
  }
);

DropdownSelect.displayName = "DropdownSelect";
