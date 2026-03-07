# Villa Dorotea — Sito React

Sito web di fascia alta per **Villa Dorotea**, Casa Famiglia per anziani a Carignano (TO). Realizzato con Next.js 14 (App Router), TypeScript, Tailwind CSS e Framer Motion.

## Requisiti

- Node.js 18+
- npm

## Installazione

Se `npm install` fallisce con errore di permessi sulla cache:

```bash
sudo chown -R $(whoami) ~/.npm
```

Poi, dalla cartella del progetto:

```bash
cd sito-react
npm install
```

## Script

- **`npm run dev`** — Avvia il server di sviluppo su [http://localhost:3000](http://localhost:3000)
- **`npm run build`** — Build di produzione
- **`npm run start`** — Avvia il server di produzione (dopo `npm run build`)
- **`npm run lint`** — Esegue ESLint

## Struttura

- **`src/app/`** — App Router (layout, homepage, blog)
- **`src/components/`** — Header, Footer, Section animata, Hero, Chi siamo, Filosofia, Villa, Rita, Attività, CTA, contatti sticky, Schema.org
- **`src/data/blog.ts`** — Articoli del blog (3 post di esempio)
- **`src/lib/utils.ts`** — `cn()` (clsx + tailwind-merge)
- **`public/`** — Asset statici (puoi aggiungere `hero.jpg` per l’hero)

## Design

- **Palette:** Sage (#4A6741), Cream (#F5F5DC), Gold (#C5A059), Charcoal (#2C3E50)
- **Font:** Playfair Display (titoli), Inter (testo)
- **Stile:** “Baroque Modern” — elegante, caldo, accessibile

## SEO

- Metadata in `layout.tsx` e nelle pagine blog
- JSON-LD Schema.org (LocalBusiness + NursingHome) in `src/components/schema-org.tsx`

## Contatti rapidi

I pulsanti sticky WhatsApp e Telefono sono in `src/components/contact-sticky.tsx` (numero: +39 379 288 6717).
