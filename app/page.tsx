import Link from "next/link";
import Backdrop from "@/components/Backdrop";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import HeroScene from "@/components/HeroScene";
import HeroToggle from "@/components/HeroToggle";
import Arena from "@/components/Arena";
import BattleCounter from "@/components/BattleCounter";
import { FlagsmithLogo, WeMakeDevsLogo } from "@/components/Logos";
import HowItWorks from "@/components/HowItWorks";

export default function Home() {
  return (
    <>
      <Backdrop />
      <Nav active="home" />
      <main id="main" className="flex-1">
        {/* Full-bleed illustrated hero: this scene is the theme for the whole site */}
        <section className="relative isolate overflow-hidden border-b border-mentor/15">
          <HeroScene className="absolute inset-0 -z-10 h-full w-full" />
          <div className="relative mx-auto flex min-h-[640px] max-w-5xl flex-col items-center px-5 pt-10 text-center sm:min-h-[700px] sm:pt-14">
            <div className="rise mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-ink/80 py-1.5 pl-1.5 pr-4 text-xs font-medium text-zinc-300">
              <WeMakeDevsLogo size={26} />
              <FlagsmithLogo height={14} />
              <span className="hidden text-zinc-500 sm:inline">Experimentation Hackathon</span>
            </div>
            <p className="rise rise-1 mb-4 font-display text-xs font-bold uppercase tracking-[0.3em] text-gold sm:text-sm">
              Toggle War: Roast My Code
            </p>
            <h1 className="rise rise-1 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
              Kind or savage?
              <br />
              <span className="text-gold">The internet decides.</span>
            </h1>
          </div>
        </section>

        <div className="mx-auto w-full max-w-5xl px-4">
        <section className="flex flex-col items-center pb-12 pt-10 text-center">
          <p className="rise rise-2 mx-auto max-w-xl text-lg text-zinc-400">
            Two AI code reviewers are locked in a war. Paste a snippet, meet one of them, and your copy-or-don&apos;t decides who ships to everyone.
          </p>
          <div className="rise rise-3 mt-10 w-full">
            <HeroToggle />
          </div>
          <a href="#arena" className="rise rise-4 mt-10 text-sm text-zinc-400 transition hover:text-white">
            ↓ Enter the arena
          </a>
        </section>

        <section id="arena" className="scroll-mt-20">
          <div className="mb-6 text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Step into the arena</h2>
            <p className="mt-2 text-zinc-400">Your code, one reviewer, one verdict. Copy it if it&apos;s good.</p>
          </div>
          <Arena />
          <BattleCounter />
        </section>

        <section className="mt-28">
          <h2 className="text-center font-display text-3xl font-bold tracking-tight">How a prompt becomes an experiment</h2>
          <p className="mx-auto mb-10 mt-3 max-w-2xl text-center text-zinc-400">
            Teams ship prompts on vibes. This is what it looks like to test one properly: flag it, split it, measure it, then ship the winner.
          </p>
          <HowItWorks />
          <p className="mt-8 text-center">
            <Link href="/about" className="text-gold underline decoration-mentor/40 underline-offset-4 hover:decoration-mentor">
              Read the full method, including the limitations →
            </Link>
          </p>
        </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
