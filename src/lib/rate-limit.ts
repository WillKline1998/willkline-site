import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { db } from "@/lib/db";

// Fixed-window abuse brakes stored in the database (model RateLimit).
// Why not an in-memory Map: on Vercel each function instance keeps its own
// memory, instances come and go with load, and every deploy starts empty, so an
// in-memory counter resets exactly when it matters. One upsert per check is cheap.

export const MINUTE = 60_000;
export const HOUR = 60 * MINUTE;

/** Adds one to `key`'s counter (starting a fresh window if the old one ran out) and returns the new count. */
export async function hit(key: string, windowMs: number): Promise<number> {
  const resetAt = new Date(Date.now() + windowMs);
  const rows = await db.$queryRaw<{ count: number }[]>`
    INSERT INTO "RateLimit" ("key", "count", "resetAt") VALUES (${key}, 1, ${resetAt})
    ON CONFLICT ("key") DO UPDATE SET
      "count"   = CASE WHEN "RateLimit"."resetAt" < now() THEN 1 ELSE "RateLimit"."count" + 1 END,
      "resetAt" = CASE WHEN "RateLimit"."resetAt" < now() THEN EXCLUDED."resetAt" ELSE "RateLimit"."resetAt" END
    RETURNING "count"`;
  // Housekeeping now and then, so dead windows don't pile up.
  if (Math.random() < 0.05) await db.rateLimit.deleteMany({ where: { resetAt: { lt: new Date() } } });
  return Number(rows[0]?.count ?? 1);
}

/** True when `key` has already reached `max` in its current window (doesn't count anything). */
export async function isLimited(key: string, max: number): Promise<boolean> {
  const row = await db.rateLimit.findUnique({ where: { key } });
  return !!row && row.resetAt > new Date() && row.count >= max;
}

export async function clearLimit(key: string) {
  await db.rateLimit.deleteMany({ where: { key } });
}

/**
 * A short, salted hash of the visitor's IP, for per-IP keys. Vercel sets
 * x-forwarded-for itself (a client can't spoof it there); locally it's absent.
 */
export async function visitorKey(): Promise<string> {
  const h = await headers();
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const salt = process.env.RATE_LIMIT_SALT ?? "";
  return createHash("sha256").update(`${salt}:${ip}`).digest("base64url").slice(0, 22);
}
