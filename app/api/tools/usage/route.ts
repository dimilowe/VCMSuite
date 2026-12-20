import { NextResponse } from "next/server";
import { snapshotFromDates } from "@/lib/toolUsage/dailyLimit";

export const dynamic = "force-dynamic";

const unlimitedSnapshot = () => snapshotFromDates([], true);

export async function GET() {
  return NextResponse.json(unlimitedSnapshot(), {
    headers: { "Cache-Control": "private, no-store" },
  });
}

export async function POST() {
  return NextResponse.json(unlimitedSnapshot(), {
    headers: { "Cache-Control": "private, no-store" },
  });
}
