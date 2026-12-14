import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Sign-in is handled by Clerk. Continue at /login." },
    { status: 410 }
  );
}
