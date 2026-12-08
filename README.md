# Villa Dorotea

Sito di **Villa Dorotea**, casa famiglia per anziani autosufficienti a Carignano (TO). Dominio: [casadorotea.com](https://casadorotea.com). Il nome da usare in pubblico è Villa Dorotea.

Next.js (App Router), TypeScript, Tailwind CSS.

## Script

```bash
npm install
npm run dev
npm run build
npm run start
npm run lint
```

In questo ambiente `npm install` ha bisogno di `legacy-peer-deps` (vedi `.npmrc`), per un disallineamento già presente tra ESLint 8 e `eslint-config-next` 16.

## Modulo contatti

`POST /api/contatti` riceve nome, telefono, email facoltativa, messaggio facoltativo e il consenso privacy. Non chiede dati sulla salute.

Per recapitare davvero le richieste serve una delle due configurazioni in `.env.example` (non committare i segreti):

- **SMTP** (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`) — adatto alla casella `villa.dorotea@hotmail.com`
- **Resend** (`RESEND_API_KEY`, `RESEND_FROM`) — il mittente deve essere un dominio verificato

`CONTACT_TO_EMAIL` è il destinatario (default `villa.dorotea@hotmail.com`). Se `SMTP_HOST` è presente, viene usato quello; altrimenti Resend.

Ogni richiesta valida viene scritta prima in `data/leads/submissions.jsonl` (cartella ignorata da git, permessi ristretti, non servita dal sito). Se quella cartella non è scrivibile, la copia va in una cartella temporanea del server.

Senza SMTP e senza Resend, in produzione il modulo **non** dice che il messaggio è partito. Mostra un avviso con il numero `+39 379 288 6717` e il link WhatsApp. Se la copia su file è riuscita, l'avviso dice che la richiesta è conservata. In sviluppo, senza casella, la copia su file basta e il modulo mostra l'esito positivo, per poter provare la pagina.

Se la casella è configurata ma l'invio fallisce, la copia su file resta e l'avviso è lo stesso: telefono e WhatsApp, niente successo silenzioso. `LEAD_FILE_STORE` non serve più per non perdere i lead. Un nuovo deploy può sostituire la cartella dell'app: la casella email resta il canale durevole, il file è la rete di sicurezza fra un deploy e l'altro.

Il flusso «Richiedi la carta dei servizi» è lo stesso endpoint con `intent=carta-servizi`. Il PDF definitivo va committato in `src/documenti/carta-dei-servizi.pdf` (non in `public/`: Hostinger non consegna quei file). Il download pubblico è `/carta-dei-servizi`. Il link compare solo se il file c'è **e** `NEXT_PUBLIC_CARTA_SERVIZI_READY=true` al momento del build.

I parametri `utm_*`, `gclid` e `fbclid` della prima pagina vista in sessione vengono copiati nel modulo (sessionStorage, non un cookie di profilazione).

## Misurazione e Meta Pixel

Non c’è alcun tag pubblicitario nel sito. Gli eventi disponibili, via attributo `data-track` o `window.vdTrack`, sono:

- `form_submit` (contatto inviato)
- `carta_servizi_request` (`stage=click` sul pulsante, `stage=submit` a invio riuscito)
- `click_to_call`
- `whatsapp_click`

Per attivare Meta Pixel più avanti:

1. Impostare `NEXT_PUBLIC_META_PIXEL_ID` con il solo numero dell’ID.
2. Ricostruire il sito.
3. Il banner cookie compare da solo. Il pixel (`fbevents.js`) viene inserito **solo** dopo «Accetta». «Rifiuta» è un pulsante della stessa dimensione e non carica nulla.
4. Con il consenso marketing, gli invii diventano eventi Lead e i click su telefono/WhatsApp diventano Contact. Senza consenso non parte nessuna chiamata a Meta.

Il cookie tecnico `vd_consent` ricorda la scelta per 6 mesi. Si riapre da «Preferenze cookie» nel footer.

Finché l’ID non è configurato il banner non blocca la prima visita: non ci sono cookie di profilazione da accettare.

## Velocità e hosting (Hostinger / hCDN)

Il sito in produzione gira su Hostinger (`server: hcdn`, `platform: hostinger`). Misura del 7 dicembre 2026, da questa rete:

- HTML di `https://casadorotea.com/`: HTTP/2, gzip, circa 15 KB compressi, TTFB circa 0,20–0,32 s. `x-nextjs-cache: HIT` (la pagina è già prerenderizzata) ma `x-hcdn-cache-status: BYPASS`: la CDN non tiene la copia e ogni visita torna all’origine.
- La foto hero passava da `/_next/image` a larghezza 3840: circa 470 KB, e il file originale pesa 1,9 MB (5712×4284). Anche quel file aveva cache CDN in bypass.
- `http://casadorotea.com` fa già 301 verso `https://casadorotea.com`.
- `https://www.casadorotea.com` risponde **200** con lo stesso HTML: è un duplicato. L’app ora risponde 301 da `www` verso l’apex, ma nel pannello Hostinger va impostato lo stesso redirect in un solo salto.
- `http://www` fa 301 verso `https://www`, non verso l’apex.

Nel pannello hPanel, da fare:

1. Redirect 301 unico: `http://casadorotea.com`, `http://www.casadorotea.com` e `https://www.casadorotea.com` → `https://casadorotea.com`.
2. Attivare la cache CDN (hCDN) per HTML, `/_next/static` e `/images`. Oggi lo stato è `BYPASS`.
3. Brotli, se il pannello lo offre, oltre al gzip già attivo. HTTP/2 c’è già; HTTP/3 è annunciato (`alt-svc`).
4. Cache del browser lunga sugli asset statici. L’app invia `Cache-Control: public, max-age=31536000, immutable` su `/images`. Se hCDN lo ignora, va forzato nel pannello.
5. Non spegnere la compressione. Node su Hostinger può avere avvii a freddo: la cache CDN sull’HTML è quello che li nasconde.

Le foto del sito non passano più dall’ottimizzatore `/_next/image`: sono AVIF/WebP già ridotti in `public/images/opt` (la hero a 768 px pesa circa 16 KB in AVIF).

## Google Search Console

1. Aprire [Search Console](https://search.google.com/search-console) con l’account che gestisce il dominio.
2. Aggiungere la proprietà dominio `casadorotea.com` (consigliata: verifica DNS con un record TXT) oppure la proprietà prefisso URL `https://casadorotea.com/`.
3. Verificare. Il record DNS si inserisce nel pannello del dominio, non nel codice del sito.
4. Inviare la sitemap: `https://casadorotea.com/sitemap.xml`.
5. Controllare «Pagine» e «Controlla URL» sulla home dopo il deploy. Chiedere l’indicizzazione della home, di `/casa-famiglia`, `/contatti` e del blog.
6. Non aggiungere anche `www` come sito separato: deve reindirizzare all’apex.

## Cosa deve fare l’hosting (non è nel codice)

L'8 dicembre 2026, da questa rete, `http://casadorotea.com` risponde già 301 verso `https://casadorotea.com` (header `panel: hpanel`, senza header Next: lo fa la CDN, non l'app). `http://www.casadorotea.com` fa 301 verso `https://www.casadorotea.com`, e solo il secondo salto, fatto dall'app, arriva all'apex. Per un solo salto anche sul www, in hPanel il redirect di `http://www` e `https://www` deve puntare direttamente a `https://casadorotea.com`. «Forza HTTPS» da solo tiene il www.

- `https://www.casadorotea.com` deve fare 301 verso `https://casadorotea.com` (canonical senza www). L'app lo fa già se la richiesta le arriva.
- Attivare HSTS solo dopo che l’HTTPS è stabile.
- Impostare le variabili d’ambiente del modulo prima di andare online. Senza casella il modulo non finge l’invio: avvisa e mostra telefono e WhatsApp, e tiene una copia sul server.

Esempio nginx:

```nginx
server {
  listen 80;
  server_name casadorotea.com www.casadorotea.com;
  return 301 https://casadorotea.com$request_uri;
}
```

## Da confermare con il titolare

- Forma giuridica: la privacy dice «s.r.l. semplificata», la cookie policy «Villa Dorotea S.R.L.». Il sito non sceglie quale delle due è giusta.
- Nome del fornitore email, da scrivere nell’informativa quando è scelto.
- PDF della carta dei servizi e criterio preciso di ammissione.
- La D.G.R. 29 luglio 2002, n. 25-6772 descrive le comunità familiari come presidi a bassa complessità. Il sito, su indicazione della casa, dice che il personale è presente giorno e notte e che questa presenza non è assistenza sanitaria. Va riletto con chi segue gli adempimenti (comunicazione di avvio / eventuale SCIA al Comune e al C.I.S.A. 31 di Carmagnola).
- Gli articoli del blog sono testi generali, in parte molto dettagliati (frequenze, percentuali, figure professionali). Le frasi che presentavano la casa come presidio sanitario sono state corrette. Il resto va riletto prima di considerarlo un elenco di servizi reali.
