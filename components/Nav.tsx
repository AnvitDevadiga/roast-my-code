import Link from "next/link";
import Logo from "./Logo";

export default function Nav({ active }: { active?: "home" | "war" }) {
  const link = (on: boolean) =>
    `rounded-full px-3 py-1.5 text-sm transition-colors ${on ? "bg-mentor text-ink font-semibold" : "text-zinc-400 hover:text-white"}`;
  return (
    <header className="sticky top-0 z-30 border-b border-mentor/10 bg-ink">
      <nav className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight">
          <Logo size={30} />
          <span>
            TOGGLE <span className="text-gold">WAR</span>
          </span>
        </Link>
        <div className="flex items-center gap-1">
          <Link href="/" className={link(active === "home")}>
            Arena
          </Link>
          <Link href="/results" className={link(active === "war")}>
            <span className="inline-flex items-center gap-2">
              {active !== "war" && <span className="live-dot" />} War Room
            </span>
          </Link>
          <a
            href="https://github.com/AnvitDevadiga/roast-my-code"
            target="_blank"
            rel="noreferrer"
            className={`${link(false)} hidden sm:inline`}
          >
            GitHub
          </a>
        </div>
      </nav>
    </header>
  );
}
