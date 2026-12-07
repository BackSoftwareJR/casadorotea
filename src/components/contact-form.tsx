"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { CARTA_PDF_PATH, PHONE_DISPLAY } from "@/lib/site";
import { btnPrimary } from "@/components/button-styles";
import { ContactFallback } from "@/components/contact-fallback";
import { track } from "@/lib/track";
import { readUtm, type UtmBag } from "@/lib/utm";

const EMPTY_UTM: UtmBag = {};
let cachedUtm: UtmBag | null = null;
function readCachedUtm() {
  if (!cachedUtm) cachedUtm = readUtm();
  return cachedUtm;
}

type Intent = "contatto" | "carta-servizi";

type FieldErrors = Record<string, string>;

export function ContactForm({
  intent,
  headingId,
  submitLabel,
  cartaReady = false,
}: {
  intent: Intent;
  headingId: string;
  submitLabel: string;
  cartaReady?: boolean;
}) {
  const baseId = useId();
  const thanksRef = useRef<HTMLHeadingElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  const [nome, setNome] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [messaggio, setMessaggio] = useState("");
  const [consenso, setConsenso] = useState(false);
  const [azienda, setAzienda] = useState("");
  const utm = useSyncExternalStore(() => () => {}, readCachedUtm, () => EMPTY_UTM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [fallback, setFallback] = useState(false);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) thanksRef.current?.focus();
  }, [done]);

  useEffect(() => {
    if (!formError) return;
    alertRef.current?.scrollIntoView({ block: "center" });
    alertRef.current?.focus();
  }, [formError]);

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (nome.trim().length < 2) next.nome = "Scrivi nome e cognome.";
    const digits = telefono.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) next.telefono = "Controlla il numero di telefono.";
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "L'email non sembra valida. Puoi lasciarla vuota.";
    }
    if (!consenso) next.consenso = "Serve il consenso per poterti ricontattare.";
    return next;
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    setFormError("");
    setFallback(false);
    if (Object.keys(next).length > 0) return;

    setPending(true);
    try {
      const response = await fetch("/api/contatti", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          intent,
          nome,
          telefono,
          email,
          messaggio,
          consenso,
          azienda,
          ...readUtm(),
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; fields?: FieldErrors; fallback?: boolean }
        | null;
      if (!response.ok || !data?.ok) {
        if (data?.fields) setErrors(data.fields);
        const failedQuietly = !data?.message;
        setFallback(Boolean(data?.fallback) || failedQuietly);
        setFormError(
          data?.message ||
            `Non siamo riusciti a inviare e la richiesta non è partita. Chiama il ${PHONE_DISPLAY} o scrivi su WhatsApp.`
        );
        return;
      }
      track("form_submit", { intent, stage: "submit" });
      if (intent === "carta-servizi") track("carta_servizi_request", { stage: "submit", intent });
      setDone(true);
    } catch {
      setFallback(true);
      setFormError(
        `Connessione assente. La richiesta non è partita. Chiama il ${PHONE_DISPLAY} o scrivi su WhatsApp.`
      );
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-sage/30 bg-white p-6 md:p-8" role="status">
        <h3 ref={thanksRef} tabIndex={-1} className="font-serif text-2xl font-semibold text-charcoal outline-none">
          {intent === "carta-servizi" ? "Richiesta ricevuta" : "Messaggio ricevuto"}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-charcoal">
          Grazie, {nome.trim()}. Ti ricontattiamo al numero indicato
          {intent === "carta-servizi" ? " per la carta dei servizi" : ""}.
        </p>
        {intent === "carta-servizi" && cartaReady ? (
          <p className="mt-4">
            <a href={CARTA_PDF_PATH} className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
              Scarica la carta dei servizi (PDF)
            </a>
          </p>
        ) : null}
        {intent === "carta-servizi" && !cartaReady ? (
          <p className="mt-4 text-base leading-relaxed text-charcoal">
            Ve la inviamo noi, al numero che avete lasciato.
          </p>
        ) : null}
      </div>
    );
  }

  const nomeId = `${baseId}-nome`;
  const telId = `${baseId}-telefono`;
  const emailId = `${baseId}-email`;
  const msgId = `${baseId}-messaggio`;
  const consentId = `${baseId}-consenso`;
  const errorId = `${baseId}-errore`;

  return (
    <form
      action="/api/contatti"
      method="post"
      onSubmit={onSubmit}
      aria-labelledby={headingId}
      data-event={intent === "carta-servizi" ? "carta_servizi_request" : "form_submit"}
      data-intent={intent}
      noValidate
      className="relative rounded-2xl border border-charcoal/10 bg-white p-6 shadow-soft max-sm:mr-16 md:p-8"
    >
      <input type="hidden" name="intent" value={intent} />
      {Object.entries(utm).map(([key, value]) =>
        value ? <input key={key} type="hidden" name={key} value={value} /> : null
      )}

      <div className="absolute -left-[9999px] h-0 overflow-hidden" aria-hidden="true">
        <label htmlFor={`${baseId}-azienda`}>Azienda</label>
        <input
          id={`${baseId}-azienda`}
          name="azienda"
          tabIndex={-1}
          autoComplete="off"
          value={azienda}
          onChange={(event) => setAzienda(event.target.value)}
        />
      </div>

      {formError ? (
        <div ref={alertRef} tabIndex={-1} className="outline-none">
          {fallback ? (
            <ContactFallback message={formError} />
          ) : (
            <p id={errorId} role="alert" className="mb-4 rounded-xl bg-[#f8ecec] px-4 py-3 text-base text-[#6b1d1d]">
              {formError}
            </p>
          )}
        </div>
      ) : null}

      <div className="space-y-5">
        <div>
          <label htmlFor={nomeId} className="block text-base font-medium text-charcoal">
            Nome e cognome
          </label>
          <input
            id={nomeId}
            name="nome"
            type="text"
            autoComplete="name"
            required
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            aria-invalid={Boolean(errors.nome)}
            aria-describedby={errors.nome ? `${nomeId}-err` : undefined}
            className="mt-2 min-h-12 w-full rounded-xl border border-charcoal/25 px-4 text-base text-charcoal"
          />
          {errors.nome ? (
            <p id={`${nomeId}-err`} className="mt-2 text-base text-[#6b1d1d]">
              {errors.nome}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={telId} className="block text-base font-medium text-charcoal">
            Telefono
          </label>
          <input
            id={telId}
            name="telefono"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            value={telefono}
            onChange={(event) => setTelefono(event.target.value)}
            aria-invalid={Boolean(errors.telefono)}
            aria-describedby={errors.telefono ? `${telId}-err` : undefined}
            className="mt-2 min-h-12 w-full rounded-xl border border-charcoal/25 px-4 text-base text-charcoal"
          />
          {errors.telefono ? (
            <p id={`${telId}-err`} className="mt-2 text-base text-[#6b1d1d]">
              {errors.telefono}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={emailId} className="block text-base font-medium text-charcoal">
            Email <span className="font-normal text-charcoal/80">(facoltativa)</span>
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${emailId}-err` : undefined}
            className="mt-2 min-h-12 w-full rounded-xl border border-charcoal/25 px-4 text-base text-charcoal"
          />
          {errors.email ? (
            <p id={`${emailId}-err`} className="mt-2 text-base text-[#6b1d1d]">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={msgId} className="block text-base font-medium text-charcoal">
            Messaggio <span className="font-normal text-charcoal/80">(facoltativo)</span>
          </label>
          <p id={`${msgId}-hint`} className="mt-2 text-base leading-relaxed text-charcoal">
            Non scrivere dati sulla salute: diagnosi, farmaci, referti. Non li chiediamo. Se servono, se ne parla di persona.
          </p>
          <textarea
            id={msgId}
            name="messaggio"
            rows={4}
            value={messaggio}
            onChange={(event) => setMessaggio(event.target.value)}
            aria-describedby={`${msgId}-hint`}
            className="mt-2 w-full rounded-xl border border-charcoal/25 px-4 py-3 text-base text-charcoal"
          />
        </div>

        <div>
          <label htmlFor={consentId} className="flex min-h-12 items-start gap-3 text-base leading-relaxed text-charcoal">
            <input
              id={consentId}
              name="consenso"
              type="checkbox"
              value="yes"
              checked={consenso}
              onChange={(event) => setConsenso(event.target.checked)}
              aria-invalid={Boolean(errors.consenso)}
              aria-describedby={errors.consenso ? `${consentId}-err` : undefined}
              className="mt-1 h-6 w-6 shrink-0 accent-[#4A6741]"
            />
            <span>
              Ho letto l&apos;informativa e acconsento al trattamento dei dati di questo modulo per essere ricontattato.
            </span>
          </label>
          {errors.consenso ? (
            <p id={`${consentId}-err`} className="mt-2 text-base text-[#6b1d1d]">
              {errors.consenso}
            </p>
          ) : null}
          <p className="mt-3 text-base leading-relaxed text-charcoal">
            Usiamo nome e telefono solo per rispondere a questa richiesta. L&apos;email e il messaggio sono facoltativi. Conservazione: 6 mesi.{" "}
            <Link href="/privacy-policy#modulo" className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
              Informativa del modulo
            </Link>
            .
          </p>
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className={`${btnPrimary} mt-6 w-full sm:w-auto disabled:opacity-70`}
      >
        {pending ? "Invio in corso…" : submitLabel}
      </button>
    </form>
  );
}
