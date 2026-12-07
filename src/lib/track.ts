import { readConsent } from "@/lib/consent";

export const TRACK_EVENTS = [
  "form_submit",
  "click_to_call",
  "whatsapp_click",
  "carta_servizi_request",
] as const;

export type TrackEvent = (typeof TRACK_EVENTS)[number];

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    vdTrack?: (event: string, params?: Record<string, string>) => void;
  }
}

/**
 * Eventi di misurazione. Partono sempre come CustomEvent sul window
 * (così un tag futuro può ascoltarli). Verso Meta partono solo se
 * il consenso marketing è stato dato e fbq esiste già.
 */
export function track(event: string, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const detail = { event, ...params };
  window.dispatchEvent(new CustomEvent("vd:track", { detail }));

  const consent = readConsent();
  if (!consent?.marketing || typeof window.fbq !== "function") return;

  if (event === "form_submit" && params.intent === "contatto") {
    window.fbq("track", "Lead", { content_name: "contatto", ...params });
    return;
  }
  if (event === "carta_servizi_request" && params.stage === "submit") {
    window.fbq("track", "Lead", { content_name: "carta_dei_servizi", ...params });
    return;
  }
  if (event === "carta_servizi_request") {
    window.fbq("trackCustom", "CartaServiziClick", params);
    return;
  }
  if (event === "click_to_call" || event === "whatsapp_click") {
    window.fbq("track", "Contact", { content_name: event, ...params });
  }
}

