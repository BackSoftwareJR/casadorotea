# Audit UX/UI — Villa Dorotea

Revisione del 7 dicembre 2026 sulla build della PR, prima dei fix. Pubblico: figli adulti (circa 50–75 anni) e, a volte, la persona anziana. Regole usate: una sola azione primaria per sezione, al massimo una secondaria outline; un solo colore per i pulsanti pieni; allineamento unico dentro la sezione; touch target almeno 44 px; corpo almeno 18 px; niente decorazioni che non portano informazione.

## Home

| Breakpoint | Problema | Regola | Stato |
|---|---|---|---|
| 1440, 1280 | Sette inviti sopra la piega: carta in testata, Chiama, WhatsApp, carta, «Guarda la casa», due tondi flottanti. Tre colori di pulsante. | Una primaria, una secondaria, un solo verde pieno | Risolto |
| 1440 | I tre pulsanti dell'hero andavano a capo due + uno | Stessa riga, oppure solo due | Risolto: due pulsanti, una riga da 640 px in su |
| 375, 390 | Testo centrato e voci con icona a sinistra, che andavano a capo a metà frase | Un solo asse; icona sulla prima riga | Risolto: tutto a sinistra, icone `items-start` |
| 375 | I tondi WhatsApp e telefono coprivano le voci | Niente controlli sopra il testo | Risolto: una barra in basso, solo mobile, con safe area |
| 1440 | H1 «Villa Dorotea» ripeteva il logo. Badge a pillola. Foto ad arco. Molto vuoto sopra | H1 sul beneficio; forma coerente; ritmo stretto | Risolto |
| Tutti | «Massimo 6» e «non è assistenza sanitaria» ripetuti in più sezioni | Un fatto, un posto | Risolto nell'hero; le altre sezioni non lo ridicono per intero |

## Casa famiglia, ingresso, FAQ, dove siamo

| Breakpoint | Problema | Regola | Stato |
|---|---|---|---|
| Tutti | Fascia finale verde con tre pulsanti di tre pesi uguali | Una primaria | Risolto: fondo bianco, carta piena e Chiama in outline |
| 1440 | Titolo di pagina su una fascia crema diversa dal corpo | Un solo fondo, una griglia | Risolto: bianco, contenitore unico |
| 375 | Righe lunghe ma già a 18 px dopo il fix del corpo | Leggibilità | Risolto con corpo 18 px e max-width del testo |

## Contatti e carta dei servizi

| Breakpoint | Problema | Regola | Stato |
|---|---|---|---|
| 375, 768, 1440 | In cima alla pagina c'erano di nuovo Chiama, WhatsApp e carta, e sotto due moduli | L'obiettivo della pagina sono i moduli | Risolto: telefono e email restano testo; ogni modulo ha un solo invio |
| Mobile | I tondi coprivano i campi | Barra che non copre | Risolto: padding-bottom sul body |
| Tutti | Messaggio di successo e nota sul PDF | Feedback chiaro | Già presente, invariato nel contenuto |

## Blog e articolo

| Breakpoint | Problema | Regola | Stato |
|---|---|---|---|
| Tutti | Fondo crema diverso dalla home | Coerenza | Risolto |
| Tutti | In fondo, la stessa fascia a tre pulsanti | Una primaria | Risolto con la fascia unica |
| Contenuto | I sei articoli sono lunghi e si sovrappongono | Un obiettivo per pagina | Aperto: non riscritti, per non inventare testi |

## Privacy, cookie, menu

| Breakpoint | Problema | Regola | Stato |
|---|---|---|---|
| Tutti | Cookie: Rifiuta e Accetta già grandi uguali, ma Accetta aveva un bordo diverso dal verde dei moduli | Stesso primario | Risolto |
| 375 | Il menu mobile chiudeva con un altro pulsante marrone «carta» | La voce Contatti è già nel menu | Risolto |
| Desktop | Nessuna barra flottante | I contatti stanno nel contenuto | Risolto |

## Aperto, di proposito

- La forma giuridica (S.R.L. / s.r.l. semplificata) non è stata scelta.
- Gli articoli del blog restano da accorciare con il titolare.
- La retta non è sul sito.
