import type { Metadata } from "next";
import { SignUp } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Create Account | VCM Suite",
  robots: { index: false, follow: false },
};

function safeRedirect(value?: string): string {
  return value?.startsWith("/") && !value.startsWith("//") ? value : "/dashboard";
}

export default async function SignupPage({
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
        <h1 className="text-4xl font-bold mb-2">Create Account</h1>
        <p className="text-lg text-muted-foreground">
          Sign up for free. No purchase required.
        </p>
      </div>
      <SignUp
        path="/signup"
        routing="path"
        signInUrl="/login"
        forceRedirectUrl={redirectUrl}
        initialValues={params.email ? { emailAddress: params.email } : undefined}
      />
    </div>
  );
}
