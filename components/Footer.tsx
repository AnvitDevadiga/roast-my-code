import Link from "next/link";
import { FlagsmithLogo, GroqLogo, TechLogo, WeMakeDevsLogo } from "./Logos";
import Mountains from "./Mountains";

export default function Footer() {
  return (
    <div className="relative isolate mt-24 pt-28">
      <Mountains />
      <footer className="mx-auto w-full max-w-5xl px-4 pb-10">
        <div className="card rounded-2xl p-6">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex items-center gap-4">
              <WeMakeDevsLogo size={44} />
              <span className="font-display text-xl text-zinc-600">×</span>
              <a href="https://flagsmith.com" target="_blank" rel="noreferrer" aria-label="Flagsmith">
                <FlagsmithLogo height={24} />
              </a>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              <b className="text-zinc-200">Toggle War: Roast My Code</b>, built solo for the WeMakeDevs × Flagsmith Experimentation Hackathon, Track 01: Test Something Real.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-xs text-zinc-500 sm:justify-between">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:justify-start">
              <span className="uppercase tracking-widest">Built with</span>
              <a href="https://claude.com/product/claude-code" target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-80" title="Built with Claude Code" aria-label="Built with Claude Code">
                <TechLogo name="claude" label="Claude Code" size={24} />
              </a>
              <a href="https://nextjs.org" target="_blank" rel="noreferrer" className="opacity-70 transition-opacity hover:opacity-100"><TechLogo name="nextdotjs" label="Next.js" /></a>
              <a href="https://vercel.com" target="_blank" rel="noreferrer" className="opacity-70 transition-opacity hover:opacity-100"><TechLogo name="vercel" label="Vercel" /></a>
              <a href="https://groq.com" target="_blank" rel="noreferrer" className="opacity-70 transition-opacity hover:opacity-100"><GroqLogo height={16} /></a>
              <a href="https://github.com/AnvitDevadiga/roast-my-code" target="_blank" rel="noreferrer" className="opacity-70 transition-opacity hover:opacity-100"><TechLogo name="github" label="GitHub" /></a>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/about" className="hover:text-white">Method</Link>
              <Link href="/results" className="hover:text-white">War Room</Link>
              <span className="hidden sm:inline">Your code goes to an AI model and isn&apos;t stored.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
