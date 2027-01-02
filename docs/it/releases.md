# Note di rilascio

ATBOffice si evolve continuamente con rilasci frequenti e mirati su **Quire**, **Ledger** e **Lectern**, migliorando fedeltà dei file Office, cura dell'editor e stabilità multipiattaforma. Tutte le versioni pubblicate sono elencate dalla più recente alla più vecchia; fai clic su una versione precedente per espanderne le note.

<div id="atb-releases-summary" class="atb-releases-summary" data-releases-api="https://api.github.com/repos/aitobox/ATBOffice/releases?per_page=10" data-releases-prefix="https://github.com/aitobox/ATBOffice/releases/" data-latest-static-tag="v1.9.0" data-static-count="18" data-lang="it">
  <div class="atb-releases-metrics">
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="total">18</span>
      <span class="atb-releases-metric-label">Versioni pubblicate</span>
    </div>
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="latest">v1.9.0</span>
      <span class="atb-releases-metric-label">Ultima versione · <span data-metric="latest-date">2027-01-01</span></span>
    </div>
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="recent">13 rilasci</span>
      <span class="atb-releases-metric-label">Ultimi 30 giorni</span>
    </div>
  </div>
  <a class="atb-releases-cta" href="https://github.com/aitobox/ATBOffice/releases" target="_blank" rel="noopener noreferrer">GitHub Releases ↗</a>
</div>

<div id="atb-releases-live-slot" class="atb-releases-live-slot" aria-live="polite"></div>

## Ultima versione

<a id="release-v1-9-0"></a>

???+ info "v1.9.0 · 2027-01-01 · Ultima · 3 novità · 4 correzioni"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.9.0)

    **Aggiunto**

    - **Incorporamento**: Altre applicazioni PySide6 possono visualizzare e modificare file Word, Excel e PowerPoint nelle proprie finestre tramite `atboffice.embed`, escludendo dalla build la shell, le finestre di dialogo, il server MCP e le cartelle di risorse di grandi dimensioni. Vedere `docs/guide/embedding.md`.
    - **Tutti gli editor**: Le viste documento offrono una modalità di sola lettura in cui è possibile selezionare, copiare, scorrere e ingrandire senza poter modificare nulla.
    - **Pacchettizzazione**: Aggiunto il supporto per la creazione del programma di installazione EXE di Windows con Inno Setup.

    **Corretto**

    - **Ledger (fogli di calcolo)**: La sovrascrittura di una cella, l'operazione di incolla, la modifica di un carattere, il ridimensionamento delle colonne e l'occultamento delle righe in una cartella di lavoro `.xlsx` aperta vengono salvati; in precedenza tali modifiche andavano perse quando rappresentavano l'unico tipo di intervento effettuato.
    - **Ledger (fogli di calcolo)**: Un valore selezionato dall'elenco delle voci di una colonna (Alt+Giù) può essere annullato.
    - **Lectern (presentazioni)**: L'annullamento eseguito subito dopo l'apertura di una cella di tabella per la digitazione non svuota più la cella.
    - **Test multipiattaforma**: Corretti i test affinché superino l'esecuzione su Windows e macOS.

## Cronologia dei rilasci

<a id="release-v1-8-0"></a>

