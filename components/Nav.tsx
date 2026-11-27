import Link from "next/link";
import Logo from "./Logo";

export default function Nav({ active }: { active?: "home" | "war" }) {
  const link = (on: boolean) =>
    `rounded-full px-3 py-1.5 text-sm transition-colors ${on ? "bg-white/10 text-white" : "text-zinc-400 hover:text-white"}`;
  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-ink/85 backdrop-blur-2xl">
      <nav className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight">
          <Logo />
          <span>
            TOGGLE <span className="text-gradient-war">WAR</span>
          </span>
        </Link>
        <div className="flex items-center gap-1">
          <Link href="/" className={link(active === "home")}>
            Arena
          </Link>
          <Link href="/results" className={link(active === "war")}>
            <span className="inline-flex items-center gap-2">
              <span className="live-dot" /> War Room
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
