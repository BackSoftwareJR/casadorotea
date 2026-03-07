"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowRight, Shield, BedDouble } from "lucide-react";

const stagger = {
  hidden: { opacity: 0, x: -24 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const archVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#F9F7F2] pt-20 pb-12 md:pt-28 md:pb-16 lg:min-h-screen lg:pt-28 lg:pb-0"
      aria-label="Introduzione Villa Dorotea"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 grid-rows-[auto_auto_auto] gap-10 px-4 md:gap-12 md:px-6 lg:min-h-[calc(100vh-7rem)] lg:grid-cols-12 lg:grid-rows-2 lg:gap-16 lg:px-8 lg:pt-0 xl:px-10 place-items-center lg:place-items-stretch">
        {/* Blocco A: badge + titolo + tagline — mobile prima, desktop col 1 row 1 */}
        <div className="flex min-h-0 w-full max-w-xl flex-col mx-auto items-center text-center lg:max-w-none lg:mx-0 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:justify-end lg:items-start lg:text-left lg:pr-6">
          <motion.span
            custom={0}
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="inline-flex w-fit rounded-full border border-sage/30 bg-sage/10 px-4 py-1.5 text-sm font-medium text-sage"
          >
            Carignano (TO) • Solo 6 Ospiti
          </motion.span>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="mt-4 font-serif text-4xl font-semibold leading-tight text-charcoal md:mt-6 md:text-5xl lg:text-6xl xl:text-7xl"
          >
            Villa Dorotea
          </motion.h1>
          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="mt-3 font-serif text-xl italic text-charcoal/90 md:mt-4 md:text-2xl"
          >
            Il calore di una vera casa.
          </motion.p>
        </div>

        {/* Immagine arco — mobile in mezzo tra titolo e descrizione, desktop col 2 row 1-2 */}
        <div className="relative flex min-h-0 items-end justify-center pb-4 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:items-center lg:pb-0">
          {/* Decorazioni gold */}
          <div
            className="absolute -right-4 top-1/4 h-48 w-48 rounded-full bg-gold/10 blur-3xl lg:h-64 lg:w-64"
            aria-hidden
          />
          <div
            className="absolute right-0 top-1/3 h-32 w-32 rounded-full border border-gold/20 bg-gold/5 lg:h-40 lg:w-40"
            aria-hidden
          />

          <motion.div
            className="relative w-full max-w-md lg:max-h-[70vh] lg:max-w-lg xl:max-w-xl"
            initial="hidden"
            animate="visible"
            variants={archVariants}
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[6rem] shadow-luxury sm:rounded-t-[8rem] lg:aspect-auto lg:h-full lg:max-h-[70vh] lg:rounded-t-[10rem]">
              <motion.div
                className="relative h-full w-full bg-sage/20"
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/images/foto/IMG_0515.webp"
                  alt="Interno luminoso e accogliente di Villa Dorotea"
                  width={800}
                  height={1067}
                  className="h-full w-full object-cover object-center"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
                  priority
                />
              </motion.div>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/10 to-transparent"
                aria-hidden
              />
            </div>
          </motion.div>
        </div>

        {/* Blocco C: descrizione + CTA + servizi — mobile dopo immagine, desktop col 1 row 2 */}
        <div className="flex min-h-0 w-full max-w-xl flex-col mx-auto lg:max-w-none lg:mx-0 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:justify-start lg:pr-6 lg:pt-6">
          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-lg text-base leading-relaxed text-gray-700 md:text-lg"
          >
            Un rifugio accogliente nel cuore di un antico borgo medievale, immerso nell&apos;area protetta del Parco del Po. Dedicato esclusivamente ad anziani autosufficienti (over 65) che desiderano mantenere la propria indipendenza in un contesto familiare, protetto ed esclusivo.
          </motion.p>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 md:mt-8"
          >
            <Link
              href="/#contatti"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-sage px-6 py-3.5 text-base font-medium text-white shadow-soft transition-colors hover:bg-sage-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 sm:inline-flex sm:justify-start"
            >
              <Calendar className="h-5 w-5 shrink-0" aria-hidden />
              Fissa un appuntamento
            </Link>
            <Link
              href="/#villa"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-sage bg-transparent px-6 py-3.5 text-base font-medium text-sage transition-colors hover:bg-sage/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 sm:inline-flex sm:justify-start"
            >
              Scopri la Villa
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
            </Link>
          </motion.div>

          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-600 md:mt-8 md:gap-6"
            role="group"
            aria-label="Servizi inclusi"
          >
            <span className="inline-flex items-center gap-2">
              <Shield className="h-5 w-5 shrink-0 text-sage" aria-hidden />
              Assistenza h24
            </span>
            <span className="inline-flex items-center gap-2">
              <BedDouble className="h-5 w-5 shrink-0 text-sage" aria-hidden />
              Camera Singola / Doppia
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
