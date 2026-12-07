"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

export function TrackClicks() {
  useEffect(() => {
    window.vdTrack = track;
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const el = target.closest("[data-track]");
      if (!(el instanceof HTMLElement)) return;
      const name = el.getAttribute("data-track");
      if (!name) return;
      const params: Record<string, string> = {};
      const stage = el.getAttribute("data-track-stage");
      const location = el.getAttribute("data-track-location");
      if (stage) params.stage = stage;
      if (location) params.location = location;
      track(name, params);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
