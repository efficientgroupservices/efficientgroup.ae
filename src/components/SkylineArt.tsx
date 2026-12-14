// Thin-line Dubai skyline used as decoration (about section, "Why choose" box, footer).
export function SkylineArt({ className = '', stroke = 'currentColor' }: { className?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 320 160" className={className} fill="none" stroke={stroke} strokeWidth="1.2" aria-hidden="true">
      <path d="M0 158h320" />
      <path d="M8 158V120h14v38M26 158V104h12v54M42 158V128h10v30" />
      <path d="M58 158V92l8-8 8 8v66M80 158V112h14v46" />
      {/* Burj Khalifa */}
      <path d="M150 158V96h20v62M154 96V62h12v34M157 62V34h6v28M159.5 34V2M157 48h6M154 80h12M150 120h20" />
      <path d="M100 158V76h16v82M104 76l4-10 4 10M120 158V100h18v58M124 100v-8h10v8" />
      <path d="M178 158V88h16v70M182 88V78h8v10M200 158V70l9-12 9 12v88M224 158V106h14v52" />
      <path d="M244 158V84c8 0 14 6 14 14v60M264 158V118h12v40M282 158V96h14v62M286 96v-10h6v10M300 158V126h12v32" />
      <g strokeWidth="0.8" opacity="0.7">
        <path d="M104 90h8M104 104h8M104 118h8M104 132h8M204 82h10M204 96h10M204 110h10M204 124h10M286 108h6M286 122h6M286 136h6" />
      </g>
    </svg>
  );
}
