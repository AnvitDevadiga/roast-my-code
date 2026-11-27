const STEPS = [
  { t: "The prompt is the flag", d: "One multivariate Flagsmith flag holds each reviewer's system prompt. Change the flag, change the personality, no redeploy." },
  { t: "You join the experiment", d: "You're bucketed 50/50 on the server and get one reviewer. Flagsmith logs that you saw it." },
  { t: "Your copy is the vote", d: "Copy the review and that's the success event. Flagsmith's stats engine turns it into a win probability." },
];

/** The real experiment configuration, shown as a config card next to a three-step timeline. */
export default function HowItWorks() {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.1fr]">
      <ol className="relative space-y-8 pl-14">
        <span className="absolute bottom-3 left-[19px] top-3 w-px bg-mentor/25" aria-hidden />
        {STEPS.map((s, i) => (
          <li key={s.t} className="relative">
            <span className="absolute -left-14 top-0 grid h-10 w-10 place-items-center rounded-full border border-mentor/40 bg-ink font-display text-sm font-bold text-gold">
              {i + 1}
            </span>
            <h3 className="font-display text-lg font-bold">{s.t}</h3>
            <p className="mt-1 text-sm leading-relaxed text-zinc-400">{s.d}</p>
          </li>
        ))}
      </ol>

      <div className="card overflow-hidden rounded-2xl font-mono text-[13px]">
        <div className="flex items-center justify-between border-b border-white/10 bg-black/30 px-4 py-2.5 text-xs text-zinc-500">
          <span>flagsmith / Toggle War / experiment</span>
          <span className="inline-flex items-center gap-1.5 text-emerald-400"><span className="live-dot" /> running</span>
        </div>
        <dl className="space-y-4 p-5">
          <div>
            <dt className="text-xs uppercase tracking-widest text-zinc-500">flag</dt>
            <dd className="mt-1 text-gold">review_prompt <span className="text-zinc-500">· multivariate</span></dd>
          </div>
          <div className="space-y-2">
            <dt className="text-xs uppercase tracking-widest text-zinc-500">variations</dt>
            <dd className="flex items-center justify-between gap-3 rounded-lg bg-white/5 px-3 py-2">
              <span className="truncate"><span className="mr-2 inline-block h-2 w-2 rounded-full bg-mentor" />control <span className="text-zinc-500">warm senior engineer</span></span>
              <span className="shrink-0 text-zinc-300">50%</span>
            </dd>
            <dd className="flex items-center justify-between gap-3 rounded-lg bg-white/5 px-3 py-2">
              <span className="truncate"><span className="mr-2 inline-block h-2 w-2 rounded-full bg-savage" />savage <span className="text-zinc-500">brutally funny staff engineer</span></span>
              <span className="shrink-0 text-zinc-300">50%</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-zinc-500">success metric</dt>
            <dd className="mt-1">result_copied <span className="text-zinc-500">· occurrence · higher is better</span></dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-zinc-500">hypothesis</dt>
            <dd className="mt-1 font-sans text-[13px] leading-relaxed text-zinc-300">A savage roast-style review gets copied more often than a kind mentor-style review.</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
