import Backdrop from "@/components/Backdrop";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import HeroToggle from "@/components/HeroToggle";
import Arena from "@/components/Arena";
import BattleCounter from "@/components/BattleCounter";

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
        <section className="flex flex-col items-center pb-16 pt-14 text-center sm:pt-20">
          <div className="rise glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-zinc-300">
            <span className="live-dot" />
            Live A/B test · powered by Flagsmith Experimentation
          </div>
          <h1 className="rise rise-1 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
            Kind or savage?
            <br />
            <span className="text-gradient-war">The internet decides.</span>
          </h1>
          <p className="rise rise-2 mx-auto mt-6 max-w-xl text-lg text-zinc-400">
            Two AI code reviewers are locked in a war. Paste a snippet, meet one of them, and your copy-or-don&apos;t decides who ships to everyone.
          </p>
          <div className="rise rise-3 mt-12 w-full">
            <HeroToggle />
          </div>
          <a
            href="#arena"
            className="rise rise-4 mt-10 text-sm text-zinc-400 transition hover:text-white"
          >
            <span className="mr-2 inline-block animate-bounce">↓</span>Enter the arena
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
              <div key={s.n} className="glass group rounded-2xl p-6 transition duration-300 hover:-translate-y-1.5 hover:border-white/25">
                <div className="text-gradient-war font-display text-4xl font-bold">{s.n}</div>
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
