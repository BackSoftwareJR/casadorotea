import Link from "next/link";
import { ArrowRight, Shield, BedDouble } from "lucide-react";
import { ContactActions } from "@/components/contact-actions";
import { OptImg } from "@/components/opt-img";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#F9F7F2] py-10 md:py-16 lg:min-h-[calc(100vh-4.5rem)] lg:py-12"
      aria-label="Introduzione Villa Dorotea"
    >
      <link
        rel="preload"
        as="image"
        type="image/avif"
        imageSrcSet="/images/opt/IMG_0515-480.avif 480w, /images/opt/IMG_0515-768.avif 768w, /images/opt/IMG_0515-1200.avif 1200w"
        imageSizes="(max-width: 1024px) 92vw, 42vw"
        fetchPriority="high"
      />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 md:px-6 lg:min-h-[calc(100vh-7rem)] lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8">
        <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center lg:col-span-6 lg:mx-0 lg:max-w-none lg:items-start lg:text-left">
          <p className="inline-flex rounded-full border border-sage/30 bg-sage/10 px-4 py-1.5 text-base font-medium text-sage">
            Carignano (TO) · Solo 6 ospiti
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-charcoal md:text-5xl lg:text-6xl">
            Villa Dorotea
          </h1>
          <p className="mt-3 font-serif text-xl italic text-charcoal md:text-2xl">Il calore di una vera casa.</p>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-charcoal">
            Casa famiglia per anziani autosufficienti a Carignano, nella cintura sud di Torino. Massimo 6 ospiti, in una casa del paese, vicino al Parco del Po.
          </p>
          <div className="mt-6 w-full">
            <ContactActions location="hero" />
            <Link href="/#villa" className="mt-4 inline-flex min-h-12 items-center gap-2 text-base font-medium text-sage underline decoration-sage/40 underline-offset-4">
              Guarda la casa
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
            </Link>
          </div>
          <div className="mt-6 flex flex-col gap-3 pr-16 text-base text-charcoal sm:flex-row sm:gap-6 sm:pr-0" role="group" aria-label="In sintesi">
            <span className="inline-flex items-center gap-2">
              <Shield className="h-5 w-5 shrink-0 text-sage" aria-hidden />
              Personale presente, giorno e notte
            </span>
            <span className="inline-flex items-center gap-2">
              <BedDouble className="h-5 w-5 shrink-0 text-sage" aria-hidden />
              Camera singola o doppia
            </span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:col-span-6 lg:mx-0 lg:max-w-none">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[6rem] bg-sage/15 shadow-luxury sm:rounded-t-[8rem] lg:aspect-[4/3] lg:rounded-t-[10rem]">
            <OptImg
              name="IMG_0515"
              alt="Camera luminosa di Villa Dorotea, con letto e finestra sul paese"
              width={1200}
              height={900}
              widths={[480, 768, 1200]}
              sizes="(max-width: 1024px) 92vw, 42vw"
              priority
              fill
            />
          </div>
        </div>
      </div>
    </section>
  );
}
