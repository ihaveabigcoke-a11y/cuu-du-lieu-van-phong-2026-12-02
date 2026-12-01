import type React from "react";
import { loadFont } from "@remotion/google-fonts/Inter";
import {
  Easing,
  Interactive,
  type InteractivitySchema,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { PillTheme, TextPosition } from "../types/reel";

const { fontFamily } = loadFont("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

export type InstagramTextPillProps = {
  readonly children: string;
  readonly position: TextPosition;
  readonly theme: PillTheme;
  readonly isCta?: boolean;
  readonly style?: React.CSSProperties;
};

const POSITION_STYLES: Record<TextPosition, React.CSSProperties> = {
  upper: {
    top: 340,
    left: 64,
    right: 64,
  },
  center: {
    top: "48%",
    left: 64,
    right: 64,
  },
  lower: {
    top: "74%",
    left: 64,
    right: 64,
  },
};

const THEME_STYLES: Record<
  PillTheme,
  { backgroundColor: string; color: string; border?: string }
> = {
  white: {
    backgroundColor: "#ffffff",
    color: "#111111",
  },
  dark: {
    backgroundColor: "rgba(17, 17, 17, 0.88)",
    color: "#ffffff",
  },
  glass: {
    backgroundColor: "rgba(255, 255, 255, 0.16)",
    color: "#ffffff",
    border: "1px solid rgba(255, 255, 255, 0.28)",
  },
};

const InstagramTextPillInner: React.FC<InstagramTextPillProps> = ({
  children,
  position,
  theme,
  isCta = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!children.trim()) {
    return null;
  }

  const palette = THEME_STYLES[theme];

  return (
    <Interactive.Div
      style={{
        position: "absolute",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        ...POSITION_STYLES[position],
        opacity: interpolate(frame, [0, Math.round(0.18 * fps)], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        scale: interpolate(frame, [0, Math.round(0.24 * fps)], [0.92, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 200 }),
          output: "perceptual-scale",
        }),
        ...style,
      }}
    >
      <div
        style={{
          fontFamily,
          fontSize: isCta ? 54 : 52,
          fontWeight: isCta ? 700 : 600,
          lineHeight: 1.22,
          letterSpacing: "-0.015em",
          textAlign: "center",
          padding: isCta ? "18px 34px" : "14px 28px",
          borderRadius: 22,
          maxWidth: 880,
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.35)",
          ...palette,
        }}
      >
        {children}
      </div>
    </Interactive.Div>
  );
};

const instagramTextPillSchema = {
  children: {
    type: "text-content",
    default: "what's he staring at",
    description: "Overlay text (Instagram lowercase style)",
  },
  position: {
    type: "text-content",
    default: "center",
    description: "Position: upper | center | lower",
  },
  theme: {
    type: "text-content",
    default: "white",
    description: "Pill theme: white | dark | glass",
  },
} as const satisfies InteractivitySchema;

export const InstagramTextPill = Interactive.withSchema({
  Component: InstagramTextPillInner,
  componentName: "<InstagramTextPill>",
  schema: instagramTextPillSchema,
  wrapInSequence: true,
});
