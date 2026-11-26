import type { Metadata } from "next";
import "./globals.css";

const title = "Roast My Code: a live A/B test of AI code reviewers";
const description =
  "Paste code, get a review. Flagsmith Experimentation is testing whether you prefer a kind mentor or a savage roast, live.";

export const metadata: Metadata = {
  metadataBase: new URL("https://toggle-war.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100">{children}</body>
    </html>
  );
}
