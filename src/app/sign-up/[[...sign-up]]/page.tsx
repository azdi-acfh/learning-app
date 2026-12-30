import Link from "next/link";
import { SignUp } from "@clerk/nextjs";
import { ShieldCheck } from "lucide-react";
import { AuthSplitShell } from "@/components/auth/AuthSplitShell";
import { isClerkPublishableKeyConfigured } from "@/lib/auth/clerkConfig";
import { LINGOPATH_CLERK_EMBEDDED_APPEARANCE } from "@/lib/auth/clerkTheme";

export default function SignUpPage() {
  const clerkReady = isClerkPublishableKeyConfigured();

  return (
    <AuthSplitShell mode="sign-up">
      {clerkReady ? (
        <SignUp
          routing="path"
          path="/sign-up"
          signInUrl="/sign-in"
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
              Pendaftaran Email Belum Diaktifkan
            </h3>
          </div>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Hubungkan integrasi <strong>Clerk</strong> dan{" "}
            <strong>Neon Postgres</strong> di Vercel Marketplace terlebih dahulu
            untuk mengaktifkan pendaftaran &amp; sinkronisasi email.
          </p>
          <div className="pt-1">
            <Link
              href="/dashboard"
              className="inline-flex h-10 items-center justify-center rounded-xl bg-navy-900 px-4 text-sm font-semibold text-white hover:bg-navy-800 dark:bg-accent-600 dark:hover:bg-accent-700"
            >
              Kembali ke Mode Tamu
            </Link>
          </div>
        </div>
      )}
    </AuthSplitShell>
  );
}
