import Link from "next/link";
import { SignUp } from "@clerk/nextjs";
import { ArrowLeft, Cloud, ShieldCheck } from "lucide-react";
import { isClerkPublishableKeyConfigured } from "@/lib/auth/clerkConfig";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

export default function SignUpPage() {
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
            Akun Gratis • Multi-Perangkat
          </Badge>
        </div>
        <h2 className="font-display text-2xl font-bold text-navy-900">
          Daftar Akun LingoPath
        </h2>
        <p className="text-sm text-ink-secondary leading-relaxed">
          Progres yang sudah Anda kerjakan dalam mode tamu akan digabungkan
          otomatis ke akun email baru Anda.
        </p>
      </div>

      {clerkReady ? (
        <div className="flex justify-center">
          <SignUp
            routing="path"
            path="/sign-up"
            signInUrl="/sign-in"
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
                Pendaftaran Email Belum Diaktifkan
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-ink-secondary leading-relaxed">
            <p>
              Hubungkan integrasi <strong>Clerk</strong> dan{" "}
              <strong>Neon Postgres</strong> di Vercel Marketplace terlebih
              dahulu untuk mengaktifkan pendaftaran &amp; sinkronisasi email.
            </p>
            <div className="pt-1">
              <Link
                href="/dashboard"
                className="inline-flex h-10 items-center justify-center rounded-xl bg-navy-900 px-4 text-sm font-semibold text-white hover:bg-navy-800 dark:bg-accent-600 dark:hover:bg-accent-700"
              >
                Kembali ke Mode Tamu
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
