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

Senza nessuna delle due, in produzione il modulo risponde che la richiesta **non** è stata registrata e invita a chiamare o a scrivere su WhatsApp. In sviluppo, oppure con `LEAD_FILE_STORE=true`, le richieste finiscono in `data/leads/submissions.jsonl` (cartella ignorata da git). Non usare il file come archivio di produzione.

Il flusso «Richiedi la carta dei servizi» è lo stesso endpoint con `intent=carta-servizi`. Il PDF definitivo va messo in `public/documenti/carta-dei-servizi.pdf`. Il link di download compare solo se esiste il file **e** `NEXT_PUBLIC_CARTA_SERVIZI_READY=true`.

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

## Cosa deve fare l’hosting (non è nel codice)

Il 500 su `http://` non nasce da questa app: in locale il server risponde su HTTP. Sul dominio va configurato il reverse proxy.

- `http://casadorotea.com` e `http://www.casadorotea.com` devono rispondere **301** verso `https://casadorotea.com`, non 500.
- `https://www.casadorotea.com` deve fare 301 verso `https://casadorotea.com` (canonical senza www).
- Attivare HSTS solo dopo che l’HTTPS è stabile.
- Impostare le variabili d’ambiente del modulo prima di andare online, altrimenti il form non registra le richieste.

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
