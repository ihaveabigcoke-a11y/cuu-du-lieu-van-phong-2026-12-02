#!/usr/bin/env node
/**
 * Sync an edl.csv + optional Meosu clips directory into Remotion props JSON
 * (and copy matching .mp4 clips into public/clips/).
 *
 * CSV format (header required):
 *   shot,start_s,end_s,overlay_text[,position,volume,clip]
 *
 * Usage:
 *   npm run sync-edl -- edl-den-sua-v7.sample.csv --clips-dir "C:/path/to/Meosu/outputs/Den_sua_v4_viral_hook" --cta "comment JELLY 🪼"
 *
 * Output:
 *   props/active-reel.json  (pass to: npx remotion render DenSuaV7-EDL out/reel.mp4 --props=props/active-reel.json)
 */

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
  console.log(
    "Usage: node scripts/sync-edl.mjs <edl.csv> [--clips-dir <dir>] [--bgm <file>] [--cta <text>] [--out <json>]",
  );
  process.exit(0);
}

const csvPath = path.resolve(args[0]);
const getFlag = (name, fallback = "") => {
  const idx = args.indexOf(name);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
};

const clipsDir = getFlag("--clips-dir");
const bgmSource = getFlag("--bgm");
const ctaText = getFlag("--cta", "comment JELLY 🪼");
const outJsonPath = path.resolve(getFlag("--out", "props/active-reel.json"));

function parseCsvLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

const raw = fs.readFileSync(csvPath, "utf8").replace(/^\uFEFF/, "");
const lines = raw
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter((l) => l.length > 0 && !l.startsWith("#"));

if (lines.length < 2) {
  console.error("EDL CSV must contain a header and at least 1 shot row.");
  process.exit(1);
}

const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
const col = (row, name, fallback = "") => {
  const idx = headers.indexOf(name);
  return idx >= 0 && row[idx] !== undefined ? row[idx] : fallback;
};

const publicClipsDir = path.resolve("public/clips");
fs.mkdirSync(publicClipsDir, { recursive: true });

let sourceFiles = [];
if (clipsDir && fs.existsSync(clipsDir)) {
  sourceFiles = fs
    .readdirSync(clipsDir)
    .filter((f) => f.toLowerCase().endsWith(".mp4"))
    .sort();
}

function findMatchingClip(shotId, explicitClip) {
  if (explicitClip) {
    const candidate = path.isAbsolute(explicitClip)
      ? explicitClip
      : clipsDir
        ? path.join(clipsDir, explicitClip)
        : path.resolve(explicitClip);
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  if (!clipsDir || sourceFiles.length === 0) return null;
  const tag = `[${shotId.toUpperCase()}]`;
  const byTag = sourceFiles.find((f) => f.toUpperCase().includes(tag));
  if (byTag) return path.join(clipsDir, byTag);
  const byPrefix = sourceFiles.find((f) =>
    f.toUpperCase().startsWith(`${shotId.toUpperCase()}.`),
  );
  return byPrefix ? path.join(clipsDir, byPrefix) : null;
}

const shots = [];
let totalSeconds = 0;

for (let i = 1; i < lines.length; i += 1) {
  const row = parseCsvLine(lines[i]);
  const id = col(row, "shot") || `S${i}`;
  const startS = Number(col(row, "start_s", "0")) || 0;
  const endS = Number(col(row, "end_s", String(startS + 1.5))) || startS + 1.5;
  const durationSeconds = Math.max(0.2, Number((endS - startS).toFixed(3)));
  const overlayText = col(row, "overlay_text", "");
  const rawPos = col(row, "position", "center").toLowerCase();
  const textPosition =
    rawPos === "upper" || rawPos === "lower" ? rawPos : "center";
  const clipVolume = Number(col(row, "volume", "1"));
  const explicitClip = col(row, "clip", "");

  let clipFile = "";
  const matchedSource = findMatchingClip(id, explicitClip);
  if (matchedSource) {
    const destName = `${id}.mp4`;
    fs.copyFileSync(matchedSource, path.join(publicClipsDir, destName));
    clipFile = `clips/${destName}`;
    console.log(`  [OK] ${id} <- ${path.basename(matchedSource)}`);
  } else {
    const existingLocal = path.join(publicClipsDir, `${id}.mp4`);
    if (fs.existsSync(existingLocal)) {
      clipFile = `clips/${id}.mp4`;
      console.log(`  [LOCAL] ${id} <- public/clips/${id}.mp4`);
    } else {
      console.log(`  [PLACEHOLDER] ${id} (no clip found yet)`);
    }
  }

  shots.push({
    id,
    clipFile,
    trimStartSeconds: startS,
    durationSeconds,
    overlayText,
    textPosition,
    clipVolume: Number.isFinite(clipVolume) ? clipVolume : 1,
    note: col(row, "note", `${id} (${durationSeconds}s)`),
  });
  totalSeconds += durationSeconds;
}

let bgmFile = "";
if (bgmSource && fs.existsSync(bgmSource)) {
  const publicAudioDir = path.resolve("public/audio");
  fs.mkdirSync(publicAudioDir, { recursive: true });
  const bgmName = path.basename(bgmSource);
  fs.copyFileSync(bgmSource, path.join(publicAudioDir, bgmName));
  bgmFile = `audio/${bgmName}`;
  console.log(`  [BGM] copied ${bgmName} -> public/${bgmFile}`);
}

const ctaDurationSeconds = Math.min(4.5, Number((totalSeconds * 0.35).toFixed(2)));
const ctaStartSeconds = Math.max(
  0,
  Number((totalSeconds - ctaDurationSeconds).toFixed(2)),
);

const propsPayload = {
  projectName: path.basename(csvPath, path.extname(csvPath)),
  pillTheme: "white",
  ctaText,
  ctaStartSeconds,
  ctaDurationSeconds,
  bgmFile,
  bgmVolume: 0.25,
  bgmStartSeconds: shots.length >= 3 ? Number((shots[0].durationSeconds + shots[1].durationSeconds).toFixed(2)) : 0,
  bgmFadeInSeconds: 0.6,
  bgmFadeOutSeconds: 0.8,
  showSafeZoneGuides: false,
  shots,
};

fs.mkdirSync(path.dirname(outJsonPath), { recursive: true });
fs.writeFileSync(outJsonPath, JSON.stringify(propsPayload, null, 2), "utf8");
console.log(
  `\nWrote ${shots.length} shots (${totalSeconds.toFixed(2)}s) -> ${outJsonPath}`,
);
console.log(
  `Render command:\n  npx remotion render DenSuaV7-EDL out/${propsPayload.projectName}.mp4 --props=${path.relative(process.cwd(), outJsonPath).replace(/\\/g, "/")}`,
);
