"use client";

import { useEffect, useState } from "react";

type Side = "mentor" | "savage";

const SAMPLE: Record<Side, { who: string; text: string }> = {
  mentor: {
    who: "Team Mentor",
    text: "Nice instinct keeping this compact! One thing to tighten: eval runs arbitrary code, so swap it for JSON.parse and wrap it in a try/catch.",
  },
  savage: {
    who: "Team Savage",
    text: "eval(input)? Bold. You built a remote-code-execution feature and filed it under “variable”. Use JSON.parse, add a try/catch, and light a candle for your server.",
  },
};

export default function HeroToggle() {
  const [side, setSide] = useState<Side>("mentor");
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setSide((s) => (s === "mentor" ? "savage" : "mentor")), 3400);
    return () => clearInterval(t);
  }, [auto]);

  const savage = side === "savage";
  const s = SAMPLE[side];

  return (
    <div className="flex flex-col items-center gap-6">
      <button
        type="button"
        role="switch"
        aria-checked={savage}
        aria-label="Switch between the mentor and savage reviewer previews"
        onClick={() => {
          setAuto(false);
          setSide(savage ? "mentor" : "savage");
        }}
        className="float group relative h-[84px] w-[236px] rounded-full p-1.5 outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        {/* two stacked tracks cross-fade (gradients can't transition) */}
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-mentor to-mentor-deep shadow-[0_0_60px_-8px_rgba(53,224,200,0.8)] transition-opacity duration-700" style={{ opacity: savage ? 0 : 1 }} />
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-savage-deep to-savage shadow-[0_0_60px_-8px_rgba(255,107,61,0.9)] transition-opacity duration-700" style={{ opacity: savage ? 1 : 0 }} />
        <span className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/30" />
        {/* the label sits on the open side, opposite the knob */}
        <span className="pointer-events-none absolute inset-y-0 right-7 flex items-center font-display text-sm font-bold tracking-widest text-ink/80 transition-opacity duration-500" style={{ opacity: savage ? 0 : 1 }}>
          MENTOR
        </span>
        <span className="pointer-events-none absolute inset-y-0 left-7 flex items-center font-display text-sm font-bold tracking-widest text-white/95 transition-opacity duration-500" style={{ opacity: savage ? 1 : 0 }}>
          SAVAGE
        </span>
        <span
          className="absolute top-1.5 grid h-[72px] w-[72px] place-items-center rounded-full bg-ink text-3xl shadow-[0_8px_30px_rgba(0,0,0,0.6)] transition-[left,transform] duration-700 ease-[cubic-bezier(0.68,-0.4,0.27,1.4)] group-active:scale-95"
          style={{ left: savage ? "calc(100% - 78px)" : "6px" }}
        >
          <span key={side} className="fade-swap">{savage ? "🔥" : "🙂"}</span>
        </span>
      </button>

      <div className="glass min-h-[132px] w-full max-w-xl rounded-2xl p-5 text-left">
        <div key={side} className="fade-swap">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest" style={{ color: savage ? "var(--color-savage)" : "var(--color-mentor)" }}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: "currentColor" }} />
            {s.who} on <code className="font-mono normal-case tracking-normal text-zinc-300">eval(input)</code>
          </div>
          <p className="text-[15px] leading-relaxed text-zinc-200">{s.text}</p>
        </div>
      </div>
    </div>
  );
}
