import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Laptop } from "./Laptop";
import { Hand } from "./Hand";
import { Countdown } from "./Countdown";

export type SplitScreenProps = {
  accentColor: string;
  /** frame at which the wireframe snaps to colour */
  revealFrame: number;
};

const Panel: React.FC<{
  label: string;
  accentColor: string;
  children: React.ReactNode;
}> = ({ label, accentColor, children }) => (
  <div
    style={{
      position: "relative",
      flex: 1,
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {children}
    <span
      style={{
        position: "absolute",
        top: 28,
        left: 36,
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        fontWeight: 700,
        fontSize: 24,
        letterSpacing: 4,
        textTransform: "uppercase",
        color: accentColor,
        opacity: 0.7,
      }}
    >
      {label}
    </span>
  </div>
);

export const SplitScreen: React.FC<SplitScreenProps> = ({
  accentColor,
  revealFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Shared tilt — one value drives both laptops AND the hands, so the
  // top "output" stays perfectly in sync with the behind-the-scenes rig.
  // The rig sits still during the countdown, then starts tilting on reveal.
  const t = frame / fps;
  const swingAmt = interpolate(frame, [revealFrame, revealFrame + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tilt = Math.sin((t - revealFrame / fps) * 2.2) * 9 * swingAmt;

  // Wireframe -> colour snap on the top "output" panel.
  const fill = interpolate(frame, [revealFrame, revealFrame + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1120", flexDirection: "column" }}>
      {/* TOP — the finished, stylised output */}
      <Panel label="Output" accentColor={accentColor}>
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 40%, #111c33 0%, #0b1120 70%)",
          }}
        />
        <div style={{ width: 620, height: 460 }}>
          <Laptop tilt={tilt} fill={fill} accentColor={accentColor} />
        </div>
      </Panel>

      {/* DIVIDER */}
      <div
        style={{
          height: 3,
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
          boxShadow: `0 0 16px ${accentColor}`,
        }}
      />

      {/* BOTTOM — the behind-the-scenes rig (always wireframe) */}
      <Panel label="Behind the scenes" accentColor={accentColor}>
        <div
          style={{
            position: "relative",
            width: 620,
            height: 460,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Laptop tilt={tilt} fill={0} accentColor={accentColor} />
          {/* hands reach up from the bottom edge of the panel */}
          <div
            style={{
              position: "absolute",
              bottom: -40,
              left: 0,
              width: 620,
              height: 230,
            }}
          >
            <Hand tilt={tilt} accentColor={accentColor} />
          </div>
        </div>
      </Panel>

      <Countdown revealFrame={revealFrame} accentColor={accentColor} />
    </AbsoluteFill>
  );
};
