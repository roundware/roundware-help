// The tutorial videos for the help site's "Getting started" pages.
//
//   node tools/videos.mjs                         prepare: captions, posters, the list
//   node --env-file=.env tools/videos.mjs --upload --dry-run   what would be uploaded
//   node --env-file=.env tools/videos.mjs --upload             upload new videos
//
// Prepare takes each video's chosen render from roundware-tutorials/output
// and writes, for the page <slug>:
//   public/videos/<slug>.vtt   its captions as WebVTT (in git)
//   public/videos/<slug>.jpg   a poster frame, the title card (in git)
//   src/videos.json            which file each page plays (in git)
// The MP4 itself is served from the roundware-saas Space, under help/videos/,
// named <slug>-<fingerprint of its contents>.mp4: a re-render gets a new name,
// so the CDN never serves a stale copy. Uploading never replaces or deletes a
// file there; old renders stay.
//
// .env (gitignored) holds a Spaces access key that can write to roundware-saas:
//   SPACES_KEY=...
//   SPACES_SECRET=...
import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT = new URL("../../roundware-tutorials/output/", import.meta.url).pathname;
const PUBLIC = new URL("../public/videos/", import.meta.url).pathname;
const LIST = new URL("../src/videos.json", import.meta.url).pathname;

const ENDPOINT = "https://nyc3.digitaloceanspaces.com";
const BUCKET = "roundware-saas";
const PREFIX = "help/videos/";
const CDN = `https://${BUCKET}.nyc3.cdn.digitaloceanspaces.com/${PREFIX}`;

// Help page slug → the render to use (without .mp4/.srt).
const VIDEOS = {
  "finding-your-way-around": "01-finding-your-way-around-new-mic",
  "creating-your-first-project": "02-creating-your-first-project-new-mic",
  "tags-filters-and-menus": "03-tags-filters-and-menus-new-mic",
  "managing-contributions": "04-managing-contributions-new-mic",
  playback: "05-playback-first-try",
  "look-and-feel": "06-look-and-feel-first-try",
  publishing: "07-publishing-first-try",
};

// Where the poster frame is taken, if not 2 s in (video 7 leaves its title card early).
const POSTER_AT = { publishing: 0.4 };

const vtt = (srt) =>
  "WEBVTT\n\n" + srt.replace(/\r/g, "").replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, "$1.$2").trim() + "\n";

function prepare() {
  mkdirSync(PUBLIC, { recursive: true });
  const list = {};
  for (const [slug, render] of Object.entries(VIDEOS)) {
    const mp4 = `${OUTPUT}${render}.mp4`;
    const hash = createHash("sha256").update(readFileSync(mp4)).digest("hex").slice(0, 8);
    list[slug] = { file: `${slug}-${hash}.mp4`, render };
    writeFileSync(`${PUBLIC}${slug}.vtt`, vtt(readFileSync(`${OUTPUT}${render}.srt`, "utf8")));
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-ss", String(POSTER_AT[slug] ?? 2), "-i", mp4,
      "-frames:v", "1", "-vf", "scale=1280:-2", "-q:v", "4", `${PUBLIC}${slug}.jpg`]);
    console.log(`${slug}: ${list[slug].file} ← ${render}`);
  }
  writeFileSync(LIST, JSON.stringify(list, null, 2) + "\n");
  return list;
}

// The AWS command-line tool, pointed at the Space, with the key from .env
// passed to it alone.
function aws(args) {
  const { SPACES_KEY, SPACES_SECRET } = process.env;
  if (!SPACES_KEY || !SPACES_SECRET) throw new Error("SPACES_KEY and SPACES_SECRET aren't set: run with --env-file=.env");
  return spawnSync("aws", ["--endpoint-url", ENDPOINT, "--region", "us-east-1", ...args], {
    encoding: "utf8",
    env: { PATH: process.env.PATH, HOME: process.env.HOME, AWS_ACCESS_KEY_ID: SPACES_KEY, AWS_SECRET_ACCESS_KEY: SPACES_SECRET },
  });
}

function upload(list, dryRun) {
  for (const [slug, { file, render }] of Object.entries(list)) {
    const key = PREFIX + file;
    const head = aws(["s3api", "head-object", "--bucket", BUCKET, "--key", key]);
    if (head.status === 0) {
      console.log(`${slug}: already there, ${key}`);
      continue;
    }
    if (!/Not Found|404/.test(head.stderr)) throw new Error(`Checking ${key}: ${head.stderr.trim()}`);
    if (dryRun) {
      console.log(`${slug}: would upload ${render}.mp4 → ${key}`);
      continue;
    }
    const put = aws(["s3api", "put-object", "--bucket", BUCKET, "--key", key, "--body", `${OUTPUT}${render}.mp4`,
      "--acl", "public-read", "--content-type", "video/mp4",
      "--cache-control", "public, max-age=31536000, immutable"]);
    if (put.status !== 0) throw new Error(`Uploading ${key}: ${put.stderr.trim()}`);
    console.log(`${slug}: uploaded → ${CDN}${file}`);
  }
}

const list = prepare();
if (process.argv.includes("--upload")) upload(list, process.argv.includes("--dry-run"));
