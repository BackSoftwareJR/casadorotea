import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Richiesta ricevuta",
  description: "La richiesta a Villa Dorotea è stata registrata.",
  path: "/contatti/grazie",
  noIndex: true,
});

export default function GrazieLayout({ children }: { children: React.ReactNode }) {
  return children;
}
