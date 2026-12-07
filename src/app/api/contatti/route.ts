import { NextResponse } from "next/server";
import { allowLeadRequest, deliverLead, leadFailureMessage, parseLead } from "@/lib/leads";

export const runtime = "nodejs";

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "local";
}

function originAllowed(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const host = new URL(origin).host;
    return (
      host === "casadorotea.com" ||
      host === "www.casadorotea.com" ||
      host.startsWith("localhost:") ||
      host.startsWith("127.0.0.1:")
    );
  } catch {
    return false;
  }
}

async function readBody(request: Request): Promise<Record<string, unknown>> {
  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    const json = await request.json();
    return json && typeof json === "object" ? (json as Record<string, unknown>) : {};
  }
  const form = await request.formData();
  const data: Record<string, unknown> = {};
  form.forEach((value, key) => {
    if (typeof value === "string") data[key] = value;
  });
  return data;
}

function wantsJson(request: Request): boolean {
  const contentType = request.headers.get("content-type") || "";
  const accept = request.headers.get("accept") || "";
  return contentType.includes("application/json") || accept.includes("application/json");
}

function redirectTo(request: Request, path: string) {
  return NextResponse.redirect(new URL(path, request.url), 303);
}

export async function POST(request: Request) {
  const json = wantsJson(request);

  if (!originAllowed(request)) {
    if (json) return NextResponse.json({ ok: false, message: "Origine non consentita." }, { status: 403 });
    return redirectTo(request, "/contatti?errore=1");
  }

  if (!allowLeadRequest(clientIp(request))) {
    const message = leadFailureMessage("rate");
    if (json) return NextResponse.json({ ok: false, fallback: true, message }, { status: 429 });
    return redirectTo(request, "/contatti?errore=limite");
  }

  let body: Record<string, unknown>;
  try {
    body = await readBody(request);
  } catch {
    if (json) return NextResponse.json({ ok: false, fallback: true, message: leadFailureMessage("failed", false) }, { status: 400 });
    return redirectTo(request, "/contatti?errore=invio&tenuta=0");
  }

  const parsed = parseLead(body);
  if (parsed.status === "spam") {
    if (json) return NextResponse.json({ ok: true });
    return redirectTo(request, "/contatti/grazie?tipo=contatto");
  }
  if (parsed.status === "invalid") {
    if (json) {
      return NextResponse.json(
        { ok: false, message: "Controlla i campi evidenziati.", fields: parsed.fields },
        { status: 400 }
      );
    }
    return redirectTo(request, "/contatti?errore=campi");
  }

  const delivered = await deliverLead(parsed.lead);
  if (!delivered.ok) {
    const message = leadFailureMessage(delivered.reason, delivered.saved);
    const status = delivered.reason === "unconfigured" ? 503 : 502;
    if (json) return NextResponse.json({ ok: false, fallback: true, saved: delivered.saved, message }, { status });
    const code = delivered.reason === "unconfigured" ? "casella" : "invio";
    return redirectTo(request, `/contatti?errore=${code}&tenuta=${delivered.saved ? "1" : "0"}`);
  }

  if (json) return NextResponse.json({ ok: true });
  return redirectTo(request, `/contatti/grazie?tipo=${parsed.lead.intent}`);
}
