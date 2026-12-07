import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { JsonLd } from "@/components/json-ld";
import { faqItems } from "@/data/faq";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Domande frequenti",
  description:
    "Domande sulla casa famiglia per anziani Villa Dorotea a Carignano: RSA, personale presente giorno e notte, posti, retta, visite, carta dei servizi.",
  path: "/domande-frequenti",
});

export default function FaqPage() {
  return (
    <PageShell
      path="/domande-frequenti"
      title="Domande frequenti"
      intro="Risposte secche, su quello che la casa è e su quello che non è. Se manca un dato, lo diciamo."
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <div className="space-y-4">
        {faqItems.map((item) => (
          <details key={item.question} className="rounded-2xl border border-charcoal/10 bg-white p-5 open:shadow-soft" open>
            <summary className="cursor-pointer text-lg font-semibold text-charcoal">{item.question}</summary>
            <p className="mt-3 text-base leading-relaxed text-charcoal">{item.answer}</p>
          </details>
        ))}
      </div>
      <p className="mt-8 text-base leading-relaxed text-charcoal">
        Il percorso di ingresso è descritto in{" "}
        <Link href="/ingresso" className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
          come funziona l&apos;ingresso
        </Link>
        . L&apos;indirizzo e la mappa sono in{" "}
        <Link href="/dove-siamo" className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
          dove siamo
        </Link>
        .
      </p>
    </PageShell>
  );
}
