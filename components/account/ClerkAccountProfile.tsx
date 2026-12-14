"use client";

import { UserProfile } from "@clerk/nextjs";

export function ClerkAccountProfile() {
  return <UserProfile routing="hash" />;
}
