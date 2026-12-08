import { VISIT_HOURS } from "@/lib/site";

export type FaqItem = { question: string; answer: string };

export const faqItems: FaqItem[] = [
  {
    question: "Villa Dorotea è una RSA?",
    answer:
      "No. È una casa famiglia per anziani autosufficienti, in Corso Vinovo 7 a Carignano, non una struttura sanitaria. Qualcuno della casa è sempre presente. Chi ha bisogno di un ricovero sanitario continuativo trova la risposta in una RSA.",
  },
  {
    question: "Che cosa significa che c'è sempre qualcuno, giorno e notte?",
    answer:
      "Che in casa c'è sempre una persona, per i pasti, la compagnia e la notte. Non è un pronto soccorso e non è un servizio sanitario h24.",
  },
  {
    question: "Quante persone possono vivere in casa?",
    answer: "Al massimo 6 ospiti. Le camere sono due doppie e due singole.",
  },
  {
    question: "A chi è adatta?",
    answer:
      "A una persona anziana autosufficiente, in genere over 65, che desidera una casa piccola e condivisa. I dettagli dell'ingresso si vedono nel colloquio e nella carta dei servizi.",
  },
  {
    question: "A chi è meglio un'altra soluzione?",
    answer:
      "A chi ha bisogno di un ricovero sanitario continuativo. In quel caso la strada giusta è spesso una RSA. Villa Dorotea resta una casa, per persone autosufficienti.",
  },
  {
    question: "Dove si trova e da quali paesi arrivano le famiglie?",
    answer:
      "La casa è a Carignano, Corso Vinovo 7, 10041. Le famiglie arrivano soprattutto da Carignano e dalla cintura sud di Torino: Carmagnola, Vinovo, Piobesi Torinese, La Loggia, Moncalieri, Nichelino.",
  },
  {
    question: "Come funziona l'ingresso?",
    answer: "Primo contatto, visita della casa, colloquio e, se c'è posto e la situazione è adatta, l'ingresso.",
  },
  {
    question: "Come si conoscono i costi?",
    answer: "Costi e disponibilità si spiegano di persona o al telefono, e sono nella carta dei servizi.",
  },
  {
    question: "Come ricevo la carta dei servizi?",
    answer:
      "Dal modulo: nome e telefono, email se vuoi. Ti ricontattiamo per inviartela.",
  },
  {
    question: "Posso vedere la casa prima di decidere?",
    answer: "Sì. La visita si prenota con calma, e si decide dopo.",
  },
  {
    question: "I familiari possono fare visita?",
    answer: `Sì. ${VISIT_HOURS}`,
  },
  {
    question: "Che cosa comprende la vita in casa?",
    answer:
      "Nella retta sono compresi lavanderia, animazione, gestione dei farmaci, servizio infermieristico, fisioterapia e psicologa. Sono servizi della casa, non un ricovero sanitario. L'importo non è pubblicato: si spiega di persona o al telefono, ed è nella carta dei servizi.",
  },
  {
    question: "Che cosa si prenota a parte?",
    answer:
      "Ogni settimana, su appuntamento e non compresi nella retta: parrucchiera, callista e massaggiatrice olistica qualificata.",
  },
  {
    question: "Quali dati servono per scriverci?",
    answer:
      "Nome e telefono. Email e messaggio sono facoltativi. Diagnosi, farmaci e referti si vedono di persona, non nel messaggio.",
  },
];
