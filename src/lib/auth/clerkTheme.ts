import type { ComponentProps } from "react";
import type { ClerkProvider } from "@clerk/nextjs";

type ClerkLocalization = NonNullable<
  ComponentProps<typeof ClerkProvider>["localization"]
>;
type ClerkAppearance = NonNullable<
  ComponentProps<typeof ClerkProvider>["appearance"]
>;

/**
 * Natural Bahasa Indonesia localization for Clerk auth components.
 * Overrides default titles like "Sign in to clerk-purple-engine" with
 * LingoPath-branded copy across sign-in, sign-up, password, and OTP steps.
 */
export const LINGOPATH_CLERK_LOCALIZATION: ClerkLocalization = {
  locale: "id-ID",
  socialButtonsBlockButton: "Lanjutkan dengan {{provider|titleize}}",
  dividerText: "atau",
  formFieldLabel__emailAddress: "Alamat email",
  formFieldLabel__password: "Kata sandi",
  formFieldLabel__newPassword: "Kata sandi baru",
  formFieldLabel__currentPassword: "Kata sandi saat ini",
  formFieldLabel__confirmPassword: "Konfirmasi kata sandi",
  formFieldLabel__firstName: "Nama depan",
  formFieldLabel__lastName: "Nama belakang",
  formFieldInputPlaceholder__emailAddress: "nama@email.com",
  formFieldInputPlaceholder__password: "Masukkan kata sandi",
  formFieldInputPlaceholder__signUpPassword: "Minimal 8 karakter",
  formFieldInputPlaceholder__firstName: "Nama panggilan Anda",
  formFieldInputPlaceholder__lastName: "Opsional",
  formFieldHintText__optional: "Opsional",
  formFieldAction__forgotPassword: "Lupa kata sandi?",
  formFieldAction__showPassword: "Tampilkan kata sandi",
  formFieldAction__hidePassword: "Sembunyikan kata sandi",
  formButtonPrimary: "Lanjutkan",
  formButtonPrimary__verify: "Verifikasi",
  backButton: "Kembali",
  footerActionLink__useAnotherMethod: "Gunakan metode lain",
  signIn: {
    start: {
      title: "Masuk ke LingoPath",
      subtitle: "Gunakan akun Google atau email & kata sandi Anda.",
      actionText: "Belum punya akun?",
      actionLink: "Daftar gratis",
    },
    password: {
      title: "Masukkan kata sandi",
      subtitle: "Lanjutkan masuk ke akun LingoPath Anda.",
      actionLink: "Gunakan metode lain",
    },
    forgotPassword: {
      title: "Atur ulang kata sandi?",
      subtitle: "Kami akan membantu memulihkan akses akun Anda.",
      subtitle_email:
        "Kami akan mengirimkan kode verifikasi ke email Anda untuk membuat kata sandi baru.",
      formTitle: "Reset kata sandi",
      resendButton: "Kirim ulang kode",
    },
    resetPassword: {
      title: "Buat kata sandi baru",
      formButtonPrimary: "Simpan kata sandi",
      successMessage: "Kata sandi berhasil diperbarui. Mengarahkan Anda...",
      requiredMessage: "Harap lengkapi kata sandi baru Anda.",
    },
    emailCode: {
      title: "Periksa email Anda",
      subtitle: "Masukkan kode verifikasi yang kami kirim ke inbox Anda.",
      formTitle: "Kode verifikasi",
      resendButton: "Kirim ulang kode",
    },
  },
  signUp: {
    start: {
      title: "Buat Akun LingoPath",
      subtitle: "Progres mode tamu Anda akan digabungkan otomatis.",
      actionText: "Sudah punya akun?",
      actionLink: "Masuk",
    },
    emailCode: {
      title: "Verifikasi email Anda",
      subtitle: "Masukkan kode 6 digit yang kami kirim ke email Anda.",
      formTitle: "Kode verifikasi",
      resendButton: "Kirim ulang kode",
    },
    continue: {
      title: "Lengkapi data akun",
      subtitle: "Satu langkah lagi untuk mengaktifkan sinkronisasi cloud.",
      actionText: "Sudah punya akun?",
      actionLink: "Masuk",
    },
  },
};

