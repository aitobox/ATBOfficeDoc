# 下載與安裝 ATBOffice

感謝你對 ATBOffice 的興趣！ATBOffice 為 **macOS**（`arm64` Apple Silicon）、**Windows**（`x64`）與 **Linux**（`x86_64` 與 `arm64` / `aarch64`）提供預建原生套件，也可以在任何桌面平台直接從 **Python 3.12+ 原始碼** 執行。請在下方選擇你所使用的作業系統章節。

---

## 1. macOS

> [!IMPORTANT]
> **系統與架構需求**
>
> - **獨立 DMG 安裝檔**：適用於 Apple Silicon（M1 / M2 / M3 / M4）的原生 **`arm64` DMG**，支援 **macOS 12.0 (Monterey) 或更新版本**。已透過 Apple Developer ID 簽章並完成 Apple 公證。
> - **Mac App Store 版本**：目前正 **審核中（即將推出）**，支援 Apple Silicon（`arm64`）Mac。
> - **Intel（`x86_64`）Mac**：暫未發布預建 Intel 套件；Intel Mac 使用者可直接從 Python 3.12+ 原始碼執行 ATBOffice（請參閱 [第 4 節](#install-from-source)）。

| 你的 Mac 組態 | 推薦選項 | 最低系統需求 |
| :--- | :--- | :--- |
| **Apple Silicon (M1 / M2 / M3 / M4)** + macOS 12.0 或更新版本 | 獨立 **`macos-arm64` DMG**（推薦）或 **Mac App Store** *（即將推出）* | macOS 12.0 |
| **Intel (`x86_64`)** | [從原始碼安裝（Python 3.12+）](#install-from-source) | macOS 12.0+（Python 3.12+） |

*提示：不確定自己的晶片或 macOS 版本嗎？點擊左上角的 ** > 關於這台 Mac** 即可檢視晶片/處理器與 macOS 版本。*

### 1.1 獨立 DMG 安裝檔（推薦）

請從以下任一管道下載經簽章與公證的 Apple Silicon DMG：

- **GitHub Releases**：[github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **下載鏡像站**：[storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-macos-arm64.dmg`**：適用於 Apple Silicon（M1 / M2 / M3 / M4）Mac（macOS 12.0+）

1. 按兩下 `ATBOffice-<version>-macos-arm64.dmg` 掛載磁碟映像檔。
2. 將 **ATBOffice.app** 拖曳到 **應用程式（Applications）** 資料夾。
3. 退出磁碟映像檔，並從 `/Applications` 或啟動台（Launchpad）開啟 **ATBOffice**。

- **簽章、更新與 AI（MCP）**：直裝版 DMG 均經過 Apple **簽章與公證**，內建 **[AI 助理（MCP）伺服器](mcp.md)**，並支援 **應用程式內更新**（啟動中心的 **檢查更新** 或選單 **說明 → 檢查更新**）。
- **驗證檢查碼（選用）**：
  ```bash
  shasum -a 256 -c ATBOffice-<version>-macos-arm64.dmg.sha256
  ```

### 1.2 Mac App Store *（即將推出 — 審核中）*

ATBOffice 的 **Mac App Store** 版本目前正由 Apple 審核中，不久後將於官方 Mac App Store 上架供 Apple Silicon Mac 下載，提供自動 App Store 更新與原生 macOS App Sandbox 保護。

*注意：Mac App Store 版本於 Apple App Sandbox 內執行 —— 更新僅透過 App Store 推送，且商店版會停用應用程式內 GitHub 更新檢查與本機 [AI 助理（MCP）伺服器](mcp.md)。請 **勿** 從 GitHub Releases 下載 `ATBOffice-<version>-macos-arm64-mas.pkg` 手動安裝；該檔案僅簽章供 Apple Transporter 上傳至 App Store Connect 使用。*

---

## 2. Windows

ATBOffice 為 **64 位元 Windows（`x64` / `x86_64`，Windows 10 或 Windows 11）** 提供兩種獨立格式：**一鍵 `.exe` 安裝程式（推薦）** 與 **免安裝 `.zip` 可攜版**。兩者均內建 Python、Qt 6、CJK 字型、拼字字典與 [AI 助理（MCP）伺服器](mcp.md) —— 無需另外安裝執行環境。

| 選項 | 適合對象 | 檔案名稱 |
| :--- | :--- | :--- |
| **一鍵安裝程式（`.exe`，推薦）** | 一般使用者：透過安裝精靈快速設定、建立捷徑，並可於 Windows 設定中標準解除安裝 | `ATBOffice-<version>-windows-x64-setup.exe` |
| **免安裝可攜版壓縮檔（`.zip`）** | 進階使用者或免安裝流程：解壓縮後即可從自訂資料夾或 USB 隨身碟執行 | `ATBOffice-<version>-windows-x64.zip` |

### 2.1 一鍵安裝程式（`.exe`，推薦）

請從以下任一管道下載 Windows 安裝程式：

- **GitHub Releases**：[github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **下載鏡像站**：[storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64-setup.exe`**：適用於 64 位元 Windows（`x64`）的一鍵安裝精靈

1. 按兩下 `ATBOffice-<version>-windows-x64-setup.exe` 啟動安裝精靈。
2. 依照提示完成安裝（會建立開始功能表捷徑、可選的桌面捷徑，並支援從 **設定 → 應用程式** 標準解除安裝）。
3. 從桌面捷徑或開始功能表啟動 **ATBOffice**。

- **驗證檢查碼與 SmartScreen**：
  - 執行前可先在 PowerShell 驗證安裝檔，並將雜湊值與 `.sha256` 檔案或 `checksums.txt` 比對：
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64-setup.exe -Algorithm SHA256
    ```

  - 若首次執行時 Windows SmartScreen 顯示 *「Windows 已保護您的電腦」*，請先確認上方的 SHA-256 雜湊值無誤，再點擊 **其他資訊 → 仍要執行**。
- **更新**：支援 **應用程式內更新**（啟動中心的 **檢查更新** 或 **說明 → 檢查更新**，並以 SHA-256 驗證）。

### 2.2 免安裝可攜版壓縮檔（`x64`）

請從以下任一管道下載 Windows 可攜版壓縮檔：

- **GitHub Releases**：[github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **下載鏡像站**：[storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64.zip`**：適用於 64 位元 Windows（`x64`）的免安裝可攜版

1. 將 `ATBOffice-<version>-windows-x64.zip` 解壓縮到 **一般使用者可寫入的資料夾**，例如 `%LOCALAPPDATA%\ATBOffice` 或 `D:\Apps\ATBOffice`。
   *（請避免解壓縮至 `C:\Program Files\` 等受系統管理員保護的目錄，以確保應用程式內更新能順利執行而不跳出權限提示。）*
2. 開啟解壓縮後的 `ATBOffice` 資料夾，按兩下 **`atboffice.exe`**。
3. *（選用）* 對 `atboffice.exe` 按右鍵，選擇 **釘選到工作列** 或 **傳送到 → 桌面（建立捷徑）** 以方便快速開啟。

- **驗證檢查碼與 SmartScreen**：
  - 首次啟動前可先在 PowerShell 驗證壓縮檔，並將雜湊值與 `ATBOffice-<version>-windows-x64.zip.sha256` 或 `checksums.txt` 比對：
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64.zip -Algorithm SHA256
    ```

  - 若首次啟動時 Windows SmartScreen 顯示 *「Windows 已保護您的電腦」*，請先確認上方的 SHA-256 雜湊值無誤，再點擊 **其他資訊 → 仍要執行**。
- **更新**：解壓縮於使用者可寫入的資料夾時，支援 **應用程式內更新**（啟動中心的 **檢查更新** 或 **說明 → 檢查更新**，並以 SHA-256 驗證）。

---

## 3. Linux

ATBOffice 在 **`x86_64`**（`amd64`）與 **`arm64`**（`aarch64`）Linux 發行版上原生支援 **Wayland** 與 **X11**（`QT_QPA_PLATFORM` 預設為 `wayland;xcb`；設定 `QT_QPA_PLATFORM=xcb` 可強制使用 X11）：

- **`x86_64` (`amd64`)**：`glibc >= 2.28`、`libstdc++`（`GLIBCXX >= 3.4.25`）— Ubuntu 20.04+、Debian 10+、Fedora 36+、RHEL / AlmaLinux / Rocky Linux 8+、openSUSE Leap 15+、Arch Linux。
- **`arm64` (`aarch64`)**：`glibc >= 2.31`、`libstdc++`（`GLIBCXX >= 3.4.28`）— Ubuntu 20.04+、Debian 11+、Raspberry Pi OS Bullseye+、Fedora 36+、RHEL / AlmaLinux / Rocky Linux 9+、Arch Linux ARM。

### 3.1 透過官方套件庫安裝（推薦）

從我們位於 **[aitobox.github.io/ATBOffice](https://aitobox.github.io/ATBOffice/)** 的 GPG 簽章套件庫安裝，可讓 ATBOffice 整合進系統的套件管理員，未來新版本將隨系統更新自動升級。

#### Ubuntu / Debian / Linux Mint / Deepin（`apt` — `amd64` & `arm64`）

1. 加入簽章金鑰與套件庫來源（僅需執行一次）：
   ```bash
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.gpg | sudo tee /usr/share/keyrings/atboffice.gpg >/dev/null
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.sources | sudo tee /etc/apt/sources.list.d/atboffice.sources >/dev/null
   ```

2. 安裝 ATBOffice：
   ```bash
   sudo apt update
   sudo apt install atboffice
   ```

- **升級**：`sudo apt update && sudo apt upgrade`
- **移除**：`sudo apt remove atboffice`

#### Fedora / RHEL / Rocky Linux / AlmaLinux（`dnf` — `x86_64` & `aarch64`）

1. 加入套件庫定義並安裝 ATBOffice（`dnf` 會在首次安裝時自動匯入並驗證 GPG 金鑰）：
   ```bash
   sudo curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.repo -o /etc/yum.repos.d/atboffice.repo
   sudo dnf install atboffice
   ```

- **升級**：`sudo dnf upgrade`
- **移除**：`sudo dnf remove atboffice`

#### openSUSE（`zypper` — `x86_64` & `aarch64`）

1. 匯入簽章金鑰、加入套件庫並安裝 ATBOffice：
   ```bash
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper addrepo -f https://aitobox.github.io/ATBOffice/atboffice.repo
   sudo zypper refresh
   sudo zypper install atboffice
   ```

- **升級**：`sudo zypper update atboffice`
- **移除**：`sudo zypper remove atboffice`

#### Arch Linux / Manjaro / EndeavourOS（`x86_64`）

- **透過 AUR 輔助工具**（`atboffice-bin`）：
  ```bash
  yay -S atboffice-bin    # or: paru -S atboffice-bin
  ```

- **直接從發行版本的 `PKGBUILD` 建置**（從 [GitHub Releases](https://github.com/aitobox/ATBOffice/releases) 下載 `PKGBUILD` 至空目錄）：
  ```bash
  makepkg -si
  ```

- **升級**：`yay -Syu`（或以最新版 `PKGBUILD` 重新執行 `makepkg -si`）
- **移除**：`sudo pacman -R atboffice-bin`

### 3.2 手動下載套件與安裝

若偏好離線安裝、無法加入外部套件庫，或沒有 root 權限（可攜版 AppImage / `.tar.gz`），請從以下位置下載符合發行版與 CPU 架構的套件：

- **GitHub Releases**：[github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **下載鏡像站**：[storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)

*（可使用 `uname -m` 確認架構：`x86_64` 對應 `amd64` / `x86_64`；`aarch64` 對應 `arm64` / `aarch64`。）*

1. **Debian / Ubuntu 本機 `.deb` 套件**（`x86_64` 或 `arm64`）：
   ```bash
   sudo apt update
   sudo apt install ./ATBOffice-<version>-linux-x86_64.deb    # or -linux-arm64.deb on ARM64
   ```
   會將 `atboffice` 套件安裝至 `/opt/atboffice`，將執行檔連結至 `/usr/bin/atboffice`，並註冊桌面啟動圖示。

2. **Fedora / RHEL / openSUSE 本機 `.rpm` 套件**（`x86_64` 或 `arm64`）：
   ```bash
   # Fedora / RHEL / Rocky / AlmaLinux
   sudo dnf install ./ATBOffice-<version>-linux-x86_64.rpm    # or -linux-arm64.rpm on ARM64

   # openSUSE (import the GPG key first for signed RPM verification)
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper install ./ATBOffice-<version>-linux-x86_64.rpm    # or -linux-arm64.rpm on ARM64
   ```
   *提示：建議優先使用 `dnf` 或 `zypper` 而非直接執行 `rpm -i`，以便自動解決桌面共用相依套件（如 `libxcb-cursor`、`mesa-libGL` 等）。*

3. **可攜版 AppImage**（`x86_64`，無需 root 權限）：
   ```bash
   chmod +x ATBOffice-<version>-linux-x86_64.AppImage
   ./ATBOffice-<version>-linux-x86_64.AppImage
   ```
   若系統缺乏 FUSE 2（`libfuse2` / `libfuse2t64`），可使用免 FUSE 參數執行：
   ```bash
   ./ATBOffice-<version>-linux-x86_64.AppImage --appimage-extract-and-run
   ```

4. **可攜版二進位壓縮檔（`.tar.gz` — `x86_64` & `arm64`，無需 root 權限）**：
   ```bash
   tar -xzf ATBOffice-<version>-linux-x86_64.tar.gz    # or -linux-arm64.tar.gz
   ./ATBOffice-<version>-linux-x86_64/bin/atboffice
   ```
   此壓縮檔已內建 Python、Qt 6 與 XCB 相依函式庫（包含 `libxcb-cursor`），即使在極簡系統上也能直接就地執行。選用：將 `./bin/atboffice` 建立符號連結至 `~/.local/bin/atboffice`（或 `/usr/local/bin/atboffice`），並將 `atboffice.desktop` / `atboffice.svg` 複製到 `~/.local/share/`。

5. **驗證檢查碼與更新方式**：
   - 安裝前可使用對應的 `.sha256` 檔案驗證下載套件（或執行 `sha256sum -c --ignore-missing checksums.txt`）：
     ```bash
     sha256sum -c ATBOffice-<version>-linux-x86_64.tar.gz.sha256
     ```

   - **更新**：可攜版 `.AppImage` 支援 **應用程式內更新**（啟動中心的 **檢查更新** 或 **說明 → 檢查更新**，並以 SHA-256 驗證）。`.deb`、`.rpm` 與 AUR 安裝版本可透過 `apt`、`dnf`、`zypper` 或 `yay` / `makepkg` 更新；可攜版 `.tar.gz` 則直接解壓縮新版壓縮檔即可。

---

## 4. 從原始碼安裝（Python 3.12+） { #install-from-source }

在 **macOS**（Apple Silicon 與 Intel `x86_64`）、**Windows** 與 **Linux** 上，只要具備 **Python 3.12 或更新版本**，皆可直接從原始碼執行：

```bash
git clone https://github.com/aitobox/ATBOffice.git
cd ATBOffice

python -m venv .venv
# Activate your virtual environment:
#   macOS / Linux:        source .venv/bin/activate
#   Windows (PowerShell): .venv\Scripts\Activate.ps1

python -m pip install -e .
```

第 1–3 節中的所有預建套件皆已內建 [AI 助理（MCP）伺服器](mcp.md)。若從原始碼安裝，請透過選用項目 `mcp` 啟用：

```bash
python -m pip install -e ".[mcp]"
```

直接啟動統一的啟動中心或任一獨立編輯器：

```bash
atboffice            # Start Center (or: python -m atboffice)
atboffice-quire      # Quire — Word Processor
atboffice-ledger     # Ledger — Spreadsheet
atboffice-lectern    # Lectern — Presentations
```

---

## 5. 發行套件命名規則說明

macOS、Windows 與 Linux 的所有可下載發行套件皆採用統一的命名規則 **`ATBOffice-<version>-<platform>-<arch>.<ext>`**（而內部的 Debian/RPM 中繼資料則統一使用套件名稱 `atboffice`，因此 `sudo apt install atboffice` 與 `sudo dnf install atboffice` 等指令在不同版本間始終維持一致）。

| GitHub Releases 上的檔案名稱 | 平台 | 架構 | 格式 / 用途 |
|---|---|---|---|
| `ATBOffice-<ver>-macos-arm64.dmg` | macOS 12+ | Apple Silicon (`arm64`) | 已簽章並公證的獨立 macOS 磁碟映像安裝檔 |
| `ATBOffice-<ver>-macos-arm64-mas.pkg` | macOS 12+ | Apple Silicon (`arm64`) | 已簽章的 Mac App Store 送審套件 *（僅供 Apple Transporter / App Store Connect 上傳使用 —— 請勿由終端使用者直接安裝）* |
| `ATBOffice-<ver>-windows-x64-setup.exe` | Windows 10/11 | `x64` (`x86_64`) | 一鍵 Windows 安裝程式（推薦，含導引設定與捷徑） |
| `ATBOffice-<ver>-windows-x64.zip` | Windows 10/11 | `x64` (`x86_64`) | 免安裝 Windows 可攜版壓縮檔（`ATBOffice/atboffice.exe`） |
| `ATBOffice-<ver>-linux-x86_64.AppImage` | Linux | `x86_64` | 單一檔案可攜版 AppImage（支援應用程式內更新） |
| `ATBOffice-<ver>-linux-x86_64.tar.gz` | Linux | `x86_64` | 解壓即用的可攜版壓縮檔 |
| `ATBOffice-<ver>-linux-arm64.tar.gz` | Linux | `arm64` / `aarch64` | 解壓即用的可攜版壓縮檔 |
| `ATBOffice-<ver>-linux-x86_64.deb` | Debian / Ubuntu | `x86_64` (`amd64`) | 原生 `.deb` 套件（套件名稱：`atboffice`） |
| `ATBOffice-<ver>-linux-arm64.deb` | Debian / Ubuntu | `arm64` (`aarch64`) | 原生 `.deb` 套件（套件名稱：`atboffice`） |
| `ATBOffice-<ver>-linux-x86_64.rpm` | Fedora / RHEL / openSUSE | `x86_64` | GPG 簽章原生 `.rpm` 套件（套件名稱：`atboffice`） |
| `ATBOffice-<ver>-linux-arm64.rpm` | Fedora / RHEL / openSUSE | `arm64` (`aarch64`) | GPG 簽章原生 `.rpm` 套件（套件名稱：`atboffice`） |
| `PKGBUILD`, `.SRCINFO` | Arch Linux | `x86_64` | AUR（`atboffice-bin`）/ `makepkg` 建置腳本（使用 `linux-x86_64.tar.gz`） |
| `*.sha256`, `*.sig`, `checksums.txt`, `latest.json` | 全部 | 全部 | SHA-256 檢查碼、Ed25519 Linux 簽章與內建更新器資訊清單 |
| `Packages`, `Packages.gz`, `Release`, `Release.gpg`, `InRelease`, `atboffice.gpg`, `atboffice.asc` | Linux (APT / RPM) | `amd64`, `arm64` | GPG 簽章扁平 APT 套件庫中繼資料與公開簽章金鑰（由 `apt` / `zypper` 自動使用；手動下載者可忽略） |
