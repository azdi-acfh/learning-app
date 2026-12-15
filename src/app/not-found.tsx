import Link from "next/link";
import { Compass, Home, MapPinOff } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center py-10">
      <Card variant="elevated" className="w-full max-w-lg">
        <CardContent className="p-6 sm:p-8 text-center space-y-5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-50 text-accent-700 border border-accent-100">
            <MapPinOff className="h-7 w-7" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-accent-700">
              404 • Halaman Tidak Ditemukan
            </p>
            <h2 className="font-display text-2xl font-bold text-navy-900">
              Jalur belajar ini tidak tersedia
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary">
              URL yang Anda buka mungkin salah ketik, sudah dipindahkan ke
              menu baru, atau unit materi tidak tersedia.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="/dashboard"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-px hover:bg-navy-800 lp-shadow-xs"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              Kembali ke Dashboard
            </Link>
            <Link
              href="/learning-path"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-border-strong bg-surface px-4 text-sm font-semibold text-navy-900 transition-all duration-150 hover:-translate-y-px hover:bg-surface-subtle"
            >
              <Compass className="h-4 w-4 text-accent-600" aria-hidden="true" />
              Buka Learning Path
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
