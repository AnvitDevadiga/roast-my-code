"use client";

import { useEffect, useState } from "react";

/** The tug of war: Mentor pulls left, Savage pulls right. `pSavage` is Flagsmith's win probability for Savage. */
export default function TugBar({ pSavage }: { pSavage: number | null }) {
  const target = pSavage ?? 0.5;
  const [shown, setShown] = useState(0.5);
  useEffect(() => {
    const t = setTimeout(() => setShown(target), 250);
    return () => clearTimeout(t);
  }, [target]);

  const savagePct = Math.round(target * 100);
  const mentorPct = 100 - savagePct;
  const leader = pSavage === null ? null : pSavage > 0.5 ? "savage" : "mentor";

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
        <div
          className={`absolute inset-y-0 left-0 bg-gradient-to-r from-mentor-deep to-mentor transition-[width] duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${leader === "mentor" ? "shadow-[0_0_30px_rgba(53,224,200,0.7)]" : ""}`}
          style={{ width: `${(1 - shown) * 100}%` }}
        />
        <div
          className={`absolute inset-y-0 right-0 bg-gradient-to-l from-savage-deep to-savage transition-[width] duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${leader === "savage" ? "shadow-[0_0_30px_rgba(255,107,61,0.8)]" : ""}`}
          style={{ width: `${shown * 100}%` }}
        />
        {/* the knot in the rope */}
        <div
          className="absolute top-1/2 h-9 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.9)] transition-[left] duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ left: `${(1 - shown) * 100}%` }}
        />
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-500">
        <span>← pulls toward mentor</span>
        <span>chance of being the better reviewer</span>
        <span>pulls toward savage →</span>
      </div>
    </div>
  );
}
