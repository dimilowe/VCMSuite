"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Loader2, CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";
import {
  GLOBAL_SUBSCRIPTION_DAILY_APPROX,
  GLOBAL_SUBSCRIPTION_MONTHLY_PRICE,
  GLOBAL_SUBSCRIPTION_PRICE_LABEL,
} from "@/lib/pricing/globalPlan";

type Plan = {
  id: "global";
  name: string;
  price: string;
  description: string;
  features: string[];
  badge?: string;
  gradient: string;
};

const GLOBAL_PLAN: Plan = {
  id: "global",
  name: "VCM Pro Access",
  price: GLOBAL_SUBSCRIPTION_PRICE_LABEL,
  badge: "Single plan",
  description: "Access selected AI, third-party API, and advanced media tools with one subscription.",
  gradient: "from-emerald-500 to-teal-600",
  features: [
    "Access to subscription-gated AI and API-powered tools",
    "Access to selected compute-intensive media tools",
    "Free local and browser-based tools have no daily cap",
    "Use Image, PDF, and Audio Workstations",
    "Download outputs from available tools",
    "One plan for eligible VCM tools",
    "Cancel anytime",
  ],
};

const VALUE_STACK = [
  {
    title: "Unlock paid AI tools",
    detail:
      "Use tools that rely on billed AI providers and other third-party APIs.",
  },
  {
    title: "Access advanced media tools",
    detail:
      "Use selected workflows that require higher compute or storage.",
  },
  {
    title: "Keep everyday tools open",
    detail:
      "Local and browser-based tools remain available without a daily usage cap.",
  },
];

const COMPARISON_ROWS = [
  { label: "Local and browser-based tools", free: "Free, no daily cap", pro: "Included" },
  { label: "Paid AI and API-powered tools", free: "Subscription required", pro: "Included" },
  { label: "Advanced media processing", free: "Subscription required", pro: "Included" },
  { label: "Downloads", free: "Available on free tools", pro: "Available on eligible tools" },
  { label: "Account requirement", free: "Only for account features", pro: "For subscription features" },
  { label: "Monthly price", free: "$0", pro: `$${GLOBAL_SUBSCRIPTION_MONTHLY_PRICE}` },
];

const FAQS = [
  {
    q: "Do I need this to use the tools?",
    a: "No. Local and browser-based tools remain free with no daily use cap. Some paid AI, API-powered, and intensive media tools require a subscription.",
  },
  {
    q: "What happens if I cancel?",
    a: "Your free tools remain available. Subscription-gated AI, API, and media tools require an active plan.",
  },
  {
    q: "What does Pro access cover?",
    a: "It unlocks tools assigned to eligible VCM clouds and tiers. Each gated tool shows its access requirement before use.",
  },
];

const PROOF_STATS = [
  { label: "Tools available today", value: "310+" },
  { label: "Free local tools", value: "No daily cap" },
  { label: "Cost per day", value: GLOBAL_SUBSCRIPTION_DAILY_APPROX },
];

