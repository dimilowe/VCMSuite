"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { useEffect, useState } from "react";

export function ClerkAppProvider({
  children,
  publishableKey,
}: {
  children: React.ReactNode;
  publishableKey?: string;
}) {
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  return (
    <ClerkProvider
      publishableKey={publishableKey}
      proxyUrl={process.env.NEXT_PUBLIC_CLERK_PROXY_URL}
      dynamic
      signInUrl="/login"
      signUpUrl="/signup"
      appearance={{
        options: {
          logoPlacement: "inside",
          logoLinkUrl: origin || "/",
          logoImageUrl: origin ? `${origin}/logo.svg` : undefined,
        },
        variables: {
          colorPrimary: "#f97316",
          colorForeground: "#18181b",
          colorMutedForeground: "#71717a",
          colorBackground: "#ffffff",
          colorInput: "#ffffff",
          colorInputForeground: "#18181b",
          colorDanger: "#dc2626",
          colorNeutral: "#27272a",
          fontFamily: "Inter, sans-serif",
          borderRadius: "0.75rem",
        },
        elements: {
          cardBox: "bg-white rounded-2xl shadow-xl border border-zinc-200",
          card: "shadow-none",
          formButtonPrimary: "bg-orange-500 hover:bg-orange-600",
          footerActionLink: "text-orange-600 hover:text-orange-700",
        },
      }}
      localization={{
        signIn: {
          start: {
            title: "Welcome back",
            subtitle: "Sign in to access your VCM Suite account",
          },
        },
        signUp: {
          start: {
            title: "Create your account",
            subtitle: "Sign up for free. No purchase required.",
          },
        },
      }}
    >
      {children}
    </ClerkProvider>
  );
}
