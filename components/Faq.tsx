export default function Faq({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <div className="divide-y divide-white/10 rounded-2xl border border-mentor/13 bg-panel">
      {items.map((it) => (
        <details key={it.q} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold marker:hidden [&::-webkit-details-marker]:hidden">
            {it.q}
            <span className="text-gold transition-transform duration-200 group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <div className="mt-3 text-sm leading-relaxed text-zinc-400">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
