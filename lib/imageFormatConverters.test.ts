import { describe, expect, it } from "vitest";
import { convertedImageName, validateImageConversion } from "./imageFormatConverters";

describe("browser image format conversion", () => {
  it("replaces the source extension", () => {
    expect(convertedImageName("holiday.photo.png", "image/webp")).toBe("holiday.photo.webp");
  });

  it("provides a fallback file name", () => {
    expect(convertedImageName("", "image/jpeg")).toBe("converted-image.jpg");
  });

  it("rejects the wrong input format", () => {
    expect(() => validateImageConversion("image/gif", ["image/png"], 100)).toThrow("Choose a PNG image");
  });

  it("rejects files over 25 MB", () => {
    expect(() => validateImageConversion("image/png", ["image/png"], 26 * 1024 * 1024)).toThrow("25 MB");
  });
});
