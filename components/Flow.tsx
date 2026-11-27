const NODES = [
  { k: "Visitor", d: "random id, same reviewer every time", c: "text-zinc-200" },
  { k: "Flagsmith flag", d: "review_prompt, bucketed 50/50", c: "text-gold" },
  { k: "Reviewer prompt", d: "the flag value goes to the model", c: "text-zinc-200" },
  { k: "Review delivered", d: "logged as the exposure", c: "text-zinc-200" },
  { k: "Copy = vote", d: "result_copied event", c: "text-gold" },
  { k: "Win probability", d: "Flagsmith's Bayesian engine", c: "text-savage" },
];

/** The experiment as a left-to-right pipeline (stacked on phones). */
export default function Flow() {
  return (
    <ol className="mb-8 grid gap-2 sm:grid-cols-3 lg:grid-cols-6" aria-label="Experiment pipeline">
      {NODES.map((n, i) => (
        <li key={n.k} className="card relative rounded-xl p-3">
          <span className="font-mono text-[10px] text-zinc-500">0{i + 1}</span>
          <div className={`font-display text-sm font-bold ${n.c}`}>{n.k}</div>
          <p className="mt-1 text-xs leading-snug text-zinc-500">{n.d}</p>
        </li>
      ))}
    </ol>
  );
}
