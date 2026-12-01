import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const FFMPEG_BIN =
  "C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/desktop/tools/ffmpeg/bin/ffmpeg.exe";
const FFPROBE_BIN =
  "C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/desktop/tools/ffmpeg/bin/ffprobe.exe";

function printUsage() {
  console.error(
    [
      "Usage:",
      "  node scripts/render-reel.mjs <CompositionId> <out.mp4> [--props=path.json] [--crf=23] [--target-lufs=-14]",
      "  node scripts/render-reel.mjs --normalize-only <in.mp4> <out.mp4> [--target-lufs=-14]",
    ].join("\n"),
  );
}

function parseArgs(argv) {
  let normalizeOnly = false;
  let propsPath = null;
  let crf = "23";
  let targetLufs = -14;
  const positional = [];

  for (const arg of argv) {
    if (arg === "--normalize-only") {
      normalizeOnly = true;
    } else if (arg.startsWith("--props=")) {
      propsPath = arg.slice("--props=".length);
    } else if (arg.startsWith("--crf=")) {
      crf = arg.slice("--crf=".length);
    } else if (arg.startsWith("--target-lufs=")) {
      const parsed = Number(arg.slice("--target-lufs=".length));
      if (!Number.isFinite(parsed)) {
        throw new Error(`Invalid --target-lufs value: ${arg}`);
      }
      targetLufs = parsed;
    } else if (arg === "-h" || arg === "--help") {
      printUsage();
      process.exit(0);
    } else if (arg.startsWith("--")) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      positional.push(arg);
    }
  }

  if (positional.length !== 2) {
    printUsage();
    process.exit(1);
  }

  return {
    normalizeOnly,
    propsPath,
    crf,
    targetLufs,
    firstArg: positional[0],
    outPath: positional[1],
  };
}

function runProcess(command, args, { captureStderr = false, inheritAll = false } = {}) {
  const res = spawnSync(command, args, {
    encoding: "utf8",
    stdio: inheritAll ? "inherit" : ["ignore", "pipe", "pipe"],
  });
  if (res.error) {
    throw res.error;
  }
  if (res.status !== 0) {
    if (!inheritAll && res.stderr) {
      console.error(res.stderr);
    }
    throw new Error(`Command failed (${res.status}): ${command} ${args.join(" ")}`);
  }
  return captureStderr ? res.stderr : res.stdout;
}

function measureLoudnorm(inputPath, targetLufs) {
  const stderr = runProcess(
    FFMPEG_BIN,
    [
      "-hide_banner",
      "-i",
      inputPath,
      "-af",
      `loudnorm=I=${targetLufs}:TP=-1.5:LRA=11:print_format=json`,
      "-f",
      "null",
      "-",
    ],
    { captureStderr: true },
  );

  const match = stderr.match(/\{[\s\S]*?"input_i"[\s\S]*?\}/);
  if (!match) {
    throw new Error(`Could not parse loudnorm JSON output for ${inputPath}`);
  }
  return JSON.parse(match[0]);
}

function normalizeAudioTwoPass(inputPath, outPath, targetLufs) {
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });

  console.log(`[loudnorm pass 1] Measuring ${inputPath} (target=${targetLufs} LUFS)...`);
  const measured = measureLoudnorm(inputPath, targetLufs);
  console.log(
    `[loudnorm pass 1] input_i=${measured.input_i} LUFS, input_tp=${measured.input_tp} dBTP, input_lra=${measured.input_lra}, input_thresh=${measured.input_thresh}, offset=${measured.target_offset}`,
  );

  const filter = [
    `loudnorm=I=${targetLufs}`,
    "TP=-1.5",
    "LRA=11",
    `measured_I=${measured.input_i}`,
    `measured_TP=${measured.input_tp}`,
    `measured_LRA=${measured.input_lra}`,
    `measured_thresh=${measured.input_thresh}`,
    `offset=${measured.target_offset}`,
    "linear=true",
  ].join(":");

  console.log(`[loudnorm pass 2] Writing ${outPath}...`);
  runProcess(FFMPEG_BIN, [
    "-y",
    "-hide_banner",
    "-i",
    inputPath,
    "-c:v",
    "copy",
    "-af",
    filter,
    "-c:a",
    "aac",
    "-b:a",
    "192k",
    "-ar",
    "48000",
    outPath,
  ]);

  console.log(`[loudnorm verify] Measuring ${outPath}...`);
  const verified = measureLoudnorm(outPath, targetLufs);
  console.log(
    `[loudnorm verify] output input_i=${verified.input_i} LUFS, input_tp=${verified.input_tp} dBTP, input_lra=${verified.input_lra}`,
  );

  return { measured, verified };
}

