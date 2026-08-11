export type VideoUtilityMode = "gif-to-mp4" | "mute" | "extract-audio" | "cut" | "resize" | "compress" | "compress-avi" | "compress-mkv" | "compress-mov" | "add-subtitles" | "mp4-to-gif" | "mp4-to-ogg" | "video-to-gif" | "video-to-webp";
export interface VideoUtilityOptions { start: number; duration: number; width: number; crf: number; }

export function videoUtilityArgs(mode: VideoUtilityMode, input: string, output: string, options: VideoUtilityOptions): string[] {
  if (mode === "gif-to-mp4") return ["-i", input, "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-movflags", "+faststart", output];
  if (mode === "mute") return ["-i", input, "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-movflags", "+faststart", output];
  if (mode === "extract-audio") return ["-i", input, "-vn", "-c:a", "libmp3lame", "-b:a", "192k", output];
  if (mode === "cut") return ["-ss", String(options.start), "-i", input, "-t", String(options.duration), "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", output];
  if (mode === "resize") return ["-i", input, "-vf", `scale=${options.width}:-2:flags=lanczos`, "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", output];
  if (mode === "add-subtitles") return ["-i", input, "-i", "subtitles.srt", "-map", "0:v:0", "-map", "0:a:0?", "-map", "1:0", "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-c:s", "mov_text", "-metadata:s:s:0", "language=eng", "-movflags", "+faststart", output];
  if (mode === "mp4-to-gif" || mode === "video-to-gif") return ["-i", input, "-vf", "fps=12,scale=min(960\\,iw):-2:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=256[p];[s1][p]paletteuse=dither=bayer", "-loop", "0", output];
  if (mode === "video-to-webp") return ["-i", input, "-vf", "fps=12,scale=min(960\\,iw):-2:flags=lanczos", "-c:v", "libwebp", "-lossless", "0", "-q:v", "70", "-loop", "0", "-an", output];
  if (mode === "mp4-to-ogg") return ["-i", input, "-vn", "-c:a", "libvorbis", "-q:a", "5", output];
  return ["-i", input, "-c:v", "libx264", "-preset", "veryfast", "-crf", String(options.crf), "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", output];
}

export function videoUtilityOutput(mode: VideoUtilityMode, inputName: string): string {
  const base = inputName.replace(/\.[^.]+$/, "") || "processed-video";
  const suffix = mode === "gif-to-mp4" ? "video" : mode === "extract-audio" || mode === "mp4-to-ogg" ? "audio" : mode === "cut" ? "clip" : mode === "resize" ? "resized" : mode === "mute" ? "muted" : mode === "add-subtitles" ? "subtitled" : mode === "mp4-to-gif" || mode === "video-to-gif" || mode === "video-to-webp" ? "animation" : "compressed";
  const extension = mode === "extract-audio" ? "mp3" : mode === "mp4-to-gif" || mode === "video-to-gif" ? "gif" : mode === "video-to-webp" ? "webp" : mode === "mp4-to-ogg" ? "ogg" : "mp4";
  return `${base}-${suffix}.${extension}`;
}

export function videoUtilityMime(mode: VideoUtilityMode): string { return mode === "extract-audio" ? "audio/mpeg" : mode === "mp4-to-ogg" ? "audio/ogg" : mode === "mp4-to-gif" || mode === "video-to-gif" ? "image/gif" : mode === "video-to-webp" ? "image/webp" : "video/mp4"; }
