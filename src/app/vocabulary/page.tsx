import { Suspense } from "react";
import { VocabularyClient } from "@/components/vocabulary/VocabularyClient";

export default function VocabularyPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4" aria-busy="true" aria-label="Memuat kosakata">
          <div className="h-32 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
          <div className="h-64 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        </div>
      }
    >
      <VocabularyClient />
    </Suspense>
  );
}
