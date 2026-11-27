import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin"], weight: ["500", "700"] });

const title = "Toggle War: Roast My Code, a live A/B test of AI reviewers";
const description =
  "Two AI code reviewers are fighting: a kind mentor and a savage roaster. Paste code, get a review, and help a live Flagsmith experiment pick the winner.";

export const metadata: Metadata = {
  metadataBase: new URL("https://toggle-war.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#0b0903" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${display.variable} h-full antialiased`}>
      <body className="relative min-h-full flex flex-col">
        <a href="#main" className="sr-only z-50 rounded-lg bg-mentor px-4 py-2 font-semibold text-ink focus:not-sr-only focus:absolute focus:left-3 focus:top-3">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
