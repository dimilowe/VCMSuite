import dynamic from "next/dynamic";

export const generateStaticParams = undefined;

const SavedPageClient = dynamic(() => import("./SavedPageClient"), {
  ssr: false,
  loading: () => (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse" />
        <div className="h-8 bg-gray-100 rounded w-48 mx-auto mb-4 animate-pulse" />
        <div className="h-4 bg-gray-100 rounded w-64 mx-auto animate-pulse" />
      </div>
    </div>
  ),
});

export default function SavedItemsPage() {
  return <SavedPageClient />;
}
