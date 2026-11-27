export default function Footer() {
  return (
    <footer className="mx-auto mt-24 w-full max-w-5xl px-4 pb-10 text-center text-xs text-zinc-500">
      <p>
        Built solo for the WeMakeDevs × Flagsmith hackathon, Track 01. Powered by{" "}
        <a className="text-zinc-300 underline decoration-white/20 hover:decoration-white" href="https://flagsmith.com" target="_blank" rel="noreferrer">
          Flagsmith Experimentation
        </a>
        . Reviews by Groq. Your pasted code is sent to an AI model and isn&apos;t stored.
      </p>
    </footer>
  );
}
