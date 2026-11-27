"use client";

import { useLayoutEffect, useRef } from "react";

/** Counts up by writing straight to the DOM (no per-frame React re-render). */
export default function CountUp({
  value,
  decimals = 0,
  suffix = "",
  duration = 900,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}) {
  const el = useRef<HTMLSpanElement>(null);
  const from = useRef<number | null>(null);
  const fmt = (n: number) => `${n.toFixed(decimals)}${suffix}`;

  useLayoutEffect(() => {
    const node = el.current;
    if (!node) return;
    if (from.current === null) {
      from.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? value : 0;
    }
    const f = from.current;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const v = f + (value - f) * (1 - Math.pow(1 - p, 3));
      from.current = v;
      node.textContent = fmt(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration, decimals, suffix]);

  // innerHTML so React never owns the text node we mutate; the server renders the real value.
  return <span ref={el} className="tabular-nums" dangerouslySetInnerHTML={{ __html: fmt(value) }} />;
}
