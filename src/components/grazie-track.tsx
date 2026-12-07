"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

export function GrazieTrack({ intent }: { intent: "contatto" | "carta-servizi" }) {
  useEffect(() => {
    const key = `vd_tracked_${intent}`;
    if (window.sessionStorage.getItem(key)) return;
    window.sessionStorage.setItem(key, "1");
    track("form_submit", { intent, stage: "submit", via: "pagina" });
    if (intent === "carta-servizi") {
      track("carta_servizi_request", { stage: "submit", intent, via: "pagina" });
    }
  }, [intent]);
  return null;
}
