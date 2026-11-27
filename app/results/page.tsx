import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import Backdrop from "@/components/Backdrop";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WarRoom from "@/components/WarRoom";
import HeroScene from "@/components/HeroScene";
import { getResults } from "@/lib/results";

export const metadata = {
  title: "The War Room: live Roast My Code experiment",
  description: "Live exposures, copy rates and Flagsmith win probability for Mentor vs Savage.",
};

function Banner({ savageProb = 0.5 }: { savageProb?: number }) {
  return (
    <div className="relative isolate mb-8 h-[230px] overflow-hidden border-y border-mentor/15 sm:h-[300px]">
      <HeroScene banner savageProb={savageProb} className="absolute inset-0 -z-10 h-full w-full" />
    </div>
  );
}

async function Loader() {
  await connection();
  // Server-render the numbers so the page is never an empty shell; the client keeps them fresh.
  const initial = await getResults().catch(() => null);
  const p = initial?.variants.find((v) => v.key === "savage")?.winProbability ?? 0.5;
  return (
    <>
      <Banner savageProb={p} />
      <div className="mx-auto w-full max-w-3xl px-4">
        <WarRoom initial={initial} />
      </div>
    </>
  );
}

function Skeleton() {
  return (
    <>
      <Banner />
      <div className="mx-auto w-full max-w-3xl space-y-6 px-4" aria-hidden>
        <div className="skeleton h-8 w-24 rounded-full" />
        <div className="skeleton h-40 w-full rounded-3xl" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="skeleton h-44 rounded-2xl" />
          <div className="skeleton h-44 rounded-2xl" />
        </div>
      </div>
    </>
  );
}

export default function ResultsPage() {
  return (
    <>
      <Backdrop />
      <Nav active="war" />
      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-3xl px-4 pt-10">
          <h1 className="rise font-display text-4xl font-bold tracking-tight sm:text-5xl">
            The <span className="text-gold">War Room</span>
          </h1>
          <p className="rise rise-1 mb-8 mt-3 max-w-xl text-zinc-400">
            A live Flagsmith experiment: does a kind mentor or a savage roast get its code review copied more often? The pod with the higher win probability is drawn bigger.{" "}
            <Link href="/about" className="text-gold underline decoration-mentor/40 underline-offset-4 hover:decoration-mentor">
              Read the method
            </Link>
            .
          </p>
        </div>
        <Suspense fallback={<Skeleton />}>
          <Loader />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
