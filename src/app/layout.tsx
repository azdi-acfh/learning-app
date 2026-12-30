import type { Metadata, Viewport } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ClerkCloudSyncProvider } from "@/components/auth/ClerkCloudSyncProvider";
import { AppShell } from "@/components/layout/AppShell";
import { isClerkPublishableKeyConfigured } from "@/lib/auth/clerkConfig";
import {
  LINGOPATH_CLERK_GLOBAL_APPEARANCE,
  LINGOPATH_CLERK_LOCALIZATION,
} from "@/lib/auth/clerkTheme";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "LingoPath — Personal English Learning",
    template: "%s | LingoPath",
  },
  description:
    "Pendamping belajar bahasa Inggris personal berbasis kurikulum terstruktur Pre-A1 hingga C2 lengkap dengan Studio Harian dan Simulasi TOEFL ITP & iBT.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "LingoPath",
  },
  openGraph: {
    title: "LingoPath — Personal English Learning",
    description:
      "Belajar bahasa Inggris bertahap dari Pre-A1 hingga C2 dengan Speaking, Writing, Listening, Reading, dan TOEFL Prep Center.",
    locale: "id_ID",
    type: "website",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("lingopath_theme_v1");if(t==="dark"){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark";}else{document.documentElement.style.colorScheme="light";}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const clerkEnabled = isClerkPublishableKeyConfigured();

  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakartaSans.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased">
        {clerkEnabled ? (
          <ClerkProvider
            signInUrl="/sign-in"
            signUpUrl="/sign-up"
            afterSignOutUrl="/dashboard"
            localization={LINGOPATH_CLERK_LOCALIZATION}
            appearance={LINGOPATH_CLERK_GLOBAL_APPEARANCE}
          >
            <ClerkCloudSyncProvider>
              <AppShell>{children}</AppShell>
            </ClerkCloudSyncProvider>
          </ClerkProvider>
        ) : (
          <AppShell>{children}</AppShell>
        )}
      </body>
    </html>
  );
}
