import { describe, expect, it } from "vitest";
import { aacOutputName, aacOutputProfiles } from "./aacConversionProfiles";

describe("AAC conversion profiles", () => {
  it("defines an audio codec for every output", () => {
    for (const profile of Object.values(aacOutputProfiles)) expect(profile.args("input.aac", "output.bin")).toContain("-c:a");
  });
  it("creates a real video stream for MP4", () => {
    const args = aacOutputProfiles.mp4.args("input.aac", "output.mp4");
    expect(args).toContain("libx264"); expect(args).toContain("color=c=black:s=1280x720:r=1");
  });
  it("replaces the input extension", () => expect(aacOutputName("voice.take.aac", "flac")).toBe("voice.take.flac"));
});
