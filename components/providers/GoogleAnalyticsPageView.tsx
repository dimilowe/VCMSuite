"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

const GA_MEASUREMENT_ID = "G-0SGBDR0QMG";

declare global {
  interface Window {
    gtag?: (
      command: string,
      eventName: string,
      params?: Record<string, string>
    ) => void;
  }
}

export function GoogleAnalyticsPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedPage = useRef<string | null>(null);
  const query = searchParams.toString();
  const pagePath = query ? `${pathname}?${query}` : pathname;

  useEffect(() => {
    if (!pagePath || lastTrackedPage.current === pagePath) return;

    let cancelled = false;
    let timeout: ReturnType<typeof setTimeout>;
    let attempts = 0;

    const sendPageView = () => {
      if (cancelled) return;
      if (!window.gtag) {
        if (attempts < 40) {
          attempts += 1;
          timeout = setTimeout(sendPageView, 100);
        }
        return;
      }

      window.gtag("event", "page_view", {
        send_to: GA_MEASUREMENT_ID,
        page_path: pagePath,
        page_location: window.location.href,
        page_title: document.title,
      });
      lastTrackedPage.current = pagePath;
    };

    sendPageView();
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [pagePath]);

  return null;
}
