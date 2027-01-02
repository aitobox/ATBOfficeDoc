# Télécharger et installer ATBOffice

Merci pour votre intérêt pour ATBOffice ! ATBOffice est disponible sous forme de paquets natifs précompilés pour **macOS** (`arm64` Apple Silicon), **Windows** (`x64`) et **Linux** (`x86_64` et `arm64` / `aarch64`), et peut également être exécuté directement depuis le **code source Python 3.12+** sur n'importe quel système de bureau. Choisissez ci-dessous la section correspondant à votre système d'exploitation.

---

## 1. macOS

> [!IMPORTANT]
> **Configuration système et architecture requises**
>
> - **Installateur DMG autonome** : Image **`arm64` DMG** native pour Apple Silicon (M1 / M2 / M3 / M4), compatible avec **macOS 12.0 (Monterey) ou ultérieur**. Signée avec un Apple Developer ID et notariée par Apple.
> - **Édition Mac App Store** : Actuellement **en cours de révision (bientôt disponible)** pour les Mac Apple Silicon (`arm64`).
> - **Mac Intel (`x86_64`)** : Aucun paquet Intel précompilé n'est publié ; les utilisateurs de Mac Intel peuvent exécuter ATBOffice directement depuis le code source Python 3.12+ (voir [Section 4](#install-from-source)).

