"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import { Cloud, CloudOff, Loader2, LogIn } from "lucide-react";
import { useCloudSync } from "@/components/auth/CloudSyncContext";
import { cn } from "@/lib/utils/cn";

export function HeaderAccountControl() {
  const pathname = usePathname();
  const { authEnabled, isLoaded, isSignedIn, syncStatus, syncError } =
    useCloudSync();

  if (!authEnabled) {
    return null;
  }

  const isAuthPage =
    pathname.startsWith("/sign-in") || pathname.startsWith("/sign-up");

  if (!isLoaded) {
    return isAuthPage ? null : (
      <div
        className="h-9 w-9 animate-pulse rounded-xl bg-surface-subtle border border-border"
        aria-hidden="true"
      />
    );
  }

  if (!isSignedIn) {
    if (isAuthPage) return null;
    return (
      <Link
        href="/sign-in"
        title="Masuk dengan email untuk sinkronisasi lintas perangkat"
        className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-navy-900 px-3 text-xs font-semibold text-white transition-all duration-150 hover:-translate-y-px hover:bg-navy-800 active:scale-[0.98] dark:bg-accent-600 dark:hover:bg-accent-700"
      >
        <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Masuk</span>
      </Link>
    );
  }

  const statusMeta =
    syncStatus === "syncing" || syncStatus === "loading"
      ? {
          label: syncStatus === "loading" ? "Memuat..." : "Menyimpan...",
          className: "text-accent-700 border-accent-500/25 bg-accent-50/70",
        }
      : syncStatus === "error" || syncStatus === "offline"
      ? {
          label: syncStatus === "offline" ? "Offline" : "Sync Gagal",
          className: "text-warning border-warning-border bg-warning-bg/70",
        }
      : {
          label: "Tersinkron",
          className: "text-success border-success-border bg-success-bg/70",
        };

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/settings#akun-sync"
        title={syncError ?? `Status sinkronisasi cloud: ${statusMeta.label}`}
        className={cn(
          "hidden md:inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-opacity hover:opacity-90",
          statusMeta.className
        )}
      >
        {syncStatus === "syncing" || syncStatus === "loading" ? (
          <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
        ) : syncStatus === "error" || syncStatus === "offline" ? (
          <CloudOff className="h-3 w-3" aria-hidden="true" />
        ) : (
          <Cloud className="h-3 w-3" aria-hidden="true" />
        )}
        <span>{statusMeta.label}</span>
      </Link>

      <div className="flex items-center">
        <UserButton
          appearance={{
            elements: {
              avatarBox: "h-8 w-8 ring-1 ring-border",
            },
          }}
        />
      </div>
    </div>
  );
}
