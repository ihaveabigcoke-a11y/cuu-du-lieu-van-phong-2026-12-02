import type React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Series,
  interpolate,
  staticFile,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import { InstagramTextPill } from "../components/InstagramTextPill";
import { SafeZoneGuides } from "../components/SafeZoneGuides";
import { ShotSlot } from "../components/ShotSlot";
import { PillThemeSchema } from "../types/reel";

export const DenSuaV7TimelineSchema = z.object({
  pillTheme: PillThemeSchema,
  ctaText: z.string(),
  bgmFile: z.string(),
  bgmVolume: z.number().min(0).max(1),
  showSafeZoneGuides: z.boolean(),
});

export type DenSuaV7TimelineProps = z.infer<typeof DenSuaV7TimelineSchema>;

/**
 * Source-editable timeline for Den Sua v7b ("Meo bi thoi mien") loaded with
 * the 9 approved Meosu clips from edl-v7b.csv (15.10s / 453 frames @ 30fps).
 * Every shot is its own <Series.Sequence> JSX node so Remotion Studio
 * can trim, reorder, or edit each shot directly on the timeline.
 */
export const DenSuaV7Timeline: React.FC<DenSuaV7TimelineProps> = ({
  pillTheme,
  ctaText,
  bgmFile,
  bgmVolume,
  showSafeZoneGuides,
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const bgmFrom = Math.round(2.7 * fps);
  const bgmDuration = Math.max(1, durationInFrames - bgmFrom);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Series>
        <Series.Sequence name="S1 - Hook cat staring" durationInFrames={36} premountFor={fps}>
          <ShotSlot
            id="S1"
            clipFile="clips/S1.mp4"
            trimStartSeconds={0}
            overlayText="what's he staring at"
            textPosition="upper"
            pillTheme={pillTheme}
            clipVolume={1}
            note="Can mat Mochi dung hinh nhin cham cham, phong toi"
          />
        </Series.Sequence>

        <Series.Sequence name="S2 - Mia calling cat" durationInFrames={45} premountFor={fps}>
          <ShotSlot
            id="S2"
            clipFile="clips/S2.mp4"
            trimStartSeconds={1.0}
            overlayText="he ignored me"
            textPosition="upper"
            pillTheme={pillTheme}
            clipVolume={1}
            note="Mia bung tay vo goi goi, Mochi khong quay dau"
          />
        </Series.Sequence>

        <Series.Sequence name="S3 - Reveal jellyfish lamp" durationInFrames={45} premountFor={fps}>
          <ShotSlot
            id="S3"
            clipFile="clips/S3.mp4"
            trimStartSeconds={0.5}
            overlayText="the jellyfish lamp"
            textPosition="upper"
            pillTheme={pillTheme}
            clipVolume={1}
            note="Thap sau dau meo nhin ra ban: lo den sua sang trong phong toi"
          />
        </Series.Sequence>

        <Series.Sequence name="S4 - Unbox plain carton" durationInFrames={60} premountFor={fps}>
          <ShotSlot
            id="S4"
            clipFile="clips/S4.mp4"
            trimStartSeconds={1.5}
            overlayText="fresh out the box"
            textPosition="upper"
            pillTheme={pillTheme}
            clipVolume={1}
            note="Mia cam den vua lay khoi hop carton nau tron"
          />
        </Series.Sequence>

        <Series.Sequence name="S5 - Close-up floating" durationInFrames={54} premountFor={fps}>
          <ShotSlot
            id="S5"
            clipFile="clips/S5.mp4"
            trimStartSeconds={0}
            overlayText="no tank to clean"
            textPosition="upper"
            pillTheme={pillTheme}
            clipVolume={1}
            note="Can den: mot con sua co bop troi len"
          />
        </Series.Sequence>

        <Series.Sequence name="S6 - Full lamp dark room" durationInFrames={54} premountFor={fps}>
          <ShotSlot
            id="S6"
            clipFile="clips/S6.mp4"
            trimStartSeconds={2.5}
            overlayText=""
            textPosition="upper"
            pillTheme={pillTheme}
            clipVolume={1}
            note="Toan den: 2 sua luot qua nhau trong phong toi"
          />
        </Series.Sequence>

        <Series.Sequence name="S7 - Cat eye reflection" durationInFrames={45} premountFor={fps}>
          <ShotSlot
            id="S7"
            clipFile="clips/S7.mp4"
            trimStartSeconds={1.2}
            overlayText="hypnotized"
            textPosition="upper"
            pillTheme={pillTheme}
            clipVolume={1}
            note="Cuc can mat Mochi: bong sua phan chieu trong mat"
          />
        </Series.Sequence>

        <Series.Sequence name="S8 - Mia and Mochi watch" durationInFrames={54} premountFor={fps}>
          <ShotSlot
            id="S8"
            clipFile="clips/S8.mp4"
            trimStartSeconds={2.0}
            overlayText=""
            textPosition="upper"
            pillTheme={pillTheme}
            clipVolume={1}
            note="Mia nam nghieng canh Mochi cung xem sua"
          />
        </Series.Sequence>

        <Series.Sequence name="S10 - Gift ribbon close" durationInFrames={60} premountFor={fps}>
          <ShotSlot
            id="S10"
            clipFile="clips/S10.mp4"
            trimStartSeconds={3.0}
            overlayText="gift idea: solved"
            textPosition="upper"
            pillTheme={pillTheme}
            clipVolume={1}
            note="Den ben hop buoc ruy bang do, duoi meo o mep khung"
          />
        </Series.Sequence>
      </Series>

      {ctaText.trim().length > 0 ? (
        <InstagramTextPill
          name="CTA - Comment keyword"
          from={Math.round(11.3 * fps)}
          durationInFrames={Math.round(3.8 * fps)}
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
          name="BGM (enters on S3)"
          src={staticFile(bgmFile)}
          from={bgmFrom}
          premountFor={fps}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, Math.round(0.6 * fps)], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const fadeOut = interpolate(
              f,
              [Math.max(0, bgmDuration - Math.round(0.8 * fps)), bgmDuration],
              [1, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            );
            return bgmVolume * fadeIn * fadeOut;
          }}
        />
      ) : null}

      {showSafeZoneGuides ? <SafeZoneGuides /> : null}
    </AbsoluteFill>
  );
};
