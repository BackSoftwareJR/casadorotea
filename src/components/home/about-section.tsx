import Link from "next/link";
import { HomeGallery } from "@/components/home-gallery";
import { OptImg } from "@/components/opt-img";
import { linkQuiet } from "@/components/button-styles";

export function AboutSection() {
  return (
    <article id="chi-siamo" aria-label="Chi siamo">
      <section className="bg-[#F7F7F5] py-16 md:py-20" aria-labelledby="chi-siamo-heading">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="order-1 lg:order-2 lg:col-span-6">
            <HomeGallery />
          </div>
          <div className="order-2 lg:order-1 lg:col-span-6">
            <p className="text-lg text-charcoal">Chi siamo</p>
            <h2 id="chi-siamo-heading" className="mt-4 font-serif text-4xl font-semibold text-charcoal md:text-5xl">
              Una dimora, non una struttura.
            </h2>
            <p className="mt-3 font-serif text-lg italic text-[#5C451C]">Massimo 6 ospiti.</p>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-charcoal">
              <p>
                Siamo una casa famiglia a Carignano, alle porte di Torino. Pochi ospiti, in una casa, non in un reparto.
              </p>
              <p>Si vive in pochi, con i ritmi di ciascuno. Non è un reparto.</p>
            </div>
            <p className="mt-6">
              <Link href="/casa-famiglia" className={linkQuiet}>
                Che cos&apos;è una casa famiglia
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20" aria-labelledby="storia-heading">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-12">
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
            <p className="mt-6 text-lg text-charcoal">Ascolto e rispetto dei ritmi, senza forzare la giornata.</p>
          </div>
        </div>
      </section>
    </article>
  );
}