??? note "v1.8.0 · 2026-12-31 · 1 novità · 106 correzioni"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.8.0)

    **Aggiunto**

    - **Quire (elaboratore di testi)**: Gli oggetti WordArt creati in Word 2010 o versioni successive vengono incurvati secondo il preset Trasformazione (Transform) specificato: onde, archi, cerchi e gli altri effetti mostrati in Lectern.

    **Corretto**

    - **Ledger (fogli di calcolo)**: Un foglio grafico rimane un foglio grafico al salvataggio della cartella di lavoro; in precedenza Excel lo perdeva. Viene mostrato senza intestazioni di cella né griglia e rifiuta le modifiche alle celle.
    - **Ledger (fogli di calcolo)**: Le cartelle di lavoro i cui componenti hanno nomi con maiuscole/minuscole diverse da quanto indicato nelle relazioni si aprono con tutti i grafici e i testi, e i grafici che non memorizzano numeri li leggono dalle celle.
    - **Grafici (tutti gli editor)**: Le serie utilizzano i colori automatici di Office indipendentemente dal loro ordine nel file e gli assi dei valori mostrano i numeri nel formato del grafico, ad esempio gradi, percentuale o valuta.
    - **Ledger (fogli di calcolo)**: Le righe con numeri mandati a capo hanno esattamente l'altezza necessaria per il numero visualizzato, non fino a tre volte tanto.
    - **Ledger (fogli di calcolo)**: Intestazioni e piè di pagina mostrano e stampano font, dimensioni, grassetto, corsivo, sottolineatura e barrato. La vista Layout di pagina nasconde righelli e margini di pagina quando indicato nel file.
    - **Quire (elaboratore di testi)**: Linee e poligoni dei file Word più datati (VML) si trovano nella posizione indicata dal file, con il testo disposto attorno ad essi, e vi rimangono dopo il salvataggio. I poligoni mostrano il proprio riempimento.
    - **Quire (elaboratore di testi)**: La rilegatura di una sezione con direzione da destra a sinistra è posizionata a destra.
    - **Quire (elaboratore di testi)**: Il testo distribuito ripartisce le lettere su ogni riga, inclusa l'ultima.
    - **Quire (elaboratore di testi)**: Il testo con colore automatico diventa bianco solo su sfondi scuri quanto richiesto da Word; sui colori medi rimane nero.
    - **Lectern (presentazioni)**: Una diapositiva con una mappatura colori personalizzata, come una diapositiva nera in una presentazione bianca, la mantiene al salvataggio. Gli sfondi con sfumatura usano i colori assegnati dallo schema diapositiva.
    - **Lectern (presentazioni)**: Gli elenchi puntati hanno il colore specificato nel file e un paragrafo vuoto non mostra alcun punto elenco.
    - **Lectern (presentazioni)**: Il testo ruotato all'interno della propria forma viene visualizzato e salvato in quel modo, e il testo in un triangolo rettangolo rimane al suo interno.
    - **Lectern (presentazioni)**: Le forme in un gruppo mantengono posizione e dimensioni esatte al salvataggio, anche nei gruppi con coordinate interne molto piccole.
    - **Lectern (presentazioni)**: Le forme 3D con materiale wireframe mostrano solo i propri spigoli.
    - **Lectern (presentazioni)**: Le ombre mantengono inclinazione, allineamento e altre impostazioni al salvataggio della diapositiva.
    - **Lectern (presentazioni)**: Il testo in fase di modifica non mostra più una seconda cornice tratteggiata attorno alle righe.
    - **Quire (elaboratore di testi)**: Una riga di tabella aggiunta o eliminata con Revisioni conserva il proprio contrassegno al salvataggio. Una riga eliminata ha una sfumatura rosa e l'accettazione o il rifiuto della modifica rimuove o mantiene l'intera riga.
    - **Quire (elaboratore di testi)**: Le forme nei gruppi dei file Word più datati (VML) che omettono una coordinata tornano a comparire nella pagina.
    - **Quire (elaboratore di testi)**: Più tabulazioni consecutive verso una fermata sul margine destro non riempiono più una riga dopo l'altra di trattini bassi.
    - **Quire (elaboratore di testi)**: Una tabella mobile in un'intestazione o in un piè di pagina si trova dove indicato dal file, non spinge più in basso il testo della pagina e il testo le scorre attorno.
    - **Quire (elaboratore di testi)**: Il testo inizia accanto a una tabella mobile spinta verso il basso da un'altra tabella, non sopra di essa.
    - **Lectern (presentazioni)**: Il testo conserva e mostra sfumature radiali e rettangolari, colori sfumati trasparenti e contorni trasparenti o tratteggiati; il testo impostato senza contorno continua a mantenerlo.
    - **Lectern (presentazioni)**: Una forma il cui alone ha raggio pari a zero non ottiene più un bordo luminoso quando viene visualizzata o salvata.
    - **Lectern (presentazioni)**: Le etichette nelle parti ruotate di una matrice SmartArt risultano dritte.
    - **Lectern (presentazioni)**: Il testo centrato in una casella troppo bassa per contenerlo sporge allo stesso modo sopra e sotto, non solo sotto.
    - **Lectern (presentazioni)**: I paragrafi vuoti hanno l'altezza corrispondente alla dimensione specificata nel file.
    - **Lectern (presentazioni)**: Una tabella il cui stile non è descritto nel file mostra linee semplici invece dei riempimenti dello stile predefinito, e lo Stile medio 1 appare come in PowerPoint. Il bordo esterno della tabella prosegue oltre le celle unite sul lato.
    - **Lectern (presentazioni)**: Il testo delle piramidi e di altri SmartArt che separano una forma dal suo testo utilizza il colore assegnato da PowerPoint, non il bianco.
    - **Lectern (presentazioni)**: I grafici mostrano l'immagine o la trama di sfondo e il contorno esterno con il proprio spessore, mantenendoli entrambi durante la modifica del grafico.
    - **Lectern (presentazioni)**: Il testo ruotato e impilato nelle celle delle tabelle viene visualizzato correttamente come tale.
    - **Disegno (tutti gli editor)**: La forma a imbuto è una coppa con bordo cavo, come in Office.
    - **Lectern (presentazioni)**: Le colonne di testo vengono riempite una dopo l'altra come in PowerPoint, anziché essere bilanciate.
    - **Quire (elaboratore di testi)**: Grafici e SmartArt all'interno di un gruppo di forme vengono mostrati insieme al gruppo e rimangono presenti quando il gruppo viene separato.
    - **Quire (elaboratore di testi)**: Un tipo di forma semplicemente dichiarato in un file non compare più come una casella grigia "Picture" che sposta il testo.
    - **Immagini (tutti gli editor)**: Le icone nelle immagini WMF ed EMF, come i pulsanti di opzione di un modulo, risultano trasparenti attorno alla forma anziché presentare angoli neri.
    - **Quire (elaboratore di testi)**: Il testo degli SmartArt mostra punti elenco e numeri.
    - **Quire (elaboratore di testi)**: Il testo nelle formule mantiene il proprio colore e una formula con uno spazio accanto rimane in linea anziché essere centrata.
    - **Quire (elaboratore di testi)**: Gli accenti acuto, grave, anello e punto nelle formule sono vicini alla lettera quanto gli altri accenti.
    - **Ledger (fogli di calcolo)**: Le barre dei dati di intervalli con numeri negativi partono da una linea tratteggiata sullo zero: le barre negative vanno a sinistra con i propri colori e lo 0 non ha barra.
    - **Grafici (tutti gli editor)**: Un grafico ad anello con più serie mostra un anello per ciascuna serie con relative etichette, e il foro ha la dimensione indicata dal file.
    - **Grafici (tutti gli editor)**: I riquadri dietro titoli e legende dei grafici vengono disegnati e salvati, rendendo leggibile l'eventuale testo bianco al loro interno.
    - **Ledger (fogli di calcolo)**: Le didascalie di caselle di controllo e pulsanti di opzione compaiono a destra, al centro, in alto o in basso secondo quanto indicato nel file.
    - **Grafici (tutti gli editor)**: Caselle di testo e frecce disegnate sopra un grafico vengono visualizzate e mantenute quando il grafico viene modificato.
    - **Grafici (tutti gli editor)**: Barre e colonne mostrano il contorno specificato nel file con relativo colore, spessore e tratteggio, anche nella legenda. I grafici in Quire prendono i colori dal tema del documento.
    - **Quire (elaboratore di testi)**: L'ombra di una forma non scurisce più un riempimento trasparente, ma si attenua in proporzione al riempimento.
    - **Quire (elaboratore di testi)**: Gli archi spessi con contorno robusto non presentano più punte anomale sugli angoli e l'alone attorno a una forma ha intensità e ampiezza uguali a Word.
    - **Quire (elaboratore di testi)**: Le caselle di testo con testo verticale che si espandono per adattarvisi mostrano tutte le righe.
    - **Quire (elaboratore di testi)**: Il testo degli SmartArt usa il carattere del tema del documento e non viene più tagliato.
    - **Quire (elaboratore di testi)**: I delimitatori come ∥ e 〈 〉 nelle formule non si sovrappongono al contenuto racchiuso.
    - **Lectern (presentazioni)**: Le forme riempite con un'immagine ne conservano e mostrano la ricolorazione (come scala di grigi o bianco e nero) e il ritaglio.
    - **Lectern (presentazioni)**: I grafici di Office 2016, come i grafici a cascata, rimangono grafici dopo il salvataggio della diapositiva invece di ridursi alla sola immagine di anteprima.
    - **Lectern (presentazioni)**: Un diagramma SmartArt Matrice ciclica privo di disegno salvato viene disposto come in PowerPoint, con quattro quadranti e una scheda di elenchi puntati per ciascuno.
    - **Lectern e Quire**: Ogni paragrafo di un WordArt disposto lungo un cerchio dispone di un cerchio proprio.
    - **Lectern (presentazioni)**: Un paragrafo impostato senza punto elenco non ne eredita più uno, nemmeno dopo la modifica del testo.
    - **Lectern (presentazioni)**: Un bordo sfumato attenua anche le linee e le relative punte di freccia; una linea sottile con bordo sfumato ampio diventa invisibile come in PowerPoint.
    - **Ledger (fogli di calcolo)**: Le barre dei dati con sfumatura terminano in una tinta chiara del proprio colore come in Excel, non più in bianco.
    - **Ledger (fogli di calcolo)**: Il testo di un'intestazione si ferma al pulsante del filtro anziché proseguirvi dietro. Le celle in Tw Cen MT o Futura Lt BT ricevono un font stretto se tali font mancano, così che il testo entri nella colonna.
    - **Grafici (tutti gli editor)**: Un titolo o una legenda spostati manualmente vengono visualizzati nella nuova posizione e vi restano al salvataggio.
    - **Ledger (fogli di calcolo)**: In un foglio contenente dati, la vista Layout di pagina richiede dati solo sulla pagina vuota sotto il puntatore o con la cella attiva.
    - **Grafici (tutti gli editor)**: I grafici con angoli arrotondati li mostrano correttamente e i riquadri di titoli e legende mostrano le proprie ombre; entrambi vengono mantenuti al salvataggio.
    - **Quire (elaboratore di testi)**: Le caselle di testo con testo verticale mongolo lo visualizzano dall'alto verso il basso, con righe che procedono da sinistra a destra.
    - **Quire (elaboratore di testi)**: Testo e tabelle in triangoli, ellissi e rombi rimangono all'interno della forma.
    - **Quire (elaboratore di testi)**: Una tabulazione di uno stile azzerata da un paragrafo non sposta più il testo.
    - **Quire (elaboratore di testi)**: Le forme con rotazione 3D, profondità, contorno, smusso o wireframe appaiono come solidi.
    - **Quire (elaboratore di testi)**: I WordArt dei file Word più datati (VML) riempiti con un'immagine la mostrano anziché apparire bianco su bianco.
    - **Grafici (tutti gli editor)**: I contorni dell'area del grafico e dell'area del tracciato hanno spessore, colore e tratteggio indicati nel file. Le etichette dati mostrano i riquadri riempiti e ombreggiati dietro di esse.
    - **SmartArt (tutti gli editor)**: I diagrammi Equazione e Radiale divergente salvati senza disegno usano le proprie forme anziché un elenco di barre; in Quire e Ledger vale anche per l'Elenco blocchi verticale.
    - **Quire (elaboratore di testi)**: Il testo con formattazione 3D mostra contorno e smusso.
    - **Quire (elaboratore di testi)**: Il testo inserito da un documento nel separatore delle note a piè di pagina viene mostrato tra la pagina e le note.
    - **Ledger (fogli di calcolo)**: Caselle di testo e forme mostrano le sottolineature del testo (doppia, spessa, tratteggiata, ondulata e altre) nel colore indicato dal file e le mantengono al salvataggio.
    - **Ledger (fogli di calcolo)**: Le lettere in caselle di testo e forme appaiono più ravvicinate o più distanziate secondo quanto indicato nel file.
    - **Ledger (fogli di calcolo)**: Una tabella pivot in formato compatto con stile Chiaro 22 mostra intestazioni ed etichette di riga in grassetto in una griglia grigia, come in Excel.
    - **Ledger (fogli di calcolo)**: Le intestazioni delle tabelle pivot mostrano un imbuto quando il campo è filtrato e una freccia quando è ordinato. Il pulsante `[-]` di un numero o una data sta accanto al valore e tali voci sono allineate al bordo destro della cella.
    - **Grafici (tutti gli editor)**: Le etichette dati dei grafici a linee spostate manualmente non toccano la cornice del grafico e quelle larghe vanno a capo, come in Excel.
    - **Quire (elaboratore di testi)**: Uno sfondo pagina con motivo bicolore conserva i colori del file e si ripete alle proprie dimensioni anziché mostrare un'immagine in bianco e nero stirata sull'intera pagina.
    - **Grafici (tutti gli editor)**: I grafici ad area mostrano le etichette dati e l'asse dei valori dei grafici in pila 100% termina al 100%.
    - **Quire (elaboratore di testi)**: L'alone e l'ombra di un gruppo di forme vengono mostrati e l'ombra assegnata a un gruppo viene salvata.
    - **Quire (elaboratore di testi)**: I bordi dichiarati da una tabella vengono disegnati quando un lato di cella è "none" senza spessore, come fa Word.
    - **Quire (elaboratore di testi)**: Le linee orizzontali dei file Word più datati (VML) sono larghe quanto il testo o quanto la porzione richiesta dal file.
    - **Quire (elaboratore di testi)**: Le parentesi alte nelle equazioni non toccano più ciò che segue e i limiti delle sommatorie restano separati dalle righe sopra e sotto.
    - **Lectern (presentazioni)**: I contorni con sfumatura vengono visualizzati e salvati come tali e il testo trasparente rimane trasparente.
    - **Lectern (presentazioni)**: Il testo impostato per rimanere dritto risulta orizzontale in una forma ruotata, anche durante la modifica, e il testo dei callout a freccia rimane nella relativa casella.
    - **Lectern (presentazioni)**: Le forme 3D viste con camera isometrica sono inclinate e illuminate come in PowerPoint e i lati di una forma 3D hanno il colore del suo contorno.
    - **Lectern (presentazioni)**: I layout SmartArt Processo in risalto e Processo blocchi continuo appaiono come in PowerPoint.
    - **Grafici (tutti gli editor)**: La legenda accanto alle colonne in pila elenca le serie dall'alto delle colonne verso il basso e i titoli dei grafici conservano le interruzioni di riga.
    - **Ledger (fogli di calcolo)**: Quando il punto medio di una scala a tre colori coincide con il valore minimo o massimo, le celle prendono il colore di quell'estremo, come in Excel.
    - **Grafici (tutti gli editor)**: Barre e colonne 3D su un asse di date si posizionano in corrispondenza delle date con spazio per i mesi intermedi e i punti vuoti non lasciano più un rettangolo piatto.
    - **Grafici (tutti gli editor)**: Le singole barre di un grafico a barre 3D ruotato mantengono il proprio colore e i colori trasparenti di barre e colonne singole vengono mostrati e conservati.
    - **Quire (elaboratore di testi)**: I documenti Strict Open XML rimangono Strict in ogni componente al salvataggio; in precedenza Word li rifiutava come danneggiati. I file salvati in precedenza in quel modo possono essere riparati salvandoli di nuovo.
    - **Quire (elaboratore di testi)**: Gli sfondi pagina con motivo hanno i due colori nell'ordine corretto.
    - **Quire (elaboratore di testi)**: Forme e caselle di testo dei file Word più datati (VML) mostrano le proprie sfumature e le ombre inclinate, doppie e in rilievo.
    - **Quire (elaboratore di testi)**: Una casella di testo vuota che si adatta al testo non nasconde più ciò che si trova dietro.
    - **Grafici (tutti gli editor)**: I grafici ad area 3D in pila sono visualizzati in prospettiva e rimangono 3D, con la legenda che elenca le serie dall'alto verso il basso.
    - **Quire (elaboratore di testi)**: Una colonna di tabella è larga abbastanza da contenere un'eventuale tabella annidata al suo interno.
    - **Lectern (presentazioni)**: I punti elenco con immagine vengono visualizzati e conservati al salvataggio; prima si trasformavano in pallini.
    - **Lectern (presentazioni)**: I layout SmartArt Blocchi immagine in risalto ed Elenco tabella appaiono come in PowerPoint.
    - **Disegno (tutti gli editor)**: Le forme 3D con camera isometrica fuori asse risultano inclinate e mostrano i lati corretti, anche attraverso un'apertura.
    - **Lectern (presentazioni)**: Le forme 3D ricevono l'illuminazione di PowerPoint sotto una luce intensa ruotata e in prospettiva rivolta a sinistra.
    - **Lectern (presentazioni)**: Gli oggetti WordArt vengono salvati senza impostazioni assenti nel file, gli spazi finali occupano lo stesso spazio di PowerPoint e il testo con font Arial Black mancante ha la larghezza corretta.
    - **Grafici (tutti gli editor)**: Le barre affiancate di un grafico a barre orizzontale e la relativa legenda procedono dal basso verso l'alto come in Excel. Le etichette grandi o in grassetto si posizionano oltre la fine della barra e non sopra di essa.
    - **Grafici (tutti gli editor)**: Una legenda di dimensioni fisse ravvicina le righe prima di omettere delle voci.
    - **Ledger (fogli di calcolo)**: L'intestazione di una tabella la cui cella è vuota mostra il nome della colonna.
    - **Ledger (fogli di calcolo)**: I numeri in formato Testo sono allineati a sinistra nella propria cella.
    - **Tutti gli editor**: L'apertura di un file in una finestra già aperta la rende attiva e restituisce il focus della tastiera al documento, facendo ricomparire il cursore lampeggiante anche dopo aver usato un controllo sulla barra degli strumenti o un'altra finestra. Quire apre il documento dall'inizio anziché mantenere la posizione di scorrimento del precedente.
    - **macOS**: Ripristinato il cursore del testo lampeggiante dopo l'apertura dei file su macOS.
    - **Strumenti e documentazione**: Aggiunti collegamenti CDN per le risorse, controlli CRUD interattivi della GUI e la skill `atb-office-anything-diff`; aggiornati la guida multipiattaforma per download e installazione e la documentazione.

