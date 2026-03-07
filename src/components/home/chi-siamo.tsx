import { Section } from "@/components/section";
import { Home } from "lucide-react";

export function ChiSiamo() {
  return (
    <Section id="chi-siamo" className="bg-cream-50 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
        <span className="inline-flex items-center gap-2 text-gold" aria-hidden>
          <Home className="h-5 w-5" />
          <span className="text-sm font-medium uppercase tracking-wider">Chi siamo</span>
        </span>
        <h2 className="mt-4 font-serif text-3xl font-semibold text-charcoal md:text-4xl">
          Una dimora, non una struttura.
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-charcoal/90">
          Siamo una Casa Famiglia di alto profilo situata a Carignano, alle porte di Torino. In una cornice nota per le sue splendide architetture barocche, accogliamo un massimo di 6 ospiti.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-charcoal/90">
          A Villa Dorotea crediamo che la terza età non debba essere un limite, ma una fase preziosa da vivere con pienezza. La nostra missione è garantire dignità, serenità e un autentico piacere di vivere, lontano dalle logiche ospedaliere.
        </p>
      </div>
    </Section>
  );
}
