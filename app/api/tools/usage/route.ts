import { createHash } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { query, withTransaction } from "@/lib/db";
import { UserSessionData, userSessionOptions } from "@/lib/user-session";
import { snapshotFromDates } from "@/lib/toolUsage/dailyLimit";

export const dynamic = "force-dynamic";

function clientIp(request: NextRequest) {
  return request.headers.get("cf-connecting-ip")?.trim()
    || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || request.headers.get("x-real-ip")?.trim()
    || "unknown";
}

function anonymousIdentity(request: NextRequest) {
  const salt = process.env.TOOL_USAGE_HASH_SALT || process.env.SESSION_SECRET || "vcm-tool-usage";
  return `ip:${createHash("sha256").update(`${salt}:${clientIp(request)}`).digest("hex")}`;
}

async function context(request: NextRequest) {
  const session = await getIronSession<UserSessionData>(await cookies(), userSessionOptions);
  const userId = session.isLoggedIn && session.userId ? Number(session.userId) : null;
  if (!userId) return { identity: anonymousIdentity(request), userId: null, unlimited: false };
  const result = await query("SELECT COALESCE(subscription_tier, 'free') AS tier, COALESCE(is_admin, false) AS is_admin FROM users WHERE id = $1", [userId]);
  const row = result.rows[0];
  return { identity: `user:${userId}`, userId, unlimited: Boolean(row?.is_admin) || (row?.tier && row.tier !== "free") };
}

async function recentDates(identity: string, runner: typeof query) {
  const result = await runner(
    "SELECT used_at FROM daily_tool_usage WHERE identity_key = $1 AND used_at > NOW() - INTERVAL '24 hours' ORDER BY used_at ASC",
    [identity],
  );
  return result.rows.map((row: { used_at: string | Date }) => new Date(row.used_at));
}

export async function GET(request: NextRequest) {
  const ctx = await context(request);
  const dates = ctx.unlimited ? [] : await recentDates(ctx.identity, query);
  return NextResponse.json(snapshotFromDates(dates, ctx.unlimited), { headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: NextRequest) {
  const ctx = await context(request);
  const body = await request.json().catch(() => ({})) as { toolSlug?: string };
  const toolSlug = String(body.toolSlug || "unknown").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 120) || "unknown";
  if (ctx.unlimited) return NextResponse.json(snapshotFromDates([], true));

  const result = await withTransaction(async (db) => {
    await db.query("SELECT pg_advisory_xact_lock(hashtext($1))", [ctx.identity]);
    const dates = await recentDates(ctx.identity, db.query);
    const current = snapshotFromDates(dates);
    if (!current.allowed) return { accepted: false, snapshot: current };
    await db.query("INSERT INTO daily_tool_usage (identity_key, user_id, tool_slug) VALUES ($1, $2, $3)", [ctx.identity, ctx.userId, toolSlug]);
    return { accepted: true, snapshot: snapshotFromDates([...dates, new Date()]) };
  });

  return NextResponse.json(result.snapshot, {
    status: result.accepted ? 200 : 429,
    headers: { "Cache-Control": "private, no-store" },
  });
}
