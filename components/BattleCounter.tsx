"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import CountUp from "./CountUp";
import type { War } from "@/lib/results";

export default function BattleCounter() {
  const [real, setReal] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch("/api/results")
        .then((r) => r.json() as Promise<War | { error: string }>)
        .then((d) => {
          if (alive && "variants" in d) {
            const total = d.variants.reduce((s, v) => s + v.users, 0);
            setReal(Math.max(0, total - d.seedUsers));
          }
        })
        .catch(() => {});
    load();
    const t = setInterval(load, 30_000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, []);

  if (real === null) return null;
  return (
    <Link
      href="/results"
      className="glass rise group mx-auto mt-8 flex w-fit items-center gap-3 rounded-full px-5 py-2.5 text-sm text-zinc-300 transition hover:-translate-y-0.5 hover:border-white/30"
    >
      <span className="live-dot" />
      {real >= 10 ? (
        <span>
          <b className="font-display text-lg text-white"><CountUp value={real} /></b> reviewers have joined the war
        </span>
      ) : (
        <span>The war just started. Be one of the first soldiers.</span>
      )}
      <span className="text-zinc-500 transition group-hover:translate-x-1 group-hover:text-white">→</span>
    </Link>
  );
}
