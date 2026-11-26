"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type V = { key: string; users: number; conversions: number; rate: number; lift?: number; ciLow?: number; ciHigh?: number; winProbability?: number };
type R = { asOf: string; status: string; decision: string | null; hypothesis: string; variants: V[]; error?: string };

const pct = (n: number, d = 1) => `${(n * 100).toFixed(d)}%`;
const NAMES: Record<string, string> = { control: "Kind mentor", savage: "Savage roast" };

export default function Results() {
  const [r, setR] = useState<R | null>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const load = () =>
      fetch("/api/results").then((x) => x.json()).then(setR).catch(() => {});
    load();
    const t = setInterval(load, 20000);
    return () => clearInterval(t);
  }, []);

  async function ship(winner: string) {
    const passphrase = prompt("Owner passphrase to approve rollout:");
    if (!passphrase) return;
    setMsg("");
    const res = await fetch("/api/ship", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ passphrase, winner }),
    });
    setMsg(res.ok ? "Shipped! The flag now serves the winner to everyone." : await res.text());
    if (res.ok) setTimeout(() => location.reload(), 1500);
  }

  const challenger = r?.variants.find((v) => v.winProbability !== undefined);
  const control = r?.variants.find((v) => v.key === "control");

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-5 px-4 py-12">
      <Link href="/" className="text-sm text-zinc-500 underline">← back to the app</Link>
      <h1 className="text-3xl font-bold tracking-tight">Live experiment ⚔️</h1>
      {!r && <p className="text-zinc-500">Loading…</p>}
      {r?.error && <p className="rounded-lg bg-red-950 p-3 text-sm text-red-300">{r.error}</p>}
      {r && !r.error && (
        <>
          <p className="text-zinc-400">
            <span className="text-zinc-200">Hypothesis:</span> {r.hypothesis}
          </p>
          <div className="grid grid-cols-2 gap-3">
            {r.variants.map((v) => (
              <div key={v.key} className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
                <div className="text-sm text-zinc-400">{NAMES[v.key] ?? v.key}</div>
                <div className="mt-1 text-3xl font-bold">{pct(v.rate)}</div>
                <div className="text-xs text-zinc-500">
                  {v.conversions} copied / {v.users} reviewed
                </div>
              </div>
            ))}
          </div>
          {challenger && control && (
            <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
              <div className="flex justify-between text-sm">
                <span>Chance &ldquo;{NAMES[challenger.key] ?? challenger.key}&rdquo; beats the mentor</span>
                <b>{pct(challenger.winProbability ?? 0, 0)}</b>
              </div>
              <div className="mt-2 h-3 overflow-hidden rounded bg-zinc-800">
                <div className="h-full bg-orange-400" style={{ width: pct(challenger.winProbability ?? 0, 0) }} />
              </div>
              <p className="mt-3 text-xs text-zinc-400">
                Lift {pct(challenger.lift ?? 0, 0)}, 95% credible interval {pct(challenger.ciLow ?? 0, 0)} to{" "}
                {pct(challenger.ciHigh ?? 0, 0)}. If the interval crosses 0%, it&apos;s not conclusive yet.
              </p>
            </div>
          )}
          <p className="text-xs text-zinc-500">
            Status: {r.status}
            {r.decision ? ` (shipped: ${r.decision})` : ""} · as of {new Date(r.asOf).toLocaleTimeString()}
          </p>
          {r.status === "running" && (
            <div className="flex gap-3">
              <button onClick={() => ship("variant")} className="rounded-lg bg-orange-400 px-4 py-2 text-sm font-semibold text-zinc-950">
                Ship the roast to everyone
              </button>
              <button onClick={() => ship("control")} className="rounded-lg border border-zinc-600 px-4 py-2 text-sm">
                Keep the mentor
              </button>
            </div>
          )}
          {msg && <p className="text-sm text-emerald-300">{msg}</p>}
        </>
      )}
    </main>
  );
}
