import { Suspense } from "react";
import { connection } from "next/server";
import Backdrop from "@/components/Backdrop";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WarRoom from "@/components/WarRoom";
import { getResults } from "@/lib/results";

export const metadata = {
  title: "The War Room: live Roast My Code experiment",
  description: "Live exposures, copy rates and Flagsmith win probability for Mentor vs Savage.",
};

async function Loader() {
  await connection();
  // Server-render the numbers so the page is never an empty shell; the client keeps them fresh.
  const initial = await getResults().catch(() => null);
  return <WarRoom initial={initial} />;
}

function Skeleton() {
  return (
    <div className="space-y-6" aria-hidden>
      <div className="skeleton h-8 w-24 rounded-full" />
      <div className="skeleton h-40 w-full rounded-3xl" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="skeleton h-44 rounded-2xl" />
        <div className="skeleton h-44 rounded-2xl" />
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <>
      <Backdrop />
      <Nav active="war" />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-10">
        <h1 className="rise font-display text-4xl font-bold tracking-tight sm:text-5xl">
          The <span className="text-gradient-war">War Room</span>
        </h1>
        <p className="rise rise-1 mb-8 mt-3 max-w-xl text-zinc-400">
          A live Flagsmith experiment. Does a kind mentor or a savage roast get its code review copied more often?
        </p>
        <Suspense fallback={<Skeleton />}>
          <Loader />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
