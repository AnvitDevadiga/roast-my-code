<div align="center">

<img src="docs/hero.png" alt="Toggle War: Roast My Code. Kind or savage? The internet decides." width="100%" />

<br />

# 🕹️ Toggle War: Roast My Code

### Kind or savage? **The internet decides.**

A live **Flagsmith Experimentation** A/B test where the thing being tested is an **AI prompt**.<br />
The system prompt *is* the feature flag. The winner ships with no redeploy.

<br />

[![Live app](https://img.shields.io/badge/PLAY-toggle--war.vercel.app-ffd333?style=for-the-badge&labelColor=0b0903)](https://toggle-war.vercel.app)
[![War Room](https://img.shields.io/badge/LIVE%20RESULTS-the%20War%20Room-ff5a3c?style=for-the-badge&labelColor=0b0903)](https://toggle-war.vercel.app/results)
[![Method](https://img.shields.io/badge/READ-the%20method-ffd333?style=for-the-badge&labelColor=0b0903)](https://toggle-war.vercel.app/about)

![Hackathon](https://img.shields.io/badge/WeMakeDevs%20×%20Flagsmith-Track%2001%3A%20Test%20Something%20Real-ffd333?style=flat-square&labelColor=0b0903)
![Flagsmith](https://img.shields.io/badge/Flagsmith-Experimentation-ffd333?style=flat-square&labelColor=0b0903)
![Next.js](https://img.shields.io/badge/Next.js-16-ffd333?style=flat-square&logo=nextdotjs&logoColor=white&labelColor=0b0903)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-ffd333?style=flat-square&logo=vercel&logoColor=white&labelColor=0b0903)
![Built with Claude Code](https://img.shields.io/badge/Built%20with-Claude%20Code-ffd333?style=flat-square&logo=claude&logoColor=white&labelColor=0b0903)

</div>

---

## 🎬 Demo video (1:16)

<div align="center">
<a href="https://www.youtube.com/watch?v=11Xd7q3i4E4">
  <img src="https://img.youtube.com/vi/11Xd7q3i4E4/maxresdefault.jpg" alt="Watch the Roast My Code demo on YouTube" width="70%" />
</a>
<br /><sub>▶ <a href="https://www.youtube.com/watch?v=11Xd7q3i4E4">Watch on YouTube</a></sub>
</div>

---

## ⚔️ The idea

Teams ship prompt changes on a hunch: *"it felt better on three examples."* **Toggle War treats a prompt like any other feature**: put it behind a flag, split the traffic, define success up front, and let a stats engine pick the winner.

The playful question: **does an AI code review written as a *kind mentor* or as a *savage roast* get copied more often?** The point is the method. The same loop works for any prompt, model or tone you'd otherwise argue about in a meeting.

<div align="center">
<img src="docs/arena.png" alt="The arena: paste code, get a review" width="82%" />
</div>

## 🧪 The experiment

> **Hypothesis:** a savage, roast-style code review gets copied more often than a kind, mentor-style review.

| | |
|---|---|
| **Flag** | `review_prompt`, a *multivariate* flag whose **value is the system prompt** |
| **Control** | `mentor`: a warm, encouraging senior engineer |
| **Variation** | `savage`: a brutally funny roast that still gives correct fixes |
| **Metric** | `result_copied`: an occurrence metric, higher is better. It fires within seconds of a review, which matters with a four-day window |
| **Split** | 100% of visitors enter, 50/50, bucketed server-side by a random visitor id |
| **Held constant** | same model (`openai/gpt-oss-20b` on Groq), same length cap, same structure. **Only the tone differs** |

### Design choices that keep it honest
- **Clean exposures.** A visitor only counts as exposed *after* a review was actually delivered, so provider failures never pollute the data.
- **The reveal comes after the vote.** You're only told which reviewer you met once you've copied, so knowing can't sway the result.
- **Sticky buckets.** Everyone gets the same reviewer every time, so the two groups never blur together.
- **A human approves the rollout.** Shipping the winner is a passphrase-gated action, never automatic.

## 🏁 The War Room

[`/results`](https://toggle-war.vercel.app/results) is a live view of the experiment, read from the Flagsmith Admin API: win probability as a **tug of war**, a **credible-interval chart** against the "no difference" line, and two mascot pods drawn **larger for whichever side is winning**.

<div align="center">
<img src="docs/war-room.png" alt="The War Room: live win probability, copy rates and credible interval" width="70%" />
<br /><sub>A snapshot. The live page updates as visitors vote.</sub>
</div>

## 🚩 How Flagsmith is used (it's the whole app)

| Flagsmith feature | Where |
|---|---|
| **Multivariate flag** holding the prompt | `review_prompt` |
| **Experimentation**: metric, experiment, rollout split | created with the **Flagsmith CLI** and Admin API |
| **Node SDK, server-side evaluation** | [`app/api/review/route.ts`](app/api/review/route.ts): `getIdentityFlags` picks the prompt, `trackExposureEvent` logs the exposure |
| **Conversion events** | [`app/api/track/route.ts`](app/api/track/route.ts): `trackEvent('result_copied')`, then `flushEvents()` |
| **Results API** | [`lib/results.ts`](lib/results.ts) feeds the War Room: exposures, lift, credible interval, win probability |
| **Ship the winner via the same flag** | [`app/api/ship/route.ts`](app/api/ship/route.ts) completes the experiment with the winning variation |

```mermaid
flowchart LR
  V([Visitor<br/>random id]) --> F{{Flagsmith flag<br/><b>review_prompt</b><br/>50 / 50}}
  F -- mentor prompt --> M[Groq model]
  F -- savage prompt --> M
  M --> R[Review delivered<br/><i>= exposure</i>]
  R --> C[/Copy review/]
  C -- result_copied --> S[(Flagsmith<br/>stats engine)]
  S --> W([War Room<br/>win probability])
  W -. approve rollout .-> F
```

## 🎯 What the judges asked for

| Criterion | How this project answers it |
|---|---|
| **Use of Flagsmith** | The experiment *is* the app: a multivariate flag, a real metric, exposures and conversions through the SDK, results and rollout through the API, set up with the CLI |
| **Impact** | Every team shipping LLM features faces the same problem: guessing whether a prompt change is better. This is a copyable pattern for testing prompts without redeploys |
| **Creativity** | The prompt is the flag value. The app tests itself, reveals the reviewer only *after* you vote, and draws the leading mascot larger |
| **Demo video** | The War Room tells the story on one screen. The video walks the full loop: flag → review → copy → results → ship |

## 📊 About the data (honest disclosure)

- Visitors to the live site are real people.
- Before launch I seeded the experiment with **300 simulated visitors** (ids start with `sim_`), run through the real SDK with **conversion rates I assumed**, to prove the pipeline end to end. They say nothing about real behaviour. The War Room shows the seed size next to the real-visitor count, and the [Method page](https://toggle-war.vercel.app/about) lists the limitations: copy rate isn't quality, the sample is small and self-selected, and novelty effects are likely.
- **Treat any early win probability as provisional.** If the credible interval crosses zero, "no difference" hasn't been ruled out.

## 🚀 Run it yourself

```bash
git clone https://github.com/AnvitDevadiga/roast-my-code
cd roast-my-code
npm install
cp .env.example .env     # fill in the values below
npm run dev              # http://localhost:3000
```

You need a Flagsmith project (Cloud or self-hosted), a [Groq](https://groq.com) API key and a Flagsmith **Organisation API key**.

1. Create the multivariate flag **`review_prompt`**: value from [`prompts/mentor.txt`](prompts/mentor.txt), plus a variation **`savage`** with the value from [`prompts/savage.txt`](prompts/savage.txt).
2. Create an occurrence metric on the event **`result_copied`**.
3. Create an experiment on the flag (100% rollout, 50/50) and start it.
4. Put the experiment id and the `savage` option id in `EXPERIMENT_ID` and `WINNER_OPTION_ID`.

<details>
<summary><b>Environment variables</b></summary>

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_ID` | Client-side environment key |
| `FLAGSMITH_SERVER_KEY` | Server-side environment key |
| `GROQ_API_KEY` / `GROQ_MODEL` | Reviewer model (default `openai/gpt-oss-20b`) |
| `FLAGSMITH_ADMIN_KEY` | Organisation API key, for the War Room and rollout |
| `SHIP_PASSPHRASE` | Required to ship a winner |
| `EXPERIMENT_ID`, `WINNER_OPTION_ID` | Which experiment and variation the War Room controls |
| `SIM_SEED_USERS` | Simulated visitors to disclose on the War Room (default `300`) |

</details>

`scripts/simulate.mjs` seeds simulated visitors through the real SDK (no LLM calls). Use it only to test your pipeline, and disclose it if you do.

## 🧰 Stack

**Next.js 16** (App Router, Cache Components) · **Vercel AI SDK 7** with **Groq** · **`@flagsmith/nodejs`** · Tailwind CSS 4 · deployed on **Vercel**. Hand-drawn SVG scene, no animation libraries: the page is a static sky with two floating pods.

---

<div align="center">

Built solo for the **WeMakeDevs × Flagsmith Experimentation Hackathon**, Track 01: *Test Something Real*.<br />
Made with 💛 and [Claude Code](https://claude.com/product/claude-code).

**[Play →](https://toggle-war.vercel.app)** · **[War Room →](https://toggle-war.vercel.app/results)** · **[Method →](https://toggle-war.vercel.app/about)**

</div>
