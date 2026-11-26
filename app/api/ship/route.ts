import { timingSafeEqual } from "node:crypto";
import { admin, adminConfigured, ENV_KEY, EXPERIMENT_ID, SAVAGE_OPTION_ID } from "@/lib/admin";
import { rateLimited, clientIp } from "@/lib/flagsmith";

function same(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Human-approved rollout: only runs with the owner's passphrase. */
export async function POST(req: Request) {
  const pass = process.env.SHIP_PASSPHRASE?.trim();
  if (!adminConfigured() || !pass) return new Response("not configured", { status: 503 });
  if (rateLimited(`ship:${clientIp(req)}`, 5, 10 * 60_000)) {
    return new Response("too many attempts", { status: 429 });
  }
  const body = (await req.json().catch(() => null)) as { passphrase?: unknown; winner?: unknown } | null;
  if (typeof body?.passphrase !== "string" || !same(body.passphrase, pass)) {
    return new Response("wrong passphrase", { status: 403 });
  }

  const payload =
    body.winner === "control"
      ? { rollout_decision: "control" }
      : { rollout_decision: "variant", rollout_variant: Number(SAVAGE_OPTION_ID()) };
  const res = await admin(`environments/${ENV_KEY()}/experiments/${EXPERIMENT_ID()}/complete/`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return new Response(res.ok ? "shipped" : "Flagsmith rejected the rollout.", { status: res.ok ? 200 : 502 });
}
