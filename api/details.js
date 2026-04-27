
Claude ha terminato la risposta
Iniziamo! Scegli una categoria di artefatti o inizia a costruire la tua idea da zero.


Applicazioni e siti web

Documenti e modelli

Giochi

Strumenti di produttività

Progetti creativi

Quiz o sondaggio

Inizia da zero
Hai detto: Strumenti di produttività
Strumenti di produttività

12:43
Claude ha risposto: Ecco alcune opzioni per strumenti di produttività.
Ecco alcune opzioni per strumenti di produttività. Cosa stai cercando di fare?


Searching connectors
Searching connectors
Hai già Google Drive e Google Calendar connessi. Tra le opzioni disponibili, ecco quelle più rilevanti per il tuo workflow:

Connettori che potrebbero aiutare
Beta

ClickUp
Project management & collaboration for teams & agents

Asana
Connect to Asana to coordinate tasks, projects, and goals

Craft
Notes & second brain

Linear
Manage issues, projects & team workflows in Linear
Cerchi qualcos'altro? Sfoglia tutti i connettori
Quali usi già, o stai cercando qualcosa di specifico?

Hai detto: voglio fare un tool uno steam analyzer
voglio fare un tool uno steam analyzer

12:44
Claude ha risposto: Cosa intendi esattamente?
Cosa intendi esattamente? Un tool che analizza dati di Steam, tipo:

Statistiche di un gioco (recensioni, vendite stimate, rating)
Analisi di mercato per publisher outreach o ricerca competitiva
Profilo di un giocatore (ore, achievement, libreria)
Research su giochi simili a Hyperarousal per positioning
Dimmi il caso d'uso e costruiamo qualcosa di utile.

Hai detto: io scrivo il nome del gioco e vengono analizzati descrizione, anno di uscita, stima vendite, perchè il gioco ha fatto successo o no, tag, anno uscita ecc
io scrivo il nome del gioco e vengono analizzati descrizione, anno di uscita, stima vendite, perchè il gioco ha fatto successo o no, tag, anno uscita ecc

12:45
Claude ha risposto: Ottimo.
Ottimo. Uso l'API pubblica di Steam per i dati reali (descrizione, tag, data uscita, recensioni) e stima delle vendite tramite il metodo Boxleiter (basato sul numero di recensioni). Per l'analisi del successo uso Claude.


Steam Game Analyzer
Contenuto interattivo 
Ecco il tool. Funziona così:

Ricerca il gioco su Steam per nome
Dati reali dall'API Steam: descrizione, data uscita, prezzo, generi, feature, recensioni
Stima vendite con il metodo Boxleiter (low/mid/high) basata sul numero di review
Analisi AI che spiega perché il gioco ha funzionato o no, punti di forza/debolezza nel genere, e takeaway per indie dev
Prova con qualcosa come Hollow Knight, Hades o Disco Elysium per vedere il risultato completo.

Hai detto: failed to fetch
failed to fetch

12:46
Claude ha risposto: Il problema è il CORS proxy che blocca le chiamate all'API di Steam dal browser.
Il problema è il CORS proxy che blocca le chiamate all'API di Steam dal browser. Provo con un proxy diverso.


Steam Game Analyzer
Contenuto interattivo ∙ Versione 2 
Ho sostituito il proxy con allorigins.win, che è più affidabile per le API di Steam. Riprova con un titolo, se dovesse ancora fallire ti dico come aggirare il problema in modo definitivo.

Hai detto: non va
non va

12:47
Claude ha risposto: Il problema è che i CORS proxy pubblici sono inaffidabili.
Il problema è che i CORS proxy pubblici sono inaffidabili. La soluzione corretta è fare tutte le chiamate Steam lato Claude (server-side) e passare i dati già pronti all'artifact.

Scrivi il nome del gioco qui in chat, io recupero i dati via web search e costruisco l'analisi direttamente, senza dipendere da proxy.

Quale gioco vuoi analizzare?

Hai detto: martha is dead
martha is dead

12:48
Claude ha risposto: Eccolo.

Cercato sul web
Cercato sul web

Martha Is Dead – Steam Analysis
Contenuto interattivo 
Eccolo. Dati reali da Steam/SteamSpy/Games-Stats:

Martha Is Dead (LKA, Wired Productions)

