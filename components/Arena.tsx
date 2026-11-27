"use client";

import { useEffect, useRef, useState } from "react";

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
  return {
    dx: Math.cos(a) * d,
    dy: Math.sin(a) * d,
    rot: (i * 47) % 360,
    c: i % 2 ? "var(--color-savage)" : "var(--color-mentor)",
  };
});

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
  const id = useRef("");
  const verdict = useRef<HTMLElement>(null);
  useEffect(() => {
    id.current = anonId();
  }, []);

  async function review() {
    setBusy(true);
    setErr("");
    setOut("");
    setCopied(false);
    requestAnimationFrame(() => verdict.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code, identity: id.current }),
      });
      if (!res.ok || !res.body) throw new Error(await res.text());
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
    fetch("/api/track", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ identity: id.current }),
      keepalive: true,
    }).catch(() => {});
  }

  const showVerdict = busy || out || err;

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="glass overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b border-white/10 bg-black/20 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-xs text-zinc-500">snippet</span>
          </div>
          <span className="font-mono text-xs tabular-nums text-zinc-500">{code.length}/3000</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 px-4 pt-3">
          <span className="text-xs text-zinc-500">Try one:</span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              onClick={() => setCode(ex.code)}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300 transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              {ex.label}
            </button>
          ))}
        </div>

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          maxLength={3000}
          rows={8}
          spellCheck={false}
          aria-label="Code to review"
          placeholder="Paste a snippet. Be brave."
          className="block w-full resize-y bg-transparent px-4 py-3 font-mono text-[13px] leading-relaxed text-zinc-100 outline-none placeholder:text-zinc-600"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/20 px-4 py-3">
          <span className="text-xs text-zinc-500">Free · no signup · takes ~2 seconds</span>
          <button
            onClick={review}
            disabled={busy || !code.trim()}
            className="btn-fire rounded-xl px-6 py-2.5 text-sm"
          >
            {busy ? "Summoning your reviewer…" : "Fight! Review my code →"}
          </button>
        </div>
      </div>

      {showVerdict && (
        <section ref={verdict} aria-live="polite" className="glass rise mt-5 overflow-hidden rounded-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-black/20 px-4 py-2.5">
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
            {out && (
              <p className={`whitespace-pre-wrap text-[15px] leading-relaxed text-zinc-100 ${busy ? "caret" : ""}`}>{out}</p>
            )}
            {!busy && out && (
              <div className="relative mt-5 inline-block">
                <button
                  onClick={copy}
                  className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${
                    copied
                      ? "border-mentor/60 bg-mentor/15 text-mentor"
                      : "border-white/20 bg-white/5 text-white hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10"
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
            )}
          </div>
        </section>
      )}
    </div>
  );
}
