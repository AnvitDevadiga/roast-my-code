import Link from "next/link";
import Backdrop from "@/components/Backdrop";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import Flow from "@/components/Flow";
import { MentorPod, SavagePod } from "@/components/Pod";

export const metadata = {
  title: "The method: how Toggle War tests an AI prompt",
  description: "The hypothesis, experiment design, honest limitations and next steps behind Roast My Code.",
};

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-3 mt-14 font-display text-2xl font-bold tracking-tight sm:text-3xl">{children}</h2>;
}
const P = ({ children }: { children: React.ReactNode }) => <p className="leading-relaxed text-zinc-400">{children}</p>;

export default function About() {
  return (
    <>
      <Backdrop />
      <Nav />
      <main id="main" className="mx-auto w-full max-w-3xl flex-1 px-4 pt-12">
        <div className="mb-4 flex items-center gap-3">
          <MentorPod size={56} />
          <SavagePod size={56} />
        </div>
        <p className="mb-3 font-display text-xs font-bold uppercase tracking-[0.3em] text-gold sm:text-sm">Toggle War: Roast My Code</p>
        <h1 className="font-display text-4xl font-bold leading-tight tracking-tight [text-wrap:balance] sm:text-5xl">
          Prompts are code. <span className="text-gold">Test them like it.</span>
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-zinc-300">
          Most teams ship a prompt change on a hunch: it felt better in three examples. Toggle War is a small, real example of the alternative: put
          the prompt behind a feature flag, split traffic, define success up front, and let a stats engine tell you which version wins.
        </p>

        <H>The question</H>
        <P>
          Does an AI code review written as a <b className="text-zinc-200">kind mentor</b> or as a <b className="text-zinc-200">savage roast</b> get
          copied more often? It&apos;s a deliberately playful question, because the point is the method: the same loop works for any prompt, model or
          tone you&apos;d otherwise argue about in a meeting.
        </P>

        <H>How the experiment is built</H>
        <Flow />
        <ul className="space-y-3 text-zinc-400">
          <li><b className="text-zinc-200">The flag is the prompt.</b> <code className="font-mono text-gold">review_prompt</code> is a multivariate Flagsmith flag whose <i>value</i> is the system prompt. The two variations are <code className="font-mono">control</code> (mentor) and <code className="font-mono">savage</code>.</li>
          <li><b className="text-zinc-200">Fair split.</b> Every visitor is bucketed 50/50 on the server by a random visitor id, and always gets the same reviewer, so nobody sees both.</li>
          <li><b className="text-zinc-200">Only tone differs.</b> Both prompts have the same length cap and structure, and the same model (<code className="font-mono">openai/gpt-oss-20b</code> on Groq). The savage prompt must still give correct fixes.</li>
          <li><b className="text-zinc-200">The metric fires early.</b> <code className="font-mono text-gold">result_copied</code> is an occurrence metric: did the visitor copy the review? It happens within seconds, which matters with a four-day window.</li>
          <li><b className="text-zinc-200">Clean exposures.</b> A visitor only counts as exposed once a review was actually delivered, so provider failures never pollute the data.</li>
          <li><b className="text-zinc-200">The reveal comes after the vote.</b> You&apos;re only told which reviewer you met once you&apos;ve copied, so knowing can&apos;t sway the result.</li>
          <li><b className="text-zinc-200">Ship through the same flag.</b> When the evidence is strong, the owner approves a rollout from the War Room and the flag serves the winner to everyone. No redeploy.</li>
        </ul>

        <H>How to read the numbers</H>
        <P>
          Flagsmith reports a <b className="text-zinc-200">win probability</b> (the chance one version is truly better) and a 95% <b className="text-zinc-200">credible
          interval</b> for the lift. A high probability isn&apos;t proof: if the interval still crosses zero, &ldquo;no difference&rdquo; hasn&apos;t been ruled out. Flagsmith
          also waits for at least 50 identities per variation (and 5 conversions) before comparing, and flags a sample-ratio mismatch if the split looks broken.
          The <Link href="/results" className="text-gold underline decoration-mentor/40 underline-offset-4">War Room</Link> draws the leading pod larger and plots
          the interval against the zero line.
        </P>

        <H>Honest limitations</H>
        <ul className="list-disc space-y-2 pl-5 text-zinc-400">
          <li><b className="text-zinc-200">Copy rate isn&apos;t quality.</b> A funnier review may be copied to share, not because it&apos;s more useful. A real follow-up would add a guardrail metric.</li>
          <li><b className="text-zinc-200">Simulated seed.</b> 300 of the visitors were simulated through the real SDK, with conversion rates I assumed, to test the pipeline before launch. They&apos;re disclosed on the War Room and shouldn&apos;t count as evidence. Real traffic is what decides the result.</li>
          <li><b className="text-zinc-200">Small, self-selected sample.</b> People who find this are developers who like hackathon projects. Four days is short, and novelty effects are likely.</li>
          <li><b className="text-zinc-200">One snippet type, one model.</b> The result says little about other languages, models or tasks.</li>
        </ul>

        <H>What I&apos;d test next</H>
        <ul className="list-disc space-y-2 pl-5 text-zinc-400">
          <li>The same flag with a <b className="text-zinc-200">model id as the value</b>: cost vs quality of two models.</li>
          <li>Review length (short vs thorough) with a guardrail on &ldquo;reported as wrong&rdquo;.</li>
          <li>Segments by language, using Flagsmith traits, to see whether the winner depends on the code.</li>
        </ul>

        <H>FAQ</H>
        <Faq
          items={[
            { q: "Is my code stored?", a: "The app doesn't store or log what you paste. It is sent to Groq to generate the review, under Groq's own data policy. Don't paste secrets." },
            { q: "Why can't I get both reviewers?", a: "Each visitor is bucketed once and sticks to that reviewer. If you saw both, the groups would blur together and the statistics would be meaningless." },
            { q: "Which model writes the reviews?", a: "openai/gpt-oss-20b, served by Groq and called through the Vercel AI SDK. The model is the same for both reviewers; only the prompt differs." },
            { q: "How is the winner chosen?", a: "Flagsmith Experimentation's Bayesian engine compares copy rates. The owner approves any rollout by hand; nothing ships automatically." },
            { q: "Is it open source?", a: <>Yes. Everything, including both prompts and the setup steps, is on <a className="text-gold underline decoration-mentor/40 underline-offset-4" href="https://github.com/AnvitDevadiga/roast-my-code" target="_blank" rel="noreferrer">GitHub</a>.</> },
          ]}
        />

        <div className="mt-14 flex flex-wrap gap-3">
          <Link href="/#arena" className="btn-fire rounded-xl px-6 py-3 text-sm">Cast your vote →</Link>
          <Link href="/results" className="rounded-xl border border-white/15 px-6 py-3 text-sm text-zinc-200 transition hover:border-mentor/60">See the War Room</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
