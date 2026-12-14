// Dubai skyline illustration for the hero (vector, ~3 KB, no photo of people).
// Buildings are drawn as simple shapes with lit windows; the Burj Khalifa is the tallest spire.

const towers: { x: number; w: number; h: number; top?: 'spire' | 'flat' | 'slant' }[] = [
  { x: 10, w: 34, h: 120 },
  { x: 50, w: 26, h: 170, top: 'spire' },
  { x: 82, w: 40, h: 140, top: 'slant' },
  { x: 130, w: 30, h: 210, top: 'spire' },
  { x: 168, w: 44, h: 160 },
  { x: 220, w: 28, h: 250, top: 'spire' },
  { x: 256, w: 38, h: 185, top: 'slant' },
  { x: 302, w: 32, h: 130 },
  // Burj Khalifa at 360
  { x: 430, w: 36, h: 230, top: 'spire' },
  { x: 474, w: 46, h: 175 },
  { x: 528, w: 30, h: 280, top: 'spire' },
  { x: 566, w: 42, h: 200, top: 'slant' },
  { x: 616, w: 28, h: 150 },
  { x: 652, w: 40, h: 240, top: 'spire' },
  { x: 700, w: 34, h: 165, top: 'slant' },
  { x: 742, w: 46, h: 205 },
  { x: 796, w: 26, h: 130, top: 'spire' },
  { x: 830, w: 40, h: 185, top: 'slant' },
  { x: 878, w: 32, h: 120 },
];

const GROUND = 400;

export function Skyline({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 920 470" preserveAspectRatio="xMaxYMax meet" className={className} aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a2552" />
          <stop offset="0.55" stopColor="#1d4f9c" />
          <stop offset="0.85" stopColor="#f29b4b" />
          <stop offset="1" stopColor="#f7c07a" />
        </linearGradient>
        <linearGradient id="bld" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#163f8c" />
          <stop offset="1" stopColor="#061a3d" />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f3170" />
          <stop offset="1" stopColor="#061a3d" />
        </linearGradient>
        <pattern id="win" width="8" height="10" patternUnits="userSpaceOnUse">
          <rect x="2" y="3" width="3" height="4" fill="#ffd58a" opacity="0.55" />
        </pattern>
      </defs>
      <circle cx="760" cy="300" r="46" fill="#ffd9a0" opacity="0.35" />
      {towers.map((t, i) => {
        const y = GROUND - t.h;
        return (
          <g key={i}>
            <rect x={t.x} y={y} width={t.w} height={t.h} fill="url(#bld)" />
            <rect x={t.x + 3} y={y + 8} width={t.w - 6} height={t.h - 12} fill="url(#win)" />
            {t.top === 'spire' && <path d={`M${t.x + t.w / 2 - 3} ${y} L${t.x + t.w / 2} ${y - 34} L${t.x + t.w / 2 + 3} ${y} Z`} fill="#163f8c" />}
            {t.top === 'slant' && <path d={`M${t.x} ${y} L${t.x + t.w} ${y - 18} L${t.x + t.w} ${y} Z`} fill="#163f8c" />}
          </g>
        );
      })}
      {/* Burj Khalifa: stepped tiers narrowing to a needle */}
      <g fill="url(#bld)">
        <rect x="350" y="250" width="64" height="150" />
        <rect x="358" y="175" width="48" height="80" />
        <rect x="366" y="110" width="32" height="70" />
        <rect x="373" y="60" width="18" height="55" />
        <path d="M378 60 L382 -10 L386 60 Z" />
      </g>
      <rect x="353" y="255" width="58" height="140" fill="url(#win)" />
      <rect x="361" y="180" width="42" height="72" fill="url(#win)" />
      <rect x="369" y="115" width="26" height="62" fill="url(#win)" />
      <rect y={GROUND} width="920" height="70" fill="url(#water)" />
      <g opacity="0.18">
        {towers.map((t, i) => (
          <rect key={i} x={t.x} y={GROUND} width={t.w} height={Math.min(t.h * 0.3, 70)} fill="#ffd58a" />
        ))}
      </g>
    </svg>
  );
}