<a id="release-v1-7-0"></a>

??? note "v1.7.0 · 2026-12-27 · 4 novità · 57 correzioni"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.7.0)

    **Aggiunto**

    - **Assistenti IA (MCP)**: I pacchetti scaricabili includono ora il server MCP e `atboffice --mcp` è l'unico comando necessario per i client: opera nell'istanza attiva di ATBOffice quando consentito, altrimenti lavora sui file; `--headless` opera sempre sui file.
    - **Assistenti IA (MCP)**: La voce Strumenti > Console Assistente IA (MCP) avvia e arresta il server, mostra ogni chiamata dell'assistente e consente di annullarne l'ultimo passaggio, offre configurazioni pronte da incollare per Claude Desktop, Cursor, Antigravity e Claude Code con test di connessione ed elenca i documenti aperti. Un campo nella barra di stato di ogni finestra mostra lo stato del server e la chiamata in corso.
    - **Assistenti IA (MCP)**: Gli assistenti possono creare documenti, esportarli come PDF, PNG o qualsiasi formato salvabile dall'editor e leggere struttura e selezione del documento in un'unica chiamata. Anche i documenti Word e PowerPoint aperti da un assistente possono essere mostrati in una finestra, come già accadeva per le cartelle di lavoro.
    - **Assistenti IA (MCP)**: Un'impostazione limita gli assistenti ai soli documenti aperti. Un assistente non sovrascrive mai un altro file senza dichiararlo esplicitamente.

    **Corretto**

    - **Lectern (presentazioni)**: Le immagini usate come riempimento dello sfondo di una diapositiva o di una forma conservano trasparenza e affiancamento sia nella diapositiva sia nel file salvato; in precedenza diventavano opache e stirate.
    - **Lectern (presentazioni)**: Il testo riempito con un'immagine mostra e mantiene l'immagine invece di una sfumatura e gli oggetti WordArt con effetto "Trasforma" riempiono la forma come in PowerPoint.
    - **Lectern (presentazioni)**: Le forme ruotate in un gruppo stirato in modo non uniforme mantengono dimensioni e posizione corrette.
    - **Lectern (presentazioni)**: Le righe delle tabelle hanno altezza sufficiente per il testo mandato a capo, il riempimento proprio della tabella viene salvato e il testo di intestazione impostato senza grassetto rimane tale.
    - **Lectern (presentazioni)**: I paragrafi con direzione da destra a sinistra hanno il punto elenco a destra e mantengono tale direzione al salvataggio.
    - **Lectern (presentazioni)**: I connettori curvi con tre o quattro curve vengono disegnati come curve anziché come riquadri.
    - **Lectern (presentazioni)**: Lo SmartArt Ciclo multidirezionale mostra riquadri arrotondati e frecce a doppia punta.
    - **Quire, Ledger e Lectern**: I grafici che combinano aree, colonne e linee mostrano tutte le serie, ciascuna sull'asse assegnato dal file. In Ledger, modificare una cella non sostituisce più tale grafico con un grafico ad area al salvataggio della cartella di lavoro.
    - **Quire, Ledger e Lectern**: Le linee in un grafico combinato mantengono marcatori e spessore del file (o nessuno) e l'asse destro etichetta ogni intervallo.
    - **Ledger (fogli di calcolo)**: Un foglio salvato con una cella selezionata molto a destra si apre sulla colonna A, come in Excel.
    - **Ledger (fogli di calcolo)**: Lo schema non mostra pulsanti per i gruppi all'interno di un gruppo compresso.
    - **Ledger (fogli di calcolo)**: Le didascalie di caselle di controllo, pulsanti e altri controlli modulo mantengono carattere, dimensione, colore e stile del file.
    - **Ledger (fogli di calcolo)**: Quando è attivo un Filtro automatico, i numeri delle righe visibili sono blu, come in Excel.
    - **Quire (elaboratore di testi)**: Le tabelle con direzione da destra a sinistra mostrano la prima colonna a destra e il righello, il trascinamento delle colonne e il comando Inserisci colonna seguono ciò che è mostrato.
    - **Quire (elaboratore di testi)**: Le note di chiusura sono numerate i, ii, iii salvo diversa indicazione del file e il testo di una nota a piè di pagina o di chiusura inizia con il proprio numero.
    - **Quire (elaboratore di testi)**: Le colonne con "Linea separatrice" mostrano la linea sulla pagina e non solo nell'anteprima della finestra di dialogo.
    - **Quire (elaboratore di testi)**: I bordi di paragrafo con ombra la mostrano correttamente.
    - **Quire e Lectern**: La faccina accigliata, la faccina neutra e la mano alzata di Wingdings compaiono correttamente; in precedenza la faccina accigliata era sostituita da un punto elenco.
    - **Quire (elaboratore di testi)**: Gli sfondi pagina con sfumatura "dal centro" si ripetono sulla pagina come in Word.
    - **Lectern (presentazioni)**: Le presentazioni con un audio WAV incorporato si riaprono correttamente in PowerPoint dopo il salvataggio; prima l'audio veniva salvato come semplice immagine.
    - **Lectern (presentazioni)**: Aloni e ombre in un colore del tema vengono disegnati in quel colore e lo mantengono al salvataggio anziché diventare neri.
    - **Lectern (presentazioni)**: I grafici con un tema proprio ne utilizzano i colori.
    - **Quire, Ledger e Lectern**: Date e numeri formattati lungo l'asse delle categorie di un grafico vengono mostrati come tali anziché come numeri seriali, ruotati se non entrano; i grafici ad area sono opachi salvo diversa indicazione del file.
    - **Quire, Ledger e Lectern**: I grafici radar etichettano l'asse dei valori, tengono le etichette di categoria lontane dalla ragnatela, hanno anelli continui e mostrano una linea nella legenda.
    - **Lectern (presentazioni)**: L'annullamento revoca un comando come Nuova diapositiva in un solo passaggio; prima si inseriva un passaggio "Modifica" aggiuntivo.
    - **Assistenti IA (MCP)**: Il salvataggio di un documento protetto da password tramite un assistente ne mantiene la protezione e un documento viene individuato nella propria finestra anche prima dell'esecuzione del primo comando.
    - **Quire (elaboratore di testi)**: Le sottolineature con un colore proprio vengono disegnate in quel colore e il salvataggio conserva sia il colore sia il colore del tema.
    - **Quire (elaboratore di testi)**: I paragrafi con direzione da destra a sinistra risultano posizionati sul lato previsto da Word quando allineamento e direzione provengono da origini diverse, ad esempio stile e paragrafo.
    - **Quire (elaboratore di testi)**: Il testo nelle celle di tabella può scorrere verso l'alto o verso il basso lungo la pagina, con cursore, clic e selezione coerenti, e le righe di celle vuote risultano basse come in Word.
    - **Quire (elaboratore di testi)**: Le celle unite verticalmente mostrano i bordi di tutte le righe coperte.
    - **Quire (elaboratore di testi)**: Un documento che inizia su pagina pari parte da pagina 2, senza una pagina vuota né intestazioni e piè di pagina scambiati successivamente.
    - **Quire, Ledger e Lectern**: I grafici dei file Strict OOXML mostrano i propri dati invece di un grafico di esempio.
    - **Ledger (fogli di calcolo)**: Forme e immagini ruotate di circa 45 gradi o più mantengono la dimensione dal file durante la rotazione e nel file salvato. Le maniglie di un oggetto ruotato sono sui propri angoli e lati e l'oggetto risulta ruotato anche in stampa.
    - **Ledger (fogli di calcolo)**: I colori scritti da alcuni programmi con byte alfa pari a 0 non sono più invisibili e "Riduci e adatta" rimpicciolisce il testo anziché tagliarlo.
    - **Ledger (fogli di calcolo)**: Il testo disposto verticalmente è posizionato sul bordo destro della cella salvo diverso allineamento e il testo ruotato va a capo mantenendo le interruzioni di riga.
    - **Ledger (fogli di calcolo)**: Il triangolino rosso di un commento compare nell'angolo di una cella unita e mostra il commento da qualsiasi parte della cella. Le equazioni nelle forme vengono disegnate e restano nel file quando si modifica un disegno.
    - **Lectern (presentazioni)**: Il WordArt dimensionato sulla propria forma conserva quella dimensione al salvataggio invece di rimpicciolirsi a 18 pt e il testo ad arco dispone ogni riga sul proprio arco con sfumatura e contorno. La modifica del testo non rimuove più l'effetto "Trasforma".
    - **Lectern (presentazioni)**: Le immagini in bianco e nero usano e mantengono la soglia del file anziché usare sempre il 50%.
    - **Lectern (presentazioni)**: Gli organigrammi SmartArt mostrano livelli e assistenti come in PowerPoint e le linee di connessione dei diagrammi SmartArt vengono disegnate.
    - **Lectern (presentazioni)**: Le forme con bordi sfumati sfumano verso l'esterno.
    - **Lectern (presentazioni)**: Gli aloni hanno la stessa ampiezza di PowerPoint; prima si estendevano circa tre volte tanto.
    - **Ledger (fogli di calcolo)**: Le cartelle di lavoro che non indicano quale programma le abbia calcolate vengono ricalcolate all'apertura invece di mostrare segnaposto come 0,00; i risultati provenienti da cartelle di lavoro collegate vengono conservati.
    - **Ledger (fogli di calcolo)**: Il salvataggio conserva finestre divise, la prima cella dei riquadri bloccati e la selezione di ciascun riquadro.
    - **Quire, Ledger e Lectern**: I grafici a linee 3D le cui serie non hanno contorno mostrano le linee invece di una griglia vuota.
    - **Quire, Ledger e Lectern**: I titoli dell'asse verticale con lettere impilate vengono disegnati in quel modo e i grafici 3D mostrano il titolo dell'asse di profondità.
    - **Ledger (fogli di calcolo)**: La formattazione condizionale disegna e conserva i propri bordi e intestazioni e piè di pagina hanno i colori del file in vista Layout di pagina e in stampa.
    - **Quire (elaboratore di testi)**: I documenti con forme raggruppate di versioni precedenti di Word vengono salvati con una sola copia del gruppo; prima ogni salvataggio ne aggiungeva altre con dimensioni errate.
    - **Quire (elaboratore di testi)**: I connettori ad angolo delle versioni precedenti di Word compaiono come linee con punte di freccia invece di riquadri bianchi e le forme assumono riempimento, contorno e struttura del proprio tipo.
    - **Quire (elaboratore di testi)**: I contorni del testo possono essere sfumati, doppi e tratteggiati e lasciano nitide le lettere.
    - **Quire (elaboratore di testi)**: Gli aloni restano vicini alle lettere, vengono disegnate le ombre inclinate del testo e i riflessi sfumano come in Word. Anche gli aloni del testo in Ledger sono più compatti.
    - **Quire (elaboratore di testi)**: I bordi doppi, tripli, spesso-sottile e sottile-spesso di tabelle, paragrafi e pagine vengono disegnati come linee separate.
    - **Lectern (presentazioni)**: Il WordArt mantiene l'aspetto 3D al salvataggio e viene disegnato ruotato, estruso, contornato e smussato. Le trasformazioni "Curva" seguono le curve di PowerPoint, anche in Quire.
    - **Lectern (presentazioni)**: Il testo privo di dimensione propria assume la dimensione predefinita di PowerPoint e viene salvato senza dimensione esplicita, evitando di rimpicciolirsi. Il testo verticale con colonne centrate si posiziona al centro della propria forma.
    - **Lectern (presentazioni)**: Gli Elenco riquadri verticale SmartArt mostrano barre sulle cornici e un Elenco blocchi di base mostra le sottovoci come elenchi puntati. Le caselle inferiori di un organigramma pendono in colonna.
    - **Quire, Ledger e Lectern**: Le forme uguale e diverso seguono le proprie regolazioni e le nuvole usano il contorno di PowerPoint.
    - **Lectern (presentazioni)**: Le tabelle mostrano l'ombra esterna. Le forme con smusso hanno bordi illuminati e il testo in una nuvola va a capo al suo interno.
    - **CI e documentazione**: Limitati i tentativi di `zypper`, saltato `publish-release` per i job annullati nella CI di rilascio e aggiunta/aggiornata la guida utente MCP.

