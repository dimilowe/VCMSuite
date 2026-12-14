"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function ClaimPendingPurchases() {
  const router = useRouter();

  useEffect(() => {
    let active = true;
    fetch("/api/auth/claim-purchases", {
      method: "POST",
      credentials: "include",
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not claim purchase");
        return response.json();
      })
      .then((data: { downloadUrls?: string[] }) => {
        if (!active) return;
        (data.downloadUrls || []).forEach((url, index) => {
          window.setTimeout(() => {
            const link = document.createElement("a");
            link.href = url;
            link.download = "";
            link.click();
          }, index * 500);
        });
        router.replace("/dashboard");
      })
      .catch((error) => {
        console.error("Could not claim pending purchases:", error);
      });

    return () => {
      active = false;
    };
  }, [router]);

  return (
    <p className="mb-6 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
      Checking for purchases linked to your account…
    </p>
  );
}