function printFfprobeSummary(filePath, label) {
  const stdout = runProcess(FFPROBE_BIN, [
    "-v",
    "error",
    "-show_entries",
    "format=size,duration:stream=codec_type,codec_name,width,height,r_frame_rate,avg_frame_rate,sample_rate,channels",
    "-of",
    "json",
    filePath,
  ]);
  const info = JSON.parse(stdout);
  const sizeBytes = Number(info.format?.size ?? fs.statSync(filePath).size);
  const durationSec = Number(info.format?.duration ?? 0).toFixed(2);
  const video = (info.streams ?? []).find((s) => s.codec_type === "video");
  const audio = (info.streams ?? []).find((s) => s.codec_type === "audio");

  const videoDesc = video
    ? `${video.codec_name} ${video.width}x${video.height} fps=${video.avg_frame_rate || video.r_frame_rate}`
    : "none";
  const audioDesc = audio
    ? `${audio.codec_name} ${audio.sample_rate}Hz ch=${audio.channels}`
    : "none";

  console.log(
    `[ffprobe ${label}] size=${sizeBytes} bytes (${(sizeBytes / (1024 * 1024)).toFixed(2)} MB), duration=${durationSec}s, video=[${videoDesc}], audio=[${audioDesc}]`,
  );
}

function main() {
  const { normalizeOnly, propsPath, crf, targetLufs, firstArg, outPath } = parseArgs(
    process.argv.slice(2),
  );

  if (!fs.existsSync(FFMPEG_BIN) || !fs.existsSync(FFPROBE_BIN)) {
    throw new Error(`Missing ffmpeg/ffprobe at ${FFMPEG_BIN}`);
  }

  let sourceVideoPath = firstArg;
  let tempRawPath = null;

  if (!normalizeOnly) {
    const compositionId = firstArg;
    tempRawPath = `${outPath}.raw.mp4`;
    fs.mkdirSync(path.dirname(path.resolve(tempRawPath)), { recursive: true });

    const remotionArgs = [
      "remotion",
      "render",
      compositionId,
      tempRawPath,
      `--crf=${crf}`,
    ];
    if (propsPath) {
      remotionArgs.push(`--props=${propsPath}`);
    }

    const npxCmd = process.platform === "win32" ? "npx.cmd" : "npx";
    console.log(`[remotion] Rendering ${compositionId} -> ${tempRawPath}...`);
    const renderRes = spawnSync(npxCmd, remotionArgs, {
      stdio: "inherit",
      shell: process.platform === "win32",
    });
    if (renderRes.error) {
      throw renderRes.error;
    }
    if (renderRes.status !== 0) {
      throw new Error(`Remotion render failed with exit code ${renderRes.status}`);
    }
    sourceVideoPath = tempRawPath;
  } else {
    if (!fs.existsSync(sourceVideoPath)) {
      throw new Error(`Input file not found: ${sourceVideoPath}`);
    }
    printFfprobeSummary(sourceVideoPath, "input");
  }

  try {
    normalizeAudioTwoPass(sourceVideoPath, outPath, targetLufs);
    printFfprobeSummary(outPath, "output");
  } finally {
    if (tempRawPath && fs.existsSync(tempRawPath)) {
      fs.unlinkSync(tempRawPath);
      console.log(`[cleanup] Removed ${tempRawPath}`);
    }
  }
}

main();