<a id="release-v1-6-0"></a>

??? note "v1.6.0 · 2026-12-26 · 3 novità · 8 modifiche · 30 correzioni"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.6.0)

    **Aggiunto**

    - **Quire (elaboratore di testi)**: Le formule mostrano accenti, barre, parentesi graffe, limiti e matrici di equazioni, che in precedenza rimanevano invisibili.
    - **Lectern (presentazioni)**: I riflessi e gli aloni di forme, immagini e testo vengono ora visualizzati; in precedenza venivano solo conservati nel file.
    - **Quire (elaboratore di testi)**: Gli oggetti WordArt dei documenti Word più datati vengono disegnati nella loro forma originale, come arco, onda o triangolo, anziché come testo semplice.

    **Modificato**

    - **Quire (elaboratore di testi)**: I documenti lunghi con molte sezioni si aprono molto più rapidamente; un libro di 338 pagine si apre in 4 secondi invece di 30.
    - **Quire (elaboratore di testi)**: I fumetti dei commenti compaiono su una striscia chiara accanto alla pagina. I commenti lunghi vengono abbreviati affinché ci stiano tutti, con "..." dove il testo è omesso.
    - **Quire, Ledger e Lectern**: I grafici a barre e a colonne piatti mantengono spaziatura tra barre e sovrapposizione indicate nel file.
    - **Ledger (fogli di calcolo)**: Le cartelle di lavoro di grandi dimensioni piene di formule rispondono immediatamente. La prima modifica dopo l'apertura, annulla, ripeti, incolla e riempimento ricalcolano solo ciò che dipende dalle celle modificate. In una cartella con 118.000 formule una modifica richiede meno di 0,1 secondi rispetto ai minuti precedenti. I risultati memorizzati nel file restano visibili finché non cambia qualcosa da cui dipendono, salvo che il file richieda un ricalcolo completo.
    - **Ledger (fogli di calcolo)**: I comandi non consentiti da un foglio protetto vengono disattivati (in grigio) in base ai permessi con cui il foglio è stato protetto.
    - **Quire, Ledger e Lectern**: Titoli e legende dei grafici senza un colore proprio sono neri e i grafici a barre 3D in prospettiva riempiono la propria area del grafico come in Excel.
    - **Quire, Ledger e Lectern**: I gruppi della barra multifunzione (Ribbon) si restringono prima di ripiegarsi. In Ledger i pulsanti Inserisci, Somma automatica, Riempimento e Cancella nella scheda Home mostrano il proprio nome.
    - **Lectern (presentazioni)**: Le presentazioni con grandi font incorporati si aprono molto più velocemente; i font vengono estratti una volta mostrate le diapositive sullo schermo.

    **Corretto**

    - **Aggiornamenti**: La finestra di aggiornamento non causa più arresti anomali occasionali quando un aggiornamento fallisce o viene annullato, né quando si preme Esc durante il download; Esc annulla il download. La chiusura della finestra durante un download non la blocca più per cinque secondi.
    - **Ledger (fogli di calcolo)**: Le formule che usano un nome definito, una colonna di tabella o un nome foglio con maiuscole o minuscole diverse si aggiornano a ogni modifica, non solo alla prima.
    - **Ledger (fogli di calcolo)**: Digitare in una cella protetta mostra l'avviso una sola volta anziché a ogni tasto premuto; nel Ribbon l'avviso rimanda a Revisione > Rimuovi protezione foglio.
    - **Ledger (fogli di calcolo)**: Il righello verticale della vista Layout di pagina non risulta più vuoto quando la cella selezionata si trova su una pagina fuori vista.
    - **Ledger (fogli di calcolo)**: Il testo in un font cinese non installato viene visualizzato con un carattere serif, come in Excel.
    - **Quire (elaboratore di testi)**: Tab e Maiusc+Tab tornano a spostarsi tra le celle delle tabelle anziché uscire dal documento, anche nelle tabelle annidate.
    - **Quire e Lectern**: Il testo SmartArt su forme disposte di lato risulta orizzontale e rimane al loro interno.
    - **Quire (elaboratore di testi)**: Viene mostrata la spaziatura tra caratteri cinesi e testo latino o cifre, i punti guida si allineano, i bordi sottili dei caratteri sono grigi e le etichette di Imposta pagina non mostrano più "&".
    - **Quire, Ledger e Lectern**: Nuvole, callout nuvola, smussi, soli, simboli multidocumento e callout a doppia freccia hanno riempimento pieno anziché mostrare fori bianchi.
    - **Lectern (presentazioni)**: Le virgolette curve nel testo verticale cinese risultano ruotate di lato e occupano mezzo carattere, così le colonne si interrompono negli stessi punti di PowerPoint.
    - **Lectern (presentazioni)**: Una nuova diapositiva mostra i suggerimenti del proprio layout nello stile del layout stesso, risultando leggibile anche su temi scuri, e la digitazione inizia in quello stile. Un oggetto che sfiora soltanto il suggerimento di un segnaposto vuoto non lo nasconde più.
    - **Lectern (presentazioni)**: La barra di stato mostra il nome del tema invece di "Master slideMaster1".
    - **Lectern (presentazioni)**: Le presentazioni con video o audio si riaprono correttamente in PowerPoint dopo il salvataggio. Il ritaglio dell'anteprima e le azioni di riproduzione e pausa vengono mantenuti.
    - **Lectern (presentazioni)**: Le immagini in un segnaposto ereditano posizione, dimensione e forma dal layout e rimangono nel segnaposto al salvataggio.
    - **Lectern (presentazioni)**: Il salvataggio conserva bordi diagonali, dettagli delle linee e colori del tema delle celle di tabella. La modifica di un singolo bordo o dello sfondo lascia invariato il resto.
    - **Lectern (presentazioni)**: Gli elenchi numerati proseguono dopo un paragrafo rientrato privo di numero. Il salvataggio non scrive più il font del tema nel testo che segue il tema e mantiene i font dei punti elenco.
    - **Lectern (presentazioni)**: Un punto elenco rimane sulla riga del relativo testo quando la prima parola è più larga della riga e i campi data con formato personalizzato mostrano il testo del file.
    - **Quire, Ledger e Lectern**: I grafici a colonne 3D con asse di profondità sono disegnati in prospettiva come in PowerPoint: colonne più sottili che lasciano visibili le serie posteriori, nomi delle serie lungo l'asse di profondità e meno tacche sull'asse dei valori.
    - **Quire (elaboratore di testi)**: I bordi pagina con ombra la mostrano correttamente e la mantengono al salvataggio del documento.
    - **Quire (elaboratore di testi)**: I capilette hanno la larghezza delle relative lettere e si posizionano accanto al testo o nel margine invece di sovrapporsi al testo.
    - **Quire (elaboratore di testi)**: Le guide fonetiche salvate da Word come campo vengono mostrate insieme al relativo testo, che prima mancava. Viene inoltre rispettato lo scostamento della guida sopra il testo.
    - **Quire (elaboratore di testi)**: Le filigrane testuali di Word riempiono la forma su una sola riga; in precedenza di una filigrana cinese appariva solo il primo carattere.
    - **Ledger (fogli di calcolo)**: Le cartelle di lavoro con formule in forma di matrice si riaprono correttamente in Excel dopo una modifica; Ledger non scambia più i risultati di tali formule per altri dati mostrando `#ESPANSIONE!` (`#SPILL!`).
    - **Ledger (fogli di calcolo)**: Gli SmartArt su un foglio vengono mostrati al posto di un grafico di esempio e restano SmartArt quando vengono spostati.
    - **Ledger (fogli di calcolo)**: I riempimenti di cella sfumati e tratteggiati e i bordi diagonali vengono visualizzati e mantenuti alla modifica della cella. Excel conserva la formattazione del testo formattato salvato da Ledger e i codici colore non compaiono più nelle intestazioni di pagina.
    - **Quire, Ledger e Lectern**: I grafici a torta 3D sono disegnati in 3D con le fette staccate e mostrano le etichette digitate o spostate manualmente. Le fette strette hanno le etichette accanto alla torta.
    - **Ledger (fogli di calcolo)**: Le barre dei dati con estremi automatici partono da zero, così anche il valore minimo mostra una barra. Le cartelle di lavoro con formattazione condizionale modificata tornano a essere salvabili correttamente.
    - **Ledger (fogli di calcolo)**: I commenti mantenuti aperti compaiono dove li ha posizionati Excel anziché coprire le celle adiacenti.
    - **Quire, Ledger e Lectern**: I grafici a dispersione e a bolle mostrano linee della griglia verticali.
    - **Aggiornamento e pacchettizzazione**
      - Assegnato un unico proprietario al thread della finestra di aggiornamento.
      - Resi leggibili da tutti gli utenti i font inclusi e i file del pacchetto per la validazione del Mac App Store (`ITMS-90255`) e inclusi gli artefatti nascosti proteggendo al contempo gli upload opzionali nella CI di rilascio.

