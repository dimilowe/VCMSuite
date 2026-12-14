import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Account creation is handled by Clerk. Continue at /signup." },
    { status: 410 }
  );
}
