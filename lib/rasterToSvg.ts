export function buildRasterSvg(dataUrl: string, width: number, height: number): string {
  if (!dataUrl.startsWith("data:image/")) throw new Error("A valid image data URL is required.");
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1) throw new Error("Valid image dimensions are required.");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">\n  <image width="${width}" height="${height}" href="${dataUrl}" xlink:href="${dataUrl}"/>\n</svg>\n`;
}

export function rasterSvgFilename(name: string): string {
  const stem = name.replace(/\.[^.]+$/, "").trim() || "image";
  return `${stem}.svg`;
}