<a id="release-v1-5-0"></a>

??? note "v1.5.0 · 2026-12-25 · 8 novità · 19 correzioni"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.5.0)

    **Aggiunto**

    - **Ledger (fogli di calcolo)**: Le cartelle di lavoro Excel 97–2003 (`.xls`) si aprono con una porzione molto più ampia dei propri contenuti
      - Formule, tutti i nomi definiti e protezione dei fogli. I risultati salvati restano visibili finché non cambia qualcosa da cui dipendono. Le formule che fanno riferimento ad altre cartelle di lavoro, i collegamenti DDE e le tabelle di dati vengono conservati come valori.
      - Formattazione condizionale, convalida dati e Filtro automatico.
      - Immagini, forme base, caselle di testo, gruppi, grafici e fogli grafico. Le tabelle pivot restano come valori e le forme a mano libera vengono omesse.
    - **Verifica del corpus**: `scripts/run_corpus_audit.py --compare-libreoffice` segnala ciò che LibreOffice conserva di ciascun file e ATBOffice scarta.
    - **Quire (elaboratore di testi)**: Parità con Word, round 7
      - Riferimenti: Inserisci citazione, Gestisci fonti e Bibliografia nello stile APA. Le fonti vengono salvate nello stesso percorso utilizzato da Word. I documenti con un altro stile di citazione conservano il testo delle citazioni.
      - Riferimenti: Segna voce (Alt+Maiusc+X) con sottovoci, riferimenti incrociati e Segna tutto, oltre ad Aggiorna indice. Inserisci > Indice analitico ora popola voci e numeri di pagina.
      - Lettere: una casella Record per passare a un destinatario, Aggiorna etichette e Controlla errori.
      - File > Personalizza barra degli strumenti: scegli i comandi della barra di accesso rapido e il loro ordine.
    - **Lectern (presentazioni)**: I font incorporati in una presentazione vengono usati mentre il file è aperto, compresi quelli compressi da PowerPoint. Viene preferito un font installato con lo stesso nome.
    - **Ledger (fogli di calcolo)**: Parità con Excel, round 6
      - Inserisci > Sparkline: grafici a linee, a colonne e positivo/negativo dentro le celle. Gli sparkline dei file aperti vengono ora mostrati e stampati e si spostano con le celle.
      - Revisione: Da tradizionale a semplificato, Da semplificato a tradizionale e Conversione cinese per le celle selezionate o l'intero foglio. Le formule rimangono invariate.
      - Formato effetti testo (contorno, ombra, alone e riflesso) per il testo delle forme e i titoli dei grafici.
      - File > Personalizza barra degli strumenti: scegli i comandi della barra di accesso rapido e il loro ordine.
    - **Quire (elaboratore di testi)**: Parità con Word, round 6
      - File > Proteggi documento: Contrassegna come finale, Crittografa con password e Limita modifica alla sola lettura. Un documento protetto rifiuta modifiche da utenti e agenti finché la protezione non viene rimossa. Una limitazione con password viene conservata nel file ma non blocca il documento.
      - Inserisci: Copertina con tre design, Parti rapide (proprietà del documento e testo salvato) e Riga della firma per firmare a mano.
      - Revisione: Traduci apre la selezione o l'intero documento sul sito di Google Translate, previa conferma, e inserisce nel testo la traduzione incollata.
      - Lettere: Evidenzia campi unione, Regole (If...Then...Else, Next Record, Ask), Trova corrispondenza campi e Trova destinatario.
    - **Quire (elaboratore di testi)**: Tabelle e disposizione del testo come in Word 2010
      - Modifica punti di disposizione: trascina, aggiungi ed elimina i punti attorno a cui scorre il testo. La disposizione "Attraverso" lascia entrare il testo nelle aree aperte di un'immagine.
      - Proprietà tabella: Disposizione testo e finestra Posizionamento per tabelle circondate da testo.
      - Formato oggetto: Sposta oggetto con il testo, Blocca ancoraggio, Consenti sovrapposizione e Layout in cella di tabella. Opzioni layout include Sposta con il testo, Mantieni posizione sulla pagina e Altre opzioni.
      - Home: Guida fonetica, Racchiudi caratteri e Layout asiatico con Combina caratteri, Due righe in una e Adatta testo. I file che li contengono li visualizzano ora correttamente.
      - Revisione: Da tradizionale a semplificato, Da semplificato a tradizionale e Conversione cinese per la selezione o l'intero documento.
      - Revisione: Confronta mostra le differenze tra due file come revisioni in un nuovo documento. Vengono confrontati testo e celle di tabella; non vengono confrontati formattazione, intestazioni, piè di pagina e note.
      - Strumenti disegno: Riempimento testo, Contorno testo e Formato effetti testo (ombra, alone e riflesso) per il testo nelle forme.
    - **Ledger (fogli di calcolo)**: Riempimento testo, Contorno testo ed Effetti testo per forme e caselle di testo. Condividi cartella di lavoro spiega che una cartella ammette un solo editor alla volta e propone invece Revisioni.

    **Corretto**

    - **Quire (elaboratore di testi)**: I file Word conservano più informazioni al salvataggio
      - Riferimenti di pagina e sommari mantengono i numeri di pagina del file finché non si aggiornano i campi. Prima un segnalibro mancante li trasformava in un testo di errore. I numeri di pagina `\* roman` sono in minuscolo.
      - Tabelle con direzione da destra a sinistra, testo verticale nelle celle, segni di enfasi, contorno, ombra, rilievo e formattazioni di carattere simili, oltre alle impostazioni che disattivano la formattazione di uno stile.
      - Le immagini all'interno di caselle di testo rimangono in linea con il testo e conservano la propria dimensione.
      - La formattazione di paragrafo sottoposta a revisione può essere accettata o rifiutata, gli intervalli modificabili in un documento protetto vengono mantenuti e una tabella dentro un paragrafo non va più persa.
    - **Ledger (fogli di calcolo)**: La formattazione condizionale su intere colonne non rallenta più il foglio e i file `.xls` di grandi dimensioni si aprono circa tre volte più velocemente. Le date dei file `.xls` sono numeri con il proprio formato. Un'area di stampa composta da più intervalli e l'opzione "ignora vuote" disattivata nella convalida dati vengono conservati al salvataggio.
    - **Ledger (fogli di calcolo)**: Lo spazio tra due intervalli restituisce le celle condivise, come in Excel (`B:B 3:3`); prima intere colonne e righe bloccavano Ledger. Le funzioni obbligazionarie prive di data di regolamento non calcolano più all'infinito e una formula che restituisce una stringa vuota non mostra più il vecchio risultato salvato nel file.
    - I file con estensione errata vengono aperti in base al loro contenuto, ad esempio una cartella `.xlsx` salvata come `.xls`, e Salva con nome propone il nome corretto. I file OpenDocument mostrano un messaggio che ne identifica il tipo. Le cartelle di lavoro contenenti un oggetto Word non vengono più rifiutate come documenti Word.
    - La verifica settimanale del corpus torna a controllare correttamente i file; in precedenza non ne aveva trovato nessuno e risultava superata.
    - **Ledger (fogli di calcolo)**: Parità con Excel, round 7
      - Dopo essersi spostati su un altro foglio e aver salvato, resta selezionata solo la scheda di quel foglio. Prima Excel poteva aprire il file con entrambi i fogli raggruppati modificandoli insieme.
      - Sui display al 200%, le righe in 宋体, 新細明體, 微软雅黑 e Times New Roman e le intestazioni di riga hanno la dimensione prevista da Excel. Le altezze indicate nel file vengono salvate invariate.
      - Una cella con testo a capo che entra su una sola riga non genera più una riga alta due righe.
      - La vista Layout di pagina dispone di un righello verticale ed entrambi i righelli seguono la pagina della cella attiva evidenziando le celle selezionate. Le pagine senza dati mostrano "Fai clic per aggiungere dati".
      - Un'impostazione di pagina senza formato carta usa il formato Letter come in Excel, non più A4.
      - I livelli di una tabella pivot compatta si spostano a destra insieme ai propri pulsanti `[-]`.
      - I grafici a barre orizzontali 3D in prospettiva usano la spaziatura tra barre del file e presentano facce laterali chiare.
    - **Quire (elaboratore di testi)**: Lo spazio prima di un paragrafo in cima a una pagina viene mantenuto negli stessi casi di Word: all'inizio del documento, dopo un'interruzione di sezione alla pagina successiva e, nei documenti Word 2010 o precedenti, con "Anteponi interruzione". Dopo gli ultimi due casi viene sottratto lo spazio dopo il paragrafo precedente.
    - **Quire (elaboratore di testi)**: Parità con Word, round 7
      - Il salvataggio conserva numerazione delle pagine, tipo di interruzione di sezione, protezione moduli, direzione del testo, allineamento verticale e codice carta della sezione.
      - Il salvataggio conserva font e colori del tema, "non controllare ortografia", grassetto e corsivo per scritture complesse, indicatori da destra a sinistra e un allineamento a sinistra che prevale sullo stile. Non scrive più una lingua in ogni porzione di testo né margini cella in ogni tabella.
      - Le linee sopra le note a piè di pagina e di chiusura mantengono la propria formattazione.
      - Le righe mandate a capo degli elenchi si allineano con la prima parola quando il file annulla un rientro di prima riga in caratteri.
      - I fumetti delle modifiche di formattazione hanno il colore delle altre modifiche dell'autore e i segni a margine non toccano un'intestazione con bordo.
      - Unisci in un nuovo documento e Unisci alla stampante producevano un documento vuoto. Le lettere unite conservano ora tabelle, immagini e note.
      - Un formato numero pagina scelto in Inserisci > Numeri di pagina viene ora utilizzato e salvato.
      - Gli stili aggiunti da Quire a un file aperto, come quelli dell'indice delle figure, vengono salvati con il file.
    - **Lectern (presentazioni)**: Parità con PowerPoint, round 7
      - I file incorporati e collegati (oggetti OLE) restano nella presentazione quando la diapositiva viene modificata e mostrano la propria immagine di anteprima.
      - Riflessi, ombre interne, bordi sfumati, sfocature e aloni del testo vengono mantenuti alla modifica di una diapositiva. Non sono ancora disegnati.
      - I connettori diritti e personalizzati rimangono connettori alla modifica della diapositiva e conservano l'effetto del tema.
      - Le immagini EMF con bordo formato da linee e curve non vengono più coperte dal bordo stesso e la parte superiore delle lettere alte non viene più tagliata.
    - **Ledger (fogli di calcolo)**: Parità con Excel, round 6
      - Il salvataggio mantiene un elemento vuoto di protezione della cartella di lavoro, lo zoom di ogni vista, i fogli con direzione da destra a sinistra e il colore della griglia. Un foglio appena protetto dichiara solo ciò che differisce dai valori predefiniti e un foglio protetto che non menziona gli oggetti consente di modificarli, come in Excel.
      - Su schermi al 200%, le colonne delle cartelle in DengXian e le righe automatiche in Microsoft YaHei e Trebuchet MS hanno le dimensioni di Excel.
      - Le icone rotonde dei set di icone sono sfumate, le etichette dei grafici a barre 3D rispettano la distanza di Excel e un grafico modificato conserva colore e ombra del titolo.
    - **Quire (elaboratore di testi)**: Parità con Word, round 6
      - Il salvataggio mantiene larghezze automatiche delle tabelle, Non adattare testo e Nascondi segno di fine cella delle celle, oltre allo sfondo cella che rimuove solo lo sfondo dello stile.
      - Il salvataggio mantiene i font esatti di ogni sequenza di testo senza aggiungere SimSun e Times New Roman dove non erano specificati. Vengono preservati anche il testo nascosto per il Web e i segnalibri tra paragrafi, righe e celle.
      - Le note a piè di pagina e di chiusura mantengono il numero davanti al testo quando il file viene aperto in Word.
      - L'evidenziazione di un commento copre esattamente il testo commentato senza interruzioni tra le parole ed esclude i numeri degli elenchi.
      - Nessun frammento di segno a margine compare tra le righe di un'intestazione.
      - I documenti di grandi dimensioni si aprono e si salvano in circa metà tempo.
      - Una stampa unione con destinatari esclusi non usa più i dati dei destinatari sbagliati e un campo IF conserva il campo unione confrontato.
    - **Lectern (presentazioni)**: Parità con PowerPoint, round 6
      - I controlli ActiveX rimangono controlli attivi alla modifica della diapositiva, anche se spostati, ridimensionati o rinominati; prima venivano salvati come immagini.
      - Immagini, video e audio non modificati non vengono più riscritti una seconda volta a ogni salvataggio.
      - I riempimenti sfumati vengono specchiati insieme alle forme capovolte.
      - I caratteri del testo verticale distribuito non vengono più tagliati e una riga che inizia con testo piccolo ha l'altezza del testo più grande.
      - Tw Cen MT viene visualizzato con Arial dove non è installato, anche su Windows.
    - **Quire (elaboratore di testi)**: Cursore sotto le tabelle, tabelle mobili e disposizione nelle celle
      - Una tabella inserita prima di un'interruzione di pagina o alla fine di una sezione ha un paragrafo sotto di sé nella stessa pagina. Fai doppio clic sotto una tabella che chiude la pagina per crearne uno lì.
      - I clic accanto e sotto una tabella con testo attorno vanno al testo, non dentro la tabella.
      - I tasti Su e Giù attraversano riga per riga le tabelle in intestazioni, piè di pagina, note a piè di pagina e caselle di testo e le tabelle estese su tre o più pagine. Le tabelle nelle note a piè di pagina sono ora visibili.
      - Il testo in una cella si dispone attorno a un'immagine interna posizionata rispetto al margine e un'immagine in una cella rimane nella sua posizione quando riceve una disposizione testo.
      - Il testo sopra una tabella mobile, o sopra una tabella con un'immagine più alta, si dispone attorno ad essa.
      - Gli oggetti che non devono sovrapporsi vengono tenuti separati anche davanti e dietro il testo, pure quando solo uno dei due vieta la sovrapposizione, considerando l'ingombro dopo la rotazione.
    - **Quire (elaboratore di testi)**: Tabelle e disposizione del testo come in Word 2010
      - Una tabella ha sempre un paragrafo successivo così da permettere di continuare a scrivere sotto. Una tabella inserita nel mezzo del testo lo divide e una inserita in una cella vi viene annidata.
      - Su e Giù scorrono riga per riga le celle alte e centrate fino a uscire dalla tabella, senza fermarsi più all'inizio di una riga mandata a capo.
      - Invio all'inizio di una tabella posta in apertura del documento crea spazio sopra di essa e Ctrl+Maiusc+Invio divide la tabella.
      - I clic nelle tabelle annidate e a destra di un'immagine con testo su entrambi i lati atterrano nel punto corretto.
      - Anche il testo sopra l'ancora di un'immagine le scorre attorno e un paragrafo che passa alla pagina successiva si dispone attorno alla propria immagine anche lì.
      - Il testo nelle celle di tabella scorre attorno alle immagini nella cella. Le immagini che non possono sovrapporsi restano separate e vengono rispettate le posizioni relative a un carattere, una riga o al margine interno.
      - Le colonne di una tabella automatica senza larghezze dichiarate si adattano al proprio contenuto.
    - **Quire (elaboratore di testi)**: Parità con Word, round 5
      - Il salvataggio conserva la griglia del documento, evitando che interlinea e righe di tabella si restringano all'apertura in Word.
      - La spaziatura di paragrafo impostata a 0 rimane 0 anziché tornare al valore dello stile.
      - Le righe di tabella che iniziano più all'interno o terminano prima mantengono il proprio scostamento e le larghezze automatiche delle celle vengono conservate.
      - I bordi dei caratteri vengono disegnati come un unico riquadro completo, anche attorno a testo privo di altra formattazione.
      - Le celle di tabella e il testo con sfondo non mostrano più sottili righe chiare.
      - Gli effetti di testo di Word 2010 sopravvivono al salvataggio.
      - Una guida fonetica più larga del proprio testo non si sovrappone più al testo adiacente.
      - Rifiutare un paragrafo inserito non applica più la sua formattazione a quello successivo.
    - **Ledger (fogli di calcolo)**: Parità con Excel, round 5
      - Excel 2010 torna ad aprire le cartelle di lavoro prive di tema dopo il salvataggio in Ledger e le nuove cartelle dispongono di un tema valido.
      - Le colonne non ridimensionate mantengono la larghezza esatta del file e le colonne nascoste conservano la larghezza di visualizzazione quando tornano visibili.
      - Le altezze delle righe su schermi ad alta risoluzione e l'altezza delle intestazioni di colonna corrispondono a Excel, eliminando lo scorrimento verticale.
      - La griglia e l'ombreggiatura sulle celle selezionate usano i colori di Excel. La griglia stampata resta invariata.
      - Tabelle pivot: i filtri rapporto hanno sfondo e pulsante propri, le colonne dei totali complessivi non sono in grassetto negli stili chiari 15–21 e il testo delle intestazioni non viene più tagliato accanto a una cella vuota.
      - I permessi salvati per un foglio non protetto vengono conservati alla modifica del foglio.
    - **Lectern (presentazioni)**: Parità con PowerPoint, round 5
      - Grafici e SmartArt non modificati conservano inalterati i propri componenti quando viene modificato un altro oggetto sulla diapositiva. Anche le copie sulla stessa o su un'altra diapositiva mantengono tutto il contenuto.
      - I grafici a dispersione e a bolle modificati mantengono un colore per serie, un asse X numerico e limiti dell'asse fissi.
      - Le immagini visualizzate molto più piccole del loro formato reale, come le anteprime dei controlli ActiveX, non perdono più i tratti sottili.
      - Un segnaposto vuoto con il suggerimento del layout presenta una sottile cornice continua e il testo in Tw Cen MT viene mostrato in Arial se il font manca, come in PowerPoint.
    - **Font CJK inclusi**: Inclusi font CJK open source SIL OFL tramite un manifest di download verificato.
    - **Build, pacchettizzazione e documentazione**
      - Aggiunti pacchettizzazione Linux multi-distribuzione, smoke test e pubblicazione nei repository al flusso di rilascio; aggiornati l'email del manutentore Linux/AUR e l'email di contatto e aggiunta la guida multipiattaforma per download e installazione.
      - Aggiunte a `AGENTS.md` regole per basso rischio, condivisione tra editor e layout; limitati i permessi del token nel workflow di verifica del corpus.

