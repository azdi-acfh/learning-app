"use client";

import * as React from "react";
import { useAuth, useUser } from "@clerk/nextjs";
import {
  CloudSyncContext,
  type CloudSyncStatus,
} from "@/components/auth/CloudSyncContext";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import {
  createDefaultProgressState,
  getStoredSyncOwner,
  loadLearningProgress,
  setStoredSyncOwner,
} from "@/lib/storage/learningStorage";
import {
  areProgressStatesEqual,
  hasMeaningfulProgress,
  mergeLearningProgress,
  serializeProgressForSync,
} from "@/lib/storage/progressSyncUtils";
import type { LearningProgressState } from "@/types/learning";

const SYNC_DEBOUNCE_MS = 1500;

export function ClerkCloudSyncProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoaded, isSignedIn, userId } = useAuth();
  const { user } = useUser();
  const { state, isHydrated, replaceProgressState } = useLearningProgress();

  const [syncStatus, setSyncStatus] = React.useState<CloudSyncStatus>("loading");
  const [lastSyncedAt, setLastSyncedAt] = React.useState<string | null>(null);
  const [syncError, setSyncError] = React.useState<string | null>(null);

  const hydratedForUserRef = React.useRef<string | null>(null);
  const lastUploadedSerializedRef = React.useRef<string | null>(null);
  const debounceTimerRef = React.useRef<number | null>(null);
  const latestStateRef = React.useRef<LearningProgressState>(state);

  React.useEffect(() => {
    latestStateRef.current = state;
  }, [state]);

  const userEmail =
    user?.primaryEmailAddress?.emailAddress ??
    user?.emailAddresses?.[0]?.emailAddress ??
    null;
  const userName = user?.firstName ?? user?.fullName ?? null;

  const pushToCloud = React.useCallback(
    async (
      targetState: LearningProgressState,
      options: { keepalive?: boolean } = {}
    ): Promise<boolean> => {
      if (!isSignedIn || !userId) return false;

      if (typeof navigator !== "undefined" && !navigator.onLine) {
        setSyncStatus("offline");
        return false;
      }

      const serialized = serializeProgressForSync(targetState);
      setSyncStatus("syncing");
      setSyncError(null);

      try {
        const res = await fetch("/api/progress", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ state: targetState }),
          keepalive: options.keepalive ?? false,
        });

        if (!res.ok) {
          const payload = (await res.json().catch(() => ({}))) as {
            error?: string;
            configured?: boolean;
          };
          if (res.status === 503 && payload.configured === false) {
            setSyncStatus("error");
            setSyncError(
              payload.error ?? "Database Neon belum terhubung di server."
            );
            return false;
          }
          setSyncStatus("error");
          setSyncError(
            payload.error ?? "Gagal menyinkronkan progres ke cloud."
          );
          return false;
        }

        const payload = (await res.json()) as { updatedAt?: string };
        lastUploadedSerializedRef.current = serialized;
        setLastSyncedAt(payload.updatedAt ?? new Date().toISOString());
        setSyncStatus("synced");
        setSyncError(null);
        return true;
      } catch {
        setSyncStatus(
          typeof navigator !== "undefined" && !navigator.onLine
            ? "offline"
            : "error"
        );
        setSyncError("Koneksi sinkronisasi cloud sedang terganggu.");
        return false;
      }
    },
    [isSignedIn, userId]
  );

  // Initial pull & smart merge when user signs in on this device
  React.useEffect(() => {
    if (!isLoaded || !isHydrated) return;

    if (!isSignedIn || !userId) {
      hydratedForUserRef.current = null;
      lastUploadedSerializedRef.current = null;
      return;
    }

    if (hydratedForUserRef.current === userId) return;

    let cancelled = false;

    async function hydrateFromCloud() {
      setSyncStatus("loading");
      setSyncError(null);

      try {
        const res = await fetch("/api/progress", { cache: "no-store" });
        if (cancelled) return;

        if (!res.ok) {
          const payload = (await res.json().catch(() => ({}))) as {
            error?: string;
            configured?: boolean;
          };
          hydratedForUserRef.current = userId ?? null;
          setSyncStatus("error");
          setSyncError(
            payload.error ?? "Database cloud belum siap dihubungkan."
          );
          return;
        }

        const payload = (await res.json()) as {
          state: LearningProgressState | null;
          updatedAt: string | null;
        };
        if (cancelled) return;

        const localSnapshot = loadLearningProgress().state;
        const previousOwner = getStoredSyncOwner();
        const isDifferentAccount =
          previousOwner !== null && previousOwner !== userId;

        let resolvedState: LearningProgressState;
        let shouldUpload = false;

        if (isDifferentAccount) {
          // Shared browser account switch: never merge User A's local data into User B
          resolvedState =
            payload.state ?? createDefaultProgressState(new Date().toISOString());
          shouldUpload = false;
        } else if (payload.state) {
          const localHasData = hasMeaningfulProgress(localSnapshot);
          if (localHasData) {
            resolvedState = mergeLearningProgress(localSnapshot, payload.state);
            shouldUpload = !areProgressStatesEqual(resolvedState, payload.state);
          } else {
            resolvedState = payload.state;
            shouldUpload = false;
          }
        } else {
          resolvedState = localSnapshot;
          shouldUpload = hasMeaningfulProgress(localSnapshot);
        }

        // Prefill empty display name from Clerk account once
        if (
          resolvedState.profile.name.trim().length === 0 &&
          userName &&
          userName.trim().length > 0
        ) {
          resolvedState = {
            ...resolvedState,
            profile: {
              ...resolvedState.profile,
              name: userName.trim().slice(0, 50),
            },
          };
          shouldUpload = true;
        }

        setStoredSyncOwner(userId ?? null);

        if (!areProgressStatesEqual(localSnapshot, resolvedState)) {
          replaceProgressState(resolvedState);
        }

        hydratedForUserRef.current = userId ?? null;

        if (shouldUpload) {
          await pushToCloud(resolvedState);
        } else {
          lastUploadedSerializedRef.current =
            serializeProgressForSync(resolvedState);
          setLastSyncedAt(payload.updatedAt ?? new Date().toISOString());
          setSyncStatus("synced");
        }
      } catch {
        if (cancelled) return;
        hydratedForUserRef.current = userId ?? null;
        setSyncStatus(
          typeof navigator !== "undefined" && !navigator.onLine
            ? "offline"
            : "error"
        );
        setSyncError("Tidak dapat memuat progres dari cloud saat ini.");
      }
    }

    void hydrateFromCloud();

    return () => {
      cancelled = true;
    };
  }, [
    isLoaded,
    isHydrated,
    isSignedIn,
    userId,
    userName,
    pushToCloud,
    replaceProgressState,
  ]);

  // Debounced auto-upload on local state mutations while signed in
  React.useEffect(() => {
    if (!isLoaded || !isHydrated || !isSignedIn || !userId) return;
    if (hydratedForUserRef.current !== userId) return;

    const currentSerialized = serializeProgressForSync(state);
    if (lastUploadedSerializedRef.current === currentSerialized) return;

    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = window.setTimeout(() => {
      debounceTimerRef.current = null;
      void pushToCloud(latestStateRef.current);
    }, SYNC_DEBOUNCE_MS);

    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    };
  }, [state, isLoaded, isHydrated, isSignedIn, userId, pushToCloud]);

  // Best-effort flush when tab is hidden/backgrounded (especially on mobile)
  React.useEffect(() => {
    if (!isSignedIn || !userId) return;

    const handleVisibilityChange = () => {
      if (document.visibilityState !== "hidden") return;
      if (hydratedForUserRef.current !== userId) return;
      const serialized = serializeProgressForSync(latestStateRef.current);
      if (lastUploadedSerializedRef.current === serialized) return;

      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }

      void pushToCloud(latestStateRef.current, { keepalive: true });
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isSignedIn, userId, pushToCloud]);

  const syncNow = React.useCallback(async () => {
    if (!isSignedIn || !userId) return;
    await pushToCloud(latestStateRef.current);
  }, [isSignedIn, userId, pushToCloud]);

  const clearCloudProgress = React.useCallback(async () => {
    if (!isSignedIn || !userId) return;
    try {
      await fetch("/api/progress", { method: "DELETE" });
      lastUploadedSerializedRef.current = null;
      setLastSyncedAt(null);
      setStoredSyncOwner(null);
      hydratedForUserRef.current = userId;
      setSyncStatus("synced");
    } catch {
      setSyncStatus("error");
      setSyncError("Gagal menghapus data cloud.");
    }
  }, [isSignedIn, userId]);

  const effectiveSyncStatus: CloudSyncStatus =
    !isLoaded || !isHydrated
      ? "loading"
      : !isSignedIn || !userId
      ? "guest"
      : syncStatus;
  const effectiveLastSyncedAt = isSignedIn && userId ? lastSyncedAt : null;
  const effectiveSyncError = isSignedIn && userId ? syncError : null;

  const contextValue = React.useMemo(
    () => ({
      authEnabled: true,
      isLoaded,
      isSignedIn: Boolean(isSignedIn),
      userEmail,
      userName,
      syncStatus: effectiveSyncStatus,
      lastSyncedAt: effectiveLastSyncedAt,
      syncError: effectiveSyncError,
      syncNow,
      clearCloudProgress,
    }),
    [
      isLoaded,
      isSignedIn,
      userEmail,
      userName,
      effectiveSyncStatus,
      effectiveLastSyncedAt,
      effectiveSyncError,
      syncNow,
      clearCloudProgress,
    ]
  );

  return (
    <CloudSyncContext.Provider value={contextValue}>
      {children}
    </CloudSyncContext.Provider>
  );
}
