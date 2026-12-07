import Link from "next/link";
import { Home, Heart, Sparkles, MessageCircle } from "lucide-react";
import { HomeGallery } from "@/components/home-gallery";
import { OptImg } from "@/components/opt-img";

const WA = `https://wa.me/393792886717?text=${encodeURIComponent("Buongiorno Rita, vorrei chiedere disponibilità per Villa Dorotea.")}`;

export function AboutSection() {
  return (
    <article id="chi-siamo" aria-label="Chi siamo">
      <section className="bg-[#FAF9F6] py-16 md:py-24" aria-labelledby="chi-siamo-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="order-1 lg:order-2 lg:col-span-6">
            <HomeGallery />
          </div>
          <div className="order-2 lg:order-1 lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-base font-medium text-charcoal">
              <Home className="h-5 w-5 text-[#5C451C]" aria-hidden />
              Chi siamo
            </p>
            <h2 id="chi-siamo-heading" className="mt-4 font-serif text-4xl font-semibold text-charcoal md:text-5xl">
              Una dimora, non una struttura.
            </h2>
            <p className="mt-3 font-serif text-lg italic text-[#5C451C]">Massimo 6 ospiti.</p>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-charcoal">
              <p>
                Siamo una casa famiglia a Carignano, alle porte di Torino. Pochi ospiti, in una casa, non in un reparto.
              </p>
              <p>
                La terza età qui non è un ricovero. Il personale della casa è presente giorno e notte: è compagnia e vita quotidiana, non assistenza sanitaria.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/#villa" className="inline-flex min-h-12 items-center justify-center rounded-full bg-sage px-6 py-3 text-base font-medium text-white">
                Gli interni
              </Link>
              <a href={WA} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-location="chi-siamo" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-[#5C451C] px-6 py-3 text-base font-medium text-[#5C451C]">
                <MessageCircle className="h-5 w-5" aria-hidden />
                Chiedi disponibilità
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F1EA] py-16 md:py-24" aria-labelledby="storia-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:mx-0">
            <div className="overflow-hidden rounded-sm bg-white p-2 shadow-soft">
              <div className="relative aspect-[3/4]">
                <OptImg name="rita1" alt="Rita, coordinatrice di Villa Dorotea" width={720} height={958} widths={[400, 720]} sizes="(max-width: 1024px) 80vw, 30vw" fill />
              </div>
            </div>
            <p className="mt-4 text-center font-serif text-base italic text-charcoal">Rita, coordinatrice</p>
          </div>
          <div className="lg:col-span-7">
            <h2 id="storia-heading" className="font-serif text-4xl font-semibold text-charcoal md:text-5xl">
              Dal 2009 nell&apos;accoglienza.
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-charcoal">
              <p>
                Con oltre 16 anni di esperienza nell&apos;accoglienza delle persone anziane, teniamo insieme una presenza attenta e il calore di una casa. Non è competenza sanitaria: il personale è presente giorno e notte, e questo non è un servizio medico.
              </p>
              <p>
                Il confronto con una RSA, con una badante o con la vita da soli è nella pagina{" "}
                <Link href="/casa-famiglia" className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
                  Che cos&apos;è una casa famiglia
                </Link>
                .
              </p>
              <p>Rispettiamo i tempi di ognuno. L&apos;autonomia si sostiene, non si sostituisce.</p>
            </div>
            <ul className="mt-8 flex flex-wrap gap-6" role="list">
              {[
                { icon: Heart, label: "Ascolto" },
                { icon: Sparkles, label: "Rispetto dei ritmi" },
              ].map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 text-lg text-charcoal">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-[#5C451C]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
            <p className="mt-8 font-signature text-4xl text-[#5C451C]" aria-hidden>
              Rita
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
