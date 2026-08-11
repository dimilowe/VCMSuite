export type AudioConversionId = "m4a-mp3" | "m4a-mp4" | "m4a-wav" | "ogg-mp3" | "ogg-wav" | "mov-mp3" | "mov-mp4" | "mov-wav" | "webm-mp3" | "webm-mp4" | "mp4-avi" | "mp4-mov" | "mp4-mp3" | "mp4-wav" | "mp4-webm" | "avi-gif" | "avi-mkv" | "avi-mov" | "avi-mp3" | "avi-mp4" | "mkv-avi" | "mkv-gif" | "mkv-mov" | "mkv-mp3" | "mkv-mp4" | "mov-avi" | "mov-gif" | "webm-mov" | "gif-mov" | "gif-webm" | "gif-apng";

export interface AudioConversionProfile {
  inputLabel: "M4A" | "OGG" | "MOV" | "WebM" | "MP4" | "AVI" | "MKV" | "GIF";
  inputExtension: "m4a" | "ogg" | "mov" | "webm" | "mp4" | "avi" | "mkv" | "gif";
  accept: string;
  outputLabel: "APNG" | "AVI" | "GIF" | "MKV" | "MOV" | "MP3" | "MP4" | "WAV" | "WebM";
  outputExtension: "apng" | "avi" | "gif" | "mkv" | "mov" | "mp3" | "mp4" | "wav" | "webm";
  outputMime: string;
  args: (input: string, output: string) => string[];
}

const mp3Args = (input: string, output: string) => ["-i", input, "-vn", "-c:a", "libmp3lame", "-b:a", "192k", output];
const wavArgs = (input: string, output: string) => ["-i", input, "-vn", "-c:a", "pcm_s16le", output];

