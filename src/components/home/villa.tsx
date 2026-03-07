"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { BedDouble, Sofa, Bath, Building2, MapPin, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: BedDouble,
    title: "Camere Luminose",
    detail: "2 Camere Doppie e 2 Camere Singole, luminose e silenziose.",
    iconBg: "bg-sage/10",
    iconColor: "text-sage",
  },
  {
    icon: Sofa,
    title: "Salone Conviviale",
    detail: "Grande salone conviviale e cucina abitabile.",
    iconBg: "bg-gold/15",
    iconColor: "text-gold-600",
  },
  {
    icon: Bath,
    title: "Bagni e Accessibilità",
    detail: "3 bagni, di cui uno attrezzato per disabilità.",
    iconBg: "bg-sage/10",
    iconColor: "text-sage",
  },
  {
    icon: Building2,
    title: "Montascale",
    detail: "Montascale a poltroncina per la massima accessibilità ai piani.",
    iconBg: "bg-gold/15",
    iconColor: "text-gold-600",
  },
];

const imageSlide = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardStagger = {
  hidden: { opacity: 0, x: 24 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Villa() {
  return (
    <section
      id="villa"
      className="bg-[#FAF9F6] py-20 md:py-28 lg:py-32"
      aria-labelledby="villa-heading"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 xl:px-10">
        <div className="flex flex-col items-center gap-10 lg:grid lg:grid-cols-12 lg:gap-x-16 lg:gap-y-16 lg:items-start">
          {/* ——— Immagine in cima su mobile, a sinistra su desktop ——— */}
          <motion.div
            className="order-1 w-full max-w-md mx-auto lg:max-w-none lg:mx-0 lg:col-span-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={imageSlide}
          >
            {/* Gold outline offset: outer "frame" with padding */}
            <div className="relative p-2.5 md:p-3">
              <div className="absolute inset-0 rounded-[2rem] border-2 border-gold/40 shadow-inner" aria-hidden />
              <div className="relative overflow-hidden rounded-[2rem] bg-stone-100 shadow-2xl shadow-stone-900/20">
                <div className="relative aspect-[3/4] w-full photo-grain">
                  <Image
                    src="/images/foto/IMG_0627.webp"
                    alt="Interno di Villa Dorotea - angolo accogliente con luce naturale"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent"
                    aria-hidden
                  />
                  <p className="absolute bottom-4 left-4 right-4 font-serif text-sm italic text-white drop-shadow-md md:text-base">
                    Dettagli che fanno la differenza
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ——— Testo sotto immagine su mobile, a destra su desktop ——— */}
          <div className="order-2 w-full max-w-xl min-w-0 mx-auto lg:max-w-none lg:mx-0 lg:col-span-7 lg:pl-4">
            <span className="text-sm font-medium uppercase tracking-widest text-gold-600">La Villa</span>
            <h2 id="villa-heading" className="mt-3 font-serif text-4xl font-semibold text-charcoal md:text-5xl">
              Eleganza Barocca e Comfort Moderno.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-600">
              Villa Dorotea è una dimora ricca di fascino, dove lo stile barocco incontra il comfort contemporaneo. Ambienti caldi, arredi curati con legni intarsiati, specchi d&apos;epoca e grande luminosità creano l&apos;atmosfera di una vera casa.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {features.map(({ icon: Icon, title, detail, iconBg, iconColor }, i) => (
                <motion.article
                  key={title}
                  className="rounded-2xl border border-stone-100 bg-white p-6 shadow-xl shadow-stone-200/50"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  variants={cardStagger}
                  custom={i}
                >
                  <span
                    className={cn(
                      "mb-4 flex h-12 w-12 items-center justify-center rounded-full",
                      iconBg,
                      iconColor
                    )}
                    aria-hidden
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-charcoal">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{detail}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        {/* ——— Location banner (full width below) ——— */}
        <motion.div
          className="mt-12 overflow-hidden rounded-2xl bg-gradient-to-r from-cream-100 to-white shadow-lg shadow-stone-200/30 md:mt-16"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
        >
          <Link
            href="https://www.google.com/maps/place/Villa+Dorotea/@44.8886537,7.6569072,23936m/data=!3m1!1e3!4m6!3m5!1s0x47880fa0dd798341:0x69bd63bc36794936!8m2!3d44.91119!4d7.67265!16s%2Fg%2F11y198zmgr?entry=ttu&g_ep=EgoyMDI2MDMwNC4xIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-start gap-4 p-6 transition-opacity hover:opacity-90 md:flex-row md:items-center md:justify-between md:px-8 md:py-5"
          >
            <div className="flex items-start gap-4 md:items-center">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-600">
                <MapPin className="h-6 w-6" aria-hidden />
              </span>
              <div>
                <span className="block font-serif text-sm font-semibold uppercase tracking-wider text-charcoal/80">
                  Posizione Strategica
                </span>
                <p className="mt-1 text-stone-600">
                  In centro paese, vicina a tutti i servizi essenziali, ai luoghi di culto e al vivace mercato locale di Carignano.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 font-medium text-gold-600">
              Vedi su Mappa
              <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
