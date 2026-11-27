"use client";

import { useEffect, useState } from "react";
import CountUp from "./CountUp";
import TugBar from "./TugBar";
import LiftInterval from "./LiftInterval";
import { MentorPod, SavagePod } from "./Pod";
import type { Variant, War } from "@/lib/results";

type Payload = War | { error: string };

const pct = (n: number, d = 0) => `${(n * 100).toFixed(d)}%`;

function verdict(s?: Variant, c?: Variant) {
  if (!s || !c || s.winProbability === undefined) {
    return {
      tone: "wait" as const,
      title: "Still collecting data",
      body: "Flagsmith needs at least 50 reviewers and 5 copies on each side before it will compare them. Every review you run moves the war forward.",
    };
  }
  const p = s.winProbability;
  const crosses = (s.ciLow ?? 0) <= 0 && (s.ciHigh ?? 0) >= 0;
  if (p >= 0.95) {
    return { tone: "savage" as const, title: "Savage is winning, decisively", body: `Flagsmith gives the roast a ${pct(p)} chance of being the better reviewer. That clears the 95% bar.` };
  }
  if (p <= 0.05) {
    return { tone: "mentor" as const, title: "Mentor is winning, decisively", body: `The mentor has a ${pct(1 - p)} chance of being the better reviewer. That clears the 95% bar.` };
  }
  return {
    tone: "wait" as const,
    title: "Too close to call",
    body: `${p >= 0.5 ? "Savage" : "Mentor"} leads at ${pct(Math.max(p, 1 - p))}, but ${crosses ? "the 95% credible interval still includes zero" : "it hasn't reached 95% yet"}, so this isn't a conclusion. More real traffic is what settles it.`,
  };
}

