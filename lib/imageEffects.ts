export function sharpenRgba(pixels: Uint8ClampedArray, width: number, height: number, amount = 1): Uint8ClampedArray {
  if (pixels.length !== width * height * 4) throw new Error("Pixel data does not match the supplied dimensions.");
  const strength = Math.max(0, Math.min(2, amount));
  const output = new Uint8ClampedArray(pixels);
  if (!strength || width < 3 || height < 3) return output;

  for (let y = 1; y < height - 1; y += 1) {
    for (let x = 1; x < width - 1; x += 1) {
      const center = (y * width + x) * 4;
      for (let channel = 0; channel < 3; channel += 1) {
        const neighbors = pixels[center - width * 4 + channel] + pixels[center + width * 4 + channel]
          + pixels[center - 4 + channel] + pixels[center + 4 + channel];
        output[center + channel] = pixels[center + channel] + strength * (4 * pixels[center + channel] - neighbors);
      }
      output[center + 3] = pixels[center + 3];
    }
  }
  return output;
}
