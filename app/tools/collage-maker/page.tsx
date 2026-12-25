import type { Metadata } from "next";
import CollageMakerWorkspace from "@/components/tools/CollageMakerWorkspace";
import DedicatedToolSeo from "@/components/tools/DedicatedToolSeo";

export const metadata: Metadata = {
  title: "Photo Collage Maker Online Free | VCM Suite",
  description:
    "Arrange up to nine photos in an automatic square collage. Adjust spacing and background color, then download a private 1200px PNG.",
  alternates: { canonical: "/tools/collage-maker" },
};

const faqs = [
  {
    question: "How many images can I add?",
    answer:
      "Add one to nine image files. Each file can be up to 25 MB, and your browser must be able to decode its format.",
  },
  {
    question: "How does the automatic collage layout work?",
    answer:
      "The tool chooses a near-square grid based on the number of photos and places each image in its own cell. You can change the gap and background color, but you cannot manually move tiles or choose a different grid.",
  },
  {
    question: "Will the tool crop or stretch my photos?",
    answer:
      "It center-crops each image to fill its cell while preserving the image's proportions. It does not stretch photos, but it may trim details near the edges. Review the preview before downloading.",
  },
  {
    question: "Can I make the collage background transparent?",
    answer:
      "No. The collage uses a solid background color, which starts as white. Choose another color with the background picker if you want a colored border or backdrop.",
  },
  {
    question: "Are my photos uploaded or saved?",
    answer:
      "No. The browser decodes the selected files and draws the collage locally. The original files stay unchanged on your device.",
  },
  {
    question: "What size and format does the collage download?",
    answer:
      "The tool exports a square 1200 by 1200 pixel PNG named photo-collage.png.",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <p className="font-semibold text-orange-600">Automatic photo grid</p>
          <h1 className="mt-2 text-4xl font-bold text-gray-900 md:text-5xl">
            Photo Collage Maker
          </h1>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Combine one to nine pictures into a square photo collage. The tool
            automatically arranges a balanced grid, while adjustable spacing
            and a custom background color let you give the finished image a
            cleaner look.
          </p>
          <div className="mt-8">
            <CollageMakerWorkspace />
          </div>
        </div>
      </section>

      <DedicatedToolSeo
        name="photo collage maker"
        summary="Create a square collage without installing an editor or sending your photos to a server. The tool calculates a near-square grid, fills a 1200 by 1200 canvas, and fits each photo into its own cell with a centered crop. It preserves each source image's proportions instead of stretching it, so a portrait or panoramic photo may lose some detail near its edges. Preview the result and adjust the spacing or background before downloading."
        steps={[
          "Choose one to nine image files, up to 25 MB each.",
          "Adjust the gap from 0 to 60 pixels and choose a solid background color.",
          "Review the automatic center crops, then download the 1200 by 1200 PNG.",
        ]}
        details={[
          "The gap setting controls both the space between photo cells and the outside margin. Set it to zero for an edge-to-edge grid, or increase it to separate the photos with more visible background.",
          "The grid is automatic: the tool chooses rows and columns to keep the square layout compact. It does not include templates, captions, stickers, manual tile movement, or a separate crop-position control.",
          "Photo processing happens in your browser. Your selected files are not uploaded, and the original images are left unchanged. The finished collage downloads as a separate PNG.",
          "For a balanced result, use photos with the main subject near the center of each frame. Square photos usually need less cropping; wide and tall images can lose content along their edges when they fill a grid cell.",
        ]}
        faqs={faqs}
        related={[
          { href: "/tools/combine-images", label: "Combine Images" },
          { href: "/tools/add-image-overlay", label: "Add Image Overlay" },
          { href: "/tools/split-image", label: "Split Image" },
        ]}
      />
    </main>
  );
}
