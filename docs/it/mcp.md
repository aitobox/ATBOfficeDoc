# Usare ATBOffice con gli assistenti IA (MCP)

ATBOffice integra un ponte locale chiamato **MCP** (*Model Context Protocol*). Una volta attivato, le app IA che già utilizzi — come **Claude Desktop**, **Cursor**, **Antigravity** o **Claude Code** — possono leggere, scrivere, formattare ed esportare i tuoi file Word (`.docx`), Excel (`.xlsx`) e PowerPoint (`.pptx`) direttamente sul tuo computer, come un collega pronto ad aiutarti.

- **Disattivato finché non lo accendi** — nulla gira in background finché non fai clic su **Avvia**.
- **Osserva ogni modifica dal vivo e annulla quando vuoi** — le modifiche compaiono direttamente sullo schermo in **Quire**, **Ledger** o **Lectern** e premendo `Ctrl+Z` (`Cmd+Z` su macOS) le annulli come se le avessi digitate tu.
- **Niente di extra da installare** — è già incluso nei download standard per **macOS (DMG)**, **Windows** e **Linux**.

> [!NOTE]
> La versione **Mac App Store** gira all'interno dell'Apple App Sandbox e non può includere MCP locale. Su macOS, scarica il rilascio DMG diretto notarizzato da [Download e installazione](download.md) per usare questa funzione. *(Se esegui ATBOffice da sorgente Python, installa una volta l'extra opzionale con `python -m pip install -e ".[mcp]"`.)*

---

## Due modi quotidiani per usarlo

| Modalità | Ideale per | Cosa vedi |
| :--- | :--- | :--- |
| **1. Modifica insieme dal vivo** *(Consigliata per iniziare)* | Perfezionare un documento, aggiungere una tabella o curare le slide guardando lo schermo | Ogni modifica appare direttamente nella finestra aperta di ATBOffice — premi `Ctrl+Z` / `Cmd+Z` se non ti convince. |
| **2. Elaborazione batch in background** | Convertire un'intera cartella in PDF o riassumere più fogli di calcolo insieme | Lavora silenziosamente in background senza aprire finestre, poi salva i file completati. |

Ti basta configurarlo **una sola volta** in **modalità Smart**: ATBOffice sceglie automaticamente la modalità giusta (modifica le finestre aperte quando ATBOffice è in esecuzione con MCP attivo, oppure elabora i file direttamente quando non lo è).

---

## Configurazione guidata (3 semplici passaggi)

Non devi ricordare comandi o scrivere configurazioni complesse da zero: la **Console MCP** integrata in ATBOffice genera il testo esatto da copiare e incollare.

### Passaggio 1: Attiva il server MCP in ATBOffice

1. Apri ATBOffice e fai clic su **Strumenti → Console Assistente IA (MCP)…** (oppure fai clic sul piccolo indicatore **MCP** nell'angolo in basso a destra di qualsiasi finestra).
2. Fai clic su **Avvia server MCP** in alto a destra.
3. Controlla la riga di stato in alto a sinistra: quando compare il pallino blu e `Listening on http://127.0.0.1:7345/mcp`, il server è pronto.

*(Suggerimento: ci sono due caselle facoltative subito sotto la riga di stato.)*

- **Avvia automaticamente con ATBOffice** — attivala se usi spesso gli assistenti IA e non vuoi fare clic su **Avvia** ogni volta che apri l'app.
- **Limita ai soli documenti attualmente aperti** — attivala per una maggiore tranquillità. La tua app IA potrà toccare solo i documenti già aperti sullo schermo e non potrà aprire, creare o sovrascrivere altri file sul computer.

---

### Passaggio 2: Collega la tua app IA (scegli Metodo 1 o Metodo 2)

Nella maggior parte dei casi conviene usare il **Metodo 1**. Usa il **Metodo 2** solo se la tua app IA richiede espressamente un URL web locale.

#### Metodo 1: Configurazione standard *(Consigliata — funziona con Claude Desktop, Cursor, Antigravity e Claude Code)*

1. Nella **Console Assistente IA (MCP)**, fai clic sulla scheda **Configurazione client**.
2. Nel menu a discesa **Client**, scegli la tua app IA (ad esempio **Claude Desktop**).
3. Lascia selezionata la prima opzione: **Modalità Smart: modifica i documenti aperti sullo schermo, oppure lavora direttamente sui file quando ATBOffice non è avviato**.
4. Fai clic su **Verifica connessione** in basso e conferma che mostri **`Connected. Tools available: 15`**.
5. Fai clic su **Copia** in basso a sinistra.
6. Guarda la riga subito sopra la casella di testo: indica esattamente quale file aprire (vedi la scheda del tuo sistema operativo qui sotto). Apri quel file in qualsiasi editor di testo, incolla il testo copiato e salva.

![Console Assistente IA (MCP) di ATBOffice con configurazione client stdio per Claude Desktop](/guide/assets/images/mcp-console-client-claude.png)
*Segui la console dall'alto in basso: verifica il pallino blu `Listening on...` (1), seleziona **Claude Desktop** e la **modalità Smart** (2), controlla **`Connected. Tools available: 15`** tramite **Verifica connessione** (3), poi fai clic su **Copia** (4). (Disposizione e pulsanti della console sono identici su Windows e Linux: **Copia** inserisce automaticamente il percorso corretto per il tuo computer.)*

Scegli il tuo sistema operativo qui sotto per controllare percorsi di configurazione, JSON di esempio e note specifiche (cambiare una volta aggiorna tutte le schede della pagina):

=== "macOS"

    **Percorsi dei file di configurazione**

    - **Claude Desktop**: `~/Library/Application Support/Claude/claude_desktop_config.json`
    - **Cursor**: `~/.cursor/mcp.json`
    - **Antigravity**: `~/.gemini/antigravity/mcp_config.json`

    **Configurazione JSON di esempio**

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Comando su una riga per Claude Code**

    ```bash
    claude mcp add --scope user atboffice -- /Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp
    ```

    !!! important "Note per macOS"

        Facendo clic su **Copia** nella console viene sempre inserito automaticamente il percorso corretto. Se lo scrivi a mano, usa sempre `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher` (il vero `CFBundleExecutable` dell'app). **Non** usare `.../Contents/MacOS/ATBOffice`: su APFS case-insensitive risolve al collegamento simbolico della directory dati `../Resources/atboffice` e fallisce con `PermissionError: [Errno 13] Permission denied`. Inoltre ricorda che la build **Mac App Store** gira nell'Apple App Sandbox senza MCP locale: usa invece il DMG notarizzato da [Download e installazione](download.md).

=== "Windows"

    **Percorsi dei file di configurazione**

    - **Claude Desktop**: `%APPDATA%\Claude\claude_desktop_config.json` (di solito `C:\Users\<YourName>\AppData\Roaming\Claude\claude_desktop_config.json` — digita `%APPDATA%\Claude` nella barra degli indirizzi di Esplora file per aprirla)
    - **Cursor**: `%USERPROFILE%\.cursor\mcp.json`
    - **Antigravity**: `%USERPROFILE%\.gemini\antigravity\mcp_config.json`

    **Configurazione JSON di esempio** (sostituisci con la cartella in cui hai estratto lo ZIP portatile, ad esempio `%LOCALAPPDATA%\ATBOffice` o `D:\Apps\ATBOffice`)

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "C:\\Users\\<YourName>\\AppData\\Local\\ATBOffice\\atboffice.exe",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Comando su una riga per Claude Code** (PowerShell / Prompt dei comandi)

    ```powershell
    claude mcp add --scope user atboffice -- "C:\Users\<YourName>\AppData\Local\ATBOffice\atboffice.exe" --mcp
    ```

    !!! note "Note per Windows"

        - Nel JSON le barre rovesciate vanno raddoppiate (`\\`). Facendo clic su **Copia** nella Console MCP vengono escapate automaticamente.
        - Se usi l'edizione portatile `.zip` e sposti la cartella estratta, riapri la Console MCP e fai di nuovo clic su **Copia** per aggiornare il percorso; l'installer `.exe` usa una directory di installazione fissa.
        - Se Windows SmartScreen mostra *"PC protetto da Windows"* al primo avvio, verifica l'hash SHA-256 come indicato in [Download e installazione](download.md), poi fai clic su **Ulteriori informazioni → Esegui comunque**.

=== "Linux"

    **Percorsi dei file di configurazione**

    - **Claude Desktop**: `~/.config/Claude/claude_desktop_config.json`
    - **Cursor**: `~/.cursor/mcp.json`
    - **Antigravity**: `~/.gemini/antigravity/mcp_config.json`

    **Percorso dell'eseguibile in base al metodo di installazione**

    - Gestore pacchetti (`apt` / `dnf` / `zypper` / AUR — `.deb`, `.rpm`, `atboffice-bin`): `/usr/bin/atboffice`
    - **AppImage** portatile: `/path/to/ATBOffice-<version>-linux-x86_64.AppImage` (la console registra il percorso del file `.AppImage` stesso, non la directory di mount temporanea)
    - **`.tar.gz`** portatile: `/path/to/ATBOffice-<version>-linux-x86_64/bin/atboffice`

    **Configurazione JSON di esempio** (esempio da gestore pacchetti; sostituisci con il percorso sopra per AppImage o `.tar.gz`)

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "/usr/bin/atboffice",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Comando su una riga per Claude Code** (sostituisci con il tuo percorso assoluto per AppImage o `.tar.gz`)

    ```bash
    claude mcp add --scope user atboffice -- /usr/bin/atboffice --mcp
    ```

    !!! note "Note per Linux"

        Quando usi un **AppImage**, assicurati che sia eseguibile (`chmod +x`). Se aggiorni a una nuova versione con nome file diverso o sposti il file, riapri la Console MCP e fai di nuovo clic su **Copia**. Se il sistema non ha FUSE 2 (`libfuse2` / `libfuse2t64`), preferisci il repository ufficiale (`.deb` / `.rpm`) oppure l'archivio portatile `.tar.gz`.

> [!TIP]
> **Hai già altri strumenti nel file di configurazione?** Non cancellarli: incolla il blocco `"atboffice": { ... }` dentro la sezione esistente `"mcpServers": { ... }` (ricorda la virgola `,` tra una voce e l'altra).

---

#### Metodo 2: Configurazione tramite URL locale (`Streamable HTTP`)

Usa questa opzione **solo** se la tua app IA richiede un URL HTTP e un token anziché il comando di avvio di un'app desktop.

1. Mantieni attivo il server MCP (dal Passaggio 1).
2. Nella scheda **Configurazione client**, imposta il menu a discesa **Client** su **Streamable HTTP**.
3. Fai clic su **Copia** e incolla le impostazioni nella configurazione HTTP MCP della tua app IA.
4. Fai clic su **Verifica connessione** per accertarti che compaia **`Connected. Tools available: 15`**.

![Console Assistente IA (MCP) di ATBOffice con configurazione Streamable HTTP](/guide/assets/images/mcp-console-client-http.png)
*Scegliendo **Streamable HTTP** viene generato un indirizzo locale (`http://127.0.0.1:7345/mcp`) con un token di sicurezza monouso. Nota il promemoria subito sopra la casella: **ricopia queste impostazioni ogni volta che riavvii il server MCP**.*

Come riferimento, la configurazione generata ha questa struttura:

```json
{
  "mcpServers": {
    "atboffice": {
      "type": "http",
      "url": "http://127.0.0.1:7345/mcp",
      "headers": {
        "Authorization": "Bearer <paste-token-from-ATBOffice>"
      }
    }
  }
}
```

Poiché ATBOffice crea un **nuovo token di sicurezza ogni volta che il server MCP viene avviato** per la tua protezione, il **Metodo 1** è molto più comodo nell'uso quotidiano (non dovrai mai reincollare nulla dopo un riavvio).

---

### Passaggio 3: Riavvia la tua app IA e prova la prima richiesta

1. **Chiudi completamente e riapri** la tua app IA (così legge il nuovo file di configurazione).
2. Apri un file `.docx`, `.xlsx` o `.pptx` in ATBOffice.
3. Invia un semplice messaggio alla tua app IA per provare — ad esempio uno di questi:

- **Verifica la connessione:** *"Quali documenti ho attualmente aperti in ATBOffice?"*
- **Modifica un report dal vivo (Quire):** *"Nel report aperto, colora il 3° paragrafo di rosso e aggiungi una tabella riassuntiva alla fine."*
- **Converti file in background:** *"Converti tutti i file `.docx` in `/Users/me/Desktop/reports` in PDF."*

> [!TIP]
> Ogni volta che chiedi all'IA di aprire, convertire o salvare un file che non è già aperto, indica il **percorso completo della cartella** (ad esempio `/Users/me/Desktop/reports` su macOS, `C:\Users\me\Desktop\reports` su Windows o `/home/me/Desktop/reports` su Linux), perché la tua app IA potrebbe usare una cartella predefinita diversa da quella di ATBOffice.

---

## Esempio reale: trasformare una presentazione di 20 slide in un nuovo tema

Per vedere come funziona nell'uso reale, ecco un esempio concreto: hai già una presentazione ben curata di 20 slide dedicata alla **Festa di Metà Autunno** (`传统节日中秋节民俗介绍PPT模板.pptx`) con layout e animazioni rifiniti, e vuoi riutilizzarne la grafica per una nuova presentazione sulla **Festa Nazionale** (`欢度国庆节主题介绍.pptx`) — **senza toccare il file originale**.

Farlo a mano (riscrivere 20 slide, cercare illustrazioni coerenti, rimuovere gli sfondi bianchi e riallineare tutto) richiederebbe ore. Con ATBOffice MCP bastano un paio di messaggi in linguaggio naturale:

1. **Apri il modello e verifica che l'IA lo veda**

   Apri il PPT originale di Metà Autunno in ATBOffice con il server MCP attivo, poi invia una rapida verifica:

   > *"Collegati ad ATBOffice MCP e dimmi quali documenti ho aperti in questo momento."*

   L'IA riporta subito nome file e posizione esatti, confermando che la connessione è attiva.

2. **Spiega cosa cambiare e rispondi a poche domande rapide**

   Descrivi il tuo obiettivo in parole semplici:

   > *"Usa questo come modello per creare un nuovo PPTX cambiando il tema dalla Festa di Metà Autunno alla Festa Nazionale."*

   Invece di procedere alla cieca, l'IA legge prima tutte e 20 le slide, individua le calligrafie e le illustrazioni con conigli e mooncake e pone 3 brevi domande a scelta multipla: **quanto sostituire la grafica**, **che stile di scrittura preferisci** (es. presentazione culturale generale) e **dove salvare la nuova copia**. Ti basta selezionare le risposte.

3. **Guarda l'IA costruire la nuova presentazione, controllare ogni pagina e salvare**

   L'IA crea una copia e apre una **nuova finestra di Lectern** per `欢度国庆节主题介绍.pptx`, lasciando intatto il modello originale. Sotto i tuoi occhi si trasformano tutte e 20 le slide:

   - La calligrafia di copertina cambia dal titolo di Metà Autunno a **「欢度国庆」**, con nuvole calde rosso-oro e una delicata sagoma di Piazza Tiananmen;
   - Ogni illustrazione di coniglio o mooncake viene sostituita da grafica coordinata con sfondo trasparente a tema Festa Nazionale (Tiananmen e colonna Huabiao, lanterne e colomba della pace, grande cesto di fiori, famiglie e fuochi d'artificio, Grande Muraglia e treno ad alta velocità);
   - I testi di tutte e 20 le slide vengono riscritti in tre capitoli coerenti (**Origini e storia**, **Traguardi e risultati** e **Celebrazioni in tutta la Cina**).

   Inoltre l'IA esporta automaticamente un'anteprima per ispezionare da sola ogni singola slide, correggendo linee divisorie che attraversavano il testo, immagini sovrapposte alle etichette e ritorni a capo sgraziati prima di salvare il file finale.

![Screenshot affiancato di ATBOffice Lectern: nuova presentazione Festa Nazionale a sinistra e modello originale Metà Autunno intatto a destra](/guide/assets/images/mcp-case-ppt-theme-swap.jpg)
*Risultato affiancato: la nuova presentazione per la Festa Nazionale (`欢度国庆节主题介绍.pptx`) si trova a sinistra, mentre il modello originale di Metà Autunno rimane completamente intatto a destra. Puoi premere `Ctrl+Z` / `Cmd+Z` in qualsiasi momento oppure chiedere all'IA di ritoccare una singola slide.*

> [!TIP]
> **3 consigli rapidi per chi inizia**
>
> - **Chiedi all'IA di guardare prima:** Inizia con *"Quali documenti ho aperti?"* per avere la certezza che sia collegata al file giusto prima di modificare.
> - **Proteggi il file originale:** Di' *"usa questo come modello e crea un nuovo file"* così l'IA lavora su una copia in una nuova finestra lasciando intatto l'originale.
> - **Chiedi correzioni per numero di slide:** Di' *"manda a capo il titolo nella slide 6"* oppure *"riduci le due immagini nella slide 18 così non coprono le etichette"* — senza dover spostare nulla a mano.

---

## Come controllare e annullare ciò che fa l'IA

Mantieni sempre il pieno controllo sui tuoi documenti:

- **Barra di stato in basso a destra** — osserva l'angolo di qualsiasi finestra ATBOffice in ogni momento:
  - `MCP is off` — spento (fai clic per aprire la console).
  - Attivo con porta (es. `7345`) — pronto e in attesa della tua app IA.
  - `AI assistant connected` — la tua app IA è collegata.
  - `AI assistant is editing` / `The AI assistant is running: <command>` — mostra l'azione esatta in corso.
- **Annulla come sempre** — non ti piace ciò che ha cambiato l'IA? Premi semplicemente **`Ctrl+Z`** (o **`Cmd+Z`** su macOS) direttamente nel documento.
- **Dentro la Console MCP (3 schede)**:
  - **Registro comunicazioni** — elenco leggibile di ogni azione eseguita dall'IA con ora ed esito. Fai clic su **Carica cronologia** per rivedere le sessioni precedenti (anche in background) o su **Annulla questo passaggio** per ripristinare con un clic l'ultima modifica dell'IA.
  - **Configurazione client** — torna qui in qualsiasi momento per copiare le configurazioni o fare clic su **Verifica connessione**.
  - **Documenti aperti** — visualizza tutti i documenti accessibili all'IA e salta subito alla finestra corrispondente (oppure apri sullo schermo un file in background).

---

## Sicurezza e privacy

- **Disattivato per impostazione predefinita:** Nulla è in ascolto finché non fai clic su **Avvia server MCP**.
- **Solo sul tuo computer:** Il server accetta connessioni esclusivamente dalla tua macchina (`127.0.0.1`) con un token casuale nuovo generato a ogni avvio — nessun altro computer sulla tua rete Wi-Fi può collegarsi.
- **Blocco opzionale "solo documenti aperti":** Seleziona **Limita ai soli documenti attualmente aperti** se non vuoi mai che l'IA apra, crei o scriva altri file sul disco.
- **Nessuna sovrascrittura accidentale né bozze perse:** L'IA non può chiudere un documento con modifiche non salvate né sostituire un file esistente senza istruzioni esplicite, e i file protetti da password restano crittografati al salvataggio.
- **Registro locale privato:** I log delle azioni restano in `~/.atboffice/logs/mcp-history.jsonl` (`%USERPROFILE%\.atboffice\logs\mcp-history.jsonl` su Windows; leggibili solo dal tuo account, con limite di ~15 MB). Password e token vengono sostituiti automaticamente con `"***"`.
- **Nessun cloud ATBOffice:** ATBOffice di per sé invia zero dati su Internet. Ricorda però che il testo letto dal tuo assistente IA viene inviato al relativo fornitore IA secondo la sua informativa sulla privacy.

---

## Domande frequenti e soluzioni rapide

| Problema / Messaggio | Soluzione semplice |
| :--- | :--- |
| `PermissionError: [Errno 13] Permission denied` su macOS | La configurazione punta a `.../Contents/MacOS/ATBOffice` anziché al vero launcher. Cambia `command` in `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher` (oppure fai clic su **Copia** in **Configurazione client**). |
| Windows: errore di parsing JSON o `atboffice.exe` non trovato | Controlla che le barre rovesciate nel JSON siano raddoppiate (`\\`) e di non aver spostato la cartella portatile: fare di nuovo clic su **Copia** nella Console MCP è la soluzione più rapida. |
| Linux: AppImage non si collega più dopo un aggiornamento oppure errore permessi / FUSE | Fai di nuovo clic su **Copia** nella Console MCP se il nome file con versione è cambiato; verifica `chmod +x`; se manca FUSE 2 preferisci `.deb` / `.rpm` o `.tar.gz`. |
| L'IA dice di non vedere la mia finestra aperta | Assicurati di aver fatto clic su **Avvia server MCP** in ATBOffice *prima* di connetterti, poi riavvia completamente o riconnetti la tua app IA. |
| Streamable HTTP ha smesso di funzionare dopo il riavvio di ATBOffice | Il token di sicurezza viene rigenerato a ogni avvio. Fai di nuovo clic su **Copia** nella scheda **Configurazione client** e aggiorna l'app IA — oppure passa al **Metodo 1** per non doverlo mai ricopiare. |
| `The ATBOffice desktop MCP server is no longer reachable` | ATBOffice è stato chiuso (o MCP è stato arrestato) durante la conversazione. Per sicurezza l'IA si ferma invece di modificare in segreto. Riavvia MCP e riconnetti la tua app IA. |
| `MCP did not start` / Porta `7345` già in uso | Un'altra app sta usando la porta `7345`. Scegli un altro numero nella casella **Porta** (es. `7346`) e fai di nuovo clic su **Avvia server MCP**. |
| `permission_denied` | È attiva l'opzione **Limita ai soli documenti attualmente aperti**. Apri prima il file in ATBOffice oppure deseleziona quella casella. |
| `file_exists` | L'IA ha provato a sovrascrivere un file esistente. Chiedile di usare un nuovo nome file oppure conferma esplicitamente la sovrascrittura. |
| `password_required` | Il file è bloccato con password. Aprilo e sbloccalo prima in ATBOffice (oppure fornisci la password all'IA affinché la passi a `open_document`). |
| `stale_revision` | Hai modificato il documento nello stesso momento dell'IA. Chiedile semplicemente di rileggere il documento e riprovare. |
| `no_gui` su `show_document` | L'IA sta girando in modalità solo background senza finestra. Avvia prima l'app desktop ATBOffice e attiva MCP. |
| `The MCP component is not installed` / `McpUnavailableError` | Succede solo avviando da sorgente Python senza l'extra installato. Esegui `python -m pip install -e ".[mcp]"`. |
| Ancora bloccato? | Esegui con `--mcp --log-level DEBUG` in un terminale per vedere gli errori dettagliati: `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp --log-level DEBUG` su macOS, `atboffice.exe --mcp --log-level DEBUG` su Windows oppure `atboffice --mcp --log-level DEBUG` su Linux / sorgente. |

---

## Riferimento avanzato *(Per utenti esperti e sviluppatori)*

Tutto ciò che precede è sufficiente per l'uso quotidiano. Questa sezione elenca i dettagli tecnici per chi realizza script, pipeline di automazione o client MCP personalizzati.

### Modalità headless pura e alias CLI

Per garantire che un client IA non si colleghi mai a una finestra desktop aperta (utile per script batch automatici), passa `--headless`:

=== "macOS"

    ```json
    {
      "mcpServers": {
        "atboffice-headless": {
          "command": "/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher",
          "args": [
            "--mcp",
            "--headless"
          ]
        }
      }
    }
    ```

=== "Windows"

    ```json
    {
      "mcpServers": {
        "atboffice-headless": {
          "command": "C:\\Users\\<YourName>\\AppData\\Local\\ATBOffice\\atboffice.exe",
          "args": [
            "--mcp",
            "--headless"
          ]
        }
      }
    }
    ```

=== "Linux"

    ```json
    {
      "mcpServers": {
        "atboffice-headless": {
          "command": "/usr/bin/atboffice",
          "args": [
            "--mcp",
            "--headless"
          ]
        }
      }
    }
    ```

Sulle installazioni Linux da pacchetto o dai checkout sorgente Python (dove i comandi sono nel `PATH`), puoi anche avviare direttamente l'alias CLI `atboffice-mcp` e pre-aprire i file all'avvio:

```bash
atboffice-mcp report.docx financials.xlsx
```

### Strumenti, risorse e scoperta dei comandi

Invece di caricare 271 schemi separati nel contesto di un modello IA, ATBOffice espone **15 strumenti generici** e **2 risorse in sola lettura**. L'assistente scopre i comandi dell'editor su richiesta:

```text
open_document / list_sessions  →  list_commands  →  describe_command  →  execute_command
```

Attualmente sono registrati **271 comandi di livello Control** nei tre editor (**Quire:** 94 · **Ledger:** 93 · **Lectern:** 84).

| Strumento | Scopo |
| :--- | :--- |
| `list_sessions` | Elenca tutti i documenti aperti (headless o con finestra) con `session_id`, `kind`, `path`, `revision`, `dirty`, `has_window` e stato di annulla/ripristina. |
| `open_document` | Apre un documento dal disco (con `password` e `read_only` opzionali). Restituisce la sessione live se è già aperto in una finestra. |
| `create_document` | Crea un documento vuoto `writer`, `spreadsheet` o `presentation` (opzionalmente associando un percorso di salvataggio o aprendo una finestra con `show=true`). |
| `show_document` | Associa una finestra GUI a una sessione headless aperta per visualizzazione e co-editing dal vivo. |
| `read_document_overview` | Recupera un riepilogo strutturale (titoli/tabelle, fogli/intervalli usati o titoli slide/forme) oltre alla selezione corrente dell'editor. |
| `save_document` | Salva un documento nel percorso corrente o in un nuovo percorso (preservando crittografia e parti OOXML non modellate). |
| `export_document` | Converte o esporta una sessione aperta in PDF, pagine/diapositive PNG o qualsiasi formato supportato (`.docx`, `.rtf`, `.html`, `.md`, `.txt`, `.xlsx`, `.csv`, `.tsv`, `.xml`, `.pptx`) senza alterare il documento aperto. |
| `close_document` | Chiude una sessione headless (richiede `discard=true` se contiene modifiche non salvate; rifiuta di chiudere documenti in finestra). |
| `list_commands` | Elenca i nomi dei comandi disponibili, filtrabili per `session_id` o `kind` (`writer`, `spreadsheet`, `presentation`). |
| `describe_command` | Restituisce la descrizione e il JSON Schema dei parametri di un comando. |
| `execute_command` | Esegue qualsiasi comando registrato dell'editor (`origin="agent"`), con controllo opzionale di concorrenza ottimistica `expected_revision`. |
| `undo` | Annulla `steps` azioni nella cronologia condivisa del documento. |
| `redo` | Ripristina `steps` azioni nella cronologia condivisa del documento. |
| `history` | Ispeziona gli stack di annulla/ripristina con l'`origin` di ogni passaggio (`"ui"`, `"agent"` o `"script"`). |
| `get_runtime_status` | Riporta modalità di esecuzione (`live_gui` o `headless`), versione, stato listener oscurato e criteri attivi. |

| URI risorsa in sola lettura | Scopo |
| :--- | :--- |
| `atboffice://sessions` | Elenco JSON in sola lettura delle sessioni aperte. |
| `atboffice://session/{session_id}/overview` | Riepilogo strutturale JSON in sola lettura per una singola sessione. |

### Dettagli interni di sicurezza

- **File di scoperta runtime:** `~/.atboffice/mcp-runtime.json` (`%USERPROFILE%\.atboffice\mcp-runtime.json` su Windows; permessi `0600` solo proprietario, eliminato automaticamente quando il server MCP desktop si arresta).
- **Verifica del token:** Token bearer crittograficamente casuale da 32 byte generato a ogni avvio e confrontato a tempo costante con `secrets.compare_digest`; le richieste non autenticate ricevono `401 Unauthorized`.
- **Oscuramento dei log:** Le chiavi che corrispondono a `password`, `passcode`, `token`, `secret` o `authorization` vengono oscurate come `"***"` e i payload base64 di grandi dimensioni vengono riassunti in base alla dimensione in byte.