<a id="release-v1-4-0"></a>

??? note "v1.4.0 · 2026-12-24 · 3 novità · 10 correzioni"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.4.0)

    **Aggiunto**

    - **Quire, Ledger e Lectern**: Le funzionalità condivise tra gli editor hanno ora lo stesso aspetto e comportamento in ciascuno di essi
      - Inserisci tabella: Lectern usa la finestra di Quire, con Adatta automaticamente e dimensione memorizzata, e apre la prima cella per la digitazione.
      - Strumenti tabella: stesse opzioni stile, Elimina, Adatta automaticamente, Dividi celle e nove allineamenti di cella in Quire e Lectern.
      - Zoom: un'unica finestra con valori predefiniti, percentuale digitabile e opzioni di adattamento adatte all'editor.
      - Forme: un'unica galleria con le stesse forme, connettori e frecce.
      - Strumenti disegno e Strumenti immagine: stessi menu per riempimento, contorno, tratteggi, effetti, stili rapidi, correzioni, rotazione, ordine e Comprimi immagini.
      - Riquadro selezione: un unico riquadro con caselle di controllo, Mostra tutto, Nascondi tutto, Rinomina e spostamento simultaneo di più oggetti. Ledger può ora nascondere oggetti e conserva visibilità, nomi e ordine nel file.
      - Barra degli strumenti Disegno: stesse scelte di linea, tratteggio, freccia e ombra del Ribbon, con la scelta attiva spuntata. Le frecce compaiono anche nel menu Contorno forma e la barra di Ledger ha un pulsante per il colore linea.
      - Collegamento ipertestuale: Quire può modificare e rimuovere un collegamento; Lectern può collegare a una diapositiva.
      - Lectern: finestra Carattere e menu interlinea di Quire, Incolla speciale, Elimina tutti i commenti e Rifiuta tutto.
      - Quire: Elimina, Precedente e Successivo per i commenti.
    - **Ledger (fogli di calcolo)**: Parità con Excel, round 4
      - Strumenti grafico: Linee proiezione, Linee massimo-minimo, Barre positivo/negativo e modelli di grafico (`.crtx`) da salvare e applicare.
      - Revisione: Consenti agli utenti di modificare intervalli, con password, e Revisioni per la cartella di lavoro aperta.
      - Dati: Connessioni e Modifica collegamenti (cambia origine, interrompi collegamento).
      - Strumenti disegno: Modifica forma. Layout di pagina: Effetti tema.
    - **Quire (documenti)**: Parità con Word, round 4
      - Riferimenti: Aggiungi testo, Nota a piè di pagina successiva, Mostra note, Inserisci indice delle figure e Aggiorna tabella.
      - Strumenti immagine: Correzioni, Effetti artistici, Rimuovi sfondo e Layout immagine.
      - Strumenti disegno: Crea collegamento consente al testo di proseguire da una casella di testo all'altra.
      - Un menu Allinea in Layout di pagina, Strumenti immagine e Strumenti disegno, con Distribuisci.

    **Corretto**

    - **Lectern (presentazioni)**: Tab sposta nella cella successiva della tabella anziché inserire un carattere di tabulazione; i bordi della tabella rimangono sulla tabella sullo schermo; visitare una cella non lascia nulla da annullare.
    - **Quire (documenti)**: Le descrizioni comando (ScreenTip) dei collegamenti ipertestuali vengono lette e salvate; i collegamenti appena aggiunti usano il colore dei collegamenti.
    - **Quire (documenti)**: Tratteggi e punte di freccia delle linee dei documenti Word più datati (VML) vengono mostrati e le punte di freccia modificate vengono salvate.
    - **Quire, Ledger e Lectern**: Ogni nuova forma riceve un nome proprio, ad esempio "Rectangle 2".
    - **Ledger (fogli di calcolo)**: Le forme appena disegnate mostrano ombra, alone e tratteggi del contorno prima di riaprire la cartella di lavoro.
    - **Ledger (fogli di calcolo)**: Parità con Excel, round 4
      - I commenti mantengono posizione, dimensione e testo formattato al salvataggio della cartella di lavoro; i nuovi commenti compaiono accanto alla cella.
      - Gli stili di tabella pivot Chiaro 15–28 appaiono come in Excel 2010 e il testo dell'intestazione non tocca il pulsante del filtro.
      - La vista Layout di pagina mostra fogli separati e attenua le pagine senza contenuto da stampare.
      - Sui display scalati, le colonne hanno la stessa larghezza di Excel, così grafici e forme coprono le stesse celle.
      - Le modifiche a un grafico già presente nel file, come tipo, legenda o colori, vengono salvate.
      - I commenti vengono salvati correttamente nei file creati da altri programmi e nei fogli con un'immagine in intestazione o piè di pagina.
      - I pulsanti dei filtri dei dati usano il formato numerico del campo; formati come `.0` conservano le cifre prima del punto.
    - **Quire (documenti)**: Parità con Word, round 4
      - I commenti che terminano tra righe di tabella, celle o paragrafi conservano il proprio intervallo al salvataggio.
      - I documenti con caselle di testo collegate tornano ad aprirsi correttamente e il testo riempie ogni casella.
      - Il testo spostato con Revisioni attivo viene salvato come spostamento, non come eliminazione e inserimento.
      - Il testo che non entra in una casella di testo viene ritagliato ai suoi margini interni; i segni di ritaglio restano dietro le intestazioni.
      - I font non installati ricorrono a un carattere serif quando il documento lo richiede.
      - Le didascalie contengono un campo numerico, così Word può creare e aggiornare gli indici delle figure.
    - **Lectern (presentazioni)**: Parità con PowerPoint, round 4
      - Archi, cerchi e pulsanti WordArt seguono l'angolo impostato nel file e conservano la dimensione del testo.
      - Le tabulazioni di paragrafo vengono lette, disposte e salvate; il testo dopo un punto elenco si allinea con le righe mandate a capo a ogni livello di struttura.
      - I diagrammi salvati senza disegno dimensionano il testo secondo la definizione del layout.
      - Titoli, assi e legende dei grafici usano la dimensione testo dell'intero grafico oppure i valori 18 pt e 10 pt di Office.
      - Le forme estruse viste obliquamente sono illuminate come in PowerPoint 2010.
    - **Quire e Ledger**: I grafici usano le stesse dimensioni testo; i grafici di Quire misurano il testo in punti.
    - **Correzioni di parità e salvataggio tra suite R1–R3**
      - **Quire (documenti)**: Round 1–3 di parità con Word relativi a layout, impaginazione e correzioni di salvataggio DOCX.
      - **Ledger (fogli di calcolo)**: Round 1–3 di parità con Excel relativi a rendering, calcolo e correzioni di salvataggio XLSX.
      - **Lectern (presentazioni)**: Round 1–3 di parità con PowerPoint relativi a layout/segnaposto personalizzati delle diapositive, rendering e correzioni di salvataggio PPTX.

