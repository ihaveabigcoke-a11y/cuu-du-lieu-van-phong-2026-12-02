import { z } from "zod";

export const TextPositionSchema = z.enum(["upper", "center", "lower"]);
export type TextPosition = z.infer<typeof TextPositionSchema>;

export const PillThemeSchema = z.enum(["white", "dark", "glass"]);
export type PillTheme = z.infer<typeof PillThemeSchema>;

export const ShotItemSchema = z.object({
  id: z.string(),
  /** Relative path inside public/ (e.g. "clips/S1.mp4"). Leave empty for storyboard preview mode. */
  clipFile: z.string(),
  /** In-point in seconds inside the source clip (maps to start_s in edl.csv). */
  trimStartSeconds: z.number().min(0),
  /** Duration on the final Reel timeline in seconds (end_s - start_s). */
  durationSeconds: z.number().positive(),
  /** Short lowercase English overlay text (<= 4 words, IG style). Empty string = no text. */
  overlayText: z.string(),
  textPosition: TextPositionSchema,
  /** Keep original clip audio by default (1.0). Set 0 to mute a specific clip. */
  clipVolume: z.number().min(0).max(2),
  /** Visual note shown only when clipFile is empty (storyboard preview). */
  note: z.string(),
});

export type ShotItem = z.infer<typeof ShotItemSchema>;

export const CaptionBlockSchema = z.object({
  id: z.string(),
  text: z.string(),
  startSeconds: z.number().min(0),
  durationSeconds: z.number().positive(),
  position: TextPositionSchema,
  isCta: z.boolean(),
});

export type CaptionBlock = z.infer<typeof CaptionBlockSchema>;

export const ReelPropsSchema = z.object({
  projectName: z.string(),
  shots: z.array(ShotItemSchema).min(1),
  captions: z.array(CaptionBlockSchema).default([]),
  pillTheme: PillThemeSchema,
  ctaText: z.string(),
  ctaStartSeconds: z.number().min(0),
  ctaDurationSeconds: z.number().min(0),
  /** Relative path inside public/ (e.g. "audio/bgm.mp3"). Leave empty if picking trending audio on IG. */
  bgmFile: z.string(),
  bgmVolume: z.number().min(0).max(1),
  bgmStartSeconds: z.number().min(0),
  bgmFadeInSeconds: z.number().min(0),
  bgmFadeOutSeconds: z.number().min(0),
  showSafeZoneGuides: z.boolean(),
});

export type ReelProps = z.infer<typeof ReelPropsSchema>;
