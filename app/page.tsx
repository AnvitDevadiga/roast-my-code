import Backdrop from "@/components/Backdrop";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import HeroScene from "@/components/HeroScene";
import HeroToggle from "@/components/HeroToggle";
import Arena from "@/components/Arena";
import BattleCounter from "@/components/BattleCounter";
import { FlagsmithLogo, WeMakeDevsLogo } from "@/components/Logos";

const STEPS = [
  { n: "01", t: "The prompt is the flag", d: "A Flagsmith multivariate flag holds each reviewer's system prompt. Change the flag, change the personality." },
  { n: "02", t: "You join the experiment", d: "You're bucketed 50/50 on the server. You get one reviewer, and Flagsmith logs that you saw it." },
  { n: "03", t: "Your copy is the vote", d: "If the review is good enough to copy, that's the success event. The stats engine does the rest." },
];

export default function Home() {
  return (
    <>
      <Backdrop />
      <Nav active="home" />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4">
        {/* Illustrated hero */}
        <section className="relative isolate mt-6 overflow-hidden rounded-[28px] border border-mentor/20">
          <HeroScene className="absolute inset-0 -z-10 h-full w-full" />
          <div className="relative flex min-h-[600px] flex-col items-center px-5 pt-8 text-center sm:min-h-[580px] sm:pt-10">
            <div className="rise mb-5 inline-flex items-center gap-3 rounded-full border border-white/15 bg-ink/80 py-1.5 pl-1.5 pr-4 text-xs font-medium text-zinc-300">
              <WeMakeDevsLogo size={26} />
              <FlagsmithLogo height={14} />
              <span className="hidden text-zinc-500 sm:inline">Experimentation Hackathon</span>
            </div>
            <h1 className="rise rise-1 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
              Kind or savage?
              <br />
              <span className="text-gold">The internet decides.</span>
            </h1>
          </div>
        </section>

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
          <h2 className="mb-8 text-center font-display text-3xl font-bold tracking-tight">How a prompt becomes an experiment</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="card rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1">
                <div className="font-display text-4xl font-bold text-gold">{s.n}</div>
                <h3 className="mt-3 font-display text-lg font-bold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.d}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
