import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Use the password recovery link on the Clerk sign-in page." },
    { status: 410 }
  );
}
