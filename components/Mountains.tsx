/** Static mountain strip that grounds the bottom of every page. */
export default function Mountains() {
  return (
    <svg className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[260px] w-full" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden role="presentation">
      <path d="M0 130 L120 60 L230 110 L360 30 L470 100 L600 45 L740 110 L880 25 L1010 100 L1120 50 L1200 95 L1200 260 L0 260Z" fill="#2d2106" />
      <path d="M0 130 L120 60 L230 110 L360 30 L470 100 L600 45 L740 110 L880 25 L1010 100 L1120 50 L1200 95" fill="none" stroke="#ffd333" strokeOpacity="0.28" strokeWidth="2" />
      <path d="M0 185 L150 125 L260 170 L400 110 L540 180 L680 120 L820 180 L960 115 L1090 170 L1200 130 L1200 260 L0 260Z" fill="#1a1305" />
      <path d="M0 185 L150 125 L260 170 L400 110 L540 180 L680 120 L820 180 L960 115 L1090 170 L1200 130" fill="none" stroke="#ffd333" strokeOpacity="0.16" strokeWidth="2" />
    </svg>
  );
}
