import { admin, adminConfigured, ENV_KEY, EXPERIMENT_ID } from "@/lib/admin";

let lastRefresh = 0;

export async function GET() {
  if (!adminConfigured()) {
    return Response.json({ error: "FLAGSMITH_ADMIN_KEY not configured" }, { status: 503 });
  }
  const base = `environments/${ENV_KEY()}/experiments/${EXPERIMENT_ID()}`;
  // Flagsmith allows one results refresh per 5 minutes.
  if (Date.now() - lastRefresh > 5 * 60_000) {
    lastRefresh = Date.now();
    await admin(`${base}/results/refresh/`, { method: "POST" });
  }
  const [res, exp] = await Promise.all([admin(`${base}/results/`), admin(`${base}/`)]);
  if (!res.ok) return Response.json({ error: res.text }, { status: 502 });

  const r = res.json.results ?? res.json;
  const m = r.payload?.metrics?.[0];
  const variants = Object.entries(m?.variants ?? {}).map(([key, v]: [string, any]) => ({
    key,
    users: v.n,
    conversions: v.sum,
    rate: v.n ? v.sum / v.n : 0,
    ...(m.inference?.[key]
      ? {
          lift: m.inference[key].lift,
          ciLow: m.inference[key].ci_low,
          ciHigh: m.inference[key].ci_high,
          winProbability: m.inference[key].chance_to_win,
        }
      : {}),
  }));
  return Response.json({
    asOf: r.as_of,
    status: exp.json?.status,
    decision: exp.json?.rollout_decision,
    hypothesis: exp.json?.hypothesis,
    variants,
  });
}
