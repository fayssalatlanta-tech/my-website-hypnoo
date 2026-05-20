/**
 * Split-hemisphere wireframe brain — cyan left, magenta right.
 * Pure SVG (no raster) for fast load and neon lab aesthetic.
 */
export function WireframeBrain() {
  const leftPaths = [
    "M 88 48 C 52 62, 28 108, 32 168 C 36 218, 58 268, 88 298",
    "M 88 48 C 72 88, 48 118, 52 158 C 56 198, 68 238, 88 268",
    "M 72 72 C 48 98, 40 138, 44 178 C 48 218, 58 252, 72 278",
    "M 104 62 C 92 102, 78 142, 80 182 C 82 222, 90 258, 98 288",
    "M 60 120 C 42 148, 38 188, 42 228",
    "M 56 200 C 48 232, 52 268, 64 292",
    "M 96 108 C 86 148, 84 188, 88 228",
    "M 108 148 C 100 188, 102 228, 110 268",
  ];

  const rightPaths = [
    "M 232 48 C 268 62, 292 108, 288 168 C 284 218, 262 268, 232 298",
    "M 232 48 C 248 88, 272 118, 268 158 C 264 198, 252 238, 232 268",
    "M 248 72 C 272 98, 280 138, 276 178 C 272 218, 262 252, 248 278",
    "M 216 62 C 228 102, 242 142, 240 182 C 238 222, 230 258, 222 288",
    "M 260 120 C 278 148, 282 188, 278 228",
    "M 264 200 C 272 232, 268 268, 256 292",
    "M 224 108 C 234 148, 236 188, 232 228",
    "M 212 148 C 220 188, 218 228, 210 268",
  ];

  const centerBridge = [
    "M 160 56 C 160 120, 160 180, 160 248",
    "M 148 88 C 152 128, 168 128, 172 88",
    "M 148 200 C 152 240, 168 240, 172 200",
  ];

  return (
    <svg
      viewBox="0 0 320 360"
      className="lab-brain-svg h-auto w-full max-h-[min(52vw,22rem)]"
      role="img"
      aria-label="Wireframe brain schematic with cyan left hemisphere and magenta right hemisphere"
    >
      <defs>
        <linearGradient id="brainCenterFade" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#00F2FF" stopOpacity="0.35" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FF00E1" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      <ellipse
        cx="160"
        cy="178"
        rx="118"
        ry="132"
        fill="none"
        stroke="url(#brainCenterFade)"
        strokeWidth="0.75"
        opacity="0.4"
      />

      <g className="lab-brain-hemisphere-cyan">
        {leftPaths.map((d, i) => (
          <path key={`l-${i}`} d={d} />
        ))}
        {centerBridge.map((d, i) => (
          <path key={`c-l-${i}`} d={d} opacity="0.65" />
        ))}
      </g>

      <g className="lab-brain-hemisphere-magenta">
        {rightPaths.map((d, i) => (
          <path key={`r-${i}`} d={d} />
        ))}
      </g>
    </svg>
  );
}
