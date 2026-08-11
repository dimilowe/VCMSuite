import { NextRequest, NextResponse } from "next/server";
import { convertImageBuffer, type ServerImageOutput } from "@/lib/serverImageConversion";

export const runtime = "nodejs";
const outputFormats = new Set(["avif", "jpeg", "png", "gif", "tiff"]);
const mime: Record<string, string> = { avif: "image/avif", jpeg: "image/jpeg", png: "image/png", gif: "image/gif", tiff: "image/tiff" };

export async function POST(request: NextRequest) {
  try {
    const form = await request.formData(); const file = form.get("file"); const requested = String(form.get("output") ?? ""); const quality = Math.max(40, Math.min(100, Number(form.get("quality") ?? 85)));
    if (!(file instanceof File)) return NextResponse.json({ error: "Choose an image file." }, { status: 400 });
    if (file.size > 25 * 1024 * 1024) return NextResponse.json({ error: "Image must be 25 MB or smaller." }, { status: 413 });
    if (!outputFormats.has(requested)) return NextResponse.json({ error: "Unsupported output format." }, { status: 400 });
    const bytes = Buffer.from(await file.arrayBuffer()); const converted = await convertImageBuffer(bytes, requested as ServerImageOutput, quality);
    return new NextResponse(new Uint8Array(converted), { headers: { "Content-Type": mime[requested], "Content-Disposition": `attachment; filename="converted-image.${requested === "jpeg" ? "jpg" : requested}"`, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
  } catch (reason) {
    const message = reason instanceof Error && /pixel limit/i.test(reason.message) ? "Image exceeds the 40-megapixel processing limit." : "The image could not be converted.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
