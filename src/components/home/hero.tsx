import { Shield, BedDouble } from "lucide-react";
import { ContactActions } from "@/components/contact-actions";
import { OptImg } from "@/components/opt-img";

export function Hero() {
  return (
    <section className="bg-white" aria-label="Introduzione Villa Dorotea">
      <link
        rel="preload"
        as="image"
        type="image/avif"
        imageSrcSet="/images/opt/IMG_0515-480.avif 480w, /images/opt/IMG_0515-768.avif 768w, /images/opt/IMG_0515-1200.avif 1200w"
        imageSizes="(max-width: 1024px) 100vw, 46vw"
        fetchPriority="high"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 md:px-8 md:py-14 lg:grid-cols-12 lg:gap-12 lg:py-16">
        <div className="text-left lg:col-span-6">
          <p className="text-lg text-charcoal">Carignano · massimo 6 ospiti</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight text-charcoal md:text-5xl">
            Casa famiglia per anziani a Carignano
          </h1>
          <p className="mt-4 font-serif text-2xl text-charcoal">Il calore di una vera casa.</p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-charcoal">
            Per anziani autosufficienti, in Corso Vinovo 7. Il personale della casa è presente giorno e notte: non è assistenza sanitaria.
          </p>
          <ContactActions location="hero" stacked className="mt-8" />
          <ul className="mt-8 space-y-3" aria-label="In sintesi">
            <li className="flex items-start gap-3 text-lg text-charcoal">
              <Shield className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden />
              <span>Personale presente, giorno e notte</span>
            </li>
            <li className="flex items-start gap-3 text-lg text-charcoal">
              <BedDouble className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden />
              <span>Camera singola o doppia</span>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100">
            <OptImg
              name="IMG_0515"
              alt="Camera luminosa di Villa Dorotea, con letto e finestra sul paese"
              width={1200}
              height={900}
              widths={[480, 768, 1200]}
              sizes="(max-width: 1024px) 100vw, 46vw"
              priority
              fill
            />
          </div>
        </div>
      </div>
    </section>
  );
}
