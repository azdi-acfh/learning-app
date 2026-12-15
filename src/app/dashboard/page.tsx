import { Suspense } from "react";
import { DashboardClient } from "@/components/dashboard/DashboardClient";

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-5" aria-busy="true" aria-label="Memuat dashboard">
          <div className="h-44 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7 h-80 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
            <div className="lg:col-span-5 h-80 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
          </div>
        </div>
      }
    >
      <DashboardClient />
    </Suspense>
  );
}
