# Download e installazione di ATBOffice

Grazie per l'interesse verso ATBOffice! ATBOffice è disponibile come pacchetti nativi precompilati per **macOS** (`arm64` Apple Silicon), **Windows** (`x64`) e **Linux** (`x86_64` e `arm64` / `aarch64`), e può anche essere eseguito direttamente da **sorgente Python 3.12+** su qualsiasi piattaforma desktop. Scegli la sezione dedicata al tuo sistema operativo.

---

## 1. macOS

> [!IMPORTANT]
> **Requisiti di sistema e architettura**
>
> - **Installer DMG autonomo**: **`arm64` DMG** nativo per Apple Silicon (M1 / M2 / M3 / M4), compatibile con **macOS 12.0 (Monterey) o successivo**. Firmato con Apple Developer ID e notarizzato da Apple.
> - **Edizione Mac App Store**: Attualmente **in revisione (in arrivo)** per i Mac Apple Silicon (`arm64`).
> - **Mac Intel (`x86_64`)**: Non vengono pubblicati pacchetti Intel precompilati; gli utenti su Mac Intel possono eseguire ATBOffice direttamente da sorgente Python 3.12+ (vedi [Sezione 4](#install-from-source)).

| Configurazione del tuo Mac | Opzione consigliata | Sistema minimo |
| :--- | :--- | :--- |
| **Apple Silicon (M1 / M2 / M3 / M4)** + macOS 12.0 o successivo | **`macos-arm64` DMG** autonomo (consigliato) oppure **Mac App Store** *(in arrivo)* | macOS 12.0 |
| **Intel (`x86_64`)** | [Installa da sorgente (Python 3.12+)](#install-from-source) | macOS 12.0+ (Python 3.12+) |

*Suggerimento: non sai quale chip o versione di macOS hai? Fai clic su ** > Informazioni su questo Mac** in alto a sinistra per controllare chip/processore e versione di macOS.*

### 1.1 Installer DMG autonomo (consigliato)

Scarica il DMG Apple Silicon firmato e notarizzato da uno dei due canali seguenti:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Mirror di download**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-macos-arm64.dmg`**: Per Mac Apple Silicon (M1 / M2 / M3 / M4) con macOS 12.0+

1. Fai doppio clic su `ATBOffice-<version>-macos-arm64.dmg` per montare l'immagine disco.
2. Trascina **ATBOffice.app** nella cartella **Applicazioni**.
3. Espelli l'immagine disco e avvia **ATBOffice** da `/Applications` o dal Launchpad.

- **Firma, aggiornamenti e IA (MCP)**: I rilasci DMG diretti sono **firmati e notarizzati** da Apple, includono il **[server Assistente IA (MCP)](mcp.md)** integrato e supportano gli **aggiornamenti in-app** (**Verifica aggiornamenti** nel Centro di avvio o **Aiuto → Verifica aggiornamenti**).
- **Verifica del checksum (facoltativa)**:
  ```bash
  shasum -a 256 -c ATBOffice-<version>-macos-arm64.dmg.sha256
  ```

### 1.2 Mac App Store *(In arrivo — in revisione)*

L'edizione **Mac App Store** di ATBOffice è attualmente in fase di revisione e sarà presto disponibile sul Mac App Store ufficiale per i Mac Apple Silicon, con aggiornamenti automatici tramite App Store e protezione nativa App Sandbox di macOS.

*Nota: Le build del Mac App Store vengono eseguite all'interno dell'Apple App Sandbox — gli aggiornamenti arrivano esclusivamente tramite l'App Store e sia il controllo degli aggiornamenti GitHub in-app sia il [server Assistente IA (MCP)](mcp.md) locale sono disabilitati nelle versioni dello store. **Non** scaricare `ATBOffice-<version>-macos-arm64-mas.pkg` da GitHub Releases per l'installazione manuale: quel file è firmato esclusivamente per l'invio tramite Apple Transporter ad App Store Connect.*

---

## 2. Windows

ATBOffice viene distribuito in due formati completi per **Windows a 64 bit (`x64` / `x86_64`, Windows 10 o Windows 11)**: il **programma di installazione `.exe` con un clic (consigliato)** e l'**archivio portatile `.zip`**. Entrambi includono Python, Qt 6, font CJK, dizionari ortografici e il [server Assistente IA (MCP)](mcp.md): non serve installare runtime aggiuntivi.

| Opzione | Ideale per | Nome file |
| :--- | :--- | :--- |
| **Installer con un clic (`.exe`, consigliato)** | Utenti di tutti i giorni: procedura guidata, scorciatoie e disinstallazione standard dalle Impostazioni di Windows | `ATBOffice-<version>-windows-x64-setup.exe` |
| **Archivio ZIP portatile (`.zip`)** | Utenti esperti o flussi senza installazione: estrai ed esegui da una cartella personalizzata o da chiavetta USB | `ATBOffice-<version>-windows-x64.zip` |

### 2.1 Installer con un clic (`.exe`, consigliato)

Scarica il programma di installazione per Windows da uno dei due canali seguenti:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Mirror di download**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64-setup.exe`**: Procedura guidata di installazione con un clic per Windows a 64 bit (`x64`)

1. Fai doppio clic su `ATBOffice-<version>-windows-x64-setup.exe` per avviare la procedura guidata.
2. Segui le istruzioni a schermo per completare l'installazione (crea i collegamenti nel menu Start, un collegamento facoltativo sul Desktop e supporta la rimozione standard da **Impostazioni → App**).
3. Avvia **ATBOffice** dal collegamento sul Desktop o dal menu Start.

- **Verifica del checksum e SmartScreen**:
  - Verifica l'installer in PowerShell prima di eseguirlo e confronta l'hash con il relativo file `.sha256` o con `checksums.txt`:
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64-setup.exe -Algorithm SHA256
    ```

  - Se Windows SmartScreen mostra *"PC protetto da Windows"* al primo avvio, conferma l'hash SHA-256 sopra indicato, poi fai clic su **Ulteriori informazioni → Esegui comunque**.
- **Aggiornamenti**: Supporta gli **aggiornamenti in-app** (**Verifica aggiornamenti** nel Centro di avvio o **Aiuto → Verifica aggiornamenti**, verificati tramite SHA-256).

### 2.2 Archivio ZIP portatile (`x64`)

Scarica l'archivio portatile per Windows da uno dei due canali seguenti:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Mirror di download**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64.zip`**: Archivio portatile per Windows a 64 bit (`x64`)

1. Estrai `ATBOffice-<version>-windows-x64.zip` in una **cartella scrivibile dall'utente**, come `%LOCALAPPDATA%\ATBOffice` o `D:\Apps\ATBOffice`.
   *(Evita directory protette dall'amministratore come `C:\Program Files\`, così gli aggiornamenti integrati in-app possono essere eseguiti senza richieste di permessi.)*
2. Apri la cartella `ATBOffice` estratta e fai doppio clic su **`atboffice.exe`**.
3. *(Facoltativo)* Fai clic con il tasto destro su `atboffice.exe` e scegli **Aggiungi alla barra delle applicazioni** oppure **Invia a → Desktop (crea collegamento)** per un accesso rapido.

- **Verifica del checksum e SmartScreen**:
  - Verifica l'archivio in PowerShell prima del primo avvio e confronta l'hash con `ATBOffice-<version>-windows-x64.zip.sha256` o `checksums.txt`:
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64.zip -Algorithm SHA256
    ```

  - Se Windows SmartScreen mostra *"PC protetto da Windows"* al primo avvio, conferma l'hash SHA-256 sopra indicato, poi fai clic su **Ulteriori informazioni → Esegui comunque**.
- **Aggiornamenti**: Supporta gli **aggiornamenti in-app** (**Verifica aggiornamenti** nel Centro di avvio o **Aiuto → Verifica aggiornamenti**, verificati tramite SHA-256) quando viene estratto in una cartella scrivibile dall'utente.

---

## 3. Linux

ATBOffice funziona nativamente su **Wayland** e **X11** (`QT_QPA_PLATFORM` usa `wayland;xcb` come impostazione predefinita; imposta `QT_QPA_PLATFORM=xcb` per forzare X11) sia su distribuzioni Linux **`x86_64`** (`amd64`) sia **`arm64`** (`aarch64`):

- **`x86_64` (`amd64`)**: `glibc >= 2.28`, `libstdc++` (`GLIBCXX >= 3.4.25`) — Ubuntu 20.04+, Debian 10+, Fedora 36+, RHEL / AlmaLinux / Rocky Linux 8+, openSUSE Leap 15+, Arch Linux.
- **`arm64` (`aarch64`)**: `glibc >= 2.31`, `libstdc++` (`GLIBCXX >= 3.4.28`) — Ubuntu 20.04+, Debian 11+, Raspberry Pi OS Bullseye+, Fedora 36+, RHEL / AlmaLinux / Rocky Linux 9+, Arch Linux ARM.

### 3.1 Installazione tramite repository ufficiali (consigliata)

Installare dai nostri repository firmati con GPG su **[aitobox.github.io/ATBOffice](https://aitobox.github.io/ATBOffice/)** integra ATBOffice con il gestore pacchetti della tua distribuzione, così le versioni future si aggiornano automaticamente insieme agli aggiornamenti di sistema.

#### Ubuntu / Debian / Linux Mint / Deepin (`apt` — `amd64` e `arm64`)

1. Aggiungi una volta sola la chiave di firma e la sorgente del repository:
   ```bash
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.gpg | sudo tee /usr/share/keyrings/atboffice.gpg >/dev/null
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.sources | sudo tee /etc/apt/sources.list.d/atboffice.sources >/dev/null
   ```

2. Installa ATBOffice:
   ```bash
   sudo apt update
   sudo apt install atboffice
   ```

- **Aggiornamento**: `sudo apt update && sudo apt upgrade`
- **Disinstallazione**: `sudo apt remove atboffice`

#### Fedora / RHEL / Rocky Linux / AlmaLinux (`dnf` — `x86_64` e `aarch64`)

1. Aggiungi la definizione del repository e installa ATBOffice (`dnf` importa e verifica automaticamente la chiave GPG alla prima installazione):
   ```bash
   sudo curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.repo -o /etc/yum.repos.d/atboffice.repo
   sudo dnf install atboffice
   ```

- **Aggiornamento**: `sudo dnf upgrade`
- **Disinstallazione**: `sudo dnf remove atboffice`

#### openSUSE (`zypper` — `x86_64` e `aarch64`)

1. Importa la chiave di firma, aggiungi il repository e installa ATBOffice:
   ```bash
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper addrepo -f https://aitobox.github.io/ATBOffice/atboffice.repo
   sudo zypper refresh
   sudo zypper install atboffice
   ```

- **Aggiornamento**: `sudo zypper update atboffice`
- **Disinstallazione**: `sudo zypper remove atboffice`

#### Arch Linux / Manjaro / EndeavourOS (`x86_64`)

- **Tramite helper AUR** (`atboffice-bin`):
  ```bash
  yay -S atboffice-bin    # oppure: paru -S atboffice-bin
  ```

- **Compilazione diretta dal `PKGBUILD` di una release** (scarica `PKGBUILD` da [GitHub Releases](https://github.com/aitobox/ATBOffice/releases) in una directory vuota):
  ```bash
  makepkg -si
  ```

- **Aggiornamento**: `yay -Syu` (oppure riesegui `makepkg -si` con l'ultimo `PKGBUILD`)
- **Disinstallazione**: `sudo pacman -R atboffice-bin`

### 3.2 Download e installazione manuale dei pacchetti

Se preferisci l'installazione offline, non puoi aggiungere repository esterni oppure non disponi dei privilegi di root (AppImage / `.tar.gz` portatili), scarica il pacchetto adatto alla tua distribuzione e architettura CPU da:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Mirror di download**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)

*(Controlla la tua architettura con `uname -m`: `x86_64` corrisponde a `amd64` / `x86_64`; `aarch64` corrisponde a `arm64` / `aarch64`.)*

1. **Pacchetto locale `.deb` per Debian / Ubuntu** (`x86_64` o `arm64`):
   ```bash
   sudo apt update
   sudo apt install ./ATBOffice-<version>-linux-x86_64.deb    # or -linux-arm64.deb on ARM64
   ```
   Installa il pacchetto `atboffice` in `/opt/atboffice`, rende disponibile `atboffice` in `/usr/bin/atboffice` e registra l'icona di avvio sul desktop.

2. **Pacchetto locale `.rpm` per Fedora / RHEL / openSUSE** (`x86_64` o `arm64`):
   ```bash
   # Fedora / RHEL / Rocky / AlmaLinux
   sudo dnf install ./ATBOffice-<version>-linux-x86_64.rpm    # or -linux-arm64.rpm on ARM64

   # openSUSE (import the GPG key first for signed RPM verification)
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper install ./ATBOffice-<version>-linux-x86_64.rpm    # or -linux-arm64.rpm on ARM64
   ```
   *Suggerimento: preferisci `dnf` o `zypper` rispetto a `rpm -i` diretto, in modo che le dipendenze desktop condivise (`libxcb-cursor`, `mesa-libGL`, ecc.) vengano risolte automaticamente.*

3. **AppImage portatile** (`x86_64`, senza root):
   ```bash
   chmod +x ATBOffice-<version>-linux-x86_64.AppImage
   ./ATBOffice-<version>-linux-x86_64.AppImage
   ```
   Se il sistema non dispone di FUSE 2 (`libfuse2` / `libfuse2t64`), avvia senza FUSE:
   ```bash
   ./ATBOffice-<version>-linux-x86_64.AppImage --appimage-extract-and-run
   ```

4. **Archivio binario portatile (`.tar.gz` — `x86_64` e `arm64`, senza root)**:
   ```bash
   tar -xzf ATBOffice-<version>-linux-x86_64.tar.gz    # or -linux-arm64.tar.gz
   ./ATBOffice-<version>-linux-x86_64/bin/atboffice
   ```
   L'archivio include Python, Qt 6 e le librerie di collegamento XCB (inclusa `libxcb-cursor`), quindi funziona subito anche su sistemi minimali. Facoltativo: crea un collegamento simbolico di `./bin/atboffice` in `~/.local/bin/atboffice` (o `/usr/local/bin/atboffice`) e copia `atboffice.desktop` / `atboffice.svg` in `~/.local/share/`.

5. **Verifica dei checksum e aggiornamenti**:
   - Verifica ogni pacchetto scaricato prima di installarlo utilizzando il file `.sha256` corrispondente (oppure `sha256sum -c --ignore-missing checksums.txt`):
     ```bash
     sha256sum -c ATBOffice-<version>-linux-x86_64.tar.gz.sha256
     ```

   - **Aggiornamenti**: Le build portatili `.AppImage` supportano gli **aggiornamenti in-app** (**Verifica aggiornamenti** nel Centro di avvio o **Aiuto → Verifica aggiornamenti**, verificati tramite SHA-256). Le installazioni `.deb`, `.rpm` e AUR si aggiornano tramite `apt`, `dnf`, `zypper` oppure `yay` / `makepkg`, mentre gli archivi portatili `.tar.gz` si aggiornano estraendo una release più recente.

---

## 4. Installazione da sorgente (Python 3.12+) { #install-from-source }

L'esecuzione da sorgente funziona su **macOS** (sia Apple Silicon sia Intel `x86_64`), **Windows** e **Linux** con **Python 3.12 o superiore**:

```bash
git clone https://github.com/aitobox/ATBOffice.git
cd ATBOffice

python -m venv .venv
# Attiva l'ambiente virtuale:
#   macOS / Linux:        source .venv/bin/activate
#   Windows (PowerShell): .venv\Scripts\Activate.ps1

python -m pip install -e .
```

Tutti i pacchetti precompilati delle Sezioni 1–3 includono già il [server Assistente IA (MCP)](mcp.md). Quando installi da sorgente, abilitalo con l'extra opzionale `mcp`:

```bash
python -m pip install -e ".[mcp]"
```

Avvia il Centro di avvio unificato oppure direttamente uno qualsiasi degli editor autonomi:

```bash
atboffice            # Centro di avvio (oppure: python -m atboffice)
atboffice-quire      # Quire — Elaboratore di testi
atboffice-ledger     # Ledger — Foglio di calcolo
atboffice-lectern    # Lectern — Presentazioni
```

---

## 5. Guida ai nomi dei pacchetti di rilascio

Tutti i pacchetti scaricabili per macOS, Windows e Linux seguono la convenzione unificata **`ATBOffice-<version>-<platform>-<arch>.<ext>`** (mentre i metadati interni Debian/RPM usano il nome pacchetto `atboffice`, così comandi come `sudo apt install atboffice` e `sudo dnf install atboffice` restano coerenti tra le versioni).

| Nome file su GitHub Releases | Piattaforma | Architettura | Formato / Scopo |
|---|---|---|---|
| `ATBOffice-<ver>-macos-arm64.dmg` | macOS 12+ | Apple Silicon (`arm64`) | Immagine disco macOS autonoma firmata e notarizzata |
| `ATBOffice-<ver>-macos-arm64-mas.pkg` | macOS 12+ | Apple Silicon (`arm64`) | Pacchetto firmato per l'invio a Mac App Store *(solo per caricamento tramite Apple Transporter / App Store Connect — non per installazione diretta)* |
| `ATBOffice-<ver>-windows-x64-setup.exe` | Windows 10/11 | `x64` (`x86_64`) | Installer Windows con un clic (consigliato per procedura guidata e scorciatoie) |
| `ATBOffice-<ver>-windows-x64.zip` | Windows 10/11 | `x64` (`x86_64`) | Archivio Windows portatile (`ATBOffice/atboffice.exe`, nessuna installazione richiesta) |
| `ATBOffice-<ver>-linux-x86_64.AppImage` | Linux | `x86_64` | AppImage portatile in un singolo file (supporta aggiornamenti in-app) |
| `ATBOffice-<ver>-linux-x86_64.tar.gz` | Linux | `x86_64` | Archivio portatile da estrarre ed eseguire |
| `ATBOffice-<ver>-linux-arm64.tar.gz` | Linux | `arm64` / `aarch64` | Archivio portatile da estrarre ed eseguire |
| `ATBOffice-<ver>-linux-x86_64.deb` | Debian / Ubuntu | `x86_64` (`amd64`) | Pacchetto nativo `.deb` (nome pacchetto: `atboffice`) |
| `ATBOffice-<ver>-linux-arm64.deb` | Debian / Ubuntu | `arm64` (`aarch64`) | Pacchetto nativo `.deb` (nome pacchetto: `atboffice`) |
| `ATBOffice-<ver>-linux-x86_64.rpm` | Fedora / RHEL / openSUSE | `x86_64` | Pacchetto nativo `.rpm` firmato con GPG (nome pacchetto: `atboffice`) |
| `ATBOffice-<ver>-linux-arm64.rpm` | Fedora / RHEL / openSUSE | `arm64` (`aarch64`) | Pacchetto nativo `.rpm` firmato con GPG (nome pacchetto: `atboffice`) |
| `PKGBUILD`, `.SRCINFO` | Arch Linux | `x86_64` | Ricetta di compilazione AUR (`atboffice-bin`) / `makepkg` (usa `linux-x86_64.tar.gz`) |
| `*.sha256`, `*.sig`, `checksums.txt`, `latest.json` | Tutte | Tutte | Checksum SHA-256, firme Ed25519 Linux e manifest per l'updater integrato |
| `Packages`, `Packages.gz`, `Release`, `Release.gpg`, `InRelease`, `atboffice.gpg`, `atboffice.asc` | Linux (APT / RPM) | `amd64`, `arm64` | Metadati del repository APT flat firmato con GPG e chiavi pubbliche di firma (usati automaticamente da `apt` / `zypper`; chi scarica manualmente può ignorarli) |
