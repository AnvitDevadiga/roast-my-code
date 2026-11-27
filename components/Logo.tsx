export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <defs>
        <linearGradient id="lg" x1="0" x2="1">
          <stop offset="0" stopColor="#35e0c8" />
          <stop offset="1" stopColor="#ff6b3d" />
        </linearGradient>
      </defs>
      <rect x="4" y="18" width="56" height="28" rx="14" fill="url(#lg)" />
      <circle cx="46" cy="32" r="10" fill="#07070c" />
    </svg>
  );
}
