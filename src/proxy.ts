import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { isClerkServerConfigured } from "@/lib/auth/clerkConfig";

// Guest-First strategy: Clerk attaches auth context without forcing redirects
// on public learning pages; protected API routes (/api/progress) enforce auth().
const configuredClerkProxy = isClerkServerConfigured()
  ? clerkMiddleware()
  : null;

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  if (!configuredClerkProxy) {
    return NextResponse.next();
  }
  return configuredClerkProxy(request, event);
}

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