<a id="release-v1-3-0"></a>

??? note "v1.3.0 · 2026-12-22 · 4 correzioni · 1 manutenzione"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.3.0)

    **Corretto**

    - **Quire (documenti)**: Correzioni di parità di rendering e layout emerse dal confronto con Word.
    - **Ledger (fogli di calcolo)**: Correzioni di parità di rendering e funzionalità emerse dal confronto con Excel e successive rifiniture residue.
    - **Lectern (presentazioni)**: Correzioni di parità di rendering e funzionalità emerse dal confronto con PowerPoint, oltre a sottolineature spesse, doppie e composte durante la modifica del testo.
    - **CI multipiattaforma**: Corretti i test che fallivano su macOS e Windows nella CI di rilascio.

    **Manutenzione**

    - Aggiornato `.gitignore`.

<a id="release-v1-2-0"></a>

??? note "v1.2.0 · 2026-12-20 · 1 novità · 1 prestazioni · 1 correzioni · 1 doc"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.2.0)

    **Aggiunto**

    - **Architettura MVC e interfaccia per agenti MCP**
      - Fondamenta condivise Model/Control, sessione documento, bus comandi e interfaccia agente MCP via stdio/localhost.
      - Migrati i comandi di Ledger, Quire e Lectern al livello Control.

    **Prestazioni**

    - **Ledger (fogli di calcolo)**: Velocizzato il ricalcolo delle formule e corretto un arresto anomalo su lunghi totali progressivi.

    **Corretto**

    - **Test e CI**: Corretti i controlli instabili sui widget e sulle tempistiche in `main`.

    **Documentazione**

    - Aggiunta la documentazione di progettazione dell'architettura MVC.

<a id="release-v1-1-0"></a>

??? note "v1.1.0 · 2026-12-17 · 1 novità · 3 correzioni"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.1.0)

    **Aggiunto**

    - **Parità UI e barre degli strumenti con MS Office 2010**: Risolte le differenze di parità su interfaccia, azioni della barra degli strumenti ed elementi principali rispetto a MS Office 2010.

    **Corretto**

    - **Parità di rendering round 2 con MS Office 2010**: Corretti i problemi di parità di rendering del round 2 in Quire, Ledger e Lectern.
    - **Menu di overflow della barra degli strumenti**: Mostrato il menu a discesa di overflow per i pulsanti nascosti della barra degli strumenti.
    - **Layout della barra di stato**: Mantenuti ancorati a destra il selettore di vista e il controllo zoom nella barra di stato.

