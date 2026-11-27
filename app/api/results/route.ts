import { getResults } from "@/lib/results";

export async function GET() {
  try {
    return Response.json(await getResults());
  } catch {
    return Response.json({ error: "Results are temporarily unavailable." }, { status: 502 });
  }
}