function PricingPageContent() {
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [checkoutEmail, setCheckoutEmail] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [sessionChecking, setSessionChecking] = useState(false);
  const [copiedSessionId, setCopiedSessionId] = useState(false);

  useEffect(() => {
    const checkoutSessionId = searchParams.get("session_id");
    setSessionId(checkoutSessionId);

    if (searchParams.get("success") === "1") {
      setMessage({
        type: "success",
        text: "Subscription successful. Finish account setup to activate your Pro access.",
      });
    } else if (searchParams.get("canceled") === "1") {
      setMessage({ type: "error", text: "Checkout was canceled. You can try again anytime." });
    }

    if (searchParams.get("success") === "1" && checkoutSessionId) {
      setSessionChecking(true);
      fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: checkoutSessionId }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data?.email) {
            setCheckoutEmail(data.email);
          }
        })
        .catch(() => {
          setCheckoutEmail(null);
        })
        .finally(() => {
          setSessionChecking(false);
        });
    }
  }, [searchParams]);

  const handleSubscribe = async () => {
    setIsLoading(true);
    setMessage(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "global" }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create checkout session");
      }

      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      const errorMessage = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setMessage({ type: "error", text: errorMessage });
      setIsLoading(false);
    }
  };

  const handleCopySessionId = async () => {
    if (!sessionId) return;
    try {
      await navigator.clipboard.writeText(sessionId);
      setCopiedSessionId(true);
      setTimeout(() => setCopiedSessionId(false), 1500);
    } catch (error) {
      console.error("Failed to copy session id:", error);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="max-w-4xl mx-auto px-4 py-12 pb-32">
        {message && (
          <div
            className={`mb-8 p-4 rounded-xl flex items-center gap-3 ${
              message.type === "success"
                ? "bg-green-50 border border-green-200 text-green-800"
                : "bg-red-50 border border-red-200 text-red-800"
            }`}
          >
            {message.type === "success" ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600" />
            )}
            <span className="font-medium">{message.text}</span>
          </div>
        )}

        {searchParams.get("success") === "1" && (
          <div className="mb-8 p-4 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-900">
            <p className="font-semibold">Activate your subscription</p>
            <p className="text-sm mt-1">
              {sessionChecking
                ? "Confirming checkout details..."
                : checkoutEmail
                ? `Use this exact email to sign in or create your account: ${checkoutEmail}`
                : "Use the same email you entered in Stripe checkout when signing in or creating your account."}
            </p>
            {sessionId && (
              <div className="mt-3 space-y-3">
                <div className="flex items-start gap-2">
                  <p className="flex-1 text-xs font-mono break-all bg-white/60 border border-emerald-200 rounded-md px-2 py-1">
                    Checkout Session ID: {sessionId}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopySessionId}
                    className="inline-flex items-center rounded-md border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors"
                  >
                    {copiedSessionId ? "Copied" : "Copy"}
                  </button>
                </div>
                <Link
                  href={`/dashboard?session_id=${encodeURIComponent(sessionId)}`}
                  className="inline-flex items-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                >
                  Continue to Account Setup
                </Link>
              </div>
            )}
          </div>
        )}

        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900">Simple pricing. Clear value.</h1>
          <p className="mt-4 text-xl text-zinc-600 max-w-2xl mx-auto">
            Core local tools are free with no daily cap. Subscribe for access to selected AI, API-powered, and advanced media tools.
          </p>
        </div>

        <section>
          <h2 className="text-2xl font-bold text-zinc-900 mb-6">Global subscription</h2>
          <div className="rounded-2xl p-6 bg-white border border-zinc-200 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-semibold text-zinc-900">{GLOBAL_PLAN.name}</div>
                <div className="text-4xl font-bold mt-2 text-zinc-900">{GLOBAL_PLAN.price}</div>
              </div>
              {GLOBAL_PLAN.badge && (
                <span className={`text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${GLOBAL_PLAN.gradient} text-white`}>
                  {GLOBAL_PLAN.badge}
                </span>
              )}
            </div>

            <p className="mt-3 text-sm text-zinc-600">{GLOBAL_PLAN.description}</p>

            <ul className="mt-5 space-y-2 text-sm text-zinc-700">
              {GLOBAL_PLAN.features.map((feature) => (
                <li key={feature} className="flex gap-2 items-center">
                  <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${GLOBAL_PLAN.gradient}`} />
          </div>
        </section>

        <section className="mt-10">
          <h3 className="text-2xl font-bold text-zinc-900 mb-4">Quick proof</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {PROOF_STATS.map((item) => (
              <div key={item.label} className="rounded-xl bg-white border border-zinc-200 p-5">
                <p className="text-3xl font-bold text-zinc-900">{item.value}</p>
                <p className="text-sm text-zinc-600 mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h3 className="text-2xl font-bold text-zinc-900 mb-4">Why people upgrade</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {VALUE_STACK.map((item) => (
              <div key={item.title} className="rounded-xl bg-white border border-zinc-200 p-4">
                <p className="font-semibold text-zinc-900">{item.title}</p>
                <p className="text-sm text-zinc-600 mt-2">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h3 className="text-2xl font-bold text-zinc-900 mb-4">Free tools vs Pro access</h3>
          <div className="rounded-2xl bg-white border border-zinc-200 overflow-hidden">
            <div className="grid grid-cols-3 bg-zinc-100 text-sm font-semibold text-zinc-700">
              <div className="px-4 py-3">Feature</div>
              <div className="px-4 py-3 text-center">Free</div>
              <div className="px-4 py-3 text-center">VCM Pro Access</div>
            </div>
            {COMPARISON_ROWS.map((row) => (
              <div key={row.label} className="grid grid-cols-3 border-t border-zinc-100 text-sm">
                <div className="px-4 py-3 text-zinc-700">{row.label}</div>
                <div className="px-4 py-3 text-center text-zinc-600">{row.free}</div>
                <div className="px-4 py-3 text-center font-semibold text-emerald-700">{row.pro}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h3 className="text-2xl font-bold text-zinc-900 mb-4">Who this is for</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rounded-xl bg-white border border-zinc-200 p-4">
              <p className="font-semibold text-zinc-900">Weekly creators</p>
              <p className="text-sm text-zinc-600 mt-2">You rely on subscription-gated AI and other provider-backed tools.</p>
            </div>
            <div className="rounded-xl bg-white border border-zinc-200 p-4">
              <p className="font-semibold text-zinc-900">Freelancers & agencies</p>
              <p className="text-sm text-zinc-600 mt-2">You need advanced media workflows for client projects.</p>
            </div>
            <div className="rounded-xl bg-white border border-zinc-200 p-4">
              <p className="font-semibold text-zinc-900">System builders</p>
              <p className="text-sm text-zinc-600 mt-2">You want one subscription for eligible tools across VCM clouds.</p>
            </div>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <h3 className="text-2xl font-bold text-zinc-900">Need AI or advanced media tools?</h3>
          <p className="mt-2 text-zinc-700">
            Every VCM Suite tool is free to use. Pro plans cover additional subscription benefits outside the tool library.
          </p>
          <button
            onClick={handleSubscribe}
            disabled={isLoading}
            className={`mt-4 px-5 py-2.5 rounded-lg font-semibold transition ${
              !isLoading
                ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:opacity-90"
                : "bg-zinc-200 text-zinc-400 cursor-not-allowed"
            }`}
          >
            {isLoading ? "Redirecting..." : "Get Pro Access"}
          </button>
        </section>

        <section className="mt-10 pb-8">
          <h3 className="text-2xl font-bold text-zinc-900 mb-4">Questions before subscribing?</h3>
          <div className="space-y-3">
            {FAQS.map((item) => (
              <div key={item.q} className="rounded-xl bg-white border border-zinc-200 p-4">
                <p className="font-semibold text-zinc-900">{item.q}</p>
                <p className="text-sm text-zinc-600 mt-1">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 pb-8 rounded-2xl bg-zinc-900 text-white p-6">
          <h3 className="text-2xl font-bold">Start with one plan. Cancel anytime.</h3>
          <p className="text-zinc-300 mt-2">
            Core local tools remain free. Subscribe for access to eligible AI and advanced media tools.
          </p>
          <button
            onClick={handleSubscribe}
            disabled={isLoading}
            className={`mt-4 px-5 py-2.5 rounded-lg font-semibold transition ${
              !isLoading
                ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:opacity-90"
                : "bg-zinc-700 text-zinc-400 cursor-not-allowed"
            }`}
          >
            {isLoading ? "Redirecting..." : "Subscribe to VCM Pro"}
          </button>
        </section>
      </div>

      <div className="fixed bottom-0 inset-x-0 border-t border-zinc-200 bg-white/95 backdrop-blur-sm shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-sm text-zinc-700">
            <span className="font-medium">Selected:</span>{" "}
            <span className="text-emerald-700 font-semibold">{GLOBAL_PLAN.name}</span>
          </div>

          <button
            onClick={handleSubscribe}
            disabled={isLoading}
            className={`px-6 py-3 rounded-xl font-semibold transition flex items-center gap-2 ${
              !isLoading
                ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:opacity-90 shadow-md"
                : "bg-zinc-200 text-zinc-400 cursor-not-allowed"
            }`}
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            {isLoading ? "Redirecting..." : "Get Pro Access"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PricingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
        </div>
      }
    >
      <PricingPageContent />
    </Suspense>
  );
}
