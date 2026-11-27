/** Shows Savage's lift over Mentor as a 95% credible interval against the "no difference" line. */
export default function LiftInterval({ lift, low, high }: { lift: number; low: number; high: number }) {
  const min = Math.min(low, -0.15) - 0.1;
  const max = Math.max(high, 0.15) + 0.1;
  const pos = (v: number) => `${((v - min) / (max - min)) * 100}%`;
  const crosses = low <= 0 && high >= 0;
  const pct = (v: number) => `${v >= 0 ? "+" : ""}${Math.round(v * 100)}%`;
  const tone = crosses ? "bg-zinc-500/60" : high < 0 ? "bg-mentor" : "bg-savage";

  return (
    <figure className="mt-5">
      <div className="relative h-[68px] rounded-xl bg-white/5">
        {/* zero line */}
        <div className="absolute inset-y-3 w-px bg-white/50" style={{ left: pos(0) }} />
        <span className="absolute top-1 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-widest text-zinc-400" style={{ left: pos(0) }}>
          no difference
        </span>
        {/* interval */}
        <div className={`absolute top-[34px] h-3 rounded-full ${tone}`} style={{ left: pos(low), width: `calc(${pos(high)} - ${pos(low)})` }} />
        {/* point estimate */}
        <div className="absolute top-[30px] h-5 w-1.5 -translate-x-1/2 rounded-full bg-white" style={{ left: pos(lift) }} />
        <span className="absolute bottom-0.5 -translate-x-1/2 font-mono text-[10px] text-zinc-400" style={{ left: pos(low) }}>{pct(low)}</span>
        <span className="absolute bottom-0.5 -translate-x-1/2 font-mono text-[10px] text-zinc-400" style={{ left: pos(high) }}>{pct(high)}</span>
      </div>
      <figcaption className="mt-2 text-xs leading-relaxed text-zinc-500">
        The bar is the 95% credible interval for Savage&apos;s lift over Mentor; the white tick is the best estimate ({pct(lift)}).
        {crosses
          ? " It crosses the zero line, so the data can't yet rule out 'no difference'."
          : high < 0
            ? " It sits entirely left of zero: Mentor is ahead."
            : " It sits entirely right of zero: Savage is ahead."}
      </figcaption>
    </figure>
  );
}
