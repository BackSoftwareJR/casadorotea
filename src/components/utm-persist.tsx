"use client";

import { useEffect } from "react";
import { persistUtmFromLocation } from "@/lib/utm";

export function UtmPersist() {
  useEffect(() => {
    persistUtmFromLocation();
  }, []);
  return null;
}
