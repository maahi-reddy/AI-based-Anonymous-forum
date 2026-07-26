// Procedurally generates a small abstract "mask" identicon from a seed string
// (username or "anon-<id>"). This is the app's signature visual: every voice,
// named or anonymous, shows up as a unique colorful mask rather than a photo.

const PALETTES = [
  ["#6C5CE7", "#D6F14C"],
  ["#FF6B6B", "#FFE38C"],
  ["#2FBFA0", "#D6F14C"],
  ["#5546C8", "#FF9F6C"],
  ["#E14F9C", "#8CE0FF"],
  ["#3A8DFF", "#D6F14C"],
];

function hashSeed(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h << 5) - h + seed.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export function maskFor(seed) {
  const h = hashSeed(String(seed || "anon"));
  const palette = PALETTES[h % PALETTES.length];
  const eyeGap = 6 + (h % 4);
  const browTilt = (h % 7) - 3;
  const shapeVariant = h % 3;

  const shapes = [
    // rounded blob
    "M8 15c0-4.2 3.5-7.5 8-7.5s8 3.3 8 7.5-3.5 9-8 9-8-4.8-8-9Z",
    // squarish rounded
    "M9 9h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2Z",
    // hex-ish
    "M16 6.5 27 12v8L16 25.5 5 20v-8Z",
  ];

  return { palette, eyeGap, browTilt, shape: shapes[shapeVariant] };
}

export function MaskSvg({ seed, size = 40, anonymous = false, className = "" }) {
  const { palette, eyeGap, browTilt, shape } = maskFor(seed);
  const cx = 16;
  const eyeY = 15;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={`mask-avatar ${anonymous ? "anon" : ""} ${className}`}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx={size / 4} fill={palette[0]} />
      <path d={shape} fill={palette[1]} />
      <g stroke="#14152B" strokeWidth="1.6" strokeLinecap="round">
        <line
          x1={cx - eyeGap - 2}
          y1={eyeY - 3 + browTilt / 4}
          x2={cx - eyeGap + 2}
          y2={eyeY - 3 - browTilt / 4}
        />
        <line
          x1={cx + eyeGap - 2}
          y1={eyeY - 3 - browTilt / 4}
          x2={cx + eyeGap + 2}
          y2={eyeY - 3 + browTilt / 4}
        />
      </g>
      <circle cx={cx - eyeGap} cy={eyeY} r="1.7" fill="#14152B" />
      <circle cx={cx + eyeGap} cy={eyeY} r="1.7" fill="#14152B" />
      {anonymous && (
        <rect x="6" y="19" width="20" height="3.2" rx="1.6" fill="#14152B" opacity="0.55" />
      )}
    </svg>
  );
}
