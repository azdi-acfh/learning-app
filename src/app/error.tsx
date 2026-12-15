"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function AppError({ error, reset }: GlobalErrorProps) {
  React.useEffect(() => {
    console.error("LingoPath runtime error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center py-10">
      <Card variant="elevated" className="w-full max-w-lg border-error-border">
        <CardContent className="p-6 sm:p-8 text-center space-y-5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-error-bg text-error border border-error-border">
            <AlertTriangle className="h-7 w-7" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-error">
              Terjadi Gangguan Tampilan
            </p>
            <h2 className="font-display text-2xl font-bold text-navy-900">
              Maaf, halaman gagal dimuat
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary">
              Progres belajar Anda di browser tetap tersimpan aman. Silakan coba
              muat ulang tampilan ini atau kembali ke Dashboard.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Button type="button" variant="accent" onClick={reset}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Coba Muat Ulang
            </Button>
            <Link
              href="/dashboard"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-border-strong bg-surface px-4 text-sm font-semibold text-navy-900 transition-all duration-150 hover:-translate-y-px hover:bg-surface-subtle"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              Ke Dashboard
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
