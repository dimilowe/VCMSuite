export type BrowserImageFormat = "image/jpeg" | "image/png" | "image/webp" | "image/svg+xml";

const EXTENSIONS: Record<BrowserImageFormat, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/svg+xml": "svg",
};

export function convertedImageName(originalName: string, outputFormat: BrowserImageFormat): string {
  const base = originalName.replace(/\.[^.]+$/, "") || "converted-image";
  return `${base}.${EXTENSIONS[outputFormat]}`;
}

export function validateImageConversion(fileType: string, acceptedTypes: BrowserImageFormat[], size: number): void {
  if (!acceptedTypes.includes(fileType as BrowserImageFormat)) {
    throw new Error(`Choose a ${acceptedTypes.map((type) => EXTENSIONS[type].toUpperCase()).join(" or ")} image.`);
  }
  if (size > 25 * 1024 * 1024) throw new Error("Image must be 25 MB or smaller.");
}
