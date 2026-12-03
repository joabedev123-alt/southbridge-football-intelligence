import { NextResponse } from "next/server";
import { agentRequestSchema } from "@/lib/validation";
import { submitAgentRequest } from "@/lib/hubspot";

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = agentRequestSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  if (parsed.data.company) {
    return NextResponse.json({ ok: false, error: "spam" }, { status: 400 });
  }

  const result = await submitAgentRequest(parsed.data);
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }

  return NextResponse.json({
    ok: true,
    demo: Boolean(result.demo),
  });
}