export const audioConversionProfiles: Record<AudioConversionId, AudioConversionProfile> = {
  "m4a-mp3": { inputLabel: "M4A", inputExtension: "m4a", accept: ".m4a,audio/mp4,audio/x-m4a", outputLabel: "MP3", outputExtension: "mp3", outputMime: "audio/mpeg", args: mp3Args },
  "m4a-mp4": { inputLabel: "M4A", inputExtension: "m4a", accept: ".m4a,audio/mp4,audio/x-m4a", outputLabel: "MP4", outputExtension: "mp4", outputMime: "video/mp4", args: (input, output) => ["-f", "lavfi", "-i", "color=c=black:s=1280x720:r=1", "-i", input, "-shortest", "-c:v", "libx264", "-tune", "stillimage", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", output] },
  "m4a-wav": { inputLabel: "M4A", inputExtension: "m4a", accept: ".m4a,audio/mp4,audio/x-m4a", outputLabel: "WAV", outputExtension: "wav", outputMime: "audio/wav", args: wavArgs },
  "ogg-mp3": { inputLabel: "OGG", inputExtension: "ogg", accept: ".ogg,audio/ogg,application/ogg", outputLabel: "MP3", outputExtension: "mp3", outputMime: "audio/mpeg", args: mp3Args },
  "ogg-wav": { inputLabel: "OGG", inputExtension: "ogg", accept: ".ogg,audio/ogg,application/ogg", outputLabel: "WAV", outputExtension: "wav", outputMime: "audio/wav", args: wavArgs },
  "mov-mp3": { inputLabel: "MOV", inputExtension: "mov", accept: ".mov,video/quicktime", outputLabel: "MP3", outputExtension: "mp3", outputMime: "audio/mpeg", args: mp3Args },
  "mov-mp4": { inputLabel: "MOV", inputExtension: "mov", accept: ".mov,video/quicktime", outputLabel: "MP4", outputExtension: "mp4", outputMime: "video/mp4", args: (input, output) => ["-i", input, "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", output] },
  "mov-wav": { inputLabel: "MOV", inputExtension: "mov", accept: ".mov,video/quicktime", outputLabel: "WAV", outputExtension: "wav", outputMime: "audio/wav", args: wavArgs },
  "webm-mp3": { inputLabel: "WebM", inputExtension: "webm", accept: ".webm,video/webm,audio/webm", outputLabel: "MP3", outputExtension: "mp3", outputMime: "audio/mpeg", args: mp3Args },
  "webm-mp4": { inputLabel: "WebM", inputExtension: "webm", accept: ".webm,video/webm,audio/webm", outputLabel: "MP4", outputExtension: "mp4", outputMime: "video/mp4", args: (input, output) => ["-i", input, "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", output] },
  "mp4-avi": { inputLabel: "MP4", inputExtension: "mp4", accept: ".mp4,video/mp4", outputLabel: "AVI", outputExtension: "avi", outputMime: "video/x-msvideo", args: (input, output) => ["-i", input, "-c:v", "mpeg4", "-q:v", "5", "-c:a", "libmp3lame", "-b:a", "192k", output] },
  "mp4-mov": { inputLabel: "MP4", inputExtension: "mp4", accept: ".mp4,video/mp4", outputLabel: "MOV", outputExtension: "mov", outputMime: "video/quicktime", args: (input, output) => ["-i", input, "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-f", "mov", output] },
  "mp4-mp3": { inputLabel: "MP4", inputExtension: "mp4", accept: ".mp4,video/mp4", outputLabel: "MP3", outputExtension: "mp3", outputMime: "audio/mpeg", args: mp3Args },
  "mp4-wav": { inputLabel: "MP4", inputExtension: "mp4", accept: ".mp4,video/mp4", outputLabel: "WAV", outputExtension: "wav", outputMime: "audio/wav", args: wavArgs },
  "mp4-webm": { inputLabel: "MP4", inputExtension: "mp4", accept: ".mp4,video/mp4", outputLabel: "WebM", outputExtension: "webm", outputMime: "video/webm", args: (input, output) => ["-i", input, "-c:v", "libvpx-vp9", "-crf", "32", "-b:v", "0", "-c:a", "libopus", "-b:a", "128k", output] },
  "avi-gif": { inputLabel: "AVI", inputExtension: "avi", accept: ".avi,video/x-msvideo", outputLabel: "GIF", outputExtension: "gif", outputMime: "image/gif", args: (input, output) => ["-i", input, "-vf", "fps=12,scale=min(960\\,iw):-2:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=256[p];[s1][p]paletteuse=dither=bayer", "-loop", "0", output] },
  "avi-mkv": { inputLabel: "AVI", inputExtension: "avi", accept: ".avi,video/x-msvideo", outputLabel: "MKV", outputExtension: "mkv", outputMime: "video/x-matroska", args: (input, output) => ["-i", input, "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-c:a", "aac", "-b:a", "160k", output] },
  "avi-mov": { inputLabel: "AVI", inputExtension: "avi", accept: ".avi,video/x-msvideo", outputLabel: "MOV", outputExtension: "mov", outputMime: "video/quicktime", args: (input, output) => ["-i", input, "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-f", "mov", output] },
  "avi-mp3": { inputLabel: "AVI", inputExtension: "avi", accept: ".avi,video/x-msvideo", outputLabel: "MP3", outputExtension: "mp3", outputMime: "audio/mpeg", args: mp3Args },
  "avi-mp4": { inputLabel: "AVI", inputExtension: "avi", accept: ".avi,video/x-msvideo", outputLabel: "MP4", outputExtension: "mp4", outputMime: "video/mp4", args: (input, output) => ["-i", input, "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", output] },
  "mkv-avi": { inputLabel: "MKV", inputExtension: "mkv", accept: ".mkv,video/x-matroska", outputLabel: "AVI", outputExtension: "avi", outputMime: "video/x-msvideo", args: (input, output) => ["-i", input, "-map", "0:v:0", "-map", "0:a:0?", "-c:v", "mpeg4", "-q:v", "5", "-c:a", "libmp3lame", "-b:a", "192k", output] },
  "mkv-gif": { inputLabel: "MKV", inputExtension: "mkv", accept: ".mkv,video/x-matroska", outputLabel: "GIF", outputExtension: "gif", outputMime: "image/gif", args: (input, output) => ["-i", input, "-vf", "fps=12,scale=min(960\\,iw):-2:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=256[p];[s1][p]paletteuse=dither=bayer", "-loop", "0", output] },
  "mkv-mov": { inputLabel: "MKV", inputExtension: "mkv", accept: ".mkv,video/x-matroska", outputLabel: "MOV", outputExtension: "mov", outputMime: "video/quicktime", args: (input, output) => ["-i", input, "-map", "0:v:0", "-map", "0:a:0?", "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-f", "mov", output] },
  "mkv-mp3": { inputLabel: "MKV", inputExtension: "mkv", accept: ".mkv,video/x-matroska", outputLabel: "MP3", outputExtension: "mp3", outputMime: "audio/mpeg", args: mp3Args },
  "mkv-mp4": { inputLabel: "MKV", inputExtension: "mkv", accept: ".mkv,video/x-matroska", outputLabel: "MP4", outputExtension: "mp4", outputMime: "video/mp4", args: (input, output) => ["-i", input, "-map", "0:v:0", "-map", "0:a:0?", "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", output] },
  "mov-avi": { inputLabel: "MOV", inputExtension: "mov", accept: ".mov,video/quicktime", outputLabel: "AVI", outputExtension: "avi", outputMime: "video/x-msvideo", args: (input, output) => ["-i", input, "-c:v", "mpeg4", "-q:v", "5", "-c:a", "libmp3lame", "-b:a", "192k", output] },
  "mov-gif": { inputLabel: "MOV", inputExtension: "mov", accept: ".mov,video/quicktime", outputLabel: "GIF", outputExtension: "gif", outputMime: "image/gif", args: (input, output) => ["-i", input, "-vf", "fps=12,scale=min(960\\,iw):-2:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=256[p];[s1][p]paletteuse=dither=bayer", "-loop", "0", output] },
  "webm-mov": { inputLabel: "WebM", inputExtension: "webm", accept: ".webm,video/webm", outputLabel: "MOV", outputExtension: "mov", outputMime: "video/quicktime", args: (input, output) => ["-i", input, "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-f", "mov", output] },
  "gif-mov": { inputLabel: "GIF", inputExtension: "gif", accept: ".gif,image/gif", outputLabel: "MOV", outputExtension: "mov", outputMime: "video/quicktime", args: (input, output) => ["-i", input, "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-f", "mov", output] },
  "gif-webm": { inputLabel: "GIF", inputExtension: "gif", accept: ".gif,image/gif", outputLabel: "WebM", outputExtension: "webm", outputMime: "video/webm", args: (input, output) => ["-i", input, "-c:v", "libvpx-vp9", "-crf", "32", "-b:v", "0", "-an", output] },
  "gif-apng": { inputLabel: "GIF", inputExtension: "gif", accept: ".gif,image/gif", outputLabel: "APNG", outputExtension: "apng", outputMime: "image/apng", args: (input, output) => ["-i", input, "-c:v", "apng", "-plays", "0", "-f", "apng", output] },
};

export function convertedAudioName(inputName: string, extension: string): string {
  return `${inputName.replace(/\.[^.]+$/, "") || "converted-audio"}.${extension}`;
}
