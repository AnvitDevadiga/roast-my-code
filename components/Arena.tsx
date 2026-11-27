"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { MentorPod, SavagePod } from "./Pod";

const EXAMPLES: { label: string; code: string }[] = [
  {
    label: "Python default arg",
    code: `def add_item(item, items=[]):\n    items.append(item)\n    return items\n\nprint(add_item(1))\nprint(add_item(2))`,
  },
  {
    label: "Async bug",
    code: `function getUser(id) {\n  var user = null;\n  fetch('/api/users/' + id).then(r => r.json()).then(d => { user = d });\n  return user;\n}`,
  },
  {
    label: "SQL string",
    code: `app.get('/user', (req, res) => {\n  db.query("SELECT * FROM users WHERE name = '" + req.query.name + "'", (e, rows) => res.json(rows));\n});`,
  },
  {
    label: "CSS !important",
    code: `.button { color: red !important; }\n.button.primary { color: blue !important; }\n.header .button { color: green !important; }`,
  },
];

const BURST = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2;
  const d = 46 + (i % 4) * 14;
  return { dx: Math.cos(a) * d, dy: Math.sin(a) * d, rot: (i * 47) % 360, c: i % 2 ? "var(--color-savage)" : "var(--color-mentor)" };
});

const STEPS = ["Paste a snippet", "Meet your reviewer", "Copy it if it's good"];

