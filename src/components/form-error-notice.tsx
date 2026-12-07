"use client";

import { useSyncExternalStore } from "react";

function showError() {
  return new URLSearchParams(window.location.search).get("errore") === "1";
}

export function FormErrorNotice() {
  const show = useSyncExternalStore(() => () => {}, showError, () => false);
  if (!show) return null;
  return (
    <p role="alert" className="mb-8 rounded-xl bg-[#f8ecec] px-4 py-3 text-base text-[#6b1d1d]">
      La richiesta non è stata inviata. Controlla i campi obbligatori oppure chiamaci.
    </p>
  );
}
