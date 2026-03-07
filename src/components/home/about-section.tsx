"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Home, Heart, Sparkles, ChevronLeft, ChevronRight, Maximize2, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { GalleryLightbox, type GallerySlide } from "@/components/gallery-lightbox";

const CHI_SIAMO_SLIDES: GallerySlide[] = [
  {
    src: "/images/foto/IMG_0576.webp",
    alt: "Salotto accogliente di Villa Dorotea",
    caption: "Salotto e spazi comuni.",
  },
  {
    src: "/images/foto/IMG_0578.webp",
    alt: "Interno luminoso di Villa Dorotea",
    caption: "Luce e comfort negli ambienti.",
  },
  {
    src: "/images/foto/IMG_0584.webp",
    alt: "Dettaglio arredi Villa Dorotea",
    caption: "Dettagli che fanno la differenza.",
  },
  {
    src: "/images/foto/IMG_0588.webp",
    alt: "Angolo relax Villa Dorotea",
    caption: "Un rifugio nel cuore di Carignano.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const imageReveal = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const PHONE = "+393792886717";
const WA_RITA = `https://wa.me/${PHONE}?text=${encodeURIComponent("Buongiorno Rita, vorrei chiedere disponibilità per Villa Dorotea.")}`;

export function AboutSection() {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [hoverArch, setHoverArch] = useState(false);

  const goPrev = useCallback(() => {
    setCarouselIndex((i) => (i === 0 ? CHI_SIAMO_SLIDES.length - 1 : i - 1));
  }, []);
  const goNext = useCallback(() => {
    setCarouselIndex((i) => (i === CHI_SIAMO_SLIDES.length - 1 ? 0 : i + 1));
  }, []);

  useEffect(() => {
    const t = setInterval(goNext, 5500);
    return () => clearInterval(t);
  }, [goNext]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <article id="chi-siamo" className="overflow-hidden" aria-label="Chi siamo e La Storia">
      {/* ——— Section 1: Chi Siamo — Immagine in cima su mobile, testo sotto ——— */}
      <section className="bg-[#FAF9F6] py-20 md:py-28 lg:py-32" aria-labelledby="chi-siamo-heading">
        <div className="mx-auto max-w-7xl px-4 md:px-6 flex flex-col items-center gap-10 lg:grid lg:grid-cols-12 lg:gap-x-20 lg:gap-y-16 lg:px-8 xl:px-10 lg:items-center">
          {/* Immagine/carousel in cima su mobile (order-1), a destra su desktop */}
          <motion.div
            className="relative order-1 w-full max-w-md mx-auto lg:max-w-none lg:mx-0 lg:order-2 lg:col-span-6 lg:col-start-7"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={imageReveal}
            onMouseEnter={() => setHoverArch(true)}
            onMouseLeave={() => setHoverArch(false)}
          >
            <button
              type="button"
              onClick={() => openLightbox(carouselIndex)}
              className="group relative block w-full max-w-lg mx-auto lg:mx-0 cursor-pointer text-left"
              aria-label="Apri galleria immagini"
            >
              <div className="relative overflow-hidden rounded-t-[8rem] md:rounded-t-[10rem] shadow-2xl shadow-stone-900/20">
                <div className="relative aspect-[3/4] w-full bg-charcoal/5 photo-grain">
                  {CHI_SIAMO_SLIDES.map((slide, i) => (
                    <motion.div
                      key={slide.src}
                      className="absolute inset-0"
                      initial={false}
                      animate={{ opacity: i === carouselIndex ? 1 : 0 }}
                      transition={{ duration: 0.8 }}
                    >
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </motion.div>
                  ))}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent"
                    aria-hidden
                  />
                </div>
              </div>

              <div
                className={cn(
                  "absolute left-3 right-3 top-1/2 flex -translate-y-1/2 justify-between px-2 transition-opacity duration-200",
                  hoverArch ? "opacity-100" : "opacity-0"
                )}
                aria-hidden
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    goPrev();
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/70 bg-charcoal/30 text-gold hover:bg-gold/20 hover:text-white"
                  aria-label="Immagine precedente"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    goNext();
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/70 bg-charcoal/30 text-gold hover:bg-gold/20 hover:text-white"
                  aria-label="Immagine successiva"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-gold/60 bg-charcoal/50 px-4 py-2 font-serif text-sm text-white backdrop-blur-sm group-hover:bg-gold/30">
                <Maximize2 className="h-4 w-4" aria-hidden />
                Apri Galleria
              </span>
            </button>

            <div
              className="absolute -right-8 -top-8 -z-10 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
              aria-hidden
            />
          </motion.div>

          {/* Testo sotto immagine su mobile, a sinistra su desktop */}
          <div className="order-2 w-full max-w-xl min-w-0 flex flex-col justify-center mx-auto lg:max-w-none lg:mx-0 lg:order-1 lg:col-span-6 lg:col-start-1 lg:pr-6">
            <motion.span
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              className="inline-flex items-center gap-2 text-charcoal/70"
              aria-hidden
            >
              <Home className="h-5 w-5 text-gold-600" />
              <span className="text-sm font-medium uppercase tracking-widest">Chi siamo</span>
            </motion.span>

            <div className="relative mt-5">
              <motion.h2
                id="chi-siamo-heading"
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                className="font-serif text-4xl font-semibold leading-tight text-charcoal md:text-5xl"
              >
                Una dimora, non una struttura.
              </motion.h2>
              <motion.div
                custom={2}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                className="absolute -right-2 top-0 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-[#FAF9F6] shadow-lg md:-right-1 md:top-2 md:h-20 md:w-20"
                aria-hidden
              >
                <span className="text-center font-serif text-xs font-semibold leading-tight text-charcoal md:text-sm">
                  Solo 6<br />Ospiti
                </span>
              </motion.div>
            </div>

            <motion.p
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              className="mt-4 font-serif text-lg italic text-gold-600 md:text-xl"
            >
              L&apos;esclusività di sentirsi a casa.
            </motion.p>

            <motion.div
              custom={4}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              className="mt-8 space-y-6 text-lg leading-relaxed text-charcoal/90 [&_.drop-cap]:float-left [&_.drop-cap]:mr-3 [&_.drop-cap]:mt-1 [&_.drop-cap]:font-serif [&_.drop-cap]:text-5xl [&_.drop-cap]:font-semibold [&_.drop-cap]:leading-none [&_.drop-cap]:text-sage"
            >
              <p>
                <span className="drop-cap" aria-hidden>S</span>
                iamo una Casa Famiglia di alto profilo situata a Carignano, alle porte di Torino. In una cornice nota per le sue splendide architetture barocche, accogliamo pochi ospiti in un contesto riservato e familiare.
              </p>
              <p>
                A Villa Dorotea crediamo che la terza età non debba essere un limite, ma una fase preziosa da vivere con pienezza. La nostra missione è garantire dignità, serenità e un autentico piacere di vivere, lontano dalle logiche ospedaliere.
              </p>
            </motion.div>

            {/* CTAs — below last paragraph */}
            <motion.div
              custom={5}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                href="/#villa"
                className="inline-flex items-center gap-2 rounded-full bg-sage px-6 py-3.5 text-base font-medium text-white shadow-lg shadow-stone-900/20 transition-colors hover:bg-sage-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                Esplora gli interni della Villa
              </Link>
              <a
                href={WA_RITA}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-gold bg-transparent px-6 py-3.5 text-base font-medium text-gold-600 transition-colors hover:bg-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />
                Chiedi disponibilità a Rita
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ——— Section 2: La Storia — Immagine Rita in cima su mobile ——— */}
      <section className="bg-[#F4F1EA] py-20 md:py-28 lg:py-32" aria-labelledby="storia-heading">
        <div className="mx-auto max-w-7xl px-4 md:px-6 flex flex-col items-center gap-10 lg:grid lg:grid-cols-12 lg:gap-x-20 lg:gap-y-16 lg:px-8 xl:px-10 lg:items-center">
          <motion.div
            className="order-1 w-full max-w-sm flex flex-col items-center mx-auto lg:max-w-none lg:mx-0 lg:col-span-5 lg:col-start-1"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={imageReveal}
          >
            <div className="relative w-full max-w-sm">
              <div
                className="absolute -inset-6 -z-10 rounded-full bg-gold/10 blur-2xl"
                aria-hidden
              />
              <div className="relative overflow-hidden rounded-sm bg-white p-2 shadow-2xl shadow-stone-900/20 ring-1 ring-charcoal/5">
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-charcoal/5 photo-grain">
                  <Image
                    src="/images/foto/rita1.jpeg"
                    alt="Rita - Coordinatrice Villa Dorotea"
                    width={500}
                    height={667}
                    className="h-full w-full object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>
              <p className="mt-5 text-center font-serif text-sm italic text-charcoal/80">
                Rita — Coordinatrice Villa Dorotea
              </p>
            </div>
          </motion.div>

          <div className="order-2 w-full max-w-xl min-w-0 flex flex-col justify-center mx-auto lg:max-w-none lg:mx-0 lg:col-span-7 lg:col-start-6 lg:pl-8">
            <motion.h2
              id="storia-heading"
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              className="font-serif text-4xl font-semibold leading-tight text-charcoal md:text-5xl"
            >
              16 anni di dedizione e calore umano.
            </motion.h2>

            <motion.div
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              className="mt-8 space-y-6 text-lg leading-relaxed text-charcoal/90"
            >
              <p>
                Con oltre 16 anni di esperienza nel settore assistenziale, abbiamo sviluppato un approccio unico che unisce competenza sanitaria e calore umano.
              </p>
              <p>
                La nostra visione mette al centro l&apos;individualità: rispettiamo i tempi e le abitudini di ognuno, promuovendo l&apos;autonomia senza mai forzare i ritmi. Il benessere psicofisico nasce dall&apos;ascolto e dal profondo rispetto per la persona.
              </p>
            </motion.div>

            <motion.ul
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-8"
              role="list"
            >
              {[
                { icon: Heart, label: "Approccio Olistico" },
                { icon: Sparkles, label: "Empatia" },
              ].map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 text-charcoal/90">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold-600">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-medium">{label}</span>
                </li>
              ))}
            </motion.ul>

            <motion.p
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              className={cn(
                "mt-14 origin-left text-4xl text-gold-600 md:text-5xl",
                "font-signature -rotate-[2deg]"
              )}
              aria-hidden
            >
              Rita
            </motion.p>
          </div>
        </div>
      </section>

      <GalleryLightbox
        slides={CHI_SIAMO_SLIDES}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setLightboxIndex}
      />
    </article>
  );
}
