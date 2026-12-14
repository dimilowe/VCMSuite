import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Sign out through Clerk in the application." },
    { status: 410 }
  );
}
