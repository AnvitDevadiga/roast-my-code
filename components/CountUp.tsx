"use client";

import { useLayoutEffect, useRef, useState } from "react";

export default function CountUp({
  value,
  decimals = 0,
  suffix = "",
  duration = 1200,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}) {
  // Server-render (and no-JS) the real number; replay the count-up from 0 after hydration.
  const [n, setN] = useState(value);
  const from = useRef<number | null>(null);
  useLayoutEffect(() => {
    if (from.current === null) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      from.current = reduce ? value : 0;
    }
    const start = performance.now();
    const f = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const v = f + (value - f) * (1 - Math.pow(1 - p, 3));
      from.current = v;
      setN(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setN(f);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);
  return (
    <span className="tabular-nums">
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}
