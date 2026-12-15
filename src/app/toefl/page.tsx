import * as React from "react";
import { ToeflCenterClient } from "@/components/toefl/ToeflCenterClient";

export default function ToeflCenterPage() {
  return (
    <React.Suspense
      fallback={
        <div
          className="space-y-4"
          aria-busy="true"
          aria-label="Memuat TOEFL Center"
        >
          <div className="h-36 animate-pulse rounded-2xl border border-border bg-surface-subtle" />
          <div className="h-64 animate-pulse rounded-2xl border border-border bg-surface-subtle" />
        </div>
      }
    >
      <ToeflCenterClient />
    </React.Suspense>
  );
}
