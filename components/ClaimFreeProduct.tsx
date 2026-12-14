"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export function ClaimFreeProduct({ productId }: { productId: string }) {
  const router = useRouter();
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/claim-free", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ productId }),
    })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.error || "Could not claim this product.");
        if (active) router.replace("/dashboard");
      })
      .catch((cause) => {
        if (active) setError(cause instanceof Error ? cause.message : "Could not claim this product.");
      });

    return () => {
      active = false;
    };
  }, [productId, router]);

  return (
    <div className="mx-auto max-w-xl rounded-xl border border-zinc-200 bg-white p-6 text-center shadow-sm">
      {error ? (
        <>
          <p className="mb-4 text-red-700">{error}</p>
          <a className="font-medium text-orange-600 hover:text-orange-700" href="/login">
            Sign in and try again
          </a>
        </>
      ) : (
        <p className="text-zinc-700">Adding your free product to your account…</p>
      )}
    </div>
  );
}
