import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VCM Pro Unlimited Pricing | Unlimited Tool Usage",
  description:
    "Use any VCM tool twice free every 24 hours, or subscribe to VCM Pro Unlimited for unlimited usage across the complete tool library.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "VCM Pro Unlimited Pricing | VCM Suite",
    description:
      "Remove the two-use daily limit with one subscription covering every available VCM tool.",
    url: "/pricing",
    type: "website",
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
