import React from "react";

/**
 * A stylised pair of hands reaching up from the bottom of the frame to
 * "hold" and tilt the laptop in the behind-the-scenes (bottom) panel.
 * Drawn as line-art so it matches the wireframe aesthetic.
 */
export const Hand: React.FC<{ tilt: number; accentColor: string }> = ({
  tilt,
  accentColor,
}) => {
  return (
    <svg
      viewBox="0 0 400 200"
      style={{ width: "100%", height: "100%", overflow: "visible" }}
    >
      <g
        fill="none"
        stroke={accentColor}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.9}
      >
        {/* left hand — rotates with the laptop tilt */}
        <g transform={`rotate(${tilt} 110 200)`}>
          <path d="M70 200 C66 150 74 120 96 116 C104 100 120 102 122 118 C132 104 146 110 144 126 C156 116 166 124 160 140 C168 138 174 148 168 160 C162 178 150 196 130 200 Z" />
          <line x1="96" y1="116" x2="100" y2="150" />
          <line x1="122" y1="118" x2="124" y2="150" />
          <line x1="144" y1="126" x2="144" y2="152" />
        </g>

        {/* right hand — mirrored */}
        <g transform={`rotate(${tilt} 290 200)`}>
          <path d="M330 200 C334 150 326 120 304 116 C296 100 280 102 278 118 C268 104 254 110 256 126 C244 116 234 124 240 140 C232 138 226 148 232 160 C238 178 250 196 270 200 Z" />
          <line x1="304" y1="116" x2="300" y2="150" />
          <line x1="278" y1="118" x2="276" y2="150" />
          <line x1="256" y1="126" x2="256" y2="152" />
        </g>
      </g>
    </svg>
  );
};
