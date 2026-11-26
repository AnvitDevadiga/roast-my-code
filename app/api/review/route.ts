import { after } from "next/server";
import { streamText } from "ai";
import { groq } from "@ai-sdk/groq";
import {
  fs,
  rateLimited,
  clientIp,
  IDENTITY_RE,
  PROMPT_FLAG,
  FALLBACK_PROMPT,
} from "@/lib/flagsmith";

const MAX_CODE = 3000;
const BUSY = "The reviewer is busy right now. Please try again in a moment.";

const text = (body: string, status: number) =>
  new Response(body, { status, headers: { "cache-control": "no-store" } });

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { code?: unknown; identity?: unknown } | null;
  const code = typeof body?.code === "string" ? body.code.trim() : "";
  const identity = typeof body?.identity === "string" ? body.identity : "";
  if (!code) return text("Paste some code first.", 400);
  if (!IDENTITY_RE.test(identity)) return text("Bad request.", 400);

  // Limits are per IP (visitor ids are trivially rotated) plus a global cap that protects the Groq quota.
  if (rateLimited(`ip:${clientIp(req)}`, 10) || rateLimited("global", 150)) {
    return text("Easy there! Try again in a minute.", 429);
  }

  // Which reviewer does Flagsmith give this visitor? Evaluating here does not record an exposure yet.
  let system = FALLBACK_PROMPT;
  let variant = "fallback";
  let enrolled = false;
  try {
    const flag = (await fs().getIdentityFlags(identity)).getFlag(PROMPT_FLAG) as {
      value?: unknown;
      variant?: string;
      experiment?: { inExperiment?: boolean };
    };
    if (typeof flag.value === "string" && flag.value) {
      system = flag.value;
      variant = flag.variant ?? "control";
      enrolled = flag.experiment?.inExperiment === true;
    }
  } catch (e) {
    console.error("flagsmith error", e);
  }

  const result = streamText({
    model: groq(process.env.GROQ_MODEL?.trim() || "openai/gpt-oss-20b"),
    system,
    prompt: code.slice(0, MAX_CODE),
    maxOutputTokens: 900,
    providerOptions: { groq: { reasoningEffort: "low" } },
  });

  // Wait for the first token so a provider failure becomes a real error response, not an empty 200.
  const it = result.stream[Symbol.asyncIterator]();
  let first = "";
  try {
    while (!first) {
      const { done, value } = await it.next();
      if (done) break;
      if (value.type === "error") throw value.error;
      if (value.type === "text-delta") first = value.text;
    }
  } catch (e) {
    console.error("llm error", e);
    return text(BUSY, 503);
  }
  if (!first) return text(BUSY, 503);

  // A review is on its way: only now does this visitor count as exposed to the experiment.
  if (enrolled) {
    try {
      fs().trackExposureEvent(PROMPT_FLAG, { identifier: identity, value: variant });
    } catch (e) {
      console.error("exposure error", e);
    }
  }
  after(() => fs().flushEvents());

  const enc = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    start(c) {
      c.enqueue(enc.encode(first));
    },
    async pull(c) {
      try {
        for (;;) {
          const { done, value } = await it.next();
          if (done || value.type === "error") return c.close();
          if (value.type === "text-delta" && value.text) return c.enqueue(enc.encode(value.text));
        }
      } catch {
        c.close();
      }
    },
    cancel() {
      void it.return?.();
    },
  });
  return new Response(stream, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-variant": variant,
    },
  });
}
