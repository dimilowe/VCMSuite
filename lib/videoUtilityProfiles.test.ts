import { describe, expect, it } from "vitest";
import { videoUtilityArgs, videoUtilityMime, videoUtilityOutput } from "./videoUtilityProfiles";
const options = { start: 5, duration: 12, width: 1280, crf: 28 };
describe("video utility profiles", () => {
  it("creates silent H.264 video", () => { const args = videoUtilityArgs("mute", "in.mov", "out.mp4", options); expect(args).toContain("-an"); expect(args).toContain("libx264"); });
  it("extracts 192 kbps MP3 audio", () => { const args = videoUtilityArgs("extract-audio", "in.mp4", "out.mp3", options); expect(args).toContain("-vn"); expect(args).toContain("192k"); });
  it("applies exact cut times", () => expect(videoUtilityArgs("cut", "in.mp4", "out.mp4", options)).toEqual(expect.arrayContaining(["-ss", "5", "-t", "12"])));
  it("uses an even proportional resize", () => expect(videoUtilityArgs("resize", "in.mp4", "out.mp4", options)).toContain("scale=1280:-2:flags=lanczos"));
  it("builds adjustable compression", () => expect(videoUtilityArgs("compress", "in.mp4", "out.mp4", options)).toEqual(expect.arrayContaining(["-crf", "28"])));
  it("adds a selectable subtitle track", () => { const args = videoUtilityArgs("add-subtitles", "in.mkv", "out.mp4", options); expect(args).toContain("subtitles.srt"); expect(args).toContain("mov_text"); });
  it("creates palette GIF, animated WebP, and Vorbis OGG outputs", () => { expect(videoUtilityArgs("video-to-gif", "in.mov", "out.gif", options).join(" ")).toContain("palettegen"); expect(videoUtilityArgs("video-to-webp", "in.mp4", "out.webp", options)).toContain("libwebp"); expect(videoUtilityArgs("mp4-to-ogg", "in.mp4", "out.ogg", options)).toContain("libvorbis"); expect(videoUtilityMime("video-to-webp")).toBe("image/webp"); });
  it("names media outputs", () => { expect(videoUtilityOutput("gif-to-mp4", "loop.gif")).toBe("loop-video.mp4"); expect(videoUtilityOutput("extract-audio", "clip.mov")).toBe("clip-audio.mp3"); });
});
