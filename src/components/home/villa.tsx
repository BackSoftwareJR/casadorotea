import Link from "next/link";
import { BedDouble, Sofa, Bath, Building2, MapPin } from "lucide-react";
import { ADDRESS_LINE } from "@/lib/site";
import { OptImg } from "@/components/opt-img";

const features = [
  { icon: BedDouble, title: "Camere luminose", detail: "2 camere doppie e 2 singole." },
  { icon: Sofa, title: "Salone e cucina", detail: "Salone conviviale e cucina abitabile." },
  { icon: Bath, title: "Bagni", detail: "3 bagni, di cui uno attrezzato." },
  { icon: Building2, title: "Montascale", detail: "Montascale a poltroncina tra i piani." },
];

export function Villa() {
  return (
    <section id="villa" className="bg-[#FAF9F6] py-16 md:py-24" aria-labelledby="villa-heading">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="mx-auto w-full max-w-md lg:col-span-5 lg:mx-0">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-stone-100">
              <OptImg
                name="IMG_0627"
                alt="Interno di Villa Dorotea, angolo con luce naturale"
                width={800}
                height={1067}
                widths={[480, 800]}
                sizes="(max-width: 1024px) 92vw, 36vw"
                fill
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base font-medium text-[#5C451C]">La casa</p>
            <h2 id="villa-heading" className="mt-2 font-serif text-4xl font-semibold text-charcoal md:text-5xl">
              Una casa di paese, curata.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal">
              Ambienti caldi, arredi di casa, luce. Non un corridoio di struttura.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {features.map(({ icon: Icon, title, detail }) => (
                <li key={title} className="rounded-2xl border border-stone-200 bg-white p-5">
                  <Icon className="h-6 w-6 text-sage" aria-hidden />
                  <h3 className="mt-3 font-serif text-lg font-semibold text-charcoal">{title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-charcoal">{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Link href="/dove-siamo" className="mt-10 flex flex-col gap-3 rounded-2xl bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-start gap-3">
            <MapPin className="mt-1 h-6 w-6 shrink-0 text-[#5C451C]" aria-hidden />
            <span>
              <span className="block text-lg font-medium text-charcoal">{ADDRESS_LINE}</span>
              <span className="mt-1 block text-base text-charcoal">In centro paese, vicino a servizi, luoghi di culto e mercato.</span>
            </span>
          </span>
          <span className="inline-flex min-h-11 items-center text-base font-medium text-[#5C451C] underline decoration-[#5C451C]/40 underline-offset-4">
            Come arrivare
          </span>
        </Link>
      </div>
    </section>
  );
}
