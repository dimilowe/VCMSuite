"use client";

import { ArrowRight, Infinity, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { startUnlimitedToolsCheckout } from "@/lib/pricing/startCheckout";

const DISMISS_KEY = "unlimited-usage-bar-dismissed-v1";

export default function MonetizationBar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isHidden, setIsHidden] = useState(true);
  const [loading, setLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState(false);

  useEffect(() => {
    let canceled = false;
    async function initialize() {
      if (sessionStorage.getItem(DISMISS_KEY)) return;
      try {
        const response = await fetch("/api/user/entitlements", { cache: "no-store" });
        const data = response.ok ? await response.json() : null;
        if (!canceled && (!data?.userTier || data.userTier === "free")) setIsHidden(false);
      } catch {
        if (!canceled) setIsHidden(false);
      }
    }
    void initialize();
    return () => { canceled = true; };
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem(DISMISS_KEY, "true");
    setTimeout(() => setIsHidden(true), 300);
  };

  async function subscribe() {
    setLoading(true);
    setCheckoutError(false);
    try {
      window.location.href = await startUnlimitedToolsCheckout();
    } catch {
      setCheckoutError(true);
      setLoading(false);
    }
  }

  if (isHidden) return null;

  return (
    <div className={`fixed inset-x-0 bottom-0 z-50 transition-all duration-300 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}>
      <div className="border-t border-emerald-700 bg-gradient-to-r from-gray-950 via-emerald-950 to-gray-950 shadow-2xl">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-2">
              <Infinity className="hidden h-5 w-5 flex-shrink-0 text-emerald-400 sm:block" />
              <span className="truncate text-sm text-gray-200">
                <span className="font-semibold text-white">Remove the daily limit.</span>
                <span className="hidden sm:inline"> Subscribe to Pro for unlimited usage across every VCM tool.</span>
              </span>
            </div>

            <div className="flex flex-shrink-0 items-center gap-2">
              {checkoutError && <span className="hidden text-xs text-red-300 md:inline">Checkout unavailable—try again.</span>}
              <button onClick={subscribe} disabled={loading} className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-500 px-4 py-2 text-xs font-bold text-gray-950 transition-colors hover:bg-emerald-400 disabled:opacity-60">
                <Zap className="h-3.5 w-3.5" />
                <span>{loading ? "Opening checkout…" : "Get Unlimited Access"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button onClick={handleDismiss} className="p-1.5 text-gray-400 transition-colors hover:text-white" aria-label="Dismiss unlimited usage offer">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
