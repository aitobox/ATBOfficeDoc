# Скачать и установить ATBOffice

Спасибо за интерес к ATBOffice! Пакет доступен в виде готовых нативных сборок для **macOS** (`arm64` Apple Silicon), **Windows** (`x64`) и **Linux** (`x86_64` и `arm64` / `aarch64`), а также может запускаться напрямую из **исходного кода на Python 3.12+** на любой настольной платформе. Выберите ниже раздел для вашей операционной системы.

---

## 1. macOS

> [!IMPORTANT]
> **Системные требования и архитектура**
>
> - **Автономный установщик DMG**: нативный **`arm64` DMG** для Apple Silicon (M1 / M2 / M3 / M4) с поддержкой **macOS 12.0 (Monterey) или новее**. Подписан сертификатом Apple Developer ID и нотаризован Apple.
> - **Версия из Mac App Store**: сейчас **находится на проверке (скоро выйдет)** для компьютеров Mac на Apple Silicon (`arm64`).
> - **Компьютеры Mac на Intel (`x86_64`)**: готовые пакеты для Intel не публикуются; пользователи Intel Mac могут запускать ATBOffice напрямую из исходного кода Python 3.12+ (см. [Раздел 4](#install-from-source)).

| Конфигурация вашего Mac | Рекомендуемый вариант | Минимальная ОС |
| :--- | :--- | :--- |
| **Apple Silicon (M1 / M2 / M3 / M4)** + macOS 12.0 или новее | Автономный **`macos-arm64` DMG** (рекомендуется) или **Mac App Store** *(скоро)* | macOS 12.0 |
| **Intel (`x86_64`)** | [Установка из исходного кода (Python 3.12+)](#install-from-source) | macOS 12.0+ (Python 3.12+) |

*Совет: не знаете, какой у вас чип или версия macOS? Нажмите ** > Об этом Mac** в левом верхнем углу, чтобы проверить процессор/чип и версию macOS.*

### 1.1 Автономный установщик DMG (рекомендуется)

Скачайте подписанный и нотаризованный DMG для Apple Silicon из любого источника ниже:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Зеркало загрузки**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-macos-arm64.dmg`**: для Mac на Apple Silicon (M1 / M2 / M3 / M4) с macOS 12.0+

1. Дважды щёлкните `ATBOffice-<version>-macos-arm64.dmg`, чтобы смонтировать образ диска.
2. Перетащите **ATBOffice.app** в папку **Программы** (`Applications`).
3. Извлеките образ диска и запустите **ATBOffice** из `/Applications` или Launchpad.

- **Подпись, обновления и ИИ (MCP)**: прямые релизы DMG **подписаны и нотаризованы** Apple, включают встроенный **[сервер ИИ-помощника (MCP)](mcp.md)** и поддерживают **обновления внутри приложения** (**Проверить обновления** в Стартовом центре или **Справка → Проверить обновления**).
- **Проверка контрольной суммы (необязательно)**:
  ```bash
  shasum -a 256 -c ATBOffice-<version>-macos-arm64.dmg.sha256
  ```

### 1.2 Mac App Store *(скоро — на проверке)*

Версия ATBOffice для **Mac App Store** сейчас проходит проверку и скоро появится в официальном магазине Mac App Store для компьютеров Mac на Apple Silicon с автоматическими обновлениями через App Store и нативной защитой macOS App Sandbox.

*Примечание: сборки из Mac App Store работают внутри песочницы Apple App Sandbox — обновления доставляются только через App Store, а проверка обновлений на GitHub и локальный [сервер ИИ-помощника (MCP)](mcp.md) в них отключены. **Не** скачивайте файл `ATBOffice-<version>-macos-arm64-mas.pkg` с GitHub Releases для ручной установки: он подписан исключительно для отправки в App Store Connect через Apple Transporter.*

---

## 2. Windows

ATBOffice поставляется в двух автономных форматах для **64-разрядной Windows (`x64` / `x86_64`, Windows 10 или Windows 11)**: **установщик `.exe` в один клик (рекомендуется)** и **портативный архив `.zip`**. Оба варианта уже содержат Python, Qt 6, шрифты CJK, словари проверки орфографии и [сервер ИИ-помощника (MCP)](mcp.md) — отдельная настройка окружения не требуется.

| Вариант | Для кого лучше подходит | Имя файла |
| :--- | :--- | :--- |
| **Установщик в один клик (`.exe`, рекомендуется)** | Для повседневной работы: мастер установки, ярлыки и стандартное удаление через «Параметры» Windows | `ATBOffice-<version>-windows-x64-setup.exe` |
| **Портативный архив ZIP (`.zip`)** | Для опытных пользователей и работы без установки: распаковка и запуск из любой папки или с флешки | `ATBOffice-<version>-windows-x64.zip` |

### 2.1 Установщик в один клик (`.exe`, рекомендуется)

Скачайте установщик для Windows из любого источника ниже:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Зеркало загрузки**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64-setup.exe`**: мастер установки в один клик для 64-разрядной Windows (`x64`)

1. Дважды щёлкните `ATBOffice-<version>-windows-x64-setup.exe`, чтобы запустить мастер установки.
2. Следуйте подсказкам на экране (создаются ярлыки в меню «Пуск», при желании — ярлык на рабочем столе; удаление доступно в **Параметры → Приложения**).
3. Запустите **ATBOffice** с рабочего стола или из меню «Пуск».

- **Проверка контрольной суммы и SmartScreen**:
  - Перед запуском проверьте установщик в PowerShell и сравните хеш с файлом `.sha256` или `checksums.txt`:
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64-setup.exe -Algorithm SHA256
    ```

  - Если при первом запуске Windows SmartScreen покажет предупреждение *«Система Windows защитила ваш компьютер»*, сверьте указанный выше хеш SHA-256, затем нажмите **Подробнее → Выполнить в любом случае**.
- **Обновления**: поддерживаются **обновления внутри приложения** (**Проверить обновления** в Стартовом центре или **Справка → Проверить обновления** с проверкой SHA-256).

### 2.2 Портативный архив ZIP (`x64`)

Скачайте портативный архив для Windows из любого источника ниже:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Зеркало загрузки**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64.zip`**: портативный архив для 64-разрядной Windows (`x64`)

1. Распакуйте `ATBOffice-<version>-windows-x64.zip` в **папку с правами записи для пользователя**, например `%LOCALAPPDATA%\ATBOffice` или `D:\Apps\ATBOffice`.
   *(Не распаковывайте в системные папки, требующие прав администратора, например `C:\Program Files\`, чтобы встроенные обновления работали без запросов разрешений.)*
2. Откройте распакованную папку `ATBOffice` и дважды щёлкните **`atboffice.exe`**.
3. *(Необязательно)* Нажмите правой кнопкой мыши по `atboffice.exe` и выберите **Закрепить на панели задач** или **Отправить → Рабочий стол (создать ярлык)**.

- **Проверка контрольной суммы и SmartScreen**:
  - Перед первым запуском проверьте архив в PowerShell и сравните хеш с `ATBOffice-<version>-windows-x64.zip.sha256` или `checksums.txt`:
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64.zip -Algorithm SHA256
    ```

  - Если при первом запуске Windows SmartScreen покажет *«Система Windows защитила ваш компьютер»*, сверьте хеш SHA-256, затем нажмите **Подробнее → Выполнить в любом случае**.
- **Обновления**: при распаковке в доступную для записи папку поддерживаются **обновления внутри приложения** (**Проверить обновления** в Стартовом центре или **Справка → Проверить обновления** с проверкой SHA-256).

---

## 3. Linux

ATBOffice работает нативно в **Wayland** и **X11** (`QT_QPA_PLATFORM` по умолчанию равен `wayland;xcb`; задайте `QT_QPA_PLATFORM=xcb`, чтобы принудительно использовать X11) в дистрибутивах Linux для **`x86_64`** (`amd64`) и **`arm64`** (`aarch64`):

- **`x86_64` (`amd64`)**: `glibc >= 2.28`, `libstdc++` (`GLIBCXX >= 3.4.25`) — Ubuntu 20.04+, Debian 10+, Fedora 36+, RHEL / AlmaLinux / Rocky Linux 8+, openSUSE Leap 15+, Arch Linux.
- **`arm64` (`aarch64`)**: `glibc >= 2.31`, `libstdc++` (`GLIBCXX >= 3.4.28`) — Ubuntu 20.04+, Debian 11+, Raspberry Pi OS Bullseye+, Fedora 36+, RHEL / AlmaLinux / Rocky Linux 9+, Arch Linux ARM.

### 3.1 Установка из официальных репозиториев пакетов (рекомендуется)

Установка из наших репозиториев, подписанных GPG, на **[aitobox.github.io/ATBOffice](https://aitobox.github.io/ATBOffice/)** интегрирует ATBOffice с пакетным менеджером вашего дистрибутива, так что будущие версии будут обновляться автоматически вместе с системой.

#### Ubuntu / Debian / Linux Mint / Deepin (`apt` — `amd64` и `arm64`)

1. Один раз добавьте ключ подписи и источник репозитория:
   ```bash
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.gpg | sudo tee /usr/share/keyrings/atboffice.gpg >/dev/null
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.sources | sudo tee /etc/apt/sources.list.d/atboffice.sources >/dev/null
   ```

2. Установите ATBOffice:
   ```bash
   sudo apt update
   sudo apt install atboffice
   ```

- **Обновление**: `sudo apt update && sudo apt upgrade`
- **Удаление**: `sudo apt remove atboffice`

#### Fedora / RHEL / Rocky Linux / AlmaLinux (`dnf` — `x86_64` и `aarch64`)

1. Добавьте описание репозитория и установите ATBOffice (`dnf` автоматически импортирует и проверит GPG-ключ при первой установке):
   ```bash
   sudo curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.repo -o /etc/yum.repos.d/atboffice.repo
   sudo dnf install atboffice
   ```

- **Обновление**: `sudo dnf upgrade`
- **Удаление**: `sudo dnf remove atboffice`

#### openSUSE (`zypper` — `x86_64` и `aarch64`)

1. Импортируйте ключ подписи, добавьте репозиторий и установите ATBOffice:
   ```bash
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper addrepo -f https://aitobox.github.io/ATBOffice/atboffice.repo
   sudo zypper refresh
   sudo zypper install atboffice
   ```

- **Обновление**: `sudo zypper update atboffice`
- **Удаление**: `sudo zypper remove atboffice`

#### Arch Linux / Manjaro / EndeavourOS (`x86_64`)

- **Через AUR-помощник** (`atboffice-bin`):
  ```bash
  yay -S atboffice-bin    # or: paru -S atboffice-bin
  ```

- **Сборка напрямую из `PKGBUILD` релиза** (скачайте `PKGBUILD` с [GitHub Releases](https://github.com/aitobox/ATBOffice/releases) в пустую папку):
  ```bash
  makepkg -si
  ```

- **Обновление**: `yay -Syu` (или повторный запуск `makepkg -si` со свежим `PKGBUILD`)
- **Удаление**: `sudo pacman -R atboffice-bin`

### 3.2 Ручная загрузка и установка пакетов

Если вам нужна офлайн-установка, нельзя подключать внешние репозитории или нет прав root (портативные AppImage / `.tar.gz`), скачайте пакет для своего дистрибутива и архитектуры процессора:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Зеркало загрузки**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)

*(Узнать архитектуру можно командой `uname -m`: `x86_64` соответствует `amd64` / `x86_64`; `aarch64` соответствует `arm64` / `aarch64`.)*

1. **Локальный пакет `.deb` для Debian / Ubuntu** (`x86_64` или `arm64`):
   ```bash
   sudo apt update
   sudo apt install ./ATBOffice-<version>-linux-x86_64.deb    # or -linux-arm64.deb on ARM64
   ```
   Устанавливает пакет `atboffice` в `/opt/atboffice`, добавляет команду `atboffice` в `/usr/bin/atboffice` и регистрирует ярлык в меню приложений.

2. **Локальный пакет `.rpm` для Fedora / RHEL / openSUSE** (`x86_64` или `arm64`):
   ```bash
   # Fedora / RHEL / Rocky / AlmaLinux
   sudo dnf install ./ATBOffice-<version>-linux-x86_64.rpm    # or -linux-arm64.rpm on ARM64

   # openSUSE (import the GPG key first for signed RPM verification)
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper install ./ATBOffice-<version>-linux-x86_64.rpm    # or -linux-arm64.rpm on ARM64
   ```
   *Совет: используйте `dnf` или `zypper` вместо прямого `rpm -i`, чтобы общие графические зависимости (`libxcb-cursor`, `mesa-libGL` и т. п.) подтянулись автоматически.*

3. **Портативный AppImage** (`x86_64`, права root не нужны):
   ```bash
   chmod +x ATBOffice-<version>-linux-x86_64.AppImage
   ./ATBOffice-<version>-linux-x86_64.AppImage
   ```
   Если в системе нет FUSE 2 (`libfuse2` / `libfuse2t64`), запустите без FUSE:
   ```bash
   ./ATBOffice-<version>-linux-x86_64.AppImage --appimage-extract-and-run
   ```

4. **Портативный бинарный архив (`.tar.gz` — `x86_64` и `arm64`, права root не нужны)**:
   ```bash
   tar -xzf ATBOffice-<version>-linux-x86_64.tar.gz    # or -linux-arm64.tar.gz
   ./ATBOffice-<version>-linux-x86_64/bin/atboffice
   ```
   Архив включает Python, Qt 6 и библиотеки интеграции XCB (включая `libxcb-cursor`), поэтому запускается на месте даже на минимальных системах. При желании создайте символическую ссылку `./bin/atboffice` в `~/.local/bin/atboffice` (или `/usr/local/bin/atboffice`) и скопируйте `atboffice.desktop` / `atboffice.svg` в `~/.local/share/`.

5. **Проверка контрольных сумм и обновления**:
   - Проверьте любой скачанный пакет перед установкой с помощью соответствующего файла `.sha256` (или `sha256sum -c --ignore-missing checksums.txt`):
     ```bash
     sha256sum -c ATBOffice-<version>-linux-x86_64.tar.gz.sha256
     ```

   - **Обновления**: портативные сборки `.AppImage` поддерживают **обновления внутри приложения** (**Проверить обновления** в Стартовом центре или **Справка → Проверить обновления** с проверкой SHA-256). Установки `.deb`, `.rpm` и AUR обновляются через `apt`, `dnf`, `zypper` или `yay` / `makepkg`, а портативные архивы `.tar.gz` — распаковкой нового релиза.

---

## 4. Установка из исходного кода (Python 3.12+) { #install-from-source }

Запуск из исходного кода работает на **macOS** (как Apple Silicon, так и Intel `x86_64`), **Windows** и **Linux** с **Python 3.12 или выше**:

```bash
git clone https://github.com/aitobox/ATBOffice.git
cd ATBOffice

python -m venv .venv
# Activate your virtual environment:
#   macOS / Linux:        source .venv/bin/activate
#   Windows (PowerShell): .venv\Scripts\Activate.ps1

python -m pip install -e .
```

Все готовые пакеты из разделов 1–3 уже содержат [сервер ИИ-помощника (MCP)](mcp.md). При установке из исходного кода включите его с помощью дополнительной зависимости `mcp`:

```bash
python -m pip install -e ".[mcp]"
```

Запустите единый Стартовый центр или любой редактор по отдельности:

```bash
atboffice            # Start Center (or: python -m atboffice)
atboffice-quire      # Quire — Word Processor
atboffice-ledger     # Ledger — Spreadsheet
atboffice-lectern    # Lectern — Presentations
```

---

## 5. Схема именования пакетов релиза

Все загружаемые пакеты для macOS, Windows и Linux используют единый формат **`ATBOffice-<version>-<platform>-<arch>.<ext>`** (при этом внутреннее имя пакета в метаданных Debian/RPM остаётся `atboffice`, поэтому команды вроде `sudo apt install atboffice` и `sudo dnf install atboffice` не меняются от версии к версии).

| Имя файла в GitHub Releases | Платформа | Архитектура | Формат / назначение |
|---|---|---|---|
| `ATBOffice-<ver>-macos-arm64.dmg` | macOS 12+ | Apple Silicon (`arm64`) | Подписанный и нотаризованный автономный образ диска macOS |
| `ATBOffice-<ver>-macos-arm64-mas.pkg` | macOS 12+ | Apple Silicon (`arm64`) | Подписанный пакет для отправки в Mac App Store *(только для Apple Transporter / App Store Connect — не для ручной установки)* |
| `ATBOffice-<ver>-windows-x64-setup.exe` | Windows 10/11 | `x64` (`x86_64`) | Установщик Windows в один клик (рекомендуется для пошаговой установки и ярлыков) |
| `ATBOffice-<ver>-windows-x64.zip` | Windows 10/11 | `x64` (`x86_64`) | Портативный архив Windows (`ATBOffice/atboffice.exe`, без установки) |
| `ATBOffice-<ver>-linux-x86_64.AppImage` | Linux | `x86_64` | Портативный файл AppImage (поддерживает обновления внутри приложения) |
| `ATBOffice-<ver>-linux-x86_64.tar.gz` | Linux | `x86_64` | Портативный архив «распакуй и запускай» |
| `ATBOffice-<ver>-linux-arm64.tar.gz` | Linux | `arm64` / `aarch64` | Портативный архив «распакуй и запускай» |
| `ATBOffice-<ver>-linux-x86_64.deb` | Debian / Ubuntu | `x86_64` (`amd64`) | Нативный пакет `.deb` (имя пакета: `atboffice`) |
| `ATBOffice-<ver>-linux-arm64.deb` | Debian / Ubuntu | `arm64` (`aarch64`) | Нативный пакет `.deb` (имя пакета: `atboffice`) |
| `ATBOffice-<ver>-linux-x86_64.rpm` | Fedora / RHEL / openSUSE | `x86_64` | Подписанный GPG нативный пакет `.rpm` (имя пакета: `atboffice`) |
| `ATBOffice-<ver>-linux-arm64.rpm` | Fedora / RHEL / openSUSE | `arm64` (`aarch64`) | Подписанный GPG нативный пакет `.rpm` (имя пакета: `atboffice`) |
| `PKGBUILD`, `.SRCINFO` | Arch Linux | `x86_64` | Рецепт сборки AUR (`atboffice-bin`) / `makepkg` (использует `linux-x86_64.tar.gz`) |
| `*.sha256`, `*.sig`, `checksums.txt`, `latest.json` | Все | Все | Контрольные суммы SHA-256, подписи Ed25519 для Linux и манифест встроенного обновления |
| `Packages`, `Packages.gz`, `Release`, `Release.gpg`, `InRelease`, `atboffice.gpg`, `atboffice.asc` | Linux (APT / RPM) | `amd64`, `arm64` | Подписанные GPG метаданные репозитория APT и открытые ключи подписи (используются `apt` / `zypper` автоматически; при ручном скачивании их можно игнорировать) |
