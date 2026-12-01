import type React from "react";
import { AbsoluteFill } from "remotion";

export const SafeZoneGuides: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Top Reels UI bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 240,
          backgroundColor: "rgba(239, 68, 68, 0.16)",
          borderBottom: "2px dashed rgba(248, 113, 113, 0.8)",
        }}
      />
      {/* Bottom Reels caption + audio bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 420,
          backgroundColor: "rgba(239, 68, 68, 0.16)",
          borderTop: "2px dashed rgba(248, 113, 113, 0.8)",
        }}
      />
      {/* Right Reels action buttons */}
      <div
        style={{
          position: "absolute",
          top: 900,
          bottom: 420,
          right: 0,
          width: 150,
          backgroundColor: "rgba(239, 68, 68, 0.14)",
          borderLeft: "2px dashed rgba(248, 113, 113, 0.8)",
        }}
      />
    </AbsoluteFill>
  );
};
