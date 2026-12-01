import type React from "react";
import { loadFont } from "@remotion/google-fonts/Inter";
import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { PillTheme, TextPosition } from "../types/reel";
import { InstagramTextPill } from "./InstagramTextPill";

const { fontFamily } = loadFont("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

export type ShotSlotProps = {
  readonly id: string;
  readonly clipFile: string;
  readonly trimStartSeconds: number;
  readonly overlayText: string;
  readonly textPosition: TextPosition;
  readonly pillTheme: PillTheme;
  readonly clipVolume: number;
  readonly note: string;
};

export const ShotSlot: React.FC<ShotSlotProps> = ({
  id,
  clipFile,
  trimStartSeconds,
  overlayText,
  textPosition,
  pillTheme,
  clipVolume,
  note,
}) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const hasClip = clipFile.trim().length > 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c0a14" }}>
      {hasClip ? (
        <Video
          name={`${id} video`}
          src={staticFile(clipFile)}
          trimBefore={Math.round(trimStartSeconds * fps)}
          volume={clipVolume}
          premountFor={fps}
          objectFit="cover"
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
          }}
        />
      ) : (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(168, 85, 247, 0.24) 0%, rgba(15, 12, 24, 0.96) 62%, #07060b 100%)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "260px 72px 520px 72px",
            fontFamily,
            color: "#e9e5f5",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontSize: 34,
                fontWeight: 700,
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: "rgba(192, 132, 252, 0.18)",
                border: "1px solid rgba(192, 132, 252, 0.45)",
                color: "#e9d5ff",
              }}
            >
              {id}
            </span>
            <span
              style={{
                fontSize: 28,
                fontWeight: 500,
                color: "rgba(233, 229, 245, 0.65)",
              }}
            >
              {(frame / fps).toFixed(2)}s
            </span>
          </div>

          <div
            style={{
              fontSize: 34,
              fontWeight: 500,
              lineHeight: 1.45,
              color: "rgba(233, 229, 245, 0.78)",
              textAlign: "center",
              padding: "0 24px",
            }}
          >
            {note}
          </div>

          <div
            style={{
              fontSize: 24,
              color: "rgba(233, 229, 245, 0.45)",
              textAlign: "center",
            }}
          >
            Drop Meosu clip into public/clips/{id}.mp4
          </div>
        </AbsoluteFill>
      )}

      {overlayText.trim().length > 0 ? (
        <InstagramTextPill
          name={`${id} text`}
          position={textPosition}
          theme={pillTheme}
          premountFor={fps}
        >
          {overlayText}
        </InstagramTextPill>
      ) : null}
    </AbsoluteFill>
  );
};
