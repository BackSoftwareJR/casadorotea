import { mkdir, appendFile } from "fs/promises";
import path from "path";
import { UTM_FIELDS } from "@/lib/utm";

export const LEAD_INTENTS = ["contatto", "carta-servizi"] as const;
export type LeadIntent = (typeof LEAD_INTENTS)[number];

export type SanitizedLead = {
  id: string;
  createdAt: string;
  intent: LeadIntent;
  nome: string;
  telefono: string;
  email: string;
  messaggio: string;
  utm: Record<string, string>;
};

export type LeadParseResult =
  | { status: "spam" }
  | { status: "invalid"; fields: Record<string, string> }
  | { status: "ok"; lead: SanitizedLead };

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

function isIntent(value: string): value is LeadIntent {
  return (LEAD_INTENTS as readonly string[]).includes(value);
}

export function parseLead(body: unknown): LeadParseResult {
  if (!body || typeof body !== "object") {
    return { status: "invalid", fields: { form: "Richiesta non valida." } };
  }
  const raw = body as Record<string, unknown>;

  if (clean(raw.azienda, 200)) return { status: "spam" };

  const fields: Record<string, string> = {};
  const nome = clean(raw.nome, 80);
  const telefono = clean(raw.telefono, 30);
  const email = clean(raw.email, 120);
  const messaggio = clean(raw.messaggio, 2000);
  const intentRaw = clean(raw.intent, 40);
  const consenso = raw.consenso === true || raw.consenso === "true" || raw.consenso === "on" || raw.consenso === "yes";

  if (nome.length < 2 || !/\p{L}/u.test(nome)) fields.nome = "Scrivi nome e cognome.";
  const digits = telefono.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) fields.telefono = "Controlla il numero di telefono.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = "L'email non sembra valida. Puoi lasciarla vuota.";
  if (!isIntent(intentRaw)) fields.intent = "Tipo di richiesta non riconosciuto.";
  if (!consenso) fields.consenso = "Serve il consenso per poterti ricontattare.";

  if (Object.keys(fields).length > 0) return { status: "invalid", fields };

  const utm: Record<string, string> = {};
  for (const key of [...UTM_FIELDS, "landing", "referrer"] as const) {
    const value = clean(raw[key], key === "landing" || key === "referrer" ? 300 : 120);
    if (value) utm[key] = value;
  }

  return {
    status: "ok",
    lead: {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      intent: intentRaw as LeadIntent,
      nome,
      telefono,
      email,
      messaggio,
      utm,
    },
  };
}

function leadText(lead: SanitizedLead): string {
  const tipo = lead.intent === "carta-servizi" ? "Carta dei servizi" : "Contatto";
  const lines = [
    `Nuova richiesta dal sito casadorotea.com`,
    ``,
    `Tipo: ${tipo}`,
    `Nome: ${lead.nome}`,
    `Telefono: ${lead.telefono}`,
    `Email: ${lead.email || "—"}`,
    `Messaggio: ${lead.messaggio || "—"}`,
    ``,
    `Provenienza`,
    ...Object.entries(lead.utm).map(([key, value]) => `${key}: ${value}`),
    `Data: ${lead.createdAt}`,
    `Id: ${lead.id}`,
    ``,
    `Il modulo chiede di non inserire dati sulla salute. Se il messaggio ne contiene, trattali come dati particolari (art. 9 GDPR).`,
  ];
  return lines.join("\n");
}

async function sendWithResend(lead: SanitizedLead): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = process.env.CONTACT_TO_EMAIL || "villa.dorotea@hotmail.com";
  if (!apiKey || !from) throw new Error("resend-config");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: lead.intent === "carta-servizi"
        ? `Carta dei servizi — ${lead.nome}`
        : `Contatto dal sito — ${lead.nome}`,
      text: leadText(lead),
      reply_to: lead.email || undefined,
    }),
  });

  if (!response.ok) throw new Error(`resend-${response.status}`);
}

async function sendWithSmtp(lead: SanitizedLead): Promise<void> {
  const host = process.env.SMTP_HOST;
  if (!host) throw new Error("smtp-config");
  const nodemailer = await import("nodemailer");
  const port = Number(process.env.SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS || "" }
      : undefined,
  });
  const to = process.env.CONTACT_TO_EMAIL || "villa.dorotea@hotmail.com";
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || to;
  await transporter.sendMail({
    from,
    to,
    replyTo: lead.email || undefined,
    subject: lead.intent === "carta-servizi"
      ? `Carta dei servizi — ${lead.nome}`
      : `Contatto dal sito — ${lead.nome}`,
    text: leadText(lead),
  });
}

async function storeLeadFile(lead: SanitizedLead): Promise<void> {
  const dir = path.join(process.cwd(), "data", "leads");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, "submissions.jsonl"), `${JSON.stringify(lead)}\n`, "utf8");
}

export async function deliverLead(lead: SanitizedLead): Promise<{ ok: true; channel: "email" | "file" } | { ok: false; reason: "unconfigured" | "failed" }> {
  const smtp = Boolean(process.env.SMTP_HOST);
  const resend = Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM);
  const fileStore = process.env.LEAD_FILE_STORE === "true" || (!smtp && !resend && process.env.NODE_ENV !== "production");

  if (smtp || resend) {
    try {
      if (smtp) await sendWithSmtp(lead);
      else await sendWithResend(lead);
      return { ok: true, channel: "email" };
    } catch {
      return { ok: false, reason: "failed" };
    }
  }

  if (fileStore) {
    try {
      await storeLeadFile(lead);
      return { ok: true, channel: "file" };
    } catch {
      return { ok: false, reason: "failed" };
    }
  }

  return { ok: false, reason: "unconfigured" };
}

const hits = new Map<string, number[]>();

export function allowLeadRequest(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) || []).filter((stamp) => now - stamp < windowMs);
  if (recent.length >= 8) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}
