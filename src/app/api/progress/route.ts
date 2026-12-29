import { auth, currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { sharedApiRateLimiter } from "@/lib/api/rateLimit";
import { isClerkServerConfigured } from "@/lib/auth/clerkConfig";
import {
  deleteUserProgress,
  getUserProgress,
  isNeonConfigured,
  upsertUserProgress,
} from "@/lib/db/neonProgressDb";
import { validateAndNormalizeState } from "@/lib/storage/learningStorage";

const PROGRESS_SYNC_RATE_LIMIT = { limit: 60, windowMs: 60_000 };
const MAX_PAYLOAD_BYTES = 512 * 1024; // 512 KB cap per user progress snapshot

export const maxDuration = 30;

function checkCloudConfigured(): NextResponse | null {
  if (!isClerkServerConfigured() || !isNeonConfigured()) {
    return NextResponse.json(
      {
        configured: false,
        error:
          "Sinkronisasi cloud belum aktif. Hubungkan integrasi Clerk dan Neon Postgres di Vercel Environment Variables.",
      },
      { status: 503 }
    );
  }
  return null;
}

async function requireAuthenticatedUser() {
  const { userId } = await auth();
  if (!userId) {
    return {
      userId: null,
      response: NextResponse.json(
        { error: "Silakan masuk dengan email terlebih dahulu." },
        { status: 401 }
      ),
    };
  }

  const rateCheck = sharedApiRateLimiter.check(
    `progress-sync:${userId}`,
    PROGRESS_SYNC_RATE_LIMIT
  );
  if (!rateCheck.allowed) {
    return {
      userId: null,
      response: NextResponse.json(
        { error: "Terlalu banyak permintaan sinkronisasi. Coba sebentar lagi." },
        {
          status: 429,
          headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
        }
      ),
    };
  }

  return { userId, response: null };
}

export async function GET() {
  const unconfigured = checkCloudConfigured();
  if (unconfigured) return unconfigured;

  const { userId, response } = await requireAuthenticatedUser();
  if (!userId) return response!;

  try {
    const record = await getUserProgress(userId);
    if (!record) {
      return NextResponse.json({
        configured: true,
        state: null,
        updatedAt: null,
      });
    }

    return NextResponse.json({
      configured: true,
      state: record.state,
      updatedAt: record.updatedAt,
    });
  } catch (err) {
    console.error("[api/progress GET] failed:", err);
    return NextResponse.json(
      { error: "Gagal mengambil progres belajar dari cloud." },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const unconfigured = checkCloudConfigured();
  if (unconfigured) return unconfigured;

  const { userId, response } = await requireAuthenticatedUser();
  if (!userId) return response!;

  let rawBody = "";
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { error: "Payload tidak dapat dibaca." },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_PAYLOAD_BYTES) {
    return NextResponse.json(
      { error: "Ukuran data progres melebihi batas maksimum (512 KB)." },
      { status: 413 }
    );
  }

  let parsedBody: { state?: unknown };
  try {
    parsedBody = JSON.parse(rawBody) as { state?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Format JSON progres tidak valid." },
      { status: 400 }
    );
  }

  const normalized = validateAndNormalizeState(parsedBody.state);
  if (!normalized.valid) {
    return NextResponse.json(
      { error: "Skema data progres belajar tidak valid." },
      { status: 400 }
    );
  }

  try {
    let email: string | null = null;
    try {
      const user = await currentUser();
      email =
        user?.primaryEmailAddress?.emailAddress ??
        user?.emailAddresses?.[0]?.emailAddress ??
        null;
    } catch {
      email = null;
    }

    const saved = await upsertUserProgress(userId, email, normalized.state);
    return NextResponse.json({
      ok: true,
      configured: true,
      updatedAt: saved.updatedAt,
    });
  } catch (err) {
    console.error("[api/progress PUT] failed:", err);
    return NextResponse.json(
      { error: "Gagal menyimpan progres belajar ke cloud." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const unconfigured = checkCloudConfigured();
  if (unconfigured) return unconfigured;

  const { userId, response } = await requireAuthenticatedUser();
  if (!userId) return response!;

  try {
    await deleteUserProgress(userId);
    return NextResponse.json({ ok: true, configured: true });
  } catch (err) {
    console.error("[api/progress DELETE] failed:", err);
    return NextResponse.json(
      { error: "Gagal menghapus progres belajar di cloud." },
      { status: 500 }
    );
  }
}