/**
 * Shared LingoPath appearance tokens applied globally via <ClerkProvider>
 * so <UserButton /> popovers and account modals respect Light & Midnight Dark Mode.
 */
export const LINGOPATH_CLERK_GLOBAL_APPEARANCE: ClerkAppearance = {
  variables: {
    colorPrimary: "#4f46e5",
    colorBackground: "var(--lp-surface)",
    colorForeground: "var(--lp-text-primary)",
    colorMutedForeground: "var(--lp-text-secondary)",
    colorInput: "var(--lp-surface)",
    colorInputForeground: "var(--lp-text-primary)",
    colorNeutral: "var(--lp-text-muted)",
    borderRadius: "0.75rem",
    fontFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
  },
  elements: {
    card: "bg-surface border border-border lp-shadow-md",
    popoverCard: "bg-surface border border-border lp-shadow-md",
    modalContent: "bg-surface border border-border lp-shadow-md",
    headerTitle: "font-display font-bold text-navy-900",
    headerSubtitle: "text-ink-secondary",
    socialButtonsBlockButton:
      "border border-border-strong bg-surface text-navy-900 hover:bg-surface-subtle transition-colors rounded-xl",
    socialButtonsBlockButtonText: "font-medium text-navy-900",
    dividerLine: "bg-border",
    dividerText: "text-ink-muted text-xs uppercase tracking-wide",
    formFieldLabel: "text-sm font-medium text-navy-900",
    formFieldInput:
      "rounded-xl border border-border-strong bg-surface text-navy-900 placeholder:text-ink-muted focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20",
    formButtonPrimary:
      "rounded-xl bg-navy-900 hover:bg-navy-800 dark:bg-accent-600 dark:hover:bg-accent-700 text-white font-semibold lp-shadow-xs transition-all duration-150",
    formFieldAction: "text-accent-700 hover:text-accent-600 font-medium",
    footerActionText: "text-ink-secondary",
    footerActionLink: "text-accent-700 hover:text-accent-600 font-semibold",
    identityPreviewText: "text-navy-900 font-medium",
    identityPreviewEditButton: "text-accent-700 hover:text-accent-600",
    otpCodeFieldInput:
      "rounded-xl border border-border-strong bg-surface text-navy-900 font-semibold",
    alertText: "text-xs",
    userButtonPopoverCard: "bg-surface border border-border lp-shadow-md",
    userButtonPopoverActionButton:
      "text-navy-900 hover:bg-surface-subtle rounded-lg",
    userButtonPopoverActionButtonText: "text-navy-900",
    userButtonPopoverActionButtonIcon: "text-ink-secondary",
    userButtonPopoverFooter: "bg-surface-subtle/60 border-t border-border",
    userPreviewMainIdentifier: "text-navy-900 font-semibold",
    userPreviewSecondaryIdentifier: "text-ink-secondary",
  },
};

/**
 * Embedded card appearance used inside AuthSplitShell on /sign-in and /sign-up.
 * Removes redundant outer borders/shadows so the Clerk form blends seamlessly
 * into the right panel of LingoPath's Split Editorial card.
 */
export const LINGOPATH_CLERK_EMBEDDED_APPEARANCE: ClerkAppearance = {
  ...LINGOPATH_CLERK_GLOBAL_APPEARANCE,
  elements: {
    ...LINGOPATH_CLERK_GLOBAL_APPEARANCE.elements,
    rootBox: "w-full",
    cardBox: "w-full shadow-none border-0 bg-transparent rounded-none",
    card: "w-full shadow-none border-0 bg-transparent p-0 gap-5",
    header: "items-start text-left gap-1",
    headerTitle: "font-display text-2xl font-bold text-navy-900 text-left",
    headerSubtitle: "text-sm text-ink-secondary text-left leading-relaxed",
    footer: "bg-transparent border-t border-border/70 pt-4 mt-2",
    footerAction: "justify-center",
    footerPages: "bg-transparent",
  },
};
