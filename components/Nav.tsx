import Link from "next/link";
import Logo from "./Logo";
import { TechLogo } from "./Logos";

export default function Nav({ active }: { active?: "home" | "war" }) {
  const seg = (on: boolean) =>
    `relative flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors sm:px-4 sm:text-sm ${
      on ? "bg-mentor text-ink" : "text-zinc-400 hover:text-white"
    }`;
  return (
    <header className="sticky top-0 z-30 border-b border-mentor/10 bg-ink">
      <nav className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-2 px-3 sm:px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-base font-bold tracking-tight sm:gap-2.5 sm:text-lg">
          <Logo size={30} />
          <span>
            TOGGLE <span className="text-gold">WAR</span>
            <span className="hidden font-medium text-zinc-500 md:inline">: Roast My Code</span>
          </span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center rounded-full border border-white/10 bg-panel p-1">
            <Link href="/" className={seg(active === "home")} aria-current={active === "home" ? "page" : undefined}>
              Arena
            </Link>
            <Link href="/results" className={seg(active === "war")} aria-current={active === "war" ? "page" : undefined}>
              {active !== "war" && <span className="live-dot hidden sm:block" />}
              War Room
            </Link>
          </div>
          <a
            href="https://github.com/AnvitDevadiga/roast-my-code"
            target="_blank"
            rel="noreferrer"
            aria-label="View the source on GitHub"
            title="View the source on GitHub"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full sm:h-10 sm:w-10 border border-white/10 bg-panel transition-colors hover:border-mentor/60 hover:bg-white/5"
          >
            <TechLogo name="github" label="GitHub" size={20} />
          </a>
        </div>
      </nav>
    </header>
  );
}
