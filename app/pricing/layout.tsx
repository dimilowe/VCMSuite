import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VCM Pro Access Pricing | VCM Suite",
  description:
    "Core local tools are free with no daily cap. VCM Pro provides access to selected paid AI, API-powered, and advanced media tools.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "VCM Pro Access Pricing | VCM Suite",
    description:
      "Subscribe for access to selected AI, third-party API, and advanced media tools. Core local tools stay free.",
    url: "/pricing",
    type: "website",
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
