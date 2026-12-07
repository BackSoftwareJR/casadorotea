import { Users, Clock, Heart, Leaf } from "lucide-react";
import { OptImg } from "@/components/opt-img";

const values = [
  { icon: Users, title: "Massimo 6 ospiti", text: "Un gruppo piccolo, persone che si conoscono." },
  { icon: Clock, title: "Presenti giorno e notte", text: "Il personale della casa c'è sempre. Non è assistenza sanitaria." },
  { icon: Heart, title: "Per nome", text: "Ognuno è conosciuto, non un posto letto." },
  { icon: Leaf, title: "Ritmi della persona", text: "Niente orario da reparto." },
];

export function Rita() {
  return (
    <section id="rita" className="bg-[#F7F7F5] py-16 md:py-20" aria-labelledby="rita-heading">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:mx-0">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-stone-200">
            <OptImg name="rita2" alt="Rita, coordinatrice di Villa Dorotea" width={720} height={979} widths={[400, 720]} sizes="(max-width: 1024px) 80vw, 32vw" fill />
          </div>
          <p className="mt-4 text-lg text-charcoal">Rita, coordinatrice della casa.</p>
        </div>
        <div className="lg:col-span-7">
          <p className="text-base font-medium text-[#5C451C]">Lo staff</p>
          <h2 id="rita-heading" className="mt-2 font-serif text-4xl font-semibold text-charcoal md:text-5xl">
            Rita coordina la casa.
          </h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-charcoal">
            <p>
              Dal 2009 lavora nell&apos;accoglienza delle persone anziane: è infermiera, con un master in coordinamento e una formazione sulla sfera emotiva. In casa coordina il personale.
            </p>
            <p>La casa non è una struttura sanitaria. Medico e terapie, se servono, restano fuori.</p>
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