function Card({ v, side }: { v?: Variant; side: "mentor" | "savage" }) {
  const c = side === "mentor" ? "text-mentor" : "text-savage";
  const glow = side === "mentor" ? "from-mentor/10" : "from-savage/10";
  return (
    <div className={`card relative overflow-hidden rounded-2xl p-5`}>
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${glow} to-transparent`} />
      <div className="absolute right-3 top-3">{side === "mentor" ? <MentorPod size={64} /> : <SavagePod size={64} />}</div>
      <div className="relative">
        <div className={`font-display text-xs font-bold uppercase tracking-[0.2em] ${c}`}>{side === "mentor" ? "Team Mentor" : "Team Savage"}</div>
        <div className="mt-2 font-display text-5xl font-bold">
          {v ? <CountUp value={v.rate * 100} decimals={1} suffix="%" /> : "–"}
        </div>
        <div className="text-sm text-zinc-400">copy rate</div>
        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-3 text-sm">
          <div>
            <div className="font-display text-xl font-bold">{v ? <CountUp value={v.users} /> : "–"}</div>
            <div className="text-xs text-zinc-500">reviews delivered</div>
          </div>
          <div>
            <div className="font-display text-xl font-bold">{v ? <CountUp value={v.conversions} /> : "–"}</div>
            <div className="text-xs text-zinc-500">reviews copied</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WarRoom({ initial }: { initial: War | null }) {
  const [r, setR] = useState<Payload | null>(initial);
  const [msg, setMsg] = useState("");
  const [pass, setPass] = useState("");
  const [shipping, setShipping] = useState(false);
  useEffect(() => {
    const load = () =>
      fetch("/api/results")
        .then((x) => x.json() as Promise<Payload>)
        .then((d) => ("variants" in d ? setR(d) : setR((p) => p ?? d)))
        .catch(() => {});
    if (!initial) load();
    const t = setInterval(load, 20_000);
    return () => clearInterval(t);
  }, [initial]);

  async function ship(winner: "variant" | "control") {
    setShipping(true);
    setMsg("");
    try {
      const res = await fetch("/api/ship", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ passphrase: pass, winner }),
      });
      setMsg(res.ok ? "Shipped! The flag now serves the winner to everyone." : await res.text());
      if (res.ok) setTimeout(() => location.reload(), 1500);
    } finally {
      setShipping(false);
    }
  }

  if (!r || "error" in r) {
    return (
      <p role="alert" className="card rounded-2xl p-6 text-center text-zinc-300">
        {r?.error ?? "Results are temporarily unavailable."} Try again in a moment.
      </p>
    );
  }

  const savage = r.variants.find((v) => v.key === "savage");
  const control = r.variants.find((v) => v.key === "control");
  const total = r.variants.reduce((s, v) => s + v.users, 0);
  const real = Math.max(0, total - r.seedUsers);
  const v = verdict(savage, control);
  const done = r.status === "completed";

  return (
    <div className="space-y-6">
      <div className="rise flex flex-wrap items-center gap-3">
        <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-widest ${done ? "border-white/20 text-zinc-300" : "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"}`}>
          {!done && <span className="live-dot" />}
          {done ? `Ended${r.decision ? ` · ${r.decision} shipped` : ""}` : "Live"}
        </span>
        {r.asOf && (
          <span className="text-xs text-zinc-500">
            updated <time dateTime={r.asOf} suppressHydrationWarning>{new Date(r.asOf).toLocaleTimeString()}</time>
          </span>
        )}
      </div>

      <section className="card rise rise-1 rounded-3xl p-6 sm:p-8">
        <TugBar pSavage={savage?.winProbability ?? null} />
      </section>

      <div className="rise rise-2 grid gap-4 sm:grid-cols-2">
        <Card v={control} side="mentor" />
        <Card v={savage} side="savage" />
      </div>

      <section className={`card rise rise-3 rounded-2xl p-6 ${v.tone === "savage" ? "ring-1 ring-savage/40" : v.tone === "mentor" ? "ring-1 ring-mentor/40" : ""}`}>
        <h2 className="font-display text-xl font-bold">{v.title}</h2>
        <p className="mt-2 leading-relaxed text-zinc-300">{v.body}</p>
        {savage?.lift !== undefined && savage.ciLow !== undefined && savage.ciHigh !== undefined && (
          <LiftInterval lift={savage.lift} low={savage.ciLow} high={savage.ciHigh} />
        )}
        {savage?.lift !== undefined && (
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
            <div className="rounded-xl bg-white/5 p-3">
              <dt className="text-xs text-zinc-500">Savage lift vs mentor</dt>
              <dd className="font-display text-lg font-bold">{savage.lift >= 0 ? "+" : ""}{pct(savage.lift)}</dd>
            </div>
            <div className="rounded-xl bg-white/5 p-3">
              <dt className="text-xs text-zinc-500">95% credible interval</dt>
              <dd className="font-display text-lg font-bold">{pct(savage.ciLow ?? 0)} to {pct(savage.ciHigh ?? 0)}</dd>
            </div>
            <div className="col-span-2 rounded-xl bg-white/5 p-3 sm:col-span-1">
              <dt className="text-xs text-zinc-500">Win probability</dt>
              <dd className="font-display text-lg font-bold">{pct(savage.winProbability ?? 0, 1)}</dd>
            </div>
          </dl>
        )}
      </section>

      <section className="card rise rise-4 rounded-2xl p-6">
        <h2 className="font-display text-lg font-bold">Where this data comes from</h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          <b className="text-zinc-200">{total}</b> visitors are enrolled so far. <b className="text-zinc-200">{r.seedUsers}</b> of them are a{" "}
          <b className="text-zinc-200">simulated seed</b> I ran through the real Flagsmith SDK to test the pipeline, using conversion rates I assumed. That leaves about{" "}
          <b className="text-zinc-200">{real}</b> real visitors (including my own testing). Treat the numbers above as provisional until real traffic outweighs the seed.
        </p>
      </section>

      <section className="card rounded-2xl p-6">
        <h2 className="font-display text-lg font-bold">How the war works</h2>
        <ol className="mt-3 grid gap-3 text-sm text-zinc-400 sm:grid-cols-2">
          <li><b className="text-zinc-200">1 · The flag.</b> A multivariate Flagsmith flag whose value is the reviewer&apos;s system prompt.</li>
          <li><b className="text-zinc-200">2 · The split.</b> Every visitor is bucketed 50/50 server-side, and the exposure is logged.</li>
          <li><b className="text-zinc-200">3 · The metric.</b> Did they copy the review? That event is the only thing that scores.</li>
          <li><b className="text-zinc-200">4 · The winner.</b> When the evidence is strong, the owner ships it through the same flag. No redeploy.</li>
        </ol>
      </section>

      {!done && (
        <details className="card rounded-2xl p-5 text-sm">
          <summary className="cursor-pointer select-none text-zinc-400 hover:text-white">Owner controls</summary>
          <form
            className="mt-4 flex flex-col gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              ship("variant");
            }}
          >
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="Owner passphrase"
              autoComplete="off"
              aria-label="Owner passphrase"
              className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 outline-none focus:border-white/40"
            />
            <div className="flex flex-wrap gap-3">
              <button disabled={shipping || !pass} className="btn-fire rounded-lg px-4 py-2 text-sm">Ship the roast to everyone</button>
              <button type="button" disabled={shipping || !pass} onClick={() => ship("control")} className="rounded-lg border border-white/20 px-4 py-2 text-sm hover:bg-white/10 disabled:opacity-50">
                Keep the mentor
              </button>
            </div>
            {msg && <p role="status" className="text-emerald-300">{msg}</p>}
          </form>
        </details>
      )}
    </div>
  );
}
