# ATBOffice herunterladen & installieren

Vielen Dank für Ihr Interesse an ATBOffice! ATBOffice ist als vorkompilierte native Pakete für **macOS** (`arm64` Apple Silicon), **Windows** (`x64`) und **Linux** (`x86_64` und `arm64` / `aarch64`) verfügbar und kann zudem auf jeder Desktop-Plattform direkt aus dem **Python 3.12+ Quellcode** gestartet werden. Wählen Sie unten den passenden Abschnitt für Ihr Betriebssystem.

---

## 1. macOS

> [!IMPORTANT]
> **System- und Architekturanforderungen**
>
> - **Eigenständiger DMG-Installer**: Natives **`arm64`-DMG** für Apple Silicon (M1 / M2 / M3 / M4), ab **macOS 12.0 (Monterey)**. Mit Apple Developer ID signiert und von Apple notarisiert.
> - **Mac App Store-Version**: Derzeit **in Prüfung (bald verfügbar)** für Apple Silicon (`arm64`) Macs.
> - **Intel-Macs (`x86_64`)**: Vorkompilierte Intel-Pakete werden nicht veröffentlicht; Nutzer von Intel-Macs können ATBOffice direkt aus dem Python 3.12+ Quellcode ausführen (siehe [Abschnitt 4](#install-from-source)).

| Ihre Mac-Konfiguration | Empfohlene Option | Mindest-OS |
| :--- | :--- | :--- |
| **Apple Silicon (M1 / M2 / M3 / M4)** + macOS 12.0 oder neuer | Eigenständiges **`macos-arm64` DMG** (empfohlen) oder **Mac App Store** *(bald verfügbar)* | macOS 12.0 |
| **Intel (`x86_64`)** | [Aus dem Quellcode installieren (Python 3.12+)](#install-from-source) | macOS 12.0+ (Python 3.12+) |

*Tipp: Nicht sicher, welcher Chip oder welche macOS-Version installiert ist? Klicken Sie oben links auf ** > Über diesen Mac**, um Chip/Prozessor und macOS-Version zu prüfen.*

### 1.1 Eigenständiger DMG-Installer (empfohlen)

Laden Sie das signierte und notarisierte Apple Silicon DMG über einen der beiden Kanäle herunter:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Download-Mirror**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-macos-arm64.dmg`**: Für Apple Silicon (M1 / M2 / M3 / M4) Macs (macOS 12.0+)

1. Doppelklicken Sie auf `ATBOffice-<version>-macos-arm64.dmg`, um das Disk-Image einzubinden.
2. Ziehen Sie **ATBOffice.app** in Ihren Ordner **Programme**.
3. Werfen Sie das Disk-Image aus und starten Sie **ATBOffice** aus `/Applications` oder über das Launchpad.

- **Signatur, Updates & KI (MCP)**: Direkte DMG-Releases sind von Apple **signiert und notarisiert**, enthalten den integrierten **[KI-Assistenten (MCP-Server)](mcp.md)** und unterstützen **In-App-Updates** (**Nach Updates suchen** im Startcenter oder **Hilfe → Nach Updates suchen**).
- **Prüfsumme überprüfen (optional)**:
  ```bash
  shasum -a 256 -c ATBOffice-<version>-macos-arm64.dmg.sha256
  ```

### 1.2 Mac App Store *(Bald verfügbar — In Prüfung)*

Die **Mac App Store**-Version von ATBOffice wird derzeit geprüft und ist bald im offiziellen Mac App Store für Apple Silicon Macs verfügbar. Sie bietet automatische App Store-Updates und nativen macOS App Sandbox-Schutz.

*Hinweis: Mac App Store-Builds laufen innerhalb der Apple App Sandbox — Updates werden ausschließlich über den App Store bereitgestellt, und sowohl In-App-GitHub-Updateprüfungen als auch der lokale [KI-Assistent (MCP-Server)](mcp.md) sind in Store-Builds deaktiviert. Laden Sie `ATBOffice-<version>-macos-arm64-mas.pkg` **nicht** für eine manuelle Installation von GitHub Releases herunter; diese Datei ist ausschließlich für die Übermittlung per Apple Transporter an App Store Connect signiert.*

---

## 2. Windows

ATBOffice wird in zwei eigenständigen Formaten für **64-Bit-Windows (`x64` / `x86_64`, Windows 10 oder Windows 11)** ausgeliefert: dem **Ein-Klick-Installer `.exe` (empfohlen)** und dem **portablen `.zip`-Archiv**. Beide bündeln Python, Qt 6, CJK-Schriftarten, Rechtschreibwörterbücher und den [KI-Assistenten (MCP-Server)](mcp.md) – es ist keine zusätzliche Laufzeitumgebung nötig.

| Option | Ideal für | Dateiname |
| :--- | :--- | :--- |
| **Ein-Klick-Installer (`.exe`, empfohlen)** | Alltagsanwender: geführter Assistent, Verknüpfungen und Standard-Deinstallation in den Windows-Einstellungen | `ATBOffice-<version>-windows-x64-setup.exe` |
| **Portables ZIP-Archiv (`.zip`)** | Fortgeschrittene oder installationsfreie Nutzung: entpacken und aus einem eigenen Ordner oder vom USB-Stick starten | `ATBOffice-<version>-windows-x64.zip` |

### 2.1 Ein-Klick-Installer (`.exe`, empfohlen)

Laden Sie den Windows-Setup-Installer über einen der beiden Kanäle herunter:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Download-Mirror**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64-setup.exe`**: Ein-Klick-Einrichtungsassistent für 64-Bit-Windows (`x64`)

1. Doppelklicken Sie auf `ATBOffice-<version>-windows-x64-setup.exe`, um den Einrichtungsassistenten zu starten.
2. Folgen Sie den Anweisungen bis zum Abschluss (legt Startmenü-Verknüpfungen, optional eine Desktop-Verknüpfung an und unterstützt die Standard-Deinstallation unter **Einstellungen → Apps**).
3. Starten Sie **ATBOffice** über die Desktop-Verknüpfung oder das Startmenü.

- **Prüfsumme & SmartScreen überprüfen**:
  - Prüfen Sie den Installer vor dem Start in PowerShell und vergleichen Sie den Hash mit der zugehörigen `.sha256`-Datei oder `checksums.txt`:
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64-setup.exe -Algorithm SHA256
    ```

  - Falls Windows SmartScreen beim ersten Start *„Der Computer wurde durch Windows geschützt“* anzeigt, prüfen Sie zuerst den obigen SHA-256-Hash und klicken dann auf **Weitere Informationen → Trotzdem ausführen**.
- **Updates**: Unterstützt **In-App-Updates** (**Nach Updates suchen** im Startcenter oder **Hilfe → Nach Updates suchen**, per SHA-256 verifiziert).

### 2.2 Portables ZIP-Archiv (`x64`)

Laden Sie das portable Windows-Archiv über einen der beiden Kanäle herunter:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Download-Mirror**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64.zip`**: Portables Archiv für 64-Bit-Windows (`x64`)

1. Entpacken Sie `ATBOffice-<version>-windows-x64.zip` in einen **vom Benutzer beschreibbaren Ordner**, z. B. `%LOCALAPPDATA%\ATBOffice` oder `D:\Apps\ATBOffice`.
   *(Vermeiden Sie durch Administratoren geschützte Verzeichnisse wie `C:\Program Files\`, damit integrierte In-App-Updates ohne Berechtigungsabfragen laufen können.)*
2. Öffnen Sie den entpackten Ordner `ATBOffice` und doppelklicken Sie auf **`atboffice.exe`**.
3. *(Optional)* Klicken Sie mit der rechten Maustaste auf `atboffice.exe` und wählen Sie **An Taskleiste anheften** oder **Senden an → Desktop (Verknüpfung erstellen)**.

- **Prüfsumme & SmartScreen überprüfen**:
  - Prüfen Sie das Archiv vor dem ersten Start in PowerShell und vergleichen Sie den Hash mit `ATBOffice-<version>-windows-x64.zip.sha256` oder `checksums.txt`:
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64.zip -Algorithm SHA256
    ```

  - Falls Windows SmartScreen beim ersten Start *„Der Computer wurde durch Windows geschützt“* anzeigt, prüfen Sie den obigen SHA-256-Hash und klicken dann auf **Weitere Informationen → Trotzdem ausführen**.
- **Updates**: Unterstützt **In-App-Updates** (**Nach Updates suchen** im Startcenter oder **Hilfe → Nach Updates suchen**, per SHA-256 verifiziert), sofern das Archiv in einem vom Benutzer beschreibbaren Ordner entpackt wurde.

---

## 3. Linux

ATBOffice läuft nativ unter **Wayland** und **X11** (`QT_QPA_PLATFORM` ist standardmäßig `wayland;xcb`; setzen Sie `QT_QPA_PLATFORM=xcb`, um X11 zu erzwingen) auf sowohl **`x86_64`** (`amd64`) als auch **`arm64`** (`aarch64`) Linux-Distributionen:

- **`x86_64` (`amd64`)**: `glibc >= 2.28`, `libstdc++` (`GLIBCXX >= 3.4.25`) — Ubuntu 20.04+, Debian 10+, Fedora 36+, RHEL / AlmaLinux / Rocky Linux 8+, openSUSE Leap 15+, Arch Linux.
- **`arm64` (`aarch64`)**: `glibc >= 2.31`, `libstdc++` (`GLIBCXX >= 3.4.28`) — Ubuntu 20.04+, Debian 11+, Raspberry Pi OS Bullseye+, Fedora 36+, RHEL / AlmaLinux / Rocky Linux 9+, Arch Linux ARM.

### 3.1 Installation über offizielle Paket-Repositories (empfohlen)

Die Installation aus unseren GPG-signierten Repositories unter **[aitobox.github.io/ATBOffice](https://aitobox.github.io/ATBOffice/)** integriert ATBOffice in die Paketverwaltung Ihrer Distribution, sodass künftige Releases automatisch mit Ihren Systemupdates aktualisiert werden.

#### Ubuntu / Debian / Linux Mint / Deepin (`apt` — `amd64` & `arm64`)

1. Signierschlüssel und Repository-Quelle einmalig hinzufügen:
   ```bash
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.gpg | sudo tee /usr/share/keyrings/atboffice.gpg >/dev/null
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.sources | sudo tee /etc/apt/sources.list.d/atboffice.sources >/dev/null
   ```

2. ATBOffice installieren:
   ```bash
   sudo apt update
   sudo apt install atboffice
   ```

- **Aktualisieren**: `sudo apt update && sudo apt upgrade`
- **Deinstallieren**: `sudo apt remove atboffice`

#### Fedora / RHEL / Rocky Linux / AlmaLinux (`dnf` — `x86_64` & `aarch64`)

1. Repository-Definition hinzufügen und ATBOffice installieren (`dnf` importiert und prüft den GPG-Schlüssel bei der ersten Installation automatisch):
   ```bash
   sudo curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.repo -o /etc/yum.repos.d/atboffice.repo
   sudo dnf install atboffice
   ```

- **Aktualisieren**: `sudo dnf upgrade`
- **Deinstallieren**: `sudo dnf remove atboffice`

#### openSUSE (`zypper` — `x86_64` & `aarch64`)

1. Signierschlüssel importieren, Repository hinzufügen und ATBOffice installieren:
   ```bash
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper addrepo -f https://aitobox.github.io/ATBOffice/atboffice.repo
   sudo zypper refresh
   sudo zypper install atboffice
   ```

- **Aktualisieren**: `sudo zypper update atboffice`
- **Deinstallieren**: `sudo zypper remove atboffice`

#### Arch Linux / Manjaro / EndeavourOS (`x86_64`)

- **Über AUR-Helfer** (`atboffice-bin`):
  ```bash
  yay -S atboffice-bin    # or: paru -S atboffice-bin
  ```

- **Direkt aus einer Release-`PKGBUILD` bauen** (`PKGBUILD` von [GitHub Releases](https://github.com/aitobox/ATBOffice/releases) in ein leeres Verzeichnis herunterladen):
  ```bash
  makepkg -si
  ```

- **Aktualisieren**: `yay -Syu` (oder `makepkg -si` mit der neuesten `PKGBUILD` erneut ausführen)
- **Deinstallieren**: `sudo pacman -R atboffice-bin`

### 3.2 Manuelle Paket-Downloads & Installation

Wenn Sie offline installieren möchten, keine externen Repositories hinzufügen können oder keine Root-Rechte besitzen (portables AppImage / `.tar.gz`), laden Sie das passende Paket für Ihre Distribution und CPU-Architektur herunter unter:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Download-Mirror**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)

*(Prüfen Sie Ihre Architektur mit `uname -m`: `x86_64` entspricht `amd64` / `x86_64`; `aarch64` entspricht `arm64` / `aarch64`.)*

1. **Lokales `.deb`-Paket für Debian / Ubuntu** (`x86_64` oder `arm64`):
   ```bash
   sudo apt update
   sudo apt install ./ATBOffice-<version>-linux-x86_64.deb    # or -linux-arm64.deb on ARM64
   ```
   Installiert das Paket `atboffice` nach `/opt/atboffice`, stellt `atboffice` unter `/usr/bin/atboffice` bereit und registriert das Starter-Symbol im Desktop-Menü.

2. **Lokales `.rpm`-Paket für Fedora / RHEL / openSUSE** (`x86_64` oder `arm64`):
   ```bash
   # Fedora / RHEL / Rocky / AlmaLinux
   sudo dnf install ./ATBOffice-<version>-linux-x86_64.rpm    # or -linux-arm64.rpm on ARM64

   # openSUSE (import the GPG key first for signed RPM verification)
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper install ./ATBOffice-<version>-linux-x86_64.rpm    # or -linux-arm64.rpm on ARM64
   ```
   *Tipp: Bevorzugen Sie `dnf` oder `zypper` gegenüber dem direkten `rpm -i`, damit gemeinsame Desktop-Abhängigkeiten (`libxcb-cursor`, `mesa-libGL` usw.) automatisch aufgelöst werden.*

3. **Portables AppImage** (`x86_64`, keine Root-Rechte erforderlich):
   ```bash
   chmod +x ATBOffice-<version>-linux-x86_64.AppImage
   ./ATBOffice-<version>-linux-x86_64.AppImage
   ```
   Falls Ihrem System FUSE 2 (`libfuse2` / `libfuse2t64`) fehlt, starten Sie es ohne FUSE:
   ```bash
   ./ATBOffice-<version>-linux-x86_64.AppImage --appimage-extract-and-run
   ```

4. **Portables Binär-Archiv (`.tar.gz` — `x86_64` & `arm64`, keine Root-Rechte erforderlich)**:
   ```bash
   tar -xzf ATBOffice-<version>-linux-x86_64.tar.gz    # or -linux-arm64.tar.gz
   ./ATBOffice-<version>-linux-x86_64/bin/atboffice
   ```
   Das Archiv bündelt Python, Qt 6 sowie XCB-Bibliotheken (einschließlich `libxcb-cursor`), sodass es auch auf schlanken Systemen direkt läuft. Optional: Verlinken Sie `./bin/atboffice` nach `~/.local/bin/atboffice` (oder `/usr/local/bin/atboffice`) und kopieren Sie `atboffice.desktop` / `atboffice.svg` nach `~/.local/share/`.

5. **Prüfsummen überprüfen & Aktualisieren**:
   - Prüfen Sie jedes heruntergeladene Paket vor der Installation mit der passenden `.sha256`-Datei (oder `sha256sum -c --ignore-missing checksums.txt`):
     ```bash
     sha256sum -c ATBOffice-<version>-linux-x86_64.tar.gz.sha256
     ```

   - **Updates**: Portable `.AppImage`-Builds unterstützen **In-App-Updates** (**Nach Updates suchen** im Startcenter oder **Hilfe → Nach Updates suchen**, per SHA-256 verifiziert). `.deb`-, `.rpm`- und AUR-Installationen werden sauber über `apt`, `dnf`, `zypper` bzw. `yay` / `makepkg` aktualisiert; portable `.tar.gz`-Archive aktualisieren Sie durch Entpacken des neueren Release-Archivs.

---

## 4. Aus dem Quellcode installieren (Python 3.12+) { #install-from-source }

Der Start aus dem Quellcode funktioniert auf **macOS** (Apple Silicon und Intel `x86_64`), **Windows** und **Linux** mit **Python 3.12 oder neuer**:

```bash
git clone https://github.com/aitobox/ATBOffice.git
cd ATBOffice

python -m venv .venv
# Activate your virtual environment:
#   macOS / Linux:        source .venv/bin/activate
#   Windows (PowerShell): .venv\Scripts\Activate.ps1

python -m pip install -e .
```

Alle vorkompilierten Pakete aus den Abschnitten 1–3 enthalten den [KI-Assistenten (MCP-Server)](mcp.md) bereits. Bei der Installation aus dem Quellcode aktivieren Sie ihn mit dem optionalen Extra `mcp`:

```bash
python -m pip install -e ".[mcp]"
```

Starten Sie das einheitliche Startcenter oder einen der Editoren direkt:

```bash
atboffice            # Start Center (or: python -m atboffice)
atboffice-quire      # Quire — Word Processor
atboffice-ledger     # Ledger — Spreadsheet
atboffice-lectern    # Lectern — Presentations
```

---

## 5. Übersicht der Paketbenennung

Alle herunterladbaren Release-Pakete für macOS, Windows und Linux folgen dem einheitlichen Muster **`ATBOffice-<version>-<platform>-<arch>.<ext>`** (während interne Debian-/RPM-Metadaten den Paketnamen `atboffice` verwenden, sodass Befehle wie `sudo apt install atboffice` und `sudo dnf install atboffice` über alle Versionen hinweg gleich bleiben).

| Dateiname auf GitHub Releases | Plattform | Architektur | Format / Zweck |
|---|---|---|---|
| `ATBOffice-<ver>-macos-arm64.dmg` | macOS 12+ | Apple Silicon (`arm64`) | Signierter & notarisierter eigenständiger macOS-Disk-Image-Installer |
| `ATBOffice-<ver>-macos-arm64-mas.pkg` | macOS 12+ | Apple Silicon (`arm64`) | Signiertes Mac App Store-Einreichungspaket *(nur für den Upload per Apple Transporter / App Store Connect — nicht für die direkte Endbenutzer-Installation)* |
| `ATBOffice-<ver>-windows-x64-setup.exe` | Windows 10/11 | `x64` (`x86_64`) | Ein-Klick-Windows-Setup-Installer (empfohlen für geführte Einrichtung & Verknüpfungen) |
| `ATBOffice-<ver>-windows-x64.zip` | Windows 10/11 | `x64` (`x86_64`) | Portables Windows-Archiv (`ATBOffice/atboffice.exe`, kein Installer erforderlich) |
| `ATBOffice-<ver>-linux-x86_64.AppImage` | Linux | `x86_64` | Einzeldatei-AppImage, portabel (unterstützt In-App-Updates) |
| `ATBOffice-<ver>-linux-x86_64.tar.gz` | Linux | `x86_64` | Portables Archiv zum Entpacken und Starten |
| `ATBOffice-<ver>-linux-arm64.tar.gz` | Linux | `arm64` / `aarch64` | Portables Archiv zum Entpacken und Starten |
| `ATBOffice-<ver>-linux-x86_64.deb` | Debian / Ubuntu | `x86_64` (`amd64`) | Natives `.deb`-Paket (Paketname: `atboffice`) |
| `ATBOffice-<ver>-linux-arm64.deb` | Debian / Ubuntu | `arm64` (`aarch64`) | Natives `.deb`-Paket (Paketname: `atboffice`) |
| `ATBOffice-<ver>-linux-x86_64.rpm` | Fedora / RHEL / openSUSE | `x86_64` | GPG-signiertes natives `.rpm`-Paket (Paketname: `atboffice`) |
| `ATBOffice-<ver>-linux-arm64.rpm` | Fedora / RHEL / openSUSE | `arm64` (`aarch64`) | GPG-signiertes natives `.rpm`-Paket (Paketname: `atboffice`) |
| `PKGBUILD`, `.SRCINFO` | Arch Linux | `x86_64` | AUR- (`atboffice-bin`) / `makepkg`-Bauvorschrift (verwendet `linux-x86_64.tar.gz`) |
| `*.sha256`, `*.sig`, `checksums.txt`, `latest.json` | Alle | Alle | SHA-256-Prüfsummen, Ed25519-Linux-Signaturen und integriertes Updater-Manifest |
| `Packages`, `Packages.gz`, `Release`, `Release.gpg`, `InRelease`, `atboffice.gpg`, `atboffice.asc` | Linux (APT / RPM) | `amd64`, `arm64` | GPG-signierte Flat-APT-Repository-Metadaten & öffentliche Signierschlüssel (werden automatisch von `apt` / `zypper` verwendet; manuelle Downloader können diese ignorieren) |
