// Seeds the experiment with SIMULATED visitors (identifiers start with "sim_") through the real
// Flagsmith SDK, so the dashboard has data before real traffic arrives. No LLM calls are made.
//   node --env-file=.env scripts/simulate.mjs [users]
import { Flagsmith } from "@flagsmith/nodejs";

const key = process.env.FLAGSMITH_SERVER_KEY?.trim();
if (!key) { console.error("Set FLAGSMITH_SERVER_KEY"); process.exit(1); }
const users = Number(process.argv[2] ?? 300);
// Assumed ground truth for the simulation only.
const RATE = { control: 0.14, savage: 0.22 };

const flagsmith = new Flagsmith({ environmentKey: key, enableEvents: true });
const seen = { control: 0, savage: 0 };
let copied = 0;
for (let i = 0; i < users; i++) {
  const id = `sim_${Date.now()}_${i}`;
  const flag = await flagsmith.getExperimentFlag("review_prompt", id);
  const v = flag.variant === "savage" ? "savage" : "control";
  seen[v]++;
  if (Math.random() < RATE[v]) { flagsmith.trackEvent("result_copied", { identifier: id }); copied++; }
}
await flagsmith.flushEvents();
await flagsmith.close();
console.log({ users, seen, copied });
