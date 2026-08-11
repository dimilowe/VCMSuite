export interface EmbeddedImageMetadata { format: string; width?: number; height?: number; bitDepth?: number; colorType?: string; exif: Record<string, string>; }

const jpegTags: Record<number, string> = { 0x010f: "Camera make", 0x0110: "Camera model", 0x0112: "Orientation", 0x0131: "Software", 0x0132: "Date and time", 0x829a: "Exposure time", 0x829d: "F-number", 0x8827: "ISO speed" };
const orientation: Record<number, string> = { 1: "Normal", 2: "Mirrored horizontally", 3: "Rotated 180°", 4: "Mirrored vertically", 5: "Mirrored and rotated 90°", 6: "Rotated 90° clockwise", 7: "Mirrored and rotated 270°", 8: "Rotated 90° counterclockwise" };

function ascii(view: DataView, start: number, length: number) {
  let value = "";
  for (let index = 0; index < length && start + index < view.byteLength; index += 1) {
    const byte = view.getUint8(start + index); if (!byte) break; value += String.fromCharCode(byte);
  }
  return value.trim();
}

function readExif(view: DataView, start: number, length: number) {
  const result: Record<string, string> = {};
  if (length < 14 || ascii(view, start, 6) !== "Exif") return result;
  const tiff = start + 6; const little = view.getUint16(tiff, false) === 0x4949;
  const get16 = (offset: number) => view.getUint16(offset, little); const get32 = (offset: number) => view.getUint32(offset, little);
  const visit = (directory: number) => {
    if (directory + 2 > view.byteLength) return;
    const count = Math.min(get16(directory), 256);
    for (let index = 0; index < count; index += 1) {
      const entry = directory + 2 + index * 12; if (entry + 12 > view.byteLength) break;
      const tag = get16(entry); const type = get16(entry + 2); const itemCount = get32(entry + 4); const name = jpegTags[tag];
      if (tag === 0x8769) { const nested = tiff + get32(entry + 8); if (nested < view.byteLength) visit(nested); continue; }
      if (!name) continue;
      try {
        if (type === 2) { const location = itemCount <= 4 ? entry + 8 : tiff + get32(entry + 8); result[name] = ascii(view, location, itemCount); }
        else if (type === 3 && itemCount === 1) { const value = get16(entry + 8); result[name] = tag === 0x0112 ? orientation[value] ?? String(value) : String(value); }
        else if (type === 5 && itemCount === 1) { const location = tiff + get32(entry + 8); result[name] = `${get32(location)}/${get32(location + 4)}`; }
      } catch { /* Ignore malformed optional EXIF entries. */ }
    }
  };
  try { visit(tiff + get32(tiff + 4)); } catch { return {}; }
  return result;
}

export function inspectImageBytes(buffer: ArrayBuffer): EmbeddedImageMetadata {
  const view = new DataView(buffer);
  if (view.byteLength >= 24 && view.getUint32(0, false) === 0x89504e47 && view.getUint32(4, false) === 0x0d0a1a0a) {
    const colors: Record<number, string> = { 0: "Grayscale", 2: "Truecolor", 3: "Indexed color", 4: "Grayscale with alpha", 6: "Truecolor with alpha" };
    return { format: "PNG", width: view.getUint32(16, false), height: view.getUint32(20, false), bitDepth: view.getUint8(24), colorType: colors[view.getUint8(25)] ?? `Type ${view.getUint8(25)}`, exif: {} };
  }
  if (view.byteLength >= 4 && view.getUint16(0, false) === 0xffd8) {
    const metadata: EmbeddedImageMetadata = { format: "JPEG", exif: {} }; let offset = 2;
    while (offset + 4 <= view.byteLength) {
      if (view.getUint8(offset) !== 0xff) { offset += 1; continue; }
      const marker = view.getUint8(offset + 1); if (marker === 0xd9 || marker === 0xda) break;
      const size = view.getUint16(offset + 2, false); if (size < 2 || offset + 2 + size > view.byteLength) break;
      if (marker === 0xe1) Object.assign(metadata.exif, readExif(view, offset + 4, size - 2));
      if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
        metadata.bitDepth = view.getUint8(offset + 4); metadata.height = view.getUint16(offset + 5, false); metadata.width = view.getUint16(offset + 7, false);
      }
      offset += 2 + size;
    }
    return metadata;
  }
  if (view.byteLength >= 12 && ascii(view, 0, 4) === "RIFF" && ascii(view, 8, 4) === "WEBP") return { format: "WEBP", exif: {} };
  if (view.byteLength >= 6 && ["GIF87a", "GIF89a"].includes(ascii(view, 0, 6))) return { format: "GIF", width: view.getUint16(6, true), height: view.getUint16(8, true), exif: {} };
  return { format: "Browser-supported image", exif: {} };
}

export function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"]; let value = bytes / 1024; let unit = 0;
  while (value >= 1024 && unit < units.length - 1) { value /= 1024; unit += 1; }
  return `${value.toFixed(value >= 10 ? 1 : 2)} ${units[unit]}`;
}
