import { Section } from "@/components/section";
import { Leaf, Dumbbell, Sparkles, TreePine, MapPin, BookOpen } from "lucide-react";

const activities = [
  { icon: Dumbbell, title: "Ginnastica dolce", text: "Movimento calmo, adattato a chi partecipa. Non è fisioterapia." },
  { icon: Sparkles, title: "Equilibrio emotivo", text: "Momenti di ascolto e calma seguiti da Rita. Non sono trattamenti sanitari." },
  { icon: TreePine, title: "Giardino e Natura", text: "Relax nel nostro spazio verde." },
  { icon: MapPin, title: "Gite Culturali", text: "Visite a musei, chiese storiche (come San Giovanni Battista) e passeggiate nel Parco del Po." },
  { icon: BookOpen, title: "Attività Ricreative", text: "Lettura, mandala, laboratori creativi e socializzazione." },
];

export function Attivita() {
  return (
    <Section id="attivita" className="bg-white py-16 md:py-20" aria-labelledby="attivita-heading">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex items-center justify-center gap-2 text-charcoal">
          <Leaf className="h-6 w-6" />
          <span className="text-sm font-medium uppercase tracking-wider">Benessere</span>
        </div>
        <h2 id="attivita-heading" className="mt-4 text-center font-serif text-3xl font-semibold text-charcoal md:text-4xl lg:text-5xl">
          La natura è la migliore medicina per l&apos;anima.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-charcoal/90">
          Ogni giornata è pensata per stimolare mente e corpo:
        </p>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {activities.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex gap-4 rounded-2xl border border-charcoal/10 bg-white p-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sage/15 text-sage" aria-hidden>
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-semibold text-charcoal">{title}</h3>
                <p className="mt-1 text-charcoal/90">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
