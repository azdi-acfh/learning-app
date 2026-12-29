import Link from "next/link";
import { SignIn } from "@clerk/nextjs";
import { ArrowLeft, Cloud, ShieldCheck } from "lucide-react";
import { isClerkPublishableKeyConfigured } from "@/lib/auth/clerkConfig";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

export default function SignInPage() {
  const clerkReady = isClerkPublishableKeyConfigured();

  return (
    <div className="mx-auto max-w-md space-y-5 py-4 sm:py-8">
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-navy-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Dashboard
        </Link>
      </div>

      <div className="space-y-2 text-center">
        <div className="flex justify-center">
          <Badge variant="accent">
            <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
            Sinkronisasi Lintas Perangkat
          </Badge>
        </div>
        <h2 className="font-display text-2xl font-bold text-navy-900">
          Masuk ke LingoPath
        </h2>
        <p className="text-sm text-ink-secondary leading-relaxed">
          Gunakan email Anda agar level CEFR, unit selesai, kosakata, dan
          riwayat latihan tersimpan otomatis di HP maupun laptop.
        </p>
      </div>

      {clerkReady ? (
        <div className="flex justify-center">
          <SignIn
            routing="path"
            path="/sign-in"
            signUpUrl="/sign-up"
            fallbackRedirectUrl="/dashboard"
          />
        </div>
      ) : (
        <Card variant="elevated">
          <CardHeader>
            <div className="flex items-center gap-2">
              <ShieldCheck
                className="h-5 w-5 text-accent-600"
                aria-hidden="true"
              />
              <CardTitle className="text-base">
                Login Email Belum Diaktifkan
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-ink-secondary leading-relaxed">
            <p>
              Integrasi <strong>Clerk</strong> dan <strong>Neon Postgres</strong>{" "}
              siap digunakan, namun environment variables belum terhubung pada
              deployment ini.
            </p>
            <p className="text-xs text-ink-muted">
              Tambahkan integrasi <code>Clerk</code> dan <code>Neon</code> di
              Vercel Marketplace (atau isi{" "}
              <code>NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY</code>,{" "}
              <code>CLERK_SECRET_KEY</code>, dan <code>DATABASE_URL</code> di{" "}
              <code>.env.local</code>), lalu jalankan ulang aplikasi.
            </p>
            <div className="pt-1">
              <Link
                href="/dashboard"
                className="inline-flex h-10 items-center justify-center rounded-xl bg-navy-900 px-4 text-sm font-semibold text-white hover:bg-navy-800 dark:bg-accent-600 dark:hover:bg-accent-700"
              >
                Lanjut dalam Mode Tamu
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
