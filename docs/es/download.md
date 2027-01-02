# Descarga e instalación de ATBOffice

Gracias por tu interés en ATBOffice. ATBOffice está disponible como paquetes nativos precompilados para **macOS** (`arm64` Apple Silicon), **Windows** (`x64`) y **Linux** (`x86_64` y `arm64` / `aarch64`), y también puede ejecutarse directamente desde el **código fuente con Python 3.12+** en cualquier plataforma de escritorio. Elige abajo la sección correspondiente a tu sistema operativo.

---

## 1. macOS

> [!IMPORTANT]
> **Requisitos del sistema y arquitectura**
>
> - **Instalador DMG independiente**: **`arm64` DMG** nativo para Apple Silicon (M1 / M2 / M3 / M4), compatible con **macOS 12.0 (Monterey) o posterior**. Firmado con Apple Developer ID y notarizado por Apple.
> - **Edición de Mac App Store**: actualmente **en revisión (próximamente)** para Macs con Apple Silicon (`arm64`).
> - **Macs Intel (`x86_64`)**: no se publican paquetes precompilados para Intel; los usuarios de Mac Intel pueden ejecutar ATBOffice directamente desde el código fuente con Python 3.12+ (consulta la [Sección 4](#install-from-source)).

| Configuración de tu Mac | Opción recomendada | Sistema operativo mínimo |
| :--- | :--- | :--- |
| **Apple Silicon (M1 / M2 / M3 / M4)** + macOS 12.0 o posterior | **`macos-arm64` DMG** independiente (Recomendado) o **Mac App Store** *(Próximamente)* | macOS 12.0 |
| **Intel (`x86_64`)** | [Instalar desde el código fuente (Python 3.12+)](#install-from-source) | macOS 12.0+ (Python 3.12+) |

*Consejo: ¿no sabes qué chip o versión de macOS tienes? Haz clic en ** > Acerca de esta Mac** en la esquina superior izquierda para ver el chip/procesador y la versión de macOS.*

### 1.1 Instalador DMG independiente (Recomendado)

Descarga el DMG firmado y notarizado para Apple Silicon desde cualquiera de los dos canales siguientes:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Espejo de descarga**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-macos-arm64.dmg`**: para Macs con Apple Silicon (M1 / M2 / M3 / M4) (macOS 12.0+)

1. Haz doble clic en `ATBOffice-<version>-macos-arm64.dmg` para montar la imagen de disco.
2. Arrastra **ATBOffice.app** a tu carpeta **Aplicaciones**.
3. Expulsa la imagen de disco y abre **ATBOffice** desde `/Applications` o Launchpad.

- **Firma, actualizaciones e IA (MCP)**: las versiones DMG directas están **firmadas y notarizadas** por Apple, incluyen el **[servidor Asistente de IA (MCP)](mcp.md)** integrado y admiten **actualizaciones dentro de la app** (**Buscar actualizaciones** en el Centro de inicio o **Ayuda → Buscar actualizaciones**).
- **Verificar suma de comprobación (opcional)**:
  ```bash
  shasum -a 256 -c ATBOffice-<version>-macos-arm64.dmg.sha256
  ```

### 1.2 Mac App Store *(Próximamente — en revisión)*

La edición de **Mac App Store** de ATBOffice está actualmente en revisión y pronto estará disponible en la Mac App Store oficial para Macs con Apple Silicon, ofreciendo actualizaciones automáticas de la App Store y protección nativa del App Sandbox de macOS.

*Nota: las compilaciones de Mac App Store se ejecutan dentro del Apple App Sandbox: las actualizaciones se entregan exclusivamente mediante la App Store, y tanto las comprobaciones de actualización de GitHub dentro de la app como el [servidor local Asistente de IA (MCP)](mcp.md) están desactivados en las compilaciones de la tienda. **No** descargues `ATBOffice-<version>-macos-arm64-mas.pkg` desde GitHub Releases para instalación manual; ese archivo está firmado únicamente para su envío mediante Apple Transporter a App Store Connect.*

---

## 2. Windows

ATBOffice se distribuye en dos formatos autónomos para **Windows de 64 bits (`x64` / `x86_64`, Windows 10 o Windows 11)**: el **instalador `.exe` de un clic (recomendado)** y el **archivo portátil `.zip`**. Ambos incluyen Python, Qt 6, fuentes CJK, diccionarios de ortografía y el [servidor Asistente de IA (MCP)](mcp.md), sin requerir ninguna configuración adicional de entorno de ejecución.

| Opción | Ideal para | Nombre de archivo |
| :--- | :--- | :--- |
| **Instalador de un clic (`.exe`, Recomendado)** | Usuarios cotidianos: asistente guiado, accesos directos y desinstalación estándar en la Configuración de Windows | `ATBOffice-<version>-windows-x64-setup.exe` |
| **Archivo ZIP portátil (`.zip`)** | Usuarios avanzados o flujos sin instalación: descomprime y ejecuta desde una carpeta personalizada o una unidad USB | `ATBOffice-<version>-windows-x64.zip` |

### 2.1 Instalador de un clic (`.exe`, Recomendado)

Descarga el instalador de Windows desde cualquiera de los dos canales siguientes:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Espejo de descarga**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64-setup.exe`**: asistente de instalación de un clic para Windows de 64 bits (`x64`)

1. Haz doble clic en `ATBOffice-<version>-windows-x64-setup.exe` para iniciar el asistente de instalación.
2. Sigue las instrucciones para terminar de instalar (crea accesos directos en el menú Inicio, acceso directo opcional en el escritorio y permite desinstalación estándar en **Configuración → Aplicaciones**).
3. Abre **ATBOffice** desde el acceso directo del escritorio o el menú Inicio.

- **Verificar suma de comprobación y SmartScreen**:
  - Verifica el instalador en PowerShell antes de ejecutarlo y compara el hash con su archivo `.sha256` o `checksums.txt`:
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64-setup.exe -Algorithm SHA256
    ```

  - Si Windows SmartScreen muestra *"Windows protegió su PC"* la primera vez que lo ejecutas, confirma el hash SHA-256 anterior y luego haz clic en **Más información → Ejecutar de todas formas**.

- **Actualizaciones**: admite **actualizaciones dentro de la app** (**Buscar actualizaciones** en el Centro de inicio o **Ayuda → Buscar actualizaciones**, verificadas con SHA-256).

### 2.2 Archivo ZIP portátil (`x64`)

Descarga el archivo portátil de Windows desde cualquiera de los dos canales siguientes:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Espejo de descarga**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64.zip`**: archivo portátil para Windows de 64 bits (`x64`)

1. Descomprime `ATBOffice-<version>-windows-x64.zip` en una **carpeta con permisos de escritura para tu usuario**, como `%LOCALAPPDATA%\ATBOffice` o `D:\Apps\ATBOffice`.
   *(Evita directorios protegidos de administrador como `C:\Program Files\` para que las actualizaciones integradas puedan ejecutarse sin pedir permisos.)*
2. Abre la carpeta `ATBOffice` extraída y haz doble clic en **`atboffice.exe`**.
3. *(Opcional)* Haz clic derecho en `atboffice.exe` y elige **Anclar a la barra de tareas** o **Enviar a → Escritorio (crear acceso directo)** para un acceso rápido.

- **Verificar suma de comprobación y SmartScreen**:
  - Verifica el archivo en PowerShell antes del primer inicio y compara el hash con `ATBOffice-<version>-windows-x64.zip.sha256` o `checksums.txt`:
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64.zip -Algorithm SHA256
    ```

  - Si Windows SmartScreen muestra *"Windows protegió su PC"* la primera vez que lo abres, confirma el hash SHA-256 anterior y luego haz clic en **Más información → Ejecutar de todas formas**.

- **Actualizaciones**: admite **actualizaciones dentro de la app** (**Buscar actualizaciones** en el Centro de inicio o **Ayuda → Buscar actualizaciones**, verificadas con SHA-256) cuando se descomprime en una carpeta con permisos de escritura.

---

## 3. Linux

ATBOffice se ejecuta de forma nativa en **Wayland** y **X11** (`QT_QPA_PLATFORM` usa `wayland;xcb` por defecto; define `QT_QPA_PLATFORM=xcb` para forzar X11) tanto en distribuciones Linux **`x86_64`** (`amd64`) como **`arm64`** (`aarch64`):

- **`x86_64` (`amd64`)**: `glibc >= 2.28`, `libstdc++` (`GLIBCXX >= 3.4.25`) — Ubuntu 20.04+, Debian 10+, Fedora 36+, RHEL / AlmaLinux / Rocky Linux 8+, openSUSE Leap 15+, Arch Linux.
- **`arm64` (`aarch64`)**: `glibc >= 2.31`, `libstdc++` (`GLIBCXX >= 3.4.28`) — Ubuntu 20.04+, Debian 11+, Raspberry Pi OS Bullseye+, Fedora 36+, RHEL / AlmaLinux / Rocky Linux 9+, Arch Linux ARM.

### 3.1 Instalar mediante repositorios oficiales de paquetes (Recomendado)

Instalar desde nuestros repositorios firmados con GPG en **[aitobox.github.io/ATBOffice](https://aitobox.github.io/ATBOffice/)** integra ATBOffice con el gestor de paquetes de tu distribución para que las futuras versiones se actualicen automáticamente junto con el sistema.

#### Ubuntu / Debian / Linux Mint / Deepin (`apt` — `amd64` y `arm64`)

1. Añade la clave de firma y la fuente del repositorio una sola vez:
   ```bash
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.gpg | sudo tee /usr/share/keyrings/atboffice.gpg >/dev/null
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.sources | sudo tee /etc/apt/sources.list.d/atboffice.sources >/dev/null
   ```

2. Instala ATBOffice:
   ```bash
   sudo apt update
   sudo apt install atboffice
   ```

- **Actualizar**: `sudo apt update && sudo apt upgrade`
- **Desinstalar**: `sudo apt remove atboffice`

#### Fedora / RHEL / Rocky Linux / AlmaLinux (`dnf` — `x86_64` y `aarch64`)

1. Añade la definición del repositorio e instala ATBOffice (`dnf` importa y verifica automáticamente la clave GPG en la primera instalación):
   ```bash
   sudo curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.repo -o /etc/yum.repos.d/atboffice.repo
   sudo dnf install atboffice
   ```

- **Actualizar**: `sudo dnf upgrade`
- **Desinstalar**: `sudo dnf remove atboffice`

#### openSUSE (`zypper` — `x86_64` y `aarch64`)

1. Importa la clave de firma, añade el repositorio e instala ATBOffice:
   ```bash
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper addrepo -f https://aitobox.github.io/ATBOffice/atboffice.repo
   sudo zypper refresh
   sudo zypper install atboffice
   ```

- **Actualizar**: `sudo zypper update atboffice`
- **Desinstalar**: `sudo zypper remove atboffice`

#### Arch Linux / Manjaro / EndeavourOS (`x86_64`)

- **Mediante asistente AUR** (`atboffice-bin`):
  ```bash
  yay -S atboffice-bin    # or: paru -S atboffice-bin
  ```

- **Compilar directamente desde un `PKGBUILD` de lanzamiento** (descarga `PKGBUILD` desde [GitHub Releases](https://github.com/aitobox/ATBOffice/releases) en una carpeta vacía):
  ```bash
  makepkg -si
  ```

- **Actualizar**: `yay -Syu` (o vuelve a ejecutar `makepkg -si` con el `PKGBUILD` más reciente)
- **Desinstalar**: `sudo pacman -R atboffice-bin`

### 3.2 Descarga e instalación manual de paquetes

Si prefieres instalar sin conexión, no puedes añadir repositorios externos o no tienes privilegios de administrador (AppImage / `.tar.gz` portátil), descarga el paquete correspondiente a tu distribución y arquitectura de CPU desde:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Espejo de descarga**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)

*(Comprueba tu arquitectura con `uname -m`: `x86_64` corresponde a `amd64` / `x86_64`; `aarch64` corresponde a `arm64` / `aarch64`.)*

1. **Paquete local `.deb` para Debian / Ubuntu** (`x86_64` o `arm64`):
   ```bash
   sudo apt update
   sudo apt install ./ATBOffice-<version>-linux-x86_64.deb    # or -linux-arm64.deb on ARM64
   ```
   Instala el paquete `atboffice` en `/opt/atboffice`, expone `atboffice` en `/usr/bin/atboffice` y registra el icono en el menú de aplicaciones.

2. **Paquete local `.rpm` para Fedora / RHEL / openSUSE** (`x86_64` o `arm64`):
   ```bash
   # Fedora / RHEL / Rocky / AlmaLinux
   sudo dnf install ./ATBOffice-<version>-linux-x86_64.rpm    # or -linux-arm64.rpm on ARM64

   # openSUSE (import the GPG key first for signed RPM verification)
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper install ./ATBOffice-<version>-linux-x86_64.rpm    # or -linux-arm64.rpm on ARM64
   ```
   *Consejo: prefiere `dnf` o `zypper` antes que `rpm -i` directo para que las dependencias compartidas de escritorio (`libxcb-cursor`, `mesa-libGL`, etc.) se resuelvan automáticamente.*

3. **AppImage portátil** (`x86_64`, sin necesidad de root):
   ```bash
   chmod +x ATBOffice-<version>-linux-x86_64.AppImage
   ./ATBOffice-<version>-linux-x86_64.AppImage
   ```
   Si tu sistema no cuenta con FUSE 2 (`libfuse2` / `libfuse2t64`), ejecútalo sin FUSE:
   ```bash
   ./ATBOffice-<version>-linux-x86_64.AppImage --appimage-extract-and-run
   ```

4. **Archivo binario portátil (`.tar.gz` — `x86_64` y `arm64`, sin necesidad de root)**:
   ```bash
   tar -xzf ATBOffice-<version>-linux-x86_64.tar.gz    # or -linux-arm64.tar.gz
   ./ATBOffice-<version>-linux-x86_64/bin/atboffice
   ```
   El archivo incluye Python, Qt 6 y bibliotecas auxiliares de XCB (incluida `libxcb-cursor`), por lo que funciona directamente incluso en sistemas mínimos. Opcional: crea un enlace simbólico de `./bin/atboffice` en `~/.local/bin/atboffice` (o `/usr/local/bin/atboffice`) y copia `atboffice.desktop` / `atboffice.svg` a `~/.local/share/`.

5. **Verificar sumas de comprobación y actualizar**:
   - Verifica cualquier paquete descargado antes de instalarlo usando su archivo `.sha256` correspondiente (o `sha256sum -c --ignore-missing checksums.txt`):
     ```bash
     sha256sum -c ATBOffice-<version>-linux-x86_64.tar.gz.sha256
     ```

   - **Actualizaciones**: los paquetes portátiles `.AppImage` admiten **actualizaciones dentro de la app** (**Buscar actualizaciones** en el Centro de inicio o **Ayuda → Buscar actualizaciones**, verificadas con SHA-256). Las instalaciones `.deb`, `.rpm` y AUR se actualizan limpiamente con `apt`, `dnf`, `zypper` o `yay` / `makepkg`, mientras que los archivos portátiles `.tar.gz` se actualizan descomprimiendo una versión más reciente.

---

## 4. Instalar desde el código fuente (Python 3.12+) { #install-from-source }

La ejecución desde el código fuente funciona en **macOS** (tanto Apple Silicon como Intel `x86_64`), **Windows** y **Linux** con **Python 3.12 o superior**:

```bash
git clone https://github.com/aitobox/ATBOffice.git
cd ATBOffice

python -m venv .venv
# Activate your virtual environment:
#   macOS / Linux:        source .venv/bin/activate
#   Windows (PowerShell): .venv\Scripts\Activate.ps1

python -m pip install -e .
```

Todos los paquetes precompilados de las Secciones 1–3 ya incluyen el [servidor Asistente de IA (MCP)](mcp.md). Al instalar desde el código fuente, actívalo con el extra opcional `mcp`:

```bash
python -m pip install -e ".[mcp]"
```

Inicia el Centro de inicio unificado o cualquier editor independiente directamente:

```bash
atboffice            # Start Center (or: python -m atboffice)
atboffice-quire      # Quire — Word Processor
atboffice-ledger     # Ledger — Spreadsheet
atboffice-lectern    # Lectern — Presentations
```

---

## 5. Guía de nombres de los paquetes de lanzamiento

Todos los paquetes descargables de macOS, Windows y Linux siguen la convención unificada **`ATBOffice-<version>-<platform>-<arch>.<ext>`** (mientras que los metadatos internos de Debian/RPM usan el nombre de paquete `atboffice`, para que comandos como `sudo apt install atboffice` y `sudo dnf install atboffice` se mantengan iguales entre versiones).

| Nombre de archivo en GitHub Releases | Plataforma | Arquitectura | Formato / Propósito |
|---|---|---|---|
| `ATBOffice-<ver>-macos-arm64.dmg` | macOS 12+ | Apple Silicon (`arm64`) | Instalador de imagen de disco macOS independiente, firmado y notarizado |
| `ATBOffice-<ver>-macos-arm64-mas.pkg` | macOS 12+ | Apple Silicon (`arm64`) | Paquete firmado para envío a Mac App Store *(solo para subida mediante Apple Transporter / App Store Connect — no es para instalación directa)* |
| `ATBOffice-<ver>-windows-x64-setup.exe` | Windows 10/11 | `x64` (`x86_64`) | Instalador de Windows de un clic (recomendado para configuración guiada y accesos directos) |
| `ATBOffice-<ver>-windows-x64.zip` | Windows 10/11 | `x64` (`x86_64`) | Archivo portátil de Windows (`ATBOffice/atboffice.exe`, no requiere instalador) |
| `ATBOffice-<ver>-linux-x86_64.AppImage` | Linux | `x86_64` | AppImage portátil de un solo archivo (admite actualizaciones dentro de la app) |
| `ATBOffice-<ver>-linux-x86_64.tar.gz` | Linux | `x86_64` | Archivo portátil para extraer y ejecutar |
| `ATBOffice-<ver>-linux-arm64.tar.gz` | Linux | `arm64` / `aarch64` | Archivo portátil para extraer y ejecutar |
| `ATBOffice-<ver>-linux-x86_64.deb` | Debian / Ubuntu | `x86_64` (`amd64`) | Paquete nativo `.deb` (nombre de paquete: `atboffice`) |
| `ATBOffice-<ver>-linux-arm64.deb` | Debian / Ubuntu | `arm64` (`aarch64`) | Paquete nativo `.deb` (nombre de paquete: `atboffice`) |
| `ATBOffice-<ver>-linux-x86_64.rpm` | Fedora / RHEL / openSUSE | `x86_64` | Paquete nativo `.rpm` firmado con GPG (nombre de paquete: `atboffice`) |
| `ATBOffice-<ver>-linux-arm64.rpm` | Fedora / RHEL / openSUSE | `arm64` (`aarch64`) | Paquete nativo `.rpm` firmado con GPG (nombre de paquete: `atboffice`) |
| `PKGBUILD`, `.SRCINFO` | Arch Linux | `x86_64` | Receta de compilación para AUR (`atboffice-bin`) / `makepkg` (usa `linux-x86_64.tar.gz`) |
| `*.sha256`, `*.sig`, `checksums.txt`, `latest.json` | Todas | Todas | Sumas SHA-256, firmas Ed25519 para Linux y manifiesto del actualizador integrado |
| `Packages`, `Packages.gz`, `Release`, `Release.gpg`, `InRelease`, `atboffice.gpg`, `atboffice.asc` | Linux (APT / RPM) | `amd64`, `arm64` | Metadatos de repositorio APT plano firmados con GPG y claves públicas de firma (usados automáticamente por `apt` / `zypper`; si descargas manualmente puedes ignorarlos) |
