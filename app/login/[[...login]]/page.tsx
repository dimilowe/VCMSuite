import type { Metadata } from "next";
import { SignIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Sign In | VCM Suite",
  robots: { index: false, follow: false },
};

function safeRedirect(value?: string): string {
  return value?.startsWith("/") && !value.startsWith("//") ? value : "/dashboard";
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; redirect_url?: string; redirect?: string; next?: string }>;
}) {
  const params = await searchParams;
  const redirectUrl = safeRedirect(params.redirect_url || params.redirect || params.next);
  const session = await auth();
  if (session.userId) redirect(redirectUrl);

  return (
    <div className="container mx-auto flex min-h-[70vh] flex-col items-center justify-center px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-2">Sign In</h1>
        <p className="text-lg text-muted-foreground">
          Access your VCM Suite account and saved work.
        </p>
      </div>
      <SignIn
        path="/login"
        routing="path"
        signUpUrl="/signup"
        forceRedirectUrl={redirectUrl}
        initialValues={params.email ? { emailAddress: params.email } : undefined}
      />
    </div>
  );
}
