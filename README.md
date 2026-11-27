# Toggle War: Roast My Code 🔥, a Flagsmith Experimentation project

**Live app:** https://toggle-war.vercel.app · **Live experiment:** https://toggle-war.vercel.app/results

Built solo for the WeMakeDevs × Flagsmith hackathon, **Track 01: Test Something Real**.

## The experiment

> **Hypothesis:** a savage, roast-style AI code review gets copied more often than a kind, mentor-style review.

Every team shipping LLM features tweaks prompts and guesses whether the new one is better. Here the
**system prompt itself is the Flagsmith flag value**, so a prompt change is a controlled experiment, not a guess,
and the winner ships without a redeploy.

| | |
|---|---|
| Flag | `review_prompt` (multivariate). The value is the system prompt. |
| Control | `mentor`: a warm, encouraging senior engineer |
| Variation | `savage`: a brutally funny roast with the same real fixes |
| Metric | `result_copied`, an occurrence metric (higher is better). It fires when a visitor copies the review. |
| Split | 100% of visitors enter the experiment, 50/50 |
| Both prompts | same length cap, same structure, same model. Only the tone differs. |

## How Flagsmith is used

1. **Server-side evaluation.** `app/api/review/route.ts` calls `getExperimentFlag('review_prompt', visitorId)`
   (`@flagsmith/nodejs`). That buckets the visitor, records the **exposure**, and returns the prompt.
   The prompts never reach the browser.
2. **Conversion event.** The "Copy review" button hits `app/api/track/route.ts`, which calls
   `trackEvent('result_copied', { identifier })` for the same visitor id.
3. **Live results.** `/results` reads exposures, conversions, lift, the 95% credible interval and
   win probability from the Flagsmith Admin API.
4. **Ship the winner, with a human in the loop.** The results page can complete the experiment and roll the
   winning variation out to everyone through the Flagsmith API. It needs the owner's passphrase.

The flag, metric and experiment were created with the Flagsmith CLI and API (see `prompts/` for both prompts).

## About the data (honest disclosure)

- Visitors to the live site are real people. The War Room page shows the simulated seed size next to the real-visitor count.
- Before launch I seeded the experiment with **300 simulated visitors** (ids start with `sim_`) using
  `scripts/simulate.mjs`, so the dashboard was not empty. They run through the real SDK but use *assumed*
  conversion rates, so they say nothing about real behaviour. Real traffic is what decides the result.

## Run it yourself

```bash
npm install
cp .env.example .env   # fill in the values
npm run dev
```

You need a Flagsmith project (Cloud or self-hosted), a Groq API key and a Flagsmith Organisation API key.

1. Create the multivariate flag `review_prompt` (value from `prompts/mentor.txt`) with a variation `savage`
   (value from `prompts/savage.txt`).
2. Create the occurrence metric on event `result_copied`.
3. Create an experiment on the flag (100% rollout, 50/50) and start it.
4. Put the experiment id and the `savage` option id in `EXPERIMENT_ID` and `WINNER_OPTION_ID`.

Stack: Next.js, Vercel AI SDK with Groq, `@flagsmith/nodejs`, deployed on Vercel.
