import { after } from "next/server";
import { fs, rateLimited, COPY_EVENT } from "@/lib/flagsmith";

export async function POST(req: Request) {
  const { identity } = (await req.json().catch(() => ({}))) as { identity?: string };
  if (!identity || identity.length > 80) return new Response("bad request", { status: 400 });
  if (rateLimited(`track:${identity}`, 20)) return new Response("slow down", { status: 429 });
  fs().trackEvent(COPY_EVENT, { identifier: identity });
  after(() => fs().flushEvents());
  return new Response(null, { status: 204 });
}
