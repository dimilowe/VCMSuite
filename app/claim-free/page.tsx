import type { Metadata } from "next";
import { ClaimFreeProduct } from "@/components/ClaimFreeProduct";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Claim Free Product | VCM Suite",
  robots: { index: false, follow: false },
};

export default async function ClaimFreePage({
  searchParams,
}: {
  searchParams: Promise<{ productId?: string }>;
}) {
  const { productId = "" } = await searchParams;
  return (
    <div className="container mx-auto px-4 py-16">
      {productId ? (
        <ClaimFreeProduct productId={productId} />
      ) : (
        <p className="text-center text-red-700">This product link is incomplete.</p>
      )}
    </div>
  );
}
