import Image from "next/image";

export function FlagsmithLogo({ height = 18 }: { height?: number }) {
  return (
    <Image src="/logos/flagsmith-white.svg" alt="Flagsmith" width={Math.round(height * 4.75)} height={height} unoptimized />
  );
}

/** The WeMakeDevs mark has a dark-green half, so it sits on a light chip to stay legible on dark pages. */
export function WeMakeDevsLogo({ size = 32 }: { size?: number }) {
  return (
    <span
      className="inline-grid shrink-0 place-items-center rounded-lg bg-cream"
      style={{ width: size, height: size, padding: size * 0.14 }}
    >
      <Image src="/logos/wemakedevs.svg" alt="WeMakeDevs" width={size} height={size} unoptimized className="h-full w-full object-contain" />
    </span>
  );
}

export function TechLogo({ name, label, size = 22 }: { name: "vercel" | "nextdotjs" | "github" | "claude"; label: string; size?: number }) {
  return <Image src={`/logos/${name}.svg`} alt={label} width={size} height={size} unoptimized loading="eager" />;
}

export function GroqLogo({ height = 16 }: { height?: number }) {
  return <Image src="/logos/groq-white.svg" alt="Groq" width={Math.round(height * 2.67)} height={height} unoptimized loading="eager" />;
}
