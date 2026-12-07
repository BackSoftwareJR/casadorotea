import { appendFile, chmod, mkdir } from "fs/promises";
import os from "os";
import path from "path";
import { PHONE_DISPLAY } from "@/lib/site";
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
    signal: AbortSignal.timeout(8000),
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
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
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

/** Copia non pubblica. Prima la cartella dell'app, poi la temporanea se il disco dell'app è in sola lettura. */
async function storeLeadFile(lead: SanitizedLead): Promise<boolean> {
  const targets = [
    path.join(process.cwd(), "data", "leads"),
    path.join(os.tmpdir(), "villa-dorotea-leads"),
  ];
  const line = `${JSON.stringify(lead)}\n`;
  for (const dir of targets) {
    try {
      await mkdir(dir, { recursive: true, mode: 0o700 });
      const file = path.join(dir, "submissions.jsonl");
      await appendFile(file, line, { encoding: "utf8", mode: 0o600 });
      await chmod(file, 0o600).catch(() => undefined);
      return true;
    } catch (error) {
      const detail = error instanceof Error ? error.message : "errore";
      console.error(`[contatti] copia non scritta in ${dir}: ${detail}`);
    }
  }
  return false;
}

export type LeadDelivery =
  | { ok: true; channel: "email" | "file" }
  | { ok: false; reason: "unconfigured" | "failed"; saved: boolean };

const phoneLine = `Chiama il ${PHONE_DISPLAY} o scrivi su WhatsApp.`;

/** Testo completo anche senza l'interfaccia: il numero c'è dentro la frase. */
export function leadFailureMessage(reason: "unconfigured" | "failed" | "rate", saved = false): string {
  if (reason === "rate") {
    return `Troppe richieste di seguito. Aspetta qualche minuto, oppure chiama il ${PHONE_DISPLAY} o scrivi su WhatsApp.`;
  }
  if (reason === "unconfigured" && saved) {
    return `Il modulo non è ancora collegato alla casella. La richiesta è conservata. Per sentirci subito: ${phoneLine}`;
  }
  if (reason === "unconfigured") {
    return `Il modulo non è ancora collegato alla casella e la richiesta non è partita. ${phoneLine}`;
  }
  if (saved) {
    return `L'invio alla casella non è riuscito. La richiesta è conservata. Per sentirci subito: ${phoneLine}`;
  }
  return `L'invio non è riuscito e la richiesta non è partita. ${phoneLine}`;
}

export async function deliverLead(lead: SanitizedLead): Promise<LeadDelivery> {
  const smtp = Boolean(process.env.SMTP_HOST?.trim());
  const resend = Boolean(process.env.RESEND_API_KEY?.trim() && process.env.RESEND_FROM?.trim());
  const saved = await storeLeadFile(lead);

  if (!smtp && !resend) {
    // In sviluppo la copia su file basta per provare il modulo. In produzione la famiglia deve vedere telefono e WhatsApp.
    if (saved && process.env.NODE_ENV !== "production") {
      return { ok: true, channel: "file" };
    }
    console.error(`[contatti] casella non configurata; richiesta ${saved ? "conservata" : "NON conservata"} id=${lead.id}`);
    return { ok: false, reason: "unconfigured", saved };
  }

  try {
    if (smtp) await sendWithSmtp(lead);
    else await sendWithResend(lead);
    return { ok: true, channel: "email" };
  } catch (error) {
    const detail = error instanceof Error ? error.message : "errore";
    console.error(`[contatti] invio email non riuscito (${detail}); richiesta ${saved ? "conservata" : "NON conservata"} id=${lead.id}`);
    return { ok: false, reason: "failed", saved };
  }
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
