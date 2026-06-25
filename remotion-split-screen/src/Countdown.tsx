import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * "3 · 2 · 1 · ACTION" countdown that lands exactly on the reveal frame.
 * Each number occupies a half-second beat leading up to revealFrame.
 */
export const Countdown: React.FC<{ revealFrame: number; accentColor: string }> = ({
  revealFrame,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = Math.round(fps * 0.5); // half-second per number

  const steps = [
    { label: "3", start: revealFrame - beat * 3 },
    { label: "2", start: revealFrame - beat * 2 },
    { label: "1", start: revealFrame - beat * 1 },
    { label: "ACTION", start: revealFrame },
  ];

  const active = steps
    .filter((s) => frame >= s.start && frame < s.start + beat)
    .pop();

  if (!active) {
    return null;
  }

  const local = frame - active.start;
  const isAction = active.label === "ACTION";
  const scale = interpolate(local, [0, beat * 0.4], [1.5, 1], {
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(
    local,
    [0, beat * 0.2, beat * 0.8, beat],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10,
        pointerEvents: "none",
      }}
    >
      <span
        style={{
          fontFamily: "'Segoe UI', system-ui, sans-serif",
          fontWeight: 800,
          fontSize: isAction ? 180 : 320,
          letterSpacing: isAction ? 12 : 0,
          color: isAction ? accentColor : "#e2e8f0",
          opacity,
          transform: `scale(${scale})`,
          textShadow: `0 0 40px ${accentColor}`,
        }}
      >
        {active.label}
      </span>
    </div>
  );
};
