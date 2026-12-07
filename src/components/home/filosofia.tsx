import { Section } from "@/components/section";
import { Heart } from "lucide-react";

export function Filosofia() {
  return (
    <Section id="filosofia" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
        <span className="inline-flex items-center gap-2 text-gold" aria-hidden>
          <Heart className="h-5 w-5" />
          <span className="text-sm font-medium uppercase tracking-wider">La nostra storia</span>
        </span>
        <h2 className="mt-4 font-serif text-3xl font-semibold text-charcoal md:text-4xl">
          16 anni di dedizione.
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-charcoal/90">
          Con oltre 16 anni di esperienza nell&apos;accoglienza delle persone anziane, teniamo insieme una presenza attenta e il calore di una casa. Non è un approccio sanitario.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-charcoal/90">
          La nostra visione mette al centro l&apos;individualità: rispettiamo i tempi e le abitudini di ognuno, promuovendo l&apos;autonomia senza mai forzare i ritmi. Il benessere psicofisico nasce dall&apos;ascolto e dal profondo rispetto per la persona.
        </p>
      </div>
    </Section>
  );
}
