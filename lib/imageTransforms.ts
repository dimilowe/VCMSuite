export type ImageTransformMode = "flip-horizontal" | "flip-vertical" | "grayscale" | "circle-crop" | "pixelate" | "border" | "resize" | "crop";

export interface CanvasPlan {
  width: number;
  height: number;
  sourceX: number;
  sourceY: number;
  sourceWidth: number;
  sourceHeight: number;
  scaleX: number;
  scaleY: number;
  clipCircle: boolean;
}

export function getCanvasPlan(width: number, height: number, mode: ImageTransformMode): CanvasPlan {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width < 1 || height < 1) {
    throw new Error("Image dimensions must be positive numbers.");
  }
  const size = Math.min(width, height);
  const circle = mode === "circle-crop";
  return {
    width: circle ? size : width,
    height: circle ? size : height,
    sourceX: circle ? (width - size) / 2 : 0,
    sourceY: circle ? (height - size) / 2 : 0,
    sourceWidth: circle ? size : width,
    sourceHeight: circle ? size : height,
    scaleX: mode === "flip-horizontal" ? -1 : 1,
    scaleY: mode === "flip-vertical" ? -1 : 1,
    clipCircle: circle,
  };
}

export function getCenteredCrop(width: number, height: number, retainedWidthPercent: number, retainedHeightPercent: number) {
  if (width < 1 || height < 1) throw new Error("Image dimensions must be positive numbers.");
  const widthPercent = Math.max(5, Math.min(100, retainedWidthPercent));
  const heightPercent = Math.max(5, Math.min(100, retainedHeightPercent));
  const cropWidth = Math.max(1, Math.round(width * widthPercent / 100));
  const cropHeight = Math.max(1, Math.round(height * heightPercent / 100));
  return { x: Math.round((width - cropWidth) / 2), y: Math.round((height - cropHeight) / 2), width: cropWidth, height: cropHeight };
}
