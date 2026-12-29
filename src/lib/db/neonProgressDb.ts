import { neon } from "@neondatabase/serverless";
import type { LearningProgressState } from "../../types/learning";
import { validateAndNormalizeState } from "../storage/learningStorage.ts";

function getDatabaseUrl(): string | null {
  const url =
    process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim() || "";
  return url.length > 0 ? url : null;
}

export function isNeonConfigured(): boolean {
  return getDatabaseUrl() !== null;
}

type NeonSqlClient = ReturnType<typeof neon>;

let cachedSql: NeonSqlClient | null = null;
let ensureTablePromise: Promise<void> | null = null;

function getSql(): NeonSqlClient {
  if (!cachedSql) {
    const url = getDatabaseUrl();
    if (!url) {
      throw new Error(
        "Neon Postgres DATABASE_URL/POSTGRES_URL belum dikonfigurasi."
      );
    }
    cachedSql = neon(url);
  }
  return cachedSql;
}

async function ensureProgressTable(): Promise<void> {
  if (!ensureTablePromise) {
    ensureTablePromise = (async () => {
      const sql = getSql();
      await sql`
        CREATE TABLE IF NOT EXISTS user_learning_progress (
          user_id TEXT PRIMARY KEY,
          email TEXT,
          state JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
    })().catch((err) => {
      ensureTablePromise = null;
      throw err;
    });
  }
  return ensureTablePromise;
}

export interface StoredCloudProgress {
  state: LearningProgressState;
  updatedAt: string;
}

export async function getUserProgress(
  userId: string
): Promise<StoredCloudProgress | null> {
  await ensureProgressTable();
  const sql = getSql();

  const rows = (await sql`
    SELECT state, updated_at
    FROM user_learning_progress
    WHERE user_id = ${userId}
    LIMIT 1
  `) as { state: unknown; updated_at: string | Date }[];

  const row = rows[0];
  if (!row) return null;

  const { valid, state } = validateAndNormalizeState(row.state);
  if (!valid) return null;

  const updatedAt =
    row.updated_at instanceof Date
      ? row.updated_at.toISOString()
      : String(row.updated_at);

  return { state, updatedAt };
}

export async function upsertUserProgress(
  userId: string,
  email: string | null,
  state: LearningProgressState
): Promise<{ updatedAt: string }> {
  await ensureProgressTable();
  const sql = getSql();
  const serialized = JSON.stringify(state);

  const rows = (await sql`
    INSERT INTO user_learning_progress (user_id, email, state, updated_at)
    VALUES (${userId}, ${email}, ${serialized}::jsonb, NOW())
    ON CONFLICT (user_id)
    DO UPDATE SET
      email = COALESCE(EXCLUDED.email, user_learning_progress.email),
      state = EXCLUDED.state,
      updated_at = NOW()
    RETURNING updated_at
  `) as { updated_at: string | Date }[];

  const updatedAtRaw = rows[0]?.updated_at;
  const updatedAt =
    updatedAtRaw instanceof Date
      ? updatedAtRaw.toISOString()
      : typeof updatedAtRaw === "string"
      ? updatedAtRaw
      : new Date().toISOString();

  return { updatedAt };
}

export async function deleteUserProgress(userId: string): Promise<void> {
  await ensureProgressTable();
  const sql = getSql();

  await sql`
    DELETE FROM user_learning_progress
    WHERE user_id = ${userId}
  `;
}
