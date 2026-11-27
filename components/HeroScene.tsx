/**
 * Flat-vector scene: two reviewer pods (Mentor and Savage) face off over yellow mountains.
 * Static SVG; only the two pods float, using transform-only CSS animation.
 */
export default function HeroScene({ className = "" }: { className?: string }) {
  const stars: [number, number, number][] = [
    [80, 70, 2], [190, 130, 1.5], [300, 60, 2], [420, 150, 1.5], [520, 80, 1.5], [660, 50, 2], [760, 140, 1.5],
    [850, 90, 2], [930, 40, 1.5], [1090, 110, 2], [1150, 60, 1.5], [140, 220, 1.5], [350, 250, 2], [980, 230, 1.5],
    [1120, 240, 2], [60, 300, 1.5], [250, 330, 1.5], [1040, 320, 1.5], [600, 130, 1.5], [470, 40, 1.5],
  ];
  return (
    <svg className={className} viewBox="0 0 1200 720" preserveAspectRatio="xMidYMax slice" aria-hidden role="presentation">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#090702" />
          <stop offset="0.55" stopColor="#1f1704" />
          <stop offset="1" stopColor="#5c4207" />
        </linearGradient>
        <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd333" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ffd333" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="yel" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff4c2" />
          <stop offset="0.45" stopColor="#ffd333" />
          <stop offset="1" stopColor="#b98a00" />
        </radialGradient>
        <radialGradient id="cor" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffb39c" />
          <stop offset="0.45" stopColor="#ff5a3c" />
          <stop offset="1" stopColor="#a8200f" />
        </radialGradient>
        <linearGradient id="bolt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd333" />
          <stop offset="1" stopColor="#ff5a3c" />
        </linearGradient>
      </defs>

      <rect width="1200" height="720" fill="url(#sky)" />
      <circle cx="600" cy="430" r="330" fill="url(#halo)" />
      {stars.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fff4c2" opacity={0.75} />
      ))}
      {/* moon */}
      <circle cx="1020" cy="150" r="46" fill="#fff4c2" />
      <circle cx="1005" cy="138" r="9" fill="#e8d58a" />
      <circle cx="1036" cy="168" r="6" fill="#e8d58a" />
      <circle cx="1030" cy="132" r="4" fill="#e8d58a" />

      {/* far, mid and near ridges */}
      <path d="M0 560 L120 470 L230 530 L360 430 L470 520 L600 455 L740 530 L880 440 L1010 520 L1120 460 L1200 510 L1200 720 L0 720Z" fill="#6a4c09" />
      <path d="M0 560 L120 470 L230 530 L360 430 L470 520 L600 455 L740 530 L880 440 L1010 520 L1120 460 L1200 510" fill="none" stroke="#ffd333" strokeOpacity="0.45" strokeWidth="2" />
      <path d="M0 615 L150 545 L260 595 L400 525 L540 605 L680 540 L820 605 L960 535 L1090 595 L1200 555 L1200 720 L0 720Z" fill="#3f2d07" />
      <path d="M0 615 L150 545 L260 595 L400 525 L540 605 L680 540 L820 605 L960 535 L1090 595 L1200 555" fill="none" stroke="#ffd333" strokeOpacity="0.25" strokeWidth="2" />
      <path d="M0 668 C200 640 330 686 520 668 S860 640 1200 672 L1200 720 L0 720Z" fill="#120d03" />

      {/* floating cubes */}
      <g>
        <rect x="190" y="330" width="26" height="26" rx="4" fill="#ffd333" transform="rotate(18 203 343)" />
        <rect x="960" y="360" width="22" height="22" rx="4" fill="#ff5a3c" transform="rotate(-24 971 371)" />
        <rect x="300" y="460" width="16" height="16" rx="3" fill="#fff4c2" transform="rotate(30 308 468)" />
        <rect x="880" y="470" width="18" height="18" rx="3" fill="#ffd333" transform="rotate(12 889 479)" />
        <rect x="110" y="480" width="14" height="14" rx="3" fill="#ff5a3c" transform="rotate(-10 117 487)" />
      </g>

      {/* the clash */}
      <polygon points="606,368 574,452 600,452 586,520 634,432 606,432 626,368" fill="url(#bolt)" />

      {/* Team Mentor */}
      <g transform="translate(490 450)">
        <g className="pod">
          <ellipse cx="0" cy="124" rx="58" ry="8" fill="#000" opacity="0.35" />
          <rect x="-3" y="-96" width="6" height="24" rx="3" fill="#ffd333" />
          <circle cx="0" cy="-98" r="7" fill="#fff4c2" />
          <circle cx="0" cy="0" r="74" fill="url(#yel)" />
          <rect x="-48" y="-24" width="96" height="50" rx="25" fill="#1a1305" />
          <path d="M-36 -14 q6 -6 16 -6" stroke="#fff" strokeOpacity="0.25" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M-28 4 q8 -13 17 0" stroke="#ffd333" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M11 4 q8 -13 17 0" stroke="#ffd333" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M-12 14 q12 10 24 0" stroke="#ffd333" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      </g>

      {/* Team Savage */}
      <g transform="translate(710 450)">
        <g className="pod pod-b">
          <ellipse cx="0" cy="124" rx="58" ry="8" fill="#000" opacity="0.35" />
          <polygon points="-44,-52 -34,-92 -14,-66" fill="#a8200f" />
          <polygon points="44,-52 34,-92 14,-66" fill="#a8200f" />
          <circle cx="0" cy="0" r="74" fill="url(#cor)" />
          <rect x="-48" y="-24" width="96" height="50" rx="25" fill="#1a1305" />
          <path d="M-36 -14 q6 -6 16 -6" stroke="#fff" strokeOpacity="0.25" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M-30 -6 L-10 4" stroke="#ff5a3c" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M30 -6 L10 4" stroke="#ff5a3c" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M-14 17 l5 -6 l5 6 l5 -6 l5 6 l5 -6 l4 6" stroke="#ff5a3c" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}