~93K copie vendute (stima mid Boxleiter da 2.524 recensioni)
Revenue stimato ~$1.2M a $29.99 launch price
78% positivo su Steam, Metascore 73, OpenCritic 69
Ora in vendita a -70%, segno che il mercato ha corretto il prezzo verso il basso
Interessante come caso studio per Hyperarousal, considerando che hanno lo stesso publisher (Wired Productions) e un profilo tematico simile: psychological horror, atmosfera, setting storico italiano.

Hai detto: aggiungiamo una categoria anche che mi fa vedere le strategie di marketing, i social che hanno usato.
aggiungiamo una categoria anche che mi fa vedere le strategie di marketing, i social che hanno usato. non riusciamo a fare un tool che posso condividere con un link? la ricerca si fa direttamente lì dentro

12:52
Claude ha risposto: Due cose separate:
Due cose separate:

1. Link condivisibile — gli Artifact di Claude non hanno un URL pubblico condivisibile. Le opzioni sono:

Esportare il codice e hostarlo su Vercel/Netlify (gratis, 5 minuti)
Usare CodeSandbox o StackBlitz per condividerlo come snippet
2. Marketing — posso aggiungere la sezione, ma il problema rimane lo stesso di prima: le chiamate API dirette da browser vengono bloccate dal CORS. Per fare un tool autonomo con ricerca interna servono le chiamate server-side, quindi o:

Un backend (anche minimo su Vercel con API routes)
Oppure uso SteamSpy + scraping via proxy sperando che regga
Prima dimmi: vuoi che risolviamo prima la questione hosting così hai un tool condivisibile funzionante, e poi aggiungiamo le feature? Avrebbe più senso nell'ordine.

Hai detto: non ho mai usato vercel
non ho mai usato vercel

14:34
Claude ha risposto: È semplicissimo, ti guido passo per passo.
È semplicissimo, ti guido passo per passo. Il tool diventa un sito con un suo URL che puoi condividere a chiunque.

Cosa ti serve:

