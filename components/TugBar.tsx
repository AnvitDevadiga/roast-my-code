"use client";

import { useEffect, useState } from "react";

/** The tug of war: Mentor pulls left, Savage pulls right. `pSavage` is Flagsmith's win probability for Savage. */
export default function TugBar({ pSavage }: { pSavage: number | null }) {
  const target = pSavage ?? 0.5;
  const [shown, setShown] = useState(0.5);
  useEffect(() => {
    const t = setTimeout(() => setShown(target), 200);
    return () => clearTimeout(t);
  }, [target]);

  const savagePct = Math.round(target * 100);
  const mentorPct = 100 - savagePct;
  const ease = "transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <div>
      <div className="mb-3 flex items-end justify-between font-display">
        <div className="text-left">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-mentor">Team Mentor</div>
          <div className="text-4xl font-bold tabular-nums sm:text-5xl">{pSavage === null ? "–" : `${mentorPct}%`}</div>
        </div>
        <div className="text-right">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-savage">Team Savage</div>
          <div className="text-4xl font-bold tabular-nums sm:text-5xl">{pSavage === null ? "–" : `${savagePct}%`}</div>
        </div>
      </div>

      <div
        className="relative h-6 overflow-hidden rounded-full bg-white/5 ring-1 ring-white/10"
        role="img"
        aria-label={pSavage === null ? "Collecting data" : `Savage has a ${savagePct}% chance of beating Mentor`}
      >
        <div className={`absolute inset-0 origin-left bg-mentor ${ease}`} style={{ transform: `scaleX(${1 - shown})` }} />
        <div className={`absolute inset-0 origin-right bg-savage ${ease}`} style={{ transform: `scaleX(${shown})` }} />
        {/* the knot in the rope */}
        <div className="absolute inset-0">
          <div
            className="absolute top-0 h-full w-1.5 -translate-x-1/2 rounded-full bg-white transition-[left] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ left: `${(1 - shown) * 100}%` }}
          />
        </div>
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-500">
        <span>← mentor</span>
        <span>chance of being the better reviewer</span>
        <span>savage →</span>
      </div>
    </div>
  );
}
