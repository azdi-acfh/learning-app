import Link from "next/link";
import { SignIn } from "@clerk/nextjs";
import { ShieldCheck } from "lucide-react";
import { AuthSplitShell } from "@/components/auth/AuthSplitShell";
import { isClerkPublishableKeyConfigured } from "@/lib/auth/clerkConfig";
import { LINGOPATH_CLERK_EMBEDDED_APPEARANCE } from "@/lib/auth/clerkTheme";

export default function SignInPage() {
  const clerkReady = isClerkPublishableKeyConfigured();

  return (
    <AuthSplitShell mode="sign-in">
      {clerkReady ? (
        <SignIn
          routing="path"
          path="/sign-in"
          signUpUrl="/sign-up"
          fallbackRedirectUrl="/dashboard"
          appearance={LINGOPATH_CLERK_EMBEDDED_APPEARANCE}
        />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-display text-lg font-bold text-navy-900">
              Login Email Belum Diaktifkan
            </h3>
          </div>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Integrasi <strong>Clerk</strong> dan <strong>Neon Postgres</strong>{" "}
            siap digunakan, namun environment variables belum terhubung pada
            deployment ini.
          </p>
          <p className="text-xs text-ink-muted leading-relaxed">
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
        </div>
      )}
    </AuthSplitShell>
  );
}
