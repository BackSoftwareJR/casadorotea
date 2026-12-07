"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Users, Clock, Heart, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

const PHONE = "+393792886717";
const WA_LINK = `https://wa.me/${PHONE}?text=${encodeURIComponent("Buongiorno Rita, avrei alcune domande su Villa Dorotea.")}`;

const values = [
  { icon: Users, title: "Massimo 6 Ospiti", text: "Un gruppo ristretto per legami autentici.", color: "sage" as const },
  { icon: Clock, title: "Presenti giorno e notte", text: "Il personale della casa c'è sempre. Non è assistenza sanitaria.", color: "gold" as const },
  { icon: Heart, title: "Attenzione Personale", text: "Chiamiamo ogni ospite per nome.", color: "gold" as const },
  { icon: Leaf, title: "Ritmi Naturali", text: "Nessuna fretta, solo serenità.", color: "sage" as const },
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Rita() {
  return (
    <section id="rita" className="bg-[#F9F7F2] py-20 md:py-28 lg:py-32" aria-labelledby="rita-heading">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 xl:px-10">
        <div className="flex flex-col items-center gap-10 lg:grid lg:grid-cols-12 lg:gap-x-16 lg:gap-y-12 lg:items-start">
          {/* ——— Immagine in cima su mobile, sinistra su desktop ——— */}
          <div className="order-1 w-full max-w-sm mx-auto lg:max-w-none lg:mx-0 lg:order-1 lg:col-span-5">
            <motion.div
              className="relative w-full max-w-sm mx-auto lg:mx-0"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeIn}
              custom={0}
            >
              {/* Large portrait — rounded-2xl (approachable, not a small circle) */}
              <div className="relative overflow-hidden rounded-2xl bg-stone-200/50 shadow-xl">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src="/images/foto/rita2.jpeg"
                    alt="Rita - Coordinatrice Villa Dorotea"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
              </div>
            </motion.div>

            {/* Personal CTA block — "Chiedi a Rita" (soft conversion) */}
            <motion.div
              className="mt-8 rounded-2xl border border-gold/40 bg-white/80 p-6 shadow-soft"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeIn}
              custom={1}
            >
              <p className="font-serif text-lg text-charcoal">Hai dubbi o domande specifiche?</p>
              <Link
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp_click"
                data-track-location="rita"
                className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#5C451C] bg-transparent px-5 py-3 text-base font-medium text-[#5C451C] hover:bg-[#5C451C]/10"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />
                Chiedi a Rita
              </Link>
            </motion.div>
          </div>

          {/* ——— Testo sotto immagine su mobile, destra su desktop ——— */}
          <div className="order-2 w-full max-w-xl min-w-0 mx-auto lg:max-w-none lg:mx-0 lg:order-2 lg:col-span-7 lg:pl-4">
            <motion.span
              className="text-sm font-medium uppercase tracking-widest text-gold-600"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeIn}
              custom={0}
            >
              Lo staff
            </motion.span>
            <motion.h2
              id="rita-heading"
              className="mt-3 font-serif text-4xl font-semibold text-charcoal md:text-5xl"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeIn}
              custom={1}
            >
              Guidati da Rita, il cuore della Villa.
            </motion.h2>

            <motion.div
              className="mt-6 space-y-5 text-lg leading-relaxed text-charcoal/90"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeIn}
              custom={2}
            >
              <p>
                Alla guida di Villa Dorotea c&apos;è Rita. Dal 2009 lavora nell&apos;accoglienza delle persone anziane: è infermiera, con un master in coordinamento e una formazione dedicata alla sfera emotiva. Coordina il personale della casa.
              </p>
              <p>
                Villa Dorotea non è una struttura sanitaria. Il personale della casa è sempre presente, giorno e notte. Questa presenza non è assistenza medica o infermieristica.
              </p>
              {/* Trust signal: signature */}
              <p className={cn("font-signature text-2xl text-gold-600", "-rotate-[2deg] origin-left")} aria-hidden>
                Rita
              </p>
            </motion.div>

            {/* Sub-header: I Nostri Valori (not a main section break) */}
            <motion.h3
              className="mt-10 font-serif text-xl font-semibold text-charcoal"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeIn}
              custom={3}
            >
              I Nostri Valori
            </motion.h3>

            {/* Compact 2x2 grid — elegant, not blocky */}
            <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2" role="list">
              {values.map(({ icon: Icon, title, text, color }, i) => (
                <motion.li
                  key={title}
                  className="flex gap-4 rounded-xl border border-stone-100 bg-white/90 py-4 px-5 shadow-sm"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  variants={fadeIn}
                  custom={4 + i * 0.5}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                      color === "sage" ? "bg-sage/15 text-sage" : "bg-gold/15 text-gold-600"
                    )}
                    aria-hidden
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-serif font-semibold text-charcoal">{title}</h4>
                    <p className="mt-0.5 text-sm leading-relaxed text-stone-600">{text}</p>
                  </div>
                </motion.li>
              ))}
            </ul>

            {/* Secondary contextual CTA — "Scrivici su WhatsApp" */}
            <motion.p
              className="mt-8 text-sm text-stone-600"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeIn}
              custom={6}
            >
              Preferisci parlare con noi?{" "}
              <Link
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp_click"
                data-track-location="rita-testo"
                className="font-medium text-[#5C451C] underline decoration-[#5C451C]/40 underline-offset-4"
              >
                Scrivici su WhatsApp
              </Link>
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
