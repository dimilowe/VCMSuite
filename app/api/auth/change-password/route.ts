import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Change your password through Clerk in VCM Suite Account Settings." },
    { status: 410 }
  );
}
