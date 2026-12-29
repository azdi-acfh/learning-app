/**
 * Helpers to detect whether Clerk environment variables are configured.
 * Allows Guest-First mode, local builds, and CI checks to run cleanly
 * before Clerk Marketplace provisioning is completed.
 */
export function isClerkPublishableKeyConfigured(): boolean {
  const key = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.trim() ?? "";
  return key.startsWith("pk_test_") || key.startsWith("pk_live_");
}

export function isClerkServerConfigured(): boolean {
  const secretKey = process.env.CLERK_SECRET_KEY?.trim() ?? "";
  return isClerkPublishableKeyConfigured() && secretKey.length > 0;
}
