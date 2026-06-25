# Split-Screen Wireframe → Colour Reveal (Remotion)

A 5-second, code-driven recreation of the "human-meets-wireframe" split-screen
look: a behind-the-scenes rig tilts a laptop while the top "output" panel snaps
from line-art wireframe into a solid, colour-filled render on a `3 · 2 · 1 ·
ACTION` cue.

This is built with [Remotion](https://www.remotion.dev) — videos as React code.
Remotion is **not** an MCP server or a live canvas Claude drives; the whole
animation is defined in the `src/` components and rendered to MP4 by the
Remotion CLI.

## Layout

| Panel | Role | Notes |
|-------|------|-------|
| Top | **Output** | the stylised laptop; wireframe until the reveal frame |
| Bottom | **Behind the scenes** | hands tilt a wireframe laptop rig |

A single shared `tilt` value drives both laptops *and* the hands, so the output
panel stays perfectly in sync with the rig below it.

## Timeline (30 fps, 150 frames)

- `0:00 – 0:01.5` — both panels are clean wireframe outlines, rig held still
- `0:01.5 – 0:03` — `3 · 2 · 1` countdown beats (half a second each)
- `0:03` (frame 90) — **ACTION**: the top laptop snaps from wireframe to a
  colour-filled, glowing render over ~12 frames, and the rig begins to tilt

## Tweak it

Both knobs are `defaultProps` in `src/Root.tsx` and are editable live in the
Remotion Studio sidebar:

- `accentColor` — the highlight / glow colour (default `#22d3ee`)
- `revealFrame` — the frame the wireframe snaps to colour (default `90`)

## Commands

```bash
npm install        # one-time
npm run dev        # open Remotion Studio to scrub/preview
npm run still      # render a single PNG to out/frame.png
npm run render     # render the full MP4 to out/split-screen.mp4
```

## Files

- `src/Root.tsx` — registers the `SplitScreen` composition + default props
- `src/SplitScreen.tsx` — layout, shared tilt, wireframe→colour timing
- `src/Laptop.tsx` — SVG laptop (wireframe stroke + colour fill states)
- `src/Hand.tsx` — SVG hands that tilt the rig
- `src/Countdown.tsx` — `3 · 2 · 1 · ACTION` overlay
