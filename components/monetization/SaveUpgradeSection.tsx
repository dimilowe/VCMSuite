"use client";

import { ArrowRight, Gauge, Sparkles, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { startUnlimitedToolsCheckout } from "@/lib/pricing/startCheckout";

export default function SaveUpgradeSection() {
  const searchParams = useSearchParams();
  const isEmbedMode = searchParams?.get("embed") === "1";
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [isFree, setIsFree] = useState(false);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Unlimited Tool Access</p>
          <h2 className="mt-1 text-2xl font-bold text-gray-900">Use every VCM tool without daily limits</h2>
          <p className="mt-2 text-gray-600">Free accounts receive two tool uses every 24 hours. Subscribe to Pro to keep creating, converting, analyzing, and downloading without a daily cap.</p>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-300 bg-white p-4">
              <div className="flex items-center gap-3"><Gauge className="h-5 w-5 text-emerald-700" /><span className="font-semibold text-gray-900">Unlimited daily runs</span></div>
              <p className="mt-2 text-sm text-gray-600">Use all available tools as often as your workflow requires.</p>
            </div>
            <div className="rounded-xl border border-emerald-300 bg-white p-4">
              <div className="flex items-center gap-3"><Sparkles className="h-5 w-5 text-emerald-700" /><span className="font-semibold text-gray-900">One subscription, every tool</span></div>
              <p className="mt-2 text-sm text-gray-600">No separate passes for converters, generators, analyzers, or utilities.</p>
            </div>
          </div>

          <button onClick={subscribe} disabled={loading} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-60">
            <Zap className="h-4 w-4" />{loading ? "Opening checkout…" : "Get Unlimited Pro Access"}<ArrowRight className="h-4 w-4" />
          </button>
          {error && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{error}</p>}
        </div>
      </section>

      {showStickyBar && (
        <div className="pointer-events-none fixed bottom-24 inset-x-0 z-40">
          <div className="mx-auto max-w-4xl px-4">
            <div className="pointer-events-auto flex items-center justify-between gap-3 rounded-xl border border-emerald-300 bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
              <p className="text-sm text-gray-800"><span className="font-semibold">Want unlimited tool usage?</span> Upgrade once and remove the daily cap across all tools.</p>
              <button onClick={subscribe} disabled={loading} className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-60">
                {loading ? "Opening…" : "Get Unlimited Access"}<ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
