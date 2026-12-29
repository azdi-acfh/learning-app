"use client";

import * as React from "react";

export type CloudSyncStatus =
  | "guest"
  | "loading"
  | "synced"
  | "syncing"
  | "offline"
  | "error";

export interface CloudSyncContextValue {
  authEnabled: boolean;
  isLoaded: boolean;
  isSignedIn: boolean;
  userEmail: string | null;
  userName: string | null;
  syncStatus: CloudSyncStatus;
  lastSyncedAt: string | null;
  syncError: string | null;
  syncNow: () => Promise<void>;
  clearCloudProgress: () => Promise<void>;
}

const DEFAULT_CONTEXT_VALUE: CloudSyncContextValue = {
  authEnabled: false,
  isLoaded: true,
  isSignedIn: false,
  userEmail: null,
  userName: null,
  syncStatus: "guest",
  lastSyncedAt: null,
  syncError: null,
  syncNow: async () => {},
  clearCloudProgress: async () => {},
};

export const CloudSyncContext =
  React.createContext<CloudSyncContextValue>(DEFAULT_CONTEXT_VALUE);

export function useCloudSync(): CloudSyncContextValue {
  return React.useContext(CloudSyncContext);
}
