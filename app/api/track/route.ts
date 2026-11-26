import { after } from "next/server";
import { fs, rateLimited, clientIp, IDENTITY_RE, COPY_EVENT } from "@/lib/flagsmith";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { identity?: unknown } | null;
  const identity = typeof body?.identity === "string" ? body.identity : "";
  if (!IDENTITY_RE.test(identity)) return new Response("bad request", { status: 400 });
  if (rateLimited(`track:${clientIp(req)}`, 30)) return new Response("slow down", { status: 429 });
  fs().trackEvent(COPY_EVENT, { identifier: identity });
  after(() => fs().flushEvents());
  return new Response(null, { status: 204 });
}
