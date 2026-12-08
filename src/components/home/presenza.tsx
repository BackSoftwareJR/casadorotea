import { Users, Clock, Heart, Leaf } from "lucide-react";
import { OptImg } from "@/components/opt-img";

const values = [
  { icon: Users, title: "Massimo 6 ospiti", text: "Un gruppo piccolo, persone che si conoscono." },
  { icon: Clock, title: "Giorno e notte", text: "C'è sempre qualcuno della casa." },
  { icon: Heart, title: "Conosciuti", text: "Ognuno è una persona, non un posto letto." },
  { icon: Leaf, title: "Ritmi della persona", text: "Niente orario da reparto." },
];

export function Presenza() {
  return (
    <section id="presenza" className="bg-[#F7F7F5] py-16 md:py-20" aria-labelledby="presenza-heading">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:mx-0">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-stone-200">
            <OptImg name="presenza2" alt="Persona del personale della casa" width={720} height={979} widths={[400, 720]} sizes="(max-width: 1024px) 80vw, 32vw" fill />
          </div>
          <p className="mt-4 text-lg text-charcoal">Il personale della casa.</p>
        </div>
        <div className="lg:col-span-7">
          <p className="text-base font-medium text-[#5C451C]">Chi è in casa</p>
          <h2 id="presenza-heading" className="mt-2 font-serif text-4xl font-semibold text-charcoal md:text-5xl">
            Il personale tiene insieme la giornata.
          </h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-charcoal">
            <p>Chi risponde al telefono e chi è in casa sono persone della struttura.</p>
            <p>Tengono insieme i pasti, le giornate e chi vive qui. Qualcuno è sempre presente, giorno e notte.</p>
          </div>
          <h3 className="mt-8 font-serif text-xl font-semibold text-charcoal">In casa</h3>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3 rounded-xl border border-stone-200 bg-white px-4 py-4">
                <Icon className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden />
                <div>
                  <h4 className="font-serif text-lg font-semibold text-charcoal">{title}</h4>
                  <p className="mt-1 text-base leading-relaxed text-charcoal">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
