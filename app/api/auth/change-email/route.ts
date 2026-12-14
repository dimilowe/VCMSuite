import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Change your email in VCM Suite Account Settings." },
    { status: 410 }
  );
}
