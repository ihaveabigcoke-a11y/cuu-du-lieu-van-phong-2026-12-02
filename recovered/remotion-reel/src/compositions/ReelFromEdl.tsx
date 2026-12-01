import type React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  type CalculateMetadataFunction,
  Series,
  interpolate,
  staticFile,
  useVideoConfig,
} from "remotion";
import { InstagramTextPill } from "../components/InstagramTextPill";
import { SafeZoneGuides } from "../components/SafeZoneGuides";
import { ShotSlot } from "../components/ShotSlot";
import type { ReelProps } from "../types/reel";

export const calculateReelMetadata: CalculateMetadataFunction<ReelProps> = ({
  props,
}) => {
  const fps = 30;
  const totalFrames = props.shots.reduce(
    (sum, shot) => sum + Math.max(1, Math.round(shot.durationSeconds * fps)),
    0,
  );
  return {
    durationInFrames: Math.max(1, totalFrames),
    fps,
    width: 1080,
    height: 1920,
  };
};

export const ReelFromEdl: React.FC<ReelProps> = ({
  shots,
  captions = [],
  pillTheme,
  ctaText,
  ctaStartSeconds,
  ctaDurationSeconds,
  bgmFile,
  bgmVolume,
  bgmStartSeconds,
  bgmFadeInSeconds,
  bgmFadeOutSeconds,
  showSafeZoneGuides,
}) => {
  const { fps, durationInFrames } = useVideoConfig();

  const ctaFrom = Math.round(ctaStartSeconds * fps);
  const ctaDuration = Math.max(1, Math.round(ctaDurationSeconds * fps));
  const bgmFrom = Math.round(bgmStartSeconds * fps);
  const bgmDuration = Math.max(1, durationInFrames - bgmFrom);
  const fadeInFrames = Math.max(1, Math.round(bgmFadeInSeconds * fps));
  const fadeOutFrames = Math.max(1, Math.round(bgmFadeOutSeconds * fps));

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Series>
        {shots.map((shot) => (
          <Series.Sequence
            key={shot.id}
            name={shot.id}
            durationInFrames={Math.max(1, Math.round(shot.durationSeconds * fps))}
            premountFor={fps}
          >
            <ShotSlot
              id={shot.id}
              clipFile={shot.clipFile}
              trimStartSeconds={shot.trimStartSeconds}
              overlayText={shot.overlayText}
              textPosition={shot.textPosition}
              pillTheme={pillTheme}
              clipVolume={shot.clipVolume}
              note={shot.note}
            />
          </Series.Sequence>
        ))}
      </Series>

      {captions.map((cap) => (
        <InstagramTextPill
          key={cap.id}
          name={cap.id}
          from={Math.round(cap.startSeconds * fps)}
          durationInFrames={Math.max(1, Math.round(cap.durationSeconds * fps))}
          premountFor={fps}
          position={cap.position}
          theme={pillTheme}
          isCta={cap.isCta}
        >
          {cap.text}
        </InstagramTextPill>
      ))}

      {ctaText.trim().length > 0 && ctaDurationSeconds > 0 ? (
        <InstagramTextPill
          name="CTA"
          from={ctaFrom}
          durationInFrames={ctaDuration}
          premountFor={fps}
          position="lower"
          theme={pillTheme}
          isCta
        >
          {ctaText}
        </InstagramTextPill>
      ) : null}

      {bgmFile.trim().length > 0 ? (
        <Audio
          name="BGM"
          src={staticFile(bgmFile)}
          from={bgmFrom}
          premountFor={fps}
          volume={(f) => {
            const fadeIn =
              bgmFadeInSeconds > 0
                ? interpolate(f, [0, fadeInFrames], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 1;
            const fadeOut =
              bgmFadeOutSeconds > 0
                ? interpolate(
                    f,
                    [Math.max(0, bgmDuration - fadeOutFrames), bgmDuration],
                    [1, 0],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    },
                  )
                : 1;
            return bgmVolume * fadeIn * fadeOut;
          }}
        />
      ) : null}

      {showSafeZoneGuides ? <SafeZoneGuides /> : null}
    </AbsoluteFill>
  );
};
