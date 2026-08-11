export type AacOutput = "flac" | "m4r" | "mp3" | "mp4" | "wav";

export const aacOutputProfiles: Record<AacOutput, { label: string; mime: string; args: (input: string, output: string) => string[] }> = {
  flac: { label: "FLAC", mime: "audio/flac", args: (input, output) => ["-i", input, "-vn", "-c:a", "flac", output] },
  m4r: { label: "M4R", mime: "audio/mp4", args: (input, output) => ["-i", input, "-vn", "-c:a", "aac", "-b:a", "192k", "-f", "ipod", output] },
  mp3: { label: "MP3", mime: "audio/mpeg", args: (input, output) => ["-i", input, "-vn", "-c:a", "libmp3lame", "-b:a", "192k", output] },
  mp4: { label: "MP4", mime: "video/mp4", args: (input, output) => ["-f", "lavfi", "-i", "color=c=black:s=1280x720:r=1", "-i", input, "-shortest", "-c:v", "libx264", "-tune", "stillimage", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", output] },
  wav: { label: "WAV", mime: "audio/wav", args: (input, output) => ["-i", input, "-vn", "-c:a", "pcm_s16le", output] },
};

export function aacOutputName(inputName: string, output: AacOutput): string {
  return `${inputName.replace(/\.[^.]+$/, "") || "converted-audio"}.${output}`;
}
