// Copies each tutorial video's chosen render from roundware-tutorials/output
// into public/videos/, with its captions as WebVTT and a poster frame:
//   public/videos/<slug>.mp4, <slug>.vtt, <slug>.jpg
// Run after a video is re-rendered:  node tools/videos.mjs
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const OUTPUT = new URL("../../roundware-tutorials/output/", import.meta.url).pathname;
const DEST = new URL("../public/videos/", import.meta.url).pathname;

// Help page slug → the render to use (without .mp4/.srt).
export const VIDEOS = {
  "finding-your-way-around": "01-finding-your-way-around-new-mic",
  "creating-your-first-project": "02-creating-your-first-project-new-mic",
  "tags-filters-and-menus": "03-tags-filters-and-menus-new-mic",
  "managing-contributions": "04-managing-contributions-new-mic",
  playback: "05-playback-first-try",
  "look-and-feel": "06-look-and-feel-first-try",
  publishing: "07-publishing-first-try",
};

// Where the poster frame is taken, if not 2 s in.
const POSTER_AT = { publishing: 0.4 };

const vtt = (srt) =>
  "WEBVTT\n\n" +
  srt
    .replace(/\r/g, "")
    .replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, "$1.$2")
    .trim() +
  "\n";

mkdirSync(DEST, { recursive: true });
for (const [slug, render] of Object.entries(VIDEOS)) {
  copyFileSync(`${OUTPUT}${render}.mp4`, `${DEST}${slug}.mp4`);
  writeFileSync(`${DEST}${slug}.vtt`, vtt(readFileSync(`${OUTPUT}${render}.srt`, "utf8")));
  // The title card, once it's fully in (video 7 leaves it early).
  const at = String(POSTER_AT[slug] ?? 2);
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-ss", at, "-i", `${DEST}${slug}.mp4`,
    "-frames:v", "1", "-vf", "scale=1280:-2", "-q:v", "4", `${DEST}${slug}.jpg`]);
  console.log(`${slug} ← ${render}`);
}
