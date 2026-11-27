/**
 * Flat-vector scene: two reviewer pods (Mentor and Savage) face off over yellow mountains.
 * The artwork is 2400 units wide (-600..1800) so on wide screens it keeps its proportions
 * instead of zooming in. Static SVG; only the two pods float, with transform-only animation.
 */
type Pt = [number, number];

// One 1200-unit period of each ridge; tiled so the scene extends past both edges.
const FAR: Pt[] = [[0, 560], [120, 470], [230, 530], [360, 430], [470, 520], [600, 455], [740, 530], [880, 440], [1010, 520], [1120, 460]];
const MID: Pt[] = [[0, 615], [150, 545], [260, 595], [400, 525], [540, 605], [680, 540], [820, 605], [960, 535], [1090, 595]];

function tile(pts: Pt[]): Pt[] {
  const out: Pt[] = [];
  for (let t = -1; t <= 1; t++) for (const [x, y] of pts) out.push([x + t * 1200, y]);
  out.push([2400, pts[0][1]]);
  return out;
}
const line = (a: Pt[]) => a.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
const area = (a: Pt[]) => `${line(a)} L${a[a.length - 1][0]} 720 L${a[0][0]} 720Z`;

const farT = tile(FAR);
const midT = tile(MID);

// Deterministic star field (same on server and client).
const STARS: [number, number, number][] = (() => {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: 56 }, () => [-600 + rnd() * 2400, 20 + rnd() * 400, rnd() > 0.7 ? 2 : 1.4] as [number, number, number]);
})();

export default function HeroScene({
  className = "",
  banner = false,
  savageProb = 0.5,
}: {
  className?: string;
  banner?: boolean;
  /** Flagsmith's win probability for Savage: the leading pod is drawn larger. */
  savageProb?: number;
}) {
  const sSavage = 1 + (savageProb - 0.5) * 0.26;
  const sMentor = 1 - (savageProb - 0.5) * 0.26;
  return (
    <svg
      className={className}
      viewBox={banner ? "-600 372 2400 330" : "-600 0 2400 720"}
      preserveAspectRatio={banner ? "xMidYMid slice" : "xMidYMax slice"}
      aria-hidden
      role="presentation"
    >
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

      <rect x="-600" width="2400" height="720" fill="url(#sky)" />
      <circle cx="600" cy="470" r="340" fill="url(#halo)" />
      {STARS.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fff4c2" opacity={0.75} />
      ))}
      {/* moon */}
      <circle cx="1030" cy="150" r="46" fill="#fff4c2" />
      <circle cx="1015" cy="138" r="9" fill="#e8d58a" />
      <circle cx="1046" cy="168" r="6" fill="#e8d58a" />
      <circle cx="1040" cy="132" r="4" fill="#e8d58a" />

      {/* far, mid and near ridges */}
      <path d={area(farT)} fill="#6a4c09" />
      <path d={line(farT)} fill="none" stroke="#ffd333" strokeOpacity="0.45" strokeWidth="2" />
      <path d={area(midT)} fill="#3f2d07" />
      <path d={line(midT)} fill="none" stroke="#ffd333" strokeOpacity="0.25" strokeWidth="2" />
      <path d="M-600 672 C-200 640 130 686 520 668 S860 640 1200 672 S1560 690 1800 664 L1800 720 L-600 720Z" fill="#120d03" />

      {/* floating cubes */}
      <g>
        <rect x="190" y="360" width="26" height="26" rx="4" fill="#ffd333" transform="rotate(18 203 373)" />
        <rect x="960" y="400" width="22" height="22" rx="4" fill="#ff5a3c" transform="rotate(-24 971 411)" />
        <rect x="320" y="500" width="16" height="16" rx="3" fill="#fff4c2" transform="rotate(30 328 508)" />
        <rect x="880" y="510" width="18" height="18" rx="3" fill="#ffd333" transform="rotate(12 889 519)" />
        <rect x="120" y="520" width="14" height="14" rx="3" fill="#ff5a3c" transform="rotate(-10 127 527)" />
        <rect x="-180" y="430" width="20" height="20" rx="3" fill="#ffd333" transform="rotate(22 -170 440)" />
        <rect x="1380" y="450" width="20" height="20" rx="3" fill="#ff5a3c" transform="rotate(-18 1390 460)" />
        <rect x="1560" y="380" width="16" height="16" rx="3" fill="#fff4c2" transform="rotate(35 1568 388)" />
      </g>

      {/* the clash */}
      <polygon points="606,408 574,492 600,492 586,560 634,472 606,472 626,408" fill="url(#bolt)" />

      {/* Team Mentor */}
      <g transform="translate(490 490)">
        <g transform={`scale(${sMentor.toFixed(3)})`}>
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
      </g>

      {/* Team Savage */}
      <g transform="translate(710 490)">
        <g transform={`scale(${sSavage.toFixed(3)})`}>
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
      </g>
    </svg>
  );
}
