"use client";

import { ArrowRight, Gauge, Sparkles, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { startUnlimitedToolsCheckout } from "@/lib/pricing/startCheckout";

export default function SaveUpgradeSection() {
  const searchParams = useSearchParams();
  const isEmbedMode = searchParams?.get("embed") === "1";
  const [isFree, setIsFree] = useState(false);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let canceled = false;
    async function resolveTier() {
      try {
        const response = await fetch("/api/user/entitlements", { cache: "no-store" });
        const data = response.ok ? await response.json() : null;
        if (!canceled) setIsFree(!data?.userTier || data.userTier === "free");
      } catch {
        if (!canceled) setIsFree(true);
      } finally {
        if (!canceled) setReady(true);
      }
    }
    void resolveTier();
    return () => { canceled = true; };
  }, []);

  async function subscribe() {
    setLoading(true);
    setError("");
    try {
      const url = await startUnlimitedToolsCheckout();
      window.location.href = url;
    } catch {
      setError("Checkout could not be started. Please try again.");
      setLoading(false);
    }
  }

  if (!ready || !isFree || isEmbedMode) return null;

  return (
    <>
      <section className="mx-auto mt-4 mb-8 max-w-4xl px-4">
        <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">VCM Pro Access</p>
          <h2 className="mt-1 text-2xl font-bold text-gray-900">Unlock paid AI and advanced media tools</h2>
          <p className="mt-2 text-gray-600">Local and browser-based tools stay free with no daily cap. Pro provides access to selected tools that use paid AI, third-party APIs, or intensive media processing.</p>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-300 bg-white p-4">
              <div className="flex items-center gap-3"><Gauge className="h-5 w-5 text-emerald-700" /><span className="font-semibold text-gray-900">AI and API tools</span></div>
              <p className="mt-2 text-sm text-gray-600">Access tools that rely on paid providers or third-party API quotas.</p>
            </div>
            <div className="rounded-xl border border-emerald-300 bg-white p-4">
              <div className="flex items-center gap-3"><Sparkles className="h-5 w-5 text-emerald-700" /><span className="font-semibold text-gray-900">Advanced media processing</span></div>
              <p className="mt-2 text-sm text-gray-600">Use selected workflows that require higher compute or storage.</p>
            </div>
          </div>

          <button onClick={subscribe} disabled={loading} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-60">
            <Zap className="h-4 w-4" />{loading ? "Opening checkout…" : "Get Pro Access"}<ArrowRight className="h-4 w-4" />
          </button>
          {error && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{error}</p>}
        </div>
      </section>
    </>
  );
}