<a id="release-v1-0-0"></a>

??? note "v1.0.0 · 2026-12-14 · 3 novità · 1 prestazioni · 5 correzioni · 1 manutenzione"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.0.0)

    Prima versione 1.0.0 di ATBOffice, che completa la Fase 14 di parità sull'intera suite, localizzazione, aggiornamento automatico e ottimizzazione delle prestazioni in Quire, Ledger e Lectern.

    **Aggiunto**

    - **Aggiornamento automatico**: Supporto multipiattaforma per l'aggiornamento automatico tramite `latest.json` su GitHub Releases.
    - **Localizzazione (i18n)**
      - Opzione lingua di sistema come impostazione predefinita.
      - Completati i cataloghi di traduzione spagnolo (`es`) e russo (`ru`), oltre ai pulsanti standard di Qt, etichette delle azioni e stringhe dell'interfaccia ancora non tradotte.
    - **Copia formato e font**: Un doppio clic su Copia formato lo mantiene attivo fino alla pressione di Esc o a un altro clic in Quire, Ledger e Lectern; gli elenchi dei font mostrano i font installati.

    **Prestazioni**

    - **Quire (elaboratore di testi)**: Impaginazione incrementale di coda (tail-splice) e memorizzazione nella cache delle proprietà di paragrafo risolte.

    **Corretto**

    - **Shell e interfaccia**
      - Finestra `Aiuto -> Informazioni su ATBOffice` unificata in tutte le finestre.
      - Un'apertura non riuscita non lascia finestre vuote e un file già aperto viene portato in primo piano; le bozze del salvataggio automatico vengono serializzate fuori dal thread della UI e rinominate al loro posto; ogni scorciatoia ha un unico significato per editor e Ledger riceve i tasti di riempimento/inserimento/ripristino di Excel; ogni eccezione gestita viene registrata o spiegata; i file trascinati si aprono nel rispettivo editor e la finestra Apri elenca tutti i tipi; le finestre di dialogo seguono il tema, un cambio di tema si propaga a tutte le finestre, ogni editor ha il proprio formato di salvataggio predefinito e gli errori di apertura sono tradotti; i controlli di aggiornamento vengono eseguiti uno alla volta, è possibile saltare una versione e l'assenza di rilasci non costituisce un errore.
    - **Quire (documenti)**
      - Layout misto di testo e immagini e interazione con gli oggetti.
      - Fedeltà dei disegni DOCX e appunti avanzati.
      - Comandi di formattazione, stato della barra degli strumenti e navigazione.
    - **Ledger (fogli di calcolo)**
      - Correttezza dei dati, annullamento e fedeltà di salvataggio/riapertura dei file.
      - Modifica, navigazione, fogli e comandi.
    - **Lectern (presentazioni)**
      - Sicurezza dei dati, instradamento delle viste e correttezza dei comandi.
      - Parità nella modifica di diapositive, forme e testo.
    - **Parità di rendering tra suite**
      - Parità di rendering con MS Office 2010 in Quire, Ledger e Lectern.

    **Documentazione e manutenzione**

    - Aggiunti l'audit dei punti di ingresso della UI della Fase 14 e la mappa su GitHub, e ignorata la cache `.claude`.

<a id="release-v0-9-0"></a>

??? note "v0.9.0 · 2026-12-09 · 7 modifiche"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.9.0)

    **Modificato**

    - feat(ui): aggiunto il tema Apple Modern HIG, icone HiDPI e refactoring del layout anti-overflow
    - Fase 0: correzioni di arresti anomali, integrità dei dati e consolidamento del core condiviso
    - Quire Fase 1: parità avanzata per modifica, disposizione testo, tabelle, revisione e layout
    - Quire Fase 1 (parte residua): Formattazione automatica tabella, note di chiusura, incolla HTML, unione blocchi
    - Ledger Fase 2: integrità delle formule, modifica, grafici, oggetti, strumenti dati, protezione e annullamento
    - Fase 3: parità di livello industriale per Lectern (PowerPoint)
    - Fase 4: fedeltà DrawingML/EMF, collegamento delle impostazioni globali e coerenza dell'interfaccia

<a id="release-v0-8-0"></a>

??? note "v0.8.0 · 2026-12-06 · 2 novità · 1 correzioni · 1 doc · 1 manutenzione"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.8.0)

    **Aggiunto**

    - **Tema e impostazioni UI**
      - Unificate le finestre dei temi Luna e Suite in un'unica finestra di impostazioni.
      - Separata la palette colori del tema dallo stile di layout della UI.
    - **Strumenti QA e confronto visivo**
      - Aggiunte suite QA per le azioni di modifica DOCX/XLSX/PPTX e corrette le lacune rilevate su funzionalità e round-trip.
      - Aggiunto il runner di confronto visivo `big_files` e lo script di acquisizione screenshot della UI in inglese con immagini di anteprima.

    **Corretto**

    - **Rendering e parità**
      - Unificate le metriche di disegno senza hinting e il fallback Helvetica su Windows in Quire.
      - Allineata la parità di rendering PPTX/DOCX/XLSX.
      - Rifinito il rendering della UI inglese per gli screenshot e rafforzato l'isolamento dell'acquisizione.

    **Documentazione**

    - Diviso il README nella versione predefinita in inglese e in cinese semplificato, aggiunti `CONTRIBUTING` e `LICENSE-COMMERCIAL` bilingui inglese/cinese e spostata la documentazione bilingue secondaria in `docs/` aggiornando i link relativi.

    **Manutenzione**

    - Sostituiti i documenti legacy rimossi con fixture generate e sincronizzato `expectations.json`, aggiornato il test di visibilità del menu `pageSetup` e ignorate le fixture di documenti non validi.

<a id="release-v0-7-0"></a>

??? note "v0.7.0 · 2026-12-02 · 4 modifiche"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.7.0)

    **Modificato**

    - Unificazione del cursore, del DPI dello schermo e della geometria visiva delle righe in Quire
    - Parità di intestazioni/piè di pagina, ereditarietà degli stili e decorazioni di paragrafo in Quire
    - Fedeltà di rendering delle tabelle e parità di impaginazione multi-sezione in Quire
    - Parità del layout OOXML avanzato e rifinitura visiva in Quire

<a id="release-v0-6-0"></a>

??? note "v0.6.0 · 2026-11-30 · Manutenzione e miglioramenti incrementali"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.6.0)

    Manutenzione e miglioramenti incrementali. [Visualizza il diff completo dei commit su GitHub](https://github.com/aitobox/ATBOffice/compare/v0.5.0...v0.6.0).

<a id="release-v0-5-0"></a>

??? note "v0.5.0 · 2026-11-29 · Manutenzione e miglioramenti incrementali"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.5.0)

    Manutenzione e miglioramenti incrementali. [Visualizza il diff completo dei commit su GitHub](https://github.com/aitobox/ATBOffice/compare/v0.4.0...v0.5.0).

<a id="release-v0-4-0"></a>

??? note "v0.4.0 · 2026-11-29 · Manutenzione e miglioramenti incrementali"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.4.0)

    Manutenzione e miglioramenti incrementali. [Visualizza il diff completo dei commit su GitHub](https://github.com/aitobox/ATBOffice/compare/v0.3.0...v0.4.0).

<a id="release-v0-3-0"></a>

??? note "v0.3.0 · 2026-11-28 · Manutenzione e miglioramenti incrementali"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.3.0)

    Manutenzione e miglioramenti incrementali. [Visualizza il diff completo dei commit su GitHub](https://github.com/aitobox/ATBOffice/compare/v0.2.0...v0.3.0).

<a id="release-v0-2-0"></a>

??? note "v0.2.0 · 2026-11-26 · Prima versione pubblica"

    [Visualizza questa versione su GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.2.0)

    Prima versione pubblica di ATBOffice, che inaugura la suite d'ufficio desktop multipiattaforma in Python 3.12 / PySide6 con **Quire**, **Ledger** e **Lectern**.

    **Punti salienti**

    - **Fondamenta della suite**: Struttura multipiattaforma PySide6 con supporto per Windows, macOS e Linux, ActionRegistry unificato, barra dei menu nativa di macOS, palette Office 2003 Luna e anteprime del Centro di avvio.
    - **OOXML senza perdite e crittografia**: Motore di pacchettizzazione OPC incrementale senza perdite con ordinamento rigoroso dello schema XML (`lxml`), crittografia/decrittografia AES ECMA-376 Agile e Standard (`msoffcrypto-tool`) e salvataggi atomici rinforzati.
    - **Ledger (fogli di calcolo)**: Lexer delle formule, parser AST a precedenza Pratt, ricalcolo topologico DAG con rilevamento dei cicli e calcolo iterativo, libreria principale delle funzioni di foglio, matrici dinamiche, riferimenti strutturati, viewport a griglia virtualizzata, schema, riquadri divisi e supporto al formato legacy `.xls`.
    - **Quire (elaboratore di testi)**: Motore di layout e impaginazione dei documenti, modalità di vista, Revisioni, modifica di oggetti mobili, rendering di intestazioni/piè di pagina e finestre di dialogo di formattazione collegate.
    - **Lectern (presentazioni)**: Editor di diapositive, rafforzamento del ciclo di vita della scena, anteprime dal vivo, intervalli di prova e fedeltà visiva di grafici 3D e SmartArt.
    - **Funzionalità di produttività condivise**: Cronologia annulla/ripeti limitata per documento con elenchi a discesa, Anteprima di stampa unificata (`QPrinter`), inserimento condiviso di Clipart/WordArt e appunti multi-elemento con incolla immagini.

    Per la cronologia completa dei commit e delle PR di questa versione iniziale, consultare la [pagina di rilascio GitHub per v0.2.0](https://github.com/aitobox/ATBOffice/releases/tag/v0.2.0).

---

Cerchi i pacchetti di installazione o la cronologia completa dei commit? Visita [GitHub Releases](https://github.com/aitobox/ATBOffice/releases) oppure consulta [Download e installazione](download.md) per le istruzioni di aggiornamento per ogni piattaforma.