Account GitHub (ce l'hai?)
10 minuti
Il flusso è:

Creo il codice completo del tool (con ricerca interna + sezione marketing)
Lo carichi su GitHub in un repo
Colleghi Vercel a quel repo, deploy automatico
Hai un URL tipo steam-analyzer.vercel.app
Ce l'hai un account GitHub?

Hai detto: si, aiutami
si, aiutami

14:35
Claude ha risposto: Perfetto.
Perfetto. Prima creo il codice completo con tutte le feature, poi ti guido sul deploy.

Il tool farà le ricerche tramite API routes di Vercel (server-side, niente CORS), quindi funzionerà in modo affidabile. Struttura:

steam-analyzer/
├── api/
│   ├── search.js      ← cerca gioco su Steam
│   ├── details.js     ← dati gioco + recensioni
│   └── marketing.js   ← web search marketing/social
├── index.html
├── app.js
└── package.json

api/search.js
Codice 

api/details.js
Codice 

api/marketing.js
Codice 

package.json
Codice 

index.html
Codice 

app.js
Codice 
Hai 5 file. Ora ti guido passo per passo sul deploy.

Step 1 — Crea il repo su GitHub

Vai su github.com/new
Nome repo: steam-analyzer
Lascia tutto il resto di default, clicca Create repository
Step 2 — Carica i file

Sul repo appena creato, clicca "uploading an existing file" e carica questi 5 file nell'ordine giusto:

package.json
index.html
app.js
Crea una cartella api/ e carica dentro: search.js, details.js, marketing.js
Per creare la cartella api/: clicca Add file → Create new file, scrivi api/search.js nel nome, incolla il contenuto, commit. Poi stessa cosa per details.js e marketing.js.

Step 3 — Deploy su Vercel

Vai su vercel.com, Sign up with GitHub
Clicca Add New Project
Seleziona il repo steam-analyzer
Clicca Deploy (Vercel detecta tutto da solo)
Step 4 — Aggiungi la API key di Anthropic

Dopo il deploy, vai su Settings → Environment Variables nel progetto Vercel:

Nome: ANTHROPIC_API_KEY
Valore: la tua API key di Anthropic (la trovi su console.anthropic.com)
Poi clicca Redeploy per applicarla.

Dimmi dove ti blocchi e ti aiuto in tempo reale.

Hai detto: si può connettere github a te?
si può connettere github a te? così lo fai in automatico

14:39
Claude ha risposto: Sì, tramite l'integrazione GitHub di Claude.
Sì, tramite l'integrazione GitHub di Claude. Fammi cercare.


Searching connectors
Searching connectors
GitHub non è tra i connector disponibili su Claude.ai al momento. Le opzioni reali sono due:

Opzione A — Claude Code (la più diretta) È lo strumento CLI di Anthropic fatto apposta per questo. Lo installi una volta, poi dai la cartella del progetto e faccio io tutto: creo i file, li committo su GitHub, configuro Vercel. Nessuna copia-incolla manuale.

Opzione B — Manuale ma veloce Ti creo uno script setup.sh che, una volta scaricato, crea tutti i file nel posto giusto con un solo comando nel terminale. Poi colleghi Vercel da interfaccia web.

Quale preferisci? Se hai già Node.js installato, l'Opzione A è la strada migliore a lungo termine anche per i progetti futuri.

Hai detto: ho creato la repo su Git ma non la trova.
ho creato la repo su Git ma non la trova. Se provo a rifarla mi dice che l'ho già creata

14:41
Claude ha risposto: Il problema è che la repo esiste ma è vuota, quindi Vercel non trova niente da deployare.
Il problema è che la repo esiste ma è vuota, quindi Vercel non trova niente da deployare. Devi caricare i file prima.

Il modo più veloce: usa l'interfaccia web di GitHub direttamente.

1. Vai sulla tua repo su github.com

Dovresti vedere una pagina con scritto "Quick setup" e un suggerimento per caricare file.

2. Clicca "uploading an existing file"

Trascina o seleziona questi file uno alla volta:

package.json
index.html
app.js
Clicca Commit changes dopo ogni upload (o tutti insieme).

3. Crea la cartella api/

GitHub non permette di creare cartelle vuote, quindi:

Clicca Add file → Create new file
Nel campo nome scrivi esattamente: api/search.js
Incolla il contenuto del file search.js dall'artifact
Clicca Commit changes
Ripeti per api/details.js e api/marketing.js.

Mandami uno screenshot o dimmi cosa vedi sulla repo adesso, così capisco esattamente dove sei bloccato.

Hai detto: ho aperto il git steam analyzer ma non capisco dove caricare le cose
ho aperto il git steam analyzer ma non capisco dove caricare le cose

14:43
Claude ha risposto: Manda uno screenshot di quello che vedi, così ti indico esattamente dove cliccare.
Manda uno screenshot di quello che vedi, così ti indico esattamente dove cliccare.

1777293858542_image.png
14:44
Claude ha risposto: Perfetto, la repo è vuota.
Perfetto, la repo è vuota. Scrolla in basso, vedrai una sezione con scritto "Quick setup" e subito sotto un link che dice "uploading an existing file" — clicca quello.

Se non lo vedi, vai direttamente a questo URL:

https://github.com/David-Aion/steam-analyzer/upload/main
Ti apre una pagina dove trascini tutti i file in una volta sola.

Hai detto: che file devo mettere?
che file devo mettere?

14:45
Claude ha risposto: I file sono questi 5, li trovi negli artifact qui sopra nella chat:
I file sono questi 5, li trovi negli artifact qui sopra nella chat:

Nella root (cartella principale):

package.json
index.html
app.js
Nella cartella api/ (devi crearla così):

api/search.js
api/details.js
api/marketing.js
Il problema è che nella pagina di upload di GitHub non puoi creare sottocartelle trascinando file. Quindi il modo più semplice è questo:

Prima carica i 3 file della root su github.com/David-Aion/steam-analyzer/upload/main, trascina package.json, index.html, app.js e clicca Commit changes.

Poi crea i 3 file api/ uno alla volta:

Vai su github.com/David-Aion/steam-analyzer/new/main
Nel campo nome in alto scrivi api/search.js (il / crea automaticamente la cartella)
Incolla il contenuto dall'artifact
Clicca Commit changes
Ripeti per api/details.js e api/marketing.js
Inizia con il primo upload e mandami uno screenshot se ti blocchi.






Claude è un'AI e può commettere errori. Verifica le risposte.
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const { id } = req.query;
  if (!id) return res.status(400).json({ error: 'Missing id' });

  const [detailsRes, reviewsRes] = await Promise.all([
    fetch(`https://store.steampowered.com/api/appdetails?appids=${id}&cc=us&l=english`),
    fetch(`https://store.steampowered.com/appreviews/${id}?json=1&language=all&purchase_type=all`)
  ]);

  const detailsData = await detailsRes.json();
  const reviewsData = await reviewsRes.json();

  res.json({
    details: detailsData[id]?.data || null,
    reviews: reviewsData.query_summary || null
  });
}