| Configuration de votre Mac | Option recommandée | OS minimum |
| :--- | :--- | :--- |
| **Apple Silicon (M1 / M2 / M3 / M4)** + macOS 12.0 ou ultérieur | **`macos-arm64` DMG** autonome (Recommandé) ou **Mac App Store** *(Bientôt disponible)* | macOS 12.0 |
| **Intel (`x86_64`)** | [Installer depuis le code source (Python 3.12+)](#install-from-source) | macOS 12.0+ (Python 3.12+) |

*Astuce : vous ne savez pas quelle puce ou version de macOS vous utilisez ? Cliquez sur ** > À propos de ce Mac** en haut à gauche pour vérifier votre puce/processeur et votre version de macOS.*

### 1.1 Installateur DMG autonome (Recommandé)

Téléchargez le DMG Apple Silicon signé et notarié depuis l'un des canaux ci-dessous :

- **GitHub Releases** : [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Miroir de téléchargement** : [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-macos-arm64.dmg`** : Pour les Mac Apple Silicon (M1 / M2 / M3 / M4) (macOS 12.0+)

1. Double-cliquez sur `ATBOffice-<version>-macos-arm64.dmg` pour monter l'image disque.
2. Faites glisser **ATBOffice.app** dans votre dossier **Applications**.
3. Éjectez l'image disque et lancez **ATBOffice** depuis `/Applications` ou le Launchpad.

- **Signature, mises à jour et IA (MCP)** : Les versions DMG directes sont **signées et notariées** par Apple, incluent le **[serveur Assistant IA (MCP)](mcp.md)** intégré et prennent en charge les **mises à jour intégrées** (**Rechercher des mises à jour** dans le Centre de démarrage ou **Aide → Rechercher des mises à jour**).
- **Vérifier la somme de contrôle (facultatif)** :
  ```bash
  shasum -a 256 -c ATBOffice-<version>-macos-arm64.dmg.sha256
  ```

### 1.2 Mac App Store *(Bientôt disponible — en cours de révision)*

L'édition **Mac App Store** d'ATBOffice est actuellement en cours de révision et sera bientôt disponible sur le Mac App Store officiel pour les Mac Apple Silicon, offrant des mises à jour automatiques via l'App Store et la protection native App Sandbox de macOS.

*Remarque : Les versions Mac App Store s'exécutent dans le bac à sable Apple App Sandbox — les mises à jour sont livrées exclusivement via l'App Store, et les vérifications de mise à jour GitHub intégrées ainsi que le [serveur Assistant IA (MCP)](mcp.md) local sont désactivés dans les versions du Store. Ne téléchargez **pas** `ATBOffice-<version>-macos-arm64-mas.pkg` depuis GitHub Releases pour une installation manuelle ; ce fichier est signé uniquement pour l'envoi via Apple Transporter vers App Store Connect.*

---

## 2. Windows

ATBOffice est proposé en deux formats autonomes pour **Windows 64 bits (`x64` / `x86_64`, Windows 10 ou Windows 11)** : l'**installateur `.exe` en un clic (recommandé)** et l'**archive portable `.zip`**. Les deux embarquent Python, Qt 6, les polices CJK, les dictionnaires orthographiques et le [serveur Assistant IA (MCP)](mcp.md) — aucune installation d'environnement supplémentaire n'est requise.

| Option | Idéal pour | Nom du fichier |
| :--- | :--- | :--- |
| **Installateur en un clic (`.exe`, Recommandé)** | Utilisateurs au quotidien : assistant d'installation guidé, raccourcis et désinstallation standard dans les Paramètres Windows | `ATBOffice-<version>-windows-x64-setup.exe` |
| **Archive ZIP portable (`.zip`)** | Utilisateurs avancés ou usage sans installation : extraire et exécuter depuis un dossier personnalisé ou une clé USB | `ATBOffice-<version>-windows-x64.zip` |

### 2.1 Installateur en un clic (`.exe`, Recommandé)

Téléchargez l'installateur Windows depuis l'un des canaux ci-dessous :

- **GitHub Releases** : [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Miroir de téléchargement** : [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64-setup.exe`** : Assistant d'installation en un clic pour Windows 64 bits (`x64`)

1. Double-cliquez sur `ATBOffice-<version>-windows-x64-setup.exe` pour lancer l'assistant d'installation.
2. Suivez les instructions pour terminer l'installation (crée des raccourcis dans le menu Démarrer, un raccourci facultatif sur le Bureau et une désinstallation standard dans **Paramètres → Applications**).
3. Lancez **ATBOffice** depuis le raccourci du Bureau ou le menu Démarrer.

- **Vérifier la somme de contrôle et SmartScreen** :
  - Vérifiez l'installateur dans PowerShell avant de l'exécuter et comparez l'empreinte à son fichier `.sha256` associé ou à `checksums.txt` :
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64-setup.exe -Algorithm SHA256
    ```

  - Si Windows SmartScreen affiche *« Windows a protégé votre ordinateur »* au premier lancement, vérifiez l'empreinte SHA-256 ci-dessus, puis cliquez sur **Informations complémentaires → Exécuter quand même**.
- **Mises à jour** : Prend en charge les **mises à jour intégrées** (**Rechercher des mises à jour** dans le Centre de démarrage ou **Aide → Rechercher des mises à jour**, vérifiées via SHA-256).

### 2.2 Archive ZIP portable (`x64`)

Téléchargez l'archive Windows portable depuis l'un des canaux ci-dessous :

- **GitHub Releases** : [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Miroir de téléchargement** : [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64.zip`** : Archive portable pour Windows 64 bits (`x64`)

1. Extrayez `ATBOffice-<version>-windows-x64.zip` dans un **dossier accessible en écriture par l'utilisateur**, tel que `%LOCALAPPDATA%\ATBOffice` ou `D:\Apps\ATBOffice`.
   *(Évitez les répertoires protégés par les droits administrateur tels que `C:\Program Files\` afin que les mises à jour intégrées puissent s'exécuter sans demande d'autorisation.)*
2. Ouvrez le dossier `ATBOffice` extrait et double-cliquez sur **`atboffice.exe`**.
3. *(Facultatif)* Faites un clic droit sur `atboffice.exe` et choisissez **Épingler à la barre des tâches** ou **Envoyer vers → Bureau (créer un raccourci)** pour un accès rapide.

- **Vérifier la somme de contrôle et SmartScreen** :
  - Vérifiez l'archive dans PowerShell avant le premier lancement et comparez l'empreinte à `ATBOffice-<version>-windows-x64.zip.sha256` ou `checksums.txt` :
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64.zip -Algorithm SHA256
    ```

  - Si Windows SmartScreen affiche *« Windows a protégé votre ordinateur »* au premier lancement, vérifiez l'empreinte SHA-256 ci-dessus, puis cliquez sur **Informations complémentaires → Exécuter quand même**.
- **Mises à jour** : Prend en charge les **mises à jour intégrées** (**Rechercher des mises à jour** dans le Centre de démarrage ou **Aide → Rechercher des mises à jour**, vérifiées via SHA-256) lorsqu'elle est extraite dans un dossier accessible en écriture.

---

## 3. Linux

ATBOffice fonctionne nativement sur **Wayland** et **X11** (`QT_QPA_PLATFORM` vaut `wayland;xcb` par défaut ; définissez `QT_QPA_PLATFORM=xcb` pour forcer X11) sur les distributions Linux **`x86_64`** (`amd64`) et **`arm64`** (`aarch64`) :

- **`x86_64` (`amd64`)** : `glibc >= 2.28`, `libstdc++` (`GLIBCXX >= 3.4.25`) — Ubuntu 20.04+, Debian 10+, Fedora 36+, RHEL / AlmaLinux / Rocky Linux 8+, openSUSE Leap 15+, Arch Linux.
- **`arm64` (`aarch64`)** : `glibc >= 2.31`, `libstdc++` (`GLIBCXX >= 3.4.28`) — Ubuntu 20.04+, Debian 11+, Raspberry Pi OS Bullseye+, Fedora 36+, RHEL / AlmaLinux / Rocky Linux 9+, Arch Linux ARM.

### 3.1 Installer via les dépôts officiels de paquets (Recommandé)

L'installation depuis nos dépôts signés GPG sur **[aitobox.github.io/ATBOffice](https://aitobox.github.io/ATBOffice/)** intègre ATBOffice au gestionnaire de paquets de votre distribution afin que les futures versions se mettent à jour automatiquement avec le système.

#### Ubuntu / Debian / Linux Mint / Deepin (`apt` — `amd64` & `arm64`)

1. Ajoutez la clé de signature et la source du dépôt une seule fois :
   ```bash
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.gpg | sudo tee /usr/share/keyrings/atboffice.gpg >/dev/null
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.sources | sudo tee /etc/apt/sources.list.d/atboffice.sources >/dev/null
   ```

2. Installez ATBOffice :
   ```bash
   sudo apt update
   sudo apt install atboffice
   ```

- **Mettre à jour** : `sudo apt update && sudo apt upgrade`
- **Désinstaller** : `sudo apt remove atboffice`

#### Fedora / RHEL / Rocky Linux / AlmaLinux (`dnf` — `x86_64` & `aarch64`)

1. Ajoutez la définition du dépôt et installez ATBOffice (`dnf` importe et vérifie automatiquement la clé GPG à la première installation) :
   ```bash
   sudo curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.repo -o /etc/yum.repos.d/atboffice.repo
   sudo dnf install atboffice
   ```

- **Mettre à jour** : `sudo dnf upgrade`
- **Désinstaller** : `sudo dnf remove atboffice`

#### openSUSE (`zypper` — `x86_64` & `aarch64`)

1. Importez la clé de signature, ajoutez le dépôt et installez ATBOffice :
   ```bash
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper addrepo -f https://aitobox.github.io/ATBOffice/atboffice.repo
   sudo zypper refresh
   sudo zypper install atboffice
   ```

- **Mettre à jour** : `sudo zypper update atboffice`
- **Désinstaller** : `sudo zypper remove atboffice`

#### Arch Linux / Manjaro / EndeavourOS (`x86_64`)

- **Via un assistant AUR** (`atboffice-bin`) :
  ```bash
  yay -S atboffice-bin    # or: paru -S atboffice-bin
  ```

- **Compiler directement depuis un `PKGBUILD` de version** (téléchargez `PKGBUILD` depuis [GitHub Releases](https://github.com/aitobox/ATBOffice/releases) dans un répertoire vide) :
  ```bash
  makepkg -si
  ```

- **Mettre à jour** : `yay -Syu` (ou relancez `makepkg -si` avec le dernier `PKGBUILD`)
- **Désinstaller** : `sudo pacman -R atboffice-bin`

### 3.2 Téléchargement et installation manuels des paquets

Si vous préférez une installation hors ligne, ne pouvez pas ajouter de dépôts externes ou n'avez pas les droits root (AppImage / `.tar.gz` portables), téléchargez le paquet correspondant à votre distribution et à votre architecture processeur depuis :

- **GitHub Releases** : [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Miroir de téléchargement** : [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)

*(Vérifiez votre architecture avec `uname -m` : `x86_64` correspond à `amd64` / `x86_64` ; `aarch64` correspond à `arm64` / `aarch64`.)*

1. **Paquet `.deb` local pour Debian / Ubuntu** (`x86_64` ou `arm64`) :
   ```bash
   sudo apt update
   sudo apt install ./ATBOffice-<version>-linux-x86_64.deb    # or -linux-arm64.deb on ARM64
   ```
   Installe le paquet `atboffice` dans `/opt/atboffice`, expose `atboffice` dans `/usr/bin/atboffice` et enregistre l'icône du lanceur de bureau.

2. **Paquet `.rpm` local pour Fedora / RHEL / openSUSE** (`x86_64` ou `arm64`) :
   ```bash
   # Fedora / RHEL / Rocky / AlmaLinux
   sudo dnf install ./ATBOffice-<version>-linux-x86_64.rpm    # or -linux-arm64.rpm on ARM64

   # openSUSE (import the GPG key first for signed RPM verification)
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper install ./ATBOffice-<version>-linux-x86_64.rpm    # or -linux-arm64.rpm on ARM64
   ```
   *Astuce : préférez `dnf` ou `zypper` à `rpm -i` afin que les dépendances graphiques partagées (`libxcb-cursor`, `mesa-libGL`, etc.) soient résolues automatiquement.*

3. **AppImage portable** (`x86_64`, sans droits root) :
   ```bash
   chmod +x ATBOffice-<version>-linux-x86_64.AppImage
   ./ATBOffice-<version>-linux-x86_64.AppImage
   ```
   Si votre système ne dispose pas de FUSE 2 (`libfuse2` / `libfuse2t64`), exécutez sans FUSE :
   ```bash
   ./ATBOffice-<version>-linux-x86_64.AppImage --appimage-extract-and-run
   ```

4. **Archive binaire portable (`.tar.gz` — `x86_64` & `arm64`, sans droits root)** :
   ```bash
   tar -xzf ATBOffice-<version>-linux-x86_64.tar.gz    # or -linux-arm64.tar.gz
   ./ATBOffice-<version>-linux-x86_64/bin/atboffice
   ```
   L'archive inclut Python, Qt 6 et les bibliothèques XCB (dont `libxcb-cursor`), ce qui lui permet de fonctionner sur place même sur des systèmes minimaux. Facultatif : créez un lien symbolique de `./bin/atboffice` vers `~/.local/bin/atboffice` (ou `/usr/local/bin/atboffice`) et copiez `atboffice.desktop` / `atboffice.svg` dans `~/.local/share/`.

5. **Vérification des sommes de contrôle et mises à jour** :
   - Vérifiez tout paquet téléchargé avant l'installation à l'aide de son fichier `.sha256` correspondant (ou `sha256sum -c --ignore-missing checksums.txt`) :
     ```bash
     sha256sum -c ATBOffice-<version>-linux-x86_64.tar.gz.sha256
     ```

   - **Mises à jour** : Les versions portables `.AppImage` prennent en charge les **mises à jour intégrées** (**Rechercher des mises à jour** dans le Centre de démarrage ou **Aide → Rechercher des mises à jour**, vérifiées via SHA-256). Les installations `.deb`, `.rpm` et AUR se mettent à jour proprement via `apt`, `dnf`, `zypper` ou `yay` / `makepkg`, tandis que les archives portables `.tar.gz` se mettent à jour en extrayant une archive plus récente.

---

## 4. Installer depuis le code source (Python 3.12+) { #install-from-source }

L'exécution depuis le code source fonctionne sur **macOS** (Apple Silicon et Intel `x86_64`), **Windows** et **Linux** avec **Python 3.12 ou supérieur** :

```bash
git clone https://github.com/aitobox/ATBOffice.git
cd ATBOffice

python -m venv .venv
# Activate your virtual environment:
#   macOS / Linux:        source .venv/bin/activate
#   Windows (PowerShell): .venv\Scripts\Activate.ps1

python -m pip install -e .
```

Tous les paquets précompilés des sections 1 à 3 embarquent déjà le [serveur Assistant IA (MCP)](mcp.md). Lors d'une installation depuis le code source, activez-le avec l'extra optionnel `mcp` :

```bash
python -m pip install -e ".[mcp]"
```

Lancez le Centre de démarrage unifié ou n'importe quel éditeur autonome directement :

```bash
atboffice            # Start Center (or: python -m atboffice)
atboffice-quire      # Quire — Word Processor
atboffice-ledger     # Ledger — Spreadsheet
atboffice-lectern    # Lectern — Presentations
```

---

## 5. Guide de nommage des paquets de version

Tous les paquets téléchargeables sur macOS, Windows et Linux suivent la convention unifiée **`ATBOffice-<version>-<plateforme>-<arch>.<ext>`** (tandis que les métadonnées internes Debian/RPM utilisent le nom de paquet `atboffice`, de sorte que des commandes telles que `sudo apt install atboffice` et `sudo dnf install atboffice` restent cohérentes d'une version à l'autre).

| Nom du fichier sur GitHub Releases | Plateforme | Architecture | Format / Usage |
|---|---|---|---|
| `ATBOffice-<ver>-macos-arm64.dmg` | macOS 12+ | Apple Silicon (`arm64`) | Installateur image disque macOS autonome signé et notarié |
| `ATBOffice-<ver>-macos-arm64-mas.pkg` | macOS 12+ | Apple Silicon (`arm64`) | Paquet signé de soumission Mac App Store *(uniquement pour l'envoi via Apple Transporter / App Store Connect — pas pour une installation directe)* |
| `ATBOffice-<ver>-windows-x64-setup.exe` | Windows 10/11 | `x64` (`x86_64`) | Installateur Windows en un clic (recommandé pour la configuration guidée et les raccourcis) |
| `ATBOffice-<ver>-windows-x64.zip` | Windows 10/11 | `x64` (`x86_64`) | Archive Windows portable (`ATBOffice/atboffice.exe`, sans installation requise) |
| `ATBOffice-<ver>-linux-x86_64.AppImage` | Linux | `x86_64` | AppImage portable autonome en un fichier (prend en charge les mises à jour intégrées) |
| `ATBOffice-<ver>-linux-x86_64.tar.gz` | Linux | `x86_64` | Archive portable à extraire et exécuter |
| `ATBOffice-<ver>-linux-arm64.tar.gz` | Linux | `arm64` / `aarch64` | Archive portable à extraire et exécuter |
| `ATBOffice-<ver>-linux-x86_64.deb` | Debian / Ubuntu | `x86_64` (`amd64`) | Paquet natif `.deb` (nom de paquet : `atboffice`) |
| `ATBOffice-<ver>-linux-arm64.deb` | Debian / Ubuntu | `arm64` (`aarch64`) | Paquet natif `.deb` (nom de paquet : `atboffice`) |
| `ATBOffice-<ver>-linux-x86_64.rpm` | Fedora / RHEL / openSUSE | `x86_64` | Paquet natif `.rpm` signé GPG (nom de paquet : `atboffice`) |
| `ATBOffice-<ver>-linux-arm64.rpm` | Fedora / RHEL / openSUSE | `arm64` (`aarch64`) | Paquet natif `.rpm` signé GPG (nom de paquet : `atboffice`) |
| `PKGBUILD`, `.SRCINFO` | Arch Linux | `x86_64` | Recette de compilation AUR (`atboffice-bin`) / `makepkg` (utilise `linux-x86_64.tar.gz`) |
| `*.sha256`, `*.sig`, `checksums.txt`, `latest.json` | Toutes | Toutes | Sommes de contrôle SHA-256, signatures Linux Ed25519 et manifeste du programme de mise à jour intégré |
| `Packages`, `Packages.gz`, `Release`, `Release.gpg`, `InRelease`, `atboffice.gpg`, `atboffice.asc` | Linux (APT / RPM) | `amd64`, `arm64` | Métadonnées du dépôt APT plat signées GPG et clés publiques (utilisées automatiquement par `apt` / `zypper` ; à ignorer en téléchargement manuel) |
