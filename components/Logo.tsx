/** Toggle War mark: a simple yellow joystick. */
export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <rect x="9" y="42" width="46" height="14" rx="7" fill="#ffd333" />
      <rect x="15" y="47" width="10" height="4" rx="2" fill="#0b0903" opacity="0.55" />
      <circle cx="46" cy="49" r="3" fill="#0b0903" opacity="0.55" />
      <g transform="rotate(-16 32 44)">
        <rect x="29" y="17" width="6" height="28" rx="3" fill="#ffd333" />
        <circle cx="32" cy="15" r="11" fill="#ffd333" />
        <circle cx="28" cy="11.5" r="3.2" fill="#fff4c2" opacity="0.85" />
      </g>
    </svg>
  );
}
