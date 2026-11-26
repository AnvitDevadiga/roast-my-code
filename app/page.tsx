"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const SAMPLE = `function getUser(id) {
  var user = null;
  fetch('/api/users/' + id).then(r => r.json()).then(d => { user = d });
  return user;
}`;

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

export default function Home() {
  const [code, setCode] = useState(SAMPLE);
  const [out, setOut] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState(false);
  const id = useRef("");
  useEffect(() => {
    id.current = anonId();
  }, []);

  async function review() {
    setBusy(true); setErr(""); setOut(""); setCopied(false);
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
    fetch("/api/track", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ identity: id.current }),
      keepalive: true,
    }).catch(() => {});
  }

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-5 px-4 py-12">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Roast My Code 🔥</h1>
        <p className="mt-2 text-zinc-400">
          Paste a snippet, get a review. Behind the scenes a Flagsmith experiment is deciding
          which reviewer personality you get, and whether it&apos;s the one you&apos;ll copy.
        </p>
      </header>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        maxLength={3000}
        rows={9}
        aria-label="Code to review"
        spellCheck={false}
        className="w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3 font-mono text-sm outline-none focus:border-orange-400"
      />
      <button
        onClick={review}
        disabled={busy || !code.trim()}
        className="self-start rounded-lg bg-orange-400 px-5 py-2 font-semibold text-zinc-950 hover:bg-orange-300 disabled:opacity-50"
      >
        {busy ? "Reviewing…" : "Review my code"}
      </button>
      {err && (
        <p role="alert" className="rounded-lg bg-red-950 p-3 text-sm text-red-300">
          {err}
        </p>
      )}
      {out && (
        <section aria-live="polite" className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{out}</p>
          {!busy && (
            <button
              onClick={copy}
              className="mt-3 rounded-md border border-zinc-600 px-3 py-1 text-xs hover:border-orange-400"
            >
              {copied ? "Copied ✓" : "Copy review"}
            </button>
          )}
        </section>
      )}
      <footer className="text-xs text-zinc-500">
        <Link href="/results" className="underline">See the live experiment →</Link>
      </footer>
    </main>
  );
}
