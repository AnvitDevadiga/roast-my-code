import { admin, adminConfigured, ENV_KEY, EXPERIMENT_ID, SAVAGE_OPTION_ID } from "@/lib/admin";

/** Human-approved rollout: only runs with the owner's passphrase. */
export async function POST(req: Request) {
  const pass = process.env.SHIP_PASSPHRASE?.trim();
  if (!adminConfigured() || !pass) return new Response("not configured", { status: 503 });
  const body = (await req.json().catch(() => ({}))) as { passphrase?: string; winner?: string };
  if (body.passphrase !== pass) return new Response("wrong passphrase", { status: 403 });

  const payload =
    body.winner === "control"
      ? { rollout_decision: "control" }
      : { rollout_decision: "variant", rollout_variant: Number(SAVAGE_OPTION_ID()) };
  const res = await admin(`environments/${ENV_KEY()}/experiments/${EXPERIMENT_ID()}/complete/`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return new Response(res.ok ? "shipped" : res.text, { status: res.ok ? 200 : 502 });
}
