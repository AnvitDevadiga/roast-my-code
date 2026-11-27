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

export function TechLogo({ name, label }: { name: "vercel" | "nextdotjs" | "github"; label: string }) {
  return <Image src={`/logos/${name}.svg`} alt={label} width={22} height={22} unoptimized loading="eager" className="opacity-70 transition-opacity hover:opacity-100" />;
}