function anonId(): string {
  try {
    let id = localStorage.getItem("tw_id");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("tw_id", id);
    }
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

export default function Arena() {
  const [code, setCode] = useState(EXAMPLES[1].code);
  const [out, setOut] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState(false);
  const [burst, setBurst] = useState(0);
  const [revealed, setRevealed] = useState<string | null>(null);
  const [shareNote, setShareNote] = useState("");
  const id = useRef("");
  const variant = useRef<string>("");
  const verdict = useRef<HTMLElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    id.current = anonId();
  }, []);

  async function review() {
    if (busy || !code.trim()) return;
    setBusy(true);
    setErr("");
    setOut("");
    setCopied(false);
    setRevealed(null);
    setShareNote("");
    requestAnimationFrame(() => verdict.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code, identity: id.current }),
      });
      if (!res.ok || !res.body) throw new Error(await res.text());
      // Kept hidden until the visitor has copied: showing it earlier would bias the experiment.
      variant.current = res.headers.get("x-variant") ?? "";
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let got = false;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        got = true;
        setOut((o) => o + dec.decode(value, { stream: true }));
      }
      if (!got) throw new Error("The reviewer went quiet. Please try again.");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(out);
    } catch {
      setErr("Couldn't access your clipboard. Select the text and copy it manually.");
      return;
    }
    setCopied(true);
    setBurst((b) => b + 1);
    setRevealed(variant.current);
    fetch("/api/track", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ identity: id.current }),
      keepalive: true,
    }).catch(() => {});
  }

  function again() {
    setOut("");
    setErr("");
    setCopied(false);
    setRevealed(null);
    setShareNote("");
    box.current?.focus();
    box.current?.select();
  }

  async function share() {
    const url = window.location.origin;
    const text = "I just helped settle a live A/B test: do devs prefer a kind or a savage AI code review?";
    try {
      if (navigator.share) {
        await navigator.share({ title: "Toggle War", text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setShareNote("Link copied. Paste it anywhere.");
    } catch {
      setShareNote("");
    }
  }

  const showVerdict = busy || out || err;
  const who = revealed === "savage" ? "savage" : revealed === "control" ? "mentor" : null;
  const tweet = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "Kind or savage? I just voted in a live Flagsmith A/B test of AI code reviewers.",
  )}&url=${encodeURIComponent("https://toggle-war.vercel.app")}`;

  return (
    <div className="mx-auto w-full max-w-3xl">
      <ol className="mb-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-zinc-400">
        {STEPS.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-full border border-mentor/40 font-display text-xs font-bold text-gold">{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>

      <div className="card overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b border-white/10 bg-black/30 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <Logo size={18} />
            <span className="font-mono text-xs text-zinc-400">snippet.js</span>
          </div>
          <span className={`font-mono text-xs tabular-nums ${code.length > 2800 ? "text-savage" : "text-zinc-500"}`}>{code.length}/3000</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 px-4 pt-3">
          <span className="text-xs text-zinc-500">Try one:</span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              onClick={() => setCode(ex.code)}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300 transition hover:-translate-y-0.5 hover:border-mentor/50 hover:text-white"
            >
              {ex.label}
            </button>
          ))}
        </div>

        <textarea
          ref={box}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
              e.preventDefault();
              review();
            }
          }}
          maxLength={3000}
          rows={8}
          spellCheck={false}
          aria-label="Code to review"
          aria-describedby="arena-hint"
          placeholder="Paste a snippet. Be brave."
          className="block w-full resize-y bg-transparent px-4 py-3 font-mono text-[13px] leading-relaxed text-zinc-100 outline-none placeholder:text-zinc-600"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/30 px-4 py-3">
          <div id="arena-hint" className="flex items-center gap-3 text-xs text-zinc-500">
            <span>Free · no signup</span>
            <span className="hidden sm:inline">
              <kbd className="rounded border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">⌘ / Ctrl</kbd>
              {" + "}
              <kbd className="rounded border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">Enter</kbd> to submit
            </span>
            {code && (
              <button type="button" onClick={() => setCode("")} className="underline decoration-white/20 hover:text-white">
                Clear
              </button>
            )}
          </div>
          <button onClick={review} disabled={busy || !code.trim()} className="btn-fire rounded-xl px-6 py-2.5 text-sm">
            {busy ? "Summoning your reviewer…" : "Fight! Review my code →"}
          </button>
        </div>
      </div>

      {showVerdict && (
        <section ref={verdict} aria-live="polite" className="card rise mt-5 overflow-hidden rounded-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-black/30 px-4 py-2.5">
            <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">The verdict</span>
            {busy && <span className="text-xs text-zinc-500">reviewing…</span>}
          </div>
          <div className="p-5">
            {err && (
              <p role="alert" className="rounded-lg bg-red-950/70 p-3 text-sm text-red-300 ring-1 ring-red-500/30">
                {err}
              </p>
            )}
            {busy && !out && (
              <div className="space-y-2.5" aria-hidden>
                <div className="skeleton h-3.5 w-[92%]" />
                <div className="skeleton h-3.5 w-[78%]" />
                <div className="skeleton h-3.5 w-[85%]" />
                <div className="skeleton h-3.5 w-[40%]" />
              </div>
            )}
            {out && <p className={`whitespace-pre-wrap text-[15px] leading-relaxed text-zinc-100 ${busy ? "caret" : ""}`}>{out}</p>}
            {!busy && out && (
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div className="relative inline-block">
                  <button
                    onClick={copy}
                    className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${
                      copied
                        ? "border-mentor/60 bg-mentor/15 text-mentor"
                        : "border-mentor bg-mentor text-ink hover:-translate-y-0.5 hover:bg-[#ffe066]"
                    }`}
                  >
                    {copied ? "Copied ✓" : "Copy review"}
                  </button>
                  {burst > 0 && (
                    <span key={burst} className="pointer-events-none absolute inset-0" aria-hidden>
                      {BURST.map((p, i) => (
                        <span
                          key={i}
                          className="burst-particle"
                          style={{ background: p.c, ["--dx" as string]: `${p.dx}px`, ["--dy" as string]: `${p.dy}px`, ["--rot" as string]: `${p.rot}deg` }}
                        />
                      ))}
                    </span>
                  )}
                </div>
                <button onClick={again} className="rounded-lg border border-white/15 px-4 py-2 text-sm text-zinc-300 transition hover:border-white/40 hover:text-white">
                  Try another snippet
                </button>
              </div>
            )}
          </div>

          {/* The reveal: only after the visitor has voted by copying */}
          {revealed !== null && (
            <div className="fade-swap border-t border-white/10 bg-black/30 p-5">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                {who === "savage" ? <SavagePod size={72} /> : who === "mentor" ? <MentorPod size={72} /> : <Logo size={48} />}
                <div className="flex-1">
                  <p className="font-display text-lg font-bold">
                    {who ? (
                      <>
                        That was <span className={who === "savage" ? "text-savage" : "text-gold"}>Team {who === "savage" ? "Savage" : "Mentor"}</span>.
                      </>
                    ) : (
                      "Thanks for voting."
                    )}
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">
                    Your copy just counted as a vote in a live experiment. We kept the reviewer secret until now so it couldn&apos;t sway you.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  <Link href="/results" className="btn-fire rounded-lg px-4 py-2 text-sm">
                    See who&apos;s winning →
                  </Link>
                  <button onClick={share} className="rounded-lg border border-white/15 px-4 py-2 text-sm text-zinc-200 transition hover:border-mentor/60">
                    Share the war
                  </button>
                  <a href={tweet} target="_blank" rel="noreferrer" className="rounded-lg border border-white/15 px-4 py-2 text-sm text-zinc-200 transition hover:border-mentor/60">
                    Post on X
                  </a>
                </div>
              </div>
              {shareNote && <p role="status" className="mt-3 text-center text-xs text-emerald-300 sm:text-right">{shareNote}</p>}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
