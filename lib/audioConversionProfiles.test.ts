import { describe, expect, it } from "vitest";
import { audioConversionProfiles, convertedAudioName } from "./audioConversionProfiles";

describe("audio conversion profiles", () => {
  it("defines codecs and output filenames for all profiles", () => {
    for (const profile of Object.values(audioConversionProfiles)) {
      const args = profile.args(`input.${profile.inputExtension}`, `output.${profile.outputExtension}`);
      expect(args.includes("-c:a") || args.includes("-vf") || args.includes("-c:v")).toBe(true); expect(args.at(-1)).toBe(`output.${profile.outputExtension}`);
    }
  });
  it("creates a real H.264 video for M4A to MP4", () => expect(audioConversionProfiles["m4a-mp4"].args("in.m4a", "out.mp4")).toContain("libx264"));
  it("transcodes MOV and WebM video to browser-compatible H.264", () => {
    expect(audioConversionProfiles["mov-mp4"].args("in.mov", "out.mp4")).toContain("yuv420p");
    expect(audioConversionProfiles["webm-mp4"].args("in.webm", "out.mp4")).toContain("+faststart");
  });
  it("uses container-appropriate codecs for MP4 video targets", () => {
    expect(audioConversionProfiles["mp4-avi"].args("in.mp4", "out.avi")).toContain("mpeg4");
    expect(audioConversionProfiles["mp4-mov"].args("in.mp4", "out.mov")).toContain("mov");
    expect(audioConversionProfiles["mp4-webm"].args("in.mp4", "out.webm")).toContain("libvpx-vp9");
  });
  it("defines animated GIF and modern AVI transcode targets", () => {
    expect(audioConversionProfiles["avi-gif"].args("in.avi", "out.gif").join(" ")).toContain("palettegen");
    expect(audioConversionProfiles["avi-mkv"].args("in.avi", "out.mkv")).toContain("libx264");
    expect(audioConversionProfiles["avi-mp4"].args("in.avi", "out.mp4")).toContain("+faststart");
  });
  it("selects the primary MKV video and optional audio streams", () => {
    const args = audioConversionProfiles["mkv-mp4"].args("in.mkv", "out.mp4");
    expect(args).toContain("0:v:0"); expect(args).toContain("0:a:0?"); expect(args).toContain("libx264");
    expect(audioConversionProfiles["mkv-gif"].args("in.mkv", "out.gif").join(" ")).toContain("paletteuse");
  });
  it("preserves animation as silent video for GIF inputs", () => {
    expect(audioConversionProfiles["gif-mov"].args("in.gif", "out.mov")).toContain("yuv420p");
    const webm = audioConversionProfiles["gif-webm"].args("in.gif", "out.webm"); expect(webm).toContain("libvpx-vp9"); expect(webm).toContain("-an");
  });
  it("preserves GIF animation in an endlessly looping APNG",()=>{const args=audioConversionProfiles["gif-apng"].args("in.gif","out.apng");expect(args).toContain("apng");expect(args).toContain("-plays");expect(args).toContain("0")});
  it("replaces compound source extensions", () => expect(convertedAudioName("mix.final.ogg", "wav")).toBe("mix.final.wav"));
});
