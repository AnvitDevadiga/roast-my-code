/** Small mascot versions of the two reviewer pods (static SVG). */
export function MentorPod({ size = 72 }: { size?: number }) {
  return (
    <svg width={size} height={Math.round(size * 1.09)} viewBox="-90 -112 180 196" aria-hidden role="presentation">
      <defs>
        <radialGradient id="pmY" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff4c2" />
          <stop offset="0.45" stopColor="#ffd333" />
          <stop offset="1" stopColor="#b98a00" />
        </radialGradient>
      </defs>
      <rect x="-3" y="-96" width="6" height="24" rx="3" fill="#ffd333" />
      <circle cx="0" cy="-98" r="7" fill="#fff4c2" />
      <circle r="74" fill="url(#pmY)" />
      <rect x="-48" y="-24" width="96" height="50" rx="25" fill="#1a1305" />
      <path d="M-28 4 q8 -13 17 0" stroke="#ffd333" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M11 4 q8 -13 17 0" stroke="#ffd333" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M-12 14 q12 10 24 0" stroke="#ffd333" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function SavagePod({ size = 72 }: { size?: number }) {
  return (
    <svg width={size} height={Math.round(size * 1.09)} viewBox="-90 -112 180 196" aria-hidden role="presentation">
      <defs>
        <radialGradient id="pmC" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffb39c" />
          <stop offset="0.45" stopColor="#ff5a3c" />
          <stop offset="1" stopColor="#a8200f" />
        </radialGradient>
      </defs>
      <polygon points="-44,-52 -34,-92 -14,-66" fill="#a8200f" />
      <polygon points="44,-52 34,-92 14,-66" fill="#a8200f" />
      <circle r="74" fill="url(#pmC)" />
      <rect x="-48" y="-24" width="96" height="50" rx="25" fill="#1a1305" />
      <path d="M-30 -6 L-10 4" stroke="#ff5a3c" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M30 -6 L10 4" stroke="#ff5a3c" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M-14 17 l5 -6 l5 6 l5 -6 l5 6 l5 -6 l4 6" stroke="#ff5a3c" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
