"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { getConsentSnapshot, safeMetaPixelId, writeConsent, type ConsentChoice } from "@/lib/consent";

const PIXEL_ID = safeMetaPixelId(process.env.NEXT_PUBLIC_META_PIXEL_ID);

function subscribe(onStoreChange: () => void) {
  window.addEventListener("vd:consent", onStoreChange);
  return () => window.removeEventListener("vd:consent", onStoreChange);
}

function injectPixel(id: string) {
  if (document.getElementById("meta-pixel")) return;
  const script = document.createElement("script");
  script.id = "meta-pixel";
  script.async = true;
  script.text = `
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '${id}');
    fbq('track', 'PageView');
  `;
  document.head.appendChild(script);
}

export function CookieConsent() {
  const consent = useSyncExternalStore<ConsentChoice | null>(subscribe, getConsentSnapshot, () => null);
  const [panel, setPanel] = useState(false);
  const needsChoice = Boolean(PIXEL_ID) && !consent;
  const open = panel || needsChoice;

  useEffect(() => {
    const openPanel = () => setPanel(true);
    window.addEventListener("vd:open-consent", openPanel);
    return () => window.removeEventListener("vd:open-consent", openPanel);
  }, []);

  useEffect(() => {
    if (PIXEL_ID && consent?.marketing) injectPixel(PIXEL_ID);
  }, [consent]);

  useEffect(() => {
    const offset = open ? "320px" : "0px";
    document.documentElement.style.setProperty("--consent-offset", offset);
    document.body.style.paddingBottom = open ? "320px" : "";
    return () => {
      document.documentElement.style.setProperty("--consent-offset", "0px");
      document.body.style.paddingBottom = "";
    };
  }, [open]);

  function choose(marketing: boolean) {
    const previous = consent?.marketing;
    writeConsent({ analytics: marketing, marketing });
    setPanel(false);
    if (PIXEL_ID && previous !== marketing) window.location.reload();
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal={needsChoice ? "true" : "false"}
      aria-labelledby="cookie-title"
      className="fixed inset-x-0 bottom-0 z-[70] border-t border-charcoal/15 bg-white p-4 shadow-luxury md:p-6"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-4">
        <div>
          <h2 id="cookie-title" className="font-serif text-2xl font-semibold text-charcoal">
            Cookie
          </h2>
          <p className="mt-2 text-base leading-relaxed text-charcoal">
            {PIXEL_ID
              ? "Il sito può usare un cookie di misurazione (Meta Pixel) solo se accetti. Senza consenso restano i cookie tecnici, tra cui quello che ricorda questa scelta."
              : "In questo momento non carichiamo cookie di profilazione né Meta Pixel. Puoi comunque registrare la scelta: se attiveremo la misurazione, varrà questa preferenza."}
          </p>
          <p className="mt-2 text-base">
            <Link href="/cookie-policy" className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
              Cookie policy
            </Link>
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => choose(false)}
            className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-charcoal bg-white px-5 py-3 text-base font-medium text-charcoal"
          >
            Rifiuta
          </button>
          <button
            type="button"
            onClick={() => choose(true)}
            className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-sage bg-sage px-5 py-3 text-base font-medium text-white"
          >
            Accetta
          </button>
        </div>
        {!needsChoice ? (
          <button type="button" onClick={() => setPanel(false)} className="min-h-12 text-left text-base font-medium text-charcoal underline decoration-charcoal/40 underline-offset-4">
            Chiudi
          </button>
        ) : null}
      </div>
    </div>
  );
}
