import { after } from "next/server";
import { streamText } from "ai";
import { groq } from "@ai-sdk/groq";
import { fs, rateLimited, PROMPT_FLAG, FALLBACK_PROMPT } from "@/lib/flagsmith";

const MAX_CODE = 3000;

export async function POST(req: Request) {
  const { code, identity } = (await req.json().catch(() => ({}))) as {
    code?: string;
    identity?: string;
  };
  if (!code?.trim() || !identity || identity.length > 80) {
    return new Response("Paste some code first.", { status: 400 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  if (rateLimited(`${ip}:${identity}`)) {
    return new Response("Easy there! Try again in a minute.", { status: 429 });
  }

  // Flagsmith picks this visitor's version and records the exposure.
  let system = FALLBACK_PROMPT;
  let variant = "fallback";
  try {
    const flag = await fs().getExperimentFlag(PROMPT_FLAG, identity);
    if (typeof flag.value === "string" && flag.value) system = flag.value;
    variant = ("variant" in flag ? flag.variant : undefined) ?? "control";
  } catch (e) {
    console.error("flagsmith error", e);
  }
  after(() => fs().flushEvents());

  const result = streamText({
    model: groq(process.env.GROQ_MODEL?.trim() || "openai/gpt-oss-20b"),
    system,
    prompt: code.slice(0, MAX_CODE),
    maxOutputTokens: 600,
    providerOptions: { groq: { reasoningEffort: "low" } },
  });
  return result.toTextStreamResponse({ headers: { "x-variant": variant } });
}
