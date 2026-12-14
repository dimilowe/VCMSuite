"use client"

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  returnTo?: string;
}

export function AuthModal({ isOpen, onClose, returnTo = "/dashboard" }: AuthModalProps) {
  if (!isOpen) return null;
  const query = new URLSearchParams({ redirect_url: returnTo }).toString();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Continue to VCM Suite</CardTitle>
          <CardDescription>Create a free account or sign in. No purchase is required.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button asChild className="w-full bg-orange-500 hover:bg-orange-600">
            <Link href={`/signup?${query}`} onClick={onClose}>Create Free Account</Link>
          </Button>
          <Button asChild variant="outline" className="w-full">
            <Link href={`/login?${query}`} onClick={onClose}>Sign In</Link>
          </Button>
          <Button type="button" variant="ghost" className="w-full" onClick={onClose}>
            Cancel
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
