# Havoc

[English](README.md) | **Italiano**

Un diario personale di allenamento con i pesi che funziona nel browser e dalla schermata Home dell'iPhone, anche senza rete. In italiano e in inglese.

**Apri l'app: https://giulsms94.github.io/havoc/**

![Tre schermate di Havoc: l'allenamento di oggi con il bilanciere della settimana, una serie segnata e l'animazione di un esercizio](docs/screens-it.png)

> ### I tuoi dati restano sul telefono
> Allenamenti, peso, battito, sonno, patologie e note vengono salvati solo nella memoria del tuo browser. Non ci sono server, account, statistiche, pubblicità o cookie. Chi ha scritto l'app non riceve i tuoi dati e non può vederli.

## Cosa fa

- **Oggi**: propone il prossimo allenamento, mostra la settimana come dischi su un bilanciere e un manichino con i muscoli da allenare e da far riposare
- **Diario**: serie, pesi, ripetizioni, note, sforzo da 1 a 10, cardio nella stessa seduta
- **Schede**: prepara una scheda da obiettivo, giorni, tempo e attrezzi, oppure te la fa scrivere a mano
- **Patologie**: 15 voci che tolgono esercizi secondo regole generali
- **Progressi**: obiettivi, crescita per esercizio, grafici e record
- **97 esercizi** con animazione, istruzioni ed errore da evitare

## Installarla su iPhone

1. Apri l'indirizzo qui sopra con Safari.
2. Tocca Condividi, poi **Aggiungi alla schermata Home**.
3. Apri Havoc sempre da quell'icona: Safari e l'icona possono tenere dati separati.

## I tuoi dati, nel dettaglio

| Domanda | Risposta |
|---|---|
| Dove sono? | Nel `localStorage` del browser, alla voce `ghisa.v1`, solo sul tuo dispositivo |
| Sono cifrati? | Non da Havoc. Chi usa il tuo telefono sbloccato può leggerli |
| Per quanto restano? | Finché non li cancelli. Si perdono anche se togli l'app dalla schermata Home o cancelli i dati dei siti, e il browser può eliminarli per liberare spazio o dopo molto tempo senza uso |
| Come li proteggo? | **Profilo, Salva copia**. Il file contiene tutto, compresi i dati sulla salute, e non è cifrato: tienilo in un posto privato |
| Come li cancello? | **Profilo, Privacy e dati, Cancella tutti i dati**. Le copie salvate altrove restano dove sono |
| Altre pagine possono leggerli? | In un browser quella memoria è condivisa tra tutte le pagine dello stesso indirizzo (`giulsms94.github.io`). Havoc tocca solo la propria voce |

I dati escono dal telefono solo quando lo decidi tu:

- **Salva copia** manda il file dove scegli.
- **Cerca il video** apre YouTube, che riceve il nome dell'esercizio.
- **Importa con Comandi Rapidi** fa passare i numeri dagli appunti, che Apple può condividere con gli altri tuoi dispositivi.

La pagina è ospitata su GitHub Pages: quando l'app viene scaricata, [GitHub registra l'indirizzo IP](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) per motivi di sicurezza. Non riceve allenamenti né dati sulla salute. Una regola di sicurezza in `index.html` impedisce all'app di caricare o inviare da sola qualcosa ad altri siti.

## Non è un dispositivo medico

Havoc è un diario di allenamento. Non fa diagnosi, non cura e non sostituisce medico, fisioterapista o istruttore. Gli esercizi vengono tolti in base alle patologie con regole generali e prudenti, uguali per tutti. Recupero, calorie, massimali e pesi proposti sono stime. Se senti dolore, capogiri, fiato corto o fastidio al petto, fermati e chiedi aiuto medico.

## Contatti

Havoc è un progetto personale. Per scrivermi usa [LinkedIn](https://www.linkedin.com/in/giulia-gurnari). Le segnalazioni (issue) su GitHub sono **pubbliche**: non scriverci dati sulla tua salute e non allegare la copia dei dati.

## File

- `index.html`: tutta l'app
- `sw.js`: uso senza rete e aggiornamenti
- `manifest.webmanifest`, `icon*.png`, `icon.svg`: nome e icone
- `licenses/`: licenza di terzi

## Diritti e crediti

Codice, icone, manichino, animazioni e testi: © 2026 GiulsMs94, [tutti i diritti riservati](LICENSE). Il repository è pubblico per poter pubblicare l'app, non per offrire il codice al riuso.

I titoli usano [Archivo](https://github.com/Omnibus-Type/Archivo), © 2020 The Archivo Project Authors, [SIL Open Font License 1.1](licenses/OFL-Archivo.txt). `index.html` ne contiene una versione ridotta, con i soli caratteri e il peso usati.

Il metodo "Poche serie intense" si ispira ai consigli pubblici di Jeff Nippard. Non è un suo programma e non c'è alcun legame con lui. Le calorie di camminata e corsa usano le equazioni ACSM. Apple, iPhone, YouTube, LinkedIn e GitHub sono marchi dei rispettivi titolari.

Le modifiche sono nel [changelog](CHANGELOG.md) (in inglese).
