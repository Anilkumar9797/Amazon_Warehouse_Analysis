import React from "react";

export const Laptop: React.FC<{
  /** rotation in degrees, applied around the laptop centre */
  tilt: number;
  /** 0 = pure wireframe, 1 = fully colour-filled */
  fill: number;
  accentColor: string;
}> = ({ tilt, fill, accentColor }) => {
  // Wireframe stroke fades slightly as the solid fill takes over.
  const strokeColor = `rgba(226, 232, 240, ${1 - fill * 0.35})`;
  const screenFill = `rgba(15, 23, 42, ${fill})`;
  const deckFill = `rgba(30, 41, 59, ${fill})`;

  return (
    <svg
      viewBox="0 0 400 300"
      style={{
        width: "100%",
        height: "100%",
        overflow: "visible",
        filter:
          fill > 0
            ? `drop-shadow(0 0 ${18 * fill}px ${accentColor})`
            : "none",
      }}
    >
      <defs>
        <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0.55" />
        </linearGradient>
      </defs>

      <g
        transform={`rotate(${tilt} 200 150)`}
        fill="none"
        stroke={strokeColor}
        strokeWidth={2.5}
        strokeLinejoin="round"
      >
        {/* keyboard deck */}
        <polygon points="40,205 360,205 392,255 8,255" fill={deckFill} />
        {/* trackpad */}
        <rect x="170" y="218" width="60" height="22" rx="4" />

        {/* screen lid */}
        <rect x="58" y="40" width="284" height="168" rx="10" />
        {/* screen inner / display */}
        <rect
          x="74"
          y="54"
          width="252"
          height="140"
          rx="5"
          fill={fill > 0 ? "url(#screenGrad)" : screenFill}
        />

        {/* wireframe UI content on the display */}
        <line x1="92" y1="78" x2="200" y2="78" />
        <line x1="92" y1="98" x2="308" y2="98" />
        <line x1="92" y1="118" x2="280" y2="118" />
        <rect x="92" y="140" width="90" height="36" rx="4" />
        <rect x="196" y="140" width="112" height="36" rx="4" />
      </g>
    </svg>
  );
};
