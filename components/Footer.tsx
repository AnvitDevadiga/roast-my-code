import { FlagsmithLogo, TechLogo, WeMakeDevsLogo } from "./Logos";

export default function Footer() {
  return (
    <footer className="mx-auto mt-24 w-full max-w-5xl px-4 pb-10">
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
            Built solo for the WeMakeDevs × Flagsmith Experimentation Hackathon, <b className="text-zinc-200">Track 01: Test Something Real</b>.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-xs text-zinc-500 sm:justify-between">
          <div className="flex items-center gap-5">
            <span className="uppercase tracking-widest">Built with</span>
            <TechLogo name="nextdotjs" label="Next.js" />
            <TechLogo name="vercel" label="Vercel" />
            <a href="https://github.com/AnvitDevadiga/roast-my-code" target="_blank" rel="noreferrer">
              <TechLogo name="github" label="GitHub" />
            </a>
            <span className="font-display text-sm font-bold text-zinc-400">Groq</span>
          </div>
          <span>Your pasted code goes to an AI model and isn&apos;t stored.</span>
        </div>
      </div>
    </footer>
  );
}
