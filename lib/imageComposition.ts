export type CombineDirection = "horizontal" | "vertical";

export interface ImageSize { width: number; height: number }
export interface PlacedImage extends ImageSize { x: number; y: number }

export function combineLayout(images: ImageSize[], direction: CombineDirection, gap: number): { width: number; height: number; placements: PlacedImage[] } {
  if (images.length < 2) throw new Error("Choose at least two images.");
  if (!Number.isFinite(gap) || gap < 0 || gap > 500) throw new Error("Gap must be between 0 and 500 pixels.");
  const placements: PlacedImage[] = [];
  let cursor = 0;
  const width = direction === "horizontal" ? images.reduce((sum, image) => sum + image.width, 0) + gap * (images.length - 1) : Math.max(...images.map((image) => image.width));
  const height = direction === "vertical" ? images.reduce((sum, image) => sum + image.height, 0) + gap * (images.length - 1) : Math.max(...images.map((image) => image.height));
  for (const image of images) {
    const x = direction === "horizontal" ? cursor : (width - image.width) / 2;
    const y = direction === "vertical" ? cursor : (height - image.height) / 2;
    placements.push({ ...image, x, y });
    cursor += (direction === "horizontal" ? image.width : image.height) + gap;
  }
  return { width, height, placements };
}

export function overlayRectangle(base: ImageSize, overlay: ImageSize, scalePercent: number): PlacedImage {
  const scale = Math.max(5, Math.min(100, scalePercent)) / 100;
  const fitScale = Math.min(base.width / overlay.width, base.height / overlay.height, 1);
  const width = Math.max(1, Math.round(overlay.width * fitScale * scale));
  const height = Math.max(1, Math.round(overlay.height * fitScale * scale));
  return { width, height, x: Math.round((base.width - width) / 2), y: Math.round((base.height - height) / 2) };
}

export function splitTiles(width: number, height: number, columns: number, rows: number): PlacedImage[] {
  if (![width, height, columns, rows].every(Number.isFinite) || width < 1 || height < 1 || !Number.isInteger(columns) || !Number.isInteger(rows) || columns < 1 || rows < 1 || columns > 10 || rows > 10) {
    throw new Error("Grid must contain 1–10 rows and columns.");
  }
  const tiles: PlacedImage[] = [];
  for (let row = 0; row < rows; row += 1) {
    const y = Math.round(row * height / rows);
    const nextY = Math.round((row + 1) * height / rows);
    for (let column = 0; column < columns; column += 1) {
      const x = Math.round(column * width / columns);
      const nextX = Math.round((column + 1) * width / columns);
      tiles.push({ x, y, width: nextX - x, height: nextY - y });
    }
  }
  return tiles;
}
