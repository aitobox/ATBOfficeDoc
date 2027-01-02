# ATBOffice のダウンロードとインストール

ATBOffice にご興味をお持ちいただきありがとうございます。ATBOffice は **macOS**（`arm64` Apple Silicon）、**Windows**（`x64`）、および **Linux**（`x86_64`・`arm64` / `aarch64`）向けのビルド済みネイティブパッケージとして提供されており、どのデスクトップ環境でも **Python 3.12+ ソース**から直接実行できます。お使いの OS に対応するセクションをお選びください。

---

## 1. macOS

> [!IMPORTANT]
> **システムおよびアーキテクチャ要件**
>
> - **独立版 DMG インストーラー**：Apple Silicon（M1 / M2 / M3 / M4）向けネイティブ **`arm64` DMG** です。**macOS 12.0（Monterey）以降**に対応しています。Apple Developer ID でコード署名され、Apple の公証を受けています。
> - **Mac App Store 版**：Apple Silicon（`arm64`）Mac 向けに現在**審査中（近日公開）**です。
> - **Intel（`x86_64`）Mac**：ビルド済みの Intel パッケージは公開されていません。Intel Mac をお使いの方は Python 3.12+ ソースから直接 ATBOffice を実行できます（[セクション 4](#install-from-source) をご覧ください）。

| お使いの Mac 構成 | 推奨オプション | 最低 OS |
| :--- | :--- | :--- |
| **Apple Silicon (M1 / M2 / M3 / M4)** + macOS 12.0 以降 | 独立版 **`macos-arm64` DMG**（推奨）または **Mac App Store** *（近日公開）* | macOS 12.0 |
| **Intel (`x86_64`)** | [ソースからインストール（Python 3.12+）](#install-from-source) | macOS 12.0+ (Python 3.12+) |

*ヒント：チップや macOS のバージョンが分からない場合は、左上の ** > この Mac について** をクリックすると、チップ/プロセッサと macOS のバージョンを確認できます。*

### 1.1 独立版 DMG インストーラー（推奨）

署名・公証済みの Apple Silicon 用 DMG を、以下のいずれかの配布元からダウンロードしてください。

- **GitHub Releases**：[github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **ダウンロードミラー**：[storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-macos-arm64.dmg`**：Apple Silicon（M1 / M2 / M3 / M4）Mac 用（macOS 12.0+）

1. `ATBOffice-<version>-macos-arm64.dmg` をダブルクリックしてディスクイメージをマウントします。
2. **ATBOffice.app** を **アプリケーション** フォルダにドラッグします。
3. ディスクイメージを取り出し、`/Applications` または Launchpad から **ATBOffice** を起動します。

- **署名・更新・AI（MCP）**：直接配布の DMG 版は Apple による**コード署名と公証**を受けており、内蔵の **[AI アシスタント（MCP）サーバー](mcp.md)** を含み、**アプリ内アップデート**（スタートセンターの**アップデートを確認**、または**ヘルプ → アップデートを確認**）に対応しています。
- **チェックサムの検証（任意）**：

  ```bash
  shasum -a 256 -c ATBOffice-<version>-macos-arm64.dmg.sha256
  ```

### 1.2 Mac App Store *（近日公開 — 審査中）*

ATBOffice の **Mac App Store** 版は現在審査中で、間もなく Apple Silicon Mac 向けに公式 Mac App Store で公開される予定です。App Store 経由の自動アップデートとネイティブな macOS App Sandbox 保護を提供します。

*注意：Mac App Store 版は Apple App Sandbox 内で動作するため、アップデートは App Store のみから提供され、アプリ内の GitHub 更新チェックとローカルの [AI アシスタント（MCP）サーバー](mcp.md) はストア版では無効になります。GitHub Releases にある `ATBOffice-<version>-macos-arm64-mas.pkg` は手動インストール用にダウンロードしないでください。このファイルは Apple Transporter で App Store Connect に送信するためだけに署名されたものです。*

---

## 2. Windows

ATBOffice は **64 ビット Windows（`x64` / `x86_64`、Windows 10 または Windows 11）** 向けに、**ワンクリック `.exe` インストーラー（推奨）** と **ポータブル `.zip` アーカイブ** の 2 つの自己完結型形式で配布しています。どちらも Python、Qt 6、CJK フォント、スペル辞書、[AI アシスタント（MCP）サーバー](mcp.md) を同梱しており、別途ランタイムを用意する必要はありません。

| オプション | おすすめの用途 | ファイル名 |
| :--- | :--- | :--- |
| **ワンクリックインストーラー（`.exe`、推奨）** | 一般ユーザー向け：ウィザードによる簡単なセットアップ、ショートカット作成、Windows 設定からの標準アンインストール | `ATBOffice-<version>-windows-x64-setup.exe` |
| **ポータブル ZIP アーカイブ（`.zip`）** | パワーユーザーやインストール不要の運用向け：任意のフォルダや USB ドライブに展開して実行 | `ATBOffice-<version>-windows-x64.zip` |

### 2.1 ワンクリックインストーラー（`.exe`、推奨）

以下のいずれかの配布元から Windows セットアップインストーラーをダウンロードしてください。

- **GitHub Releases**：[github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **ダウンロードミラー**：[storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64-setup.exe`**：64 ビット Windows（`x64`）向けワンクリックセットアップウィザード

1. `ATBOffice-<version>-windows-x64-setup.exe` をダブルクリックしてセットアップウィザードを開始します。
2. 画面の案内に従ってインストールを完了します（スタートメニューのショートカットと任意のデスクトップショートカットが作成され、**設定 → アプリ** から通常のアンインストールができます）。
3. デスクトップショートカットまたはスタートメニューから **ATBOffice** を起動します。

- **チェックサム検証と SmartScreen**：
  - 実行前に PowerShell でインストーラーのハッシュを確認し、`.sha256` ファイルまたは `checksums.txt` と比較できます。

    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64-setup.exe -Algorithm SHA256
    ```

  - 初回起動時に Windows SmartScreen で *「Windows によって PC が保護されました」* と表示された場合は、上記の SHA-256 ハッシュを確認したうえで **詳細情報 → 実行** をクリックしてください。
- **アップデート**：**アプリ内アップデート**（スタートセンターの**アップデートを確認**、または**ヘルプ → アップデートを確認**。SHA-256 で検証されます）に対応しています。

### 2.2 ポータブル ZIP アーカイブ（`x64`）

以下のいずれかの配布元からポータブル Windows アーカイブをダウンロードしてください。

- **GitHub Releases**：[github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **ダウンロードミラー**：[storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64.zip`**：64 ビット Windows（`x64`）向けポータブルアーカイブ

1. `ATBOffice-<version>-windows-x64.zip` を、**ユーザー書き込み可能なフォルダ**（例：`%LOCALAPPDATA%\ATBOffice` や `D:\Apps\ATBOffice`）に展開します。
   *（内蔵のアプリ内アップデートが権限プロンプトなしで動作するよう、`C:\Program Files\` など管理者保護されたディレクトリは避けてください。）*
2. 展開した `ATBOffice` フォルダを開き、**`atboffice.exe`** をダブルクリックします。
3. *（任意）* `atboffice.exe` を右クリックし、**タスクバーにピン留めする** または **送る → デスクトップ（ショートカットを作成）** を選ぶと素早く起動できます。

- **チェックサム検証と SmartScreen**：
  - 初回起動前に PowerShell でアーカイブのハッシュを確認し、`ATBOffice-<version>-windows-x64.zip.sha256` または `checksums.txt` と比較できます。

    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64.zip -Algorithm SHA256
    ```

  - 初回起動時に Windows SmartScreen で *「Windows によって PC が保護されました」* と表示された場合は、上記の SHA-256 ハッシュを確認したうえで **詳細情報 → 実行** をクリックしてください。
- **アップデート**：ユーザー書き込み可能なフォルダに展開している場合、**アプリ内アップデート**（スタートセンターの**アップデートを確認**、または**ヘルプ → アップデートを確認**。SHA-256 で検証されます）に対応しています。

---

## 3. Linux

ATBOffice は **`x86_64`**（`amd64`）および **`arm64`**（`aarch64`）の両アーキテクチャの Linux ディストリビューション上で、**Wayland** と **X11** にネイティブ対応しています（`QT_QPA_PLATFORM` のデフォルトは `wayland;xcb` です。X11 を強制する場合は `QT_QPA_PLATFORM=xcb` を設定してください）。

- **`x86_64` (`amd64`)**：`glibc >= 2.28`、`libstdc++`（`GLIBCXX >= 3.4.25`）— Ubuntu 20.04+、Debian 10+、Fedora 36+、RHEL / AlmaLinux / Rocky Linux 8+、openSUSE Leap 15+、Arch Linux。
- **`arm64` (`aarch64`)**：`glibc >= 2.31`、`libstdc++`（`GLIBCXX >= 3.4.28`）— Ubuntu 20.04+、Debian 11+、Raspberry Pi OS Bullseye+、Fedora 36+、RHEL / AlmaLinux / Rocky Linux 9+、Arch Linux ARM。

### 3.1 公式パッケージリポジトリからインストール（推奨）

**[aitobox.github.io/ATBOffice](https://aitobox.github.io/ATBOffice/)** の GPG 署名付きリポジトリからインストールすると、ディストリビューションのパッケージマネージャーと統合され、今後のリリースをシステム更新と合わせて自動アップグレードできます。

#### Ubuntu / Debian / Linux Mint / Deepin (`apt` — `amd64` & `arm64`)

1. 署名キーとリポジトリソースを最初に 1 回だけ追加します。

   ```bash
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.gpg | sudo tee /usr/share/keyrings/atboffice.gpg >/dev/null
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.sources | sudo tee /etc/apt/sources.list.d/atboffice.sources >/dev/null
   ```

2. ATBOffice をインストールします。

   ```bash
   sudo apt update
   sudo apt install atboffice
   ```

- **アップグレード**：`sudo apt update && sudo apt upgrade`
- **アンインストール**：`sudo apt remove atboffice`

#### Fedora / RHEL / Rocky Linux / AlmaLinux (`dnf` — `x86_64` & `aarch64`)

1. リポジトリ定義を追加し、ATBOffice をインストールします（初回インストール時に `dnf` が GPG キーを自動的にインポート・検証します）。

   ```bash
   sudo curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.repo -o /etc/yum.repos.d/atboffice.repo
   sudo dnf install atboffice
   ```

- **アップグレード**：`sudo dnf upgrade`
- **アンインストール**：`sudo dnf remove atboffice`

#### openSUSE (`zypper` — `x86_64` & `aarch64`)

1. 署名キーをインポートし、リポジトリを追加して ATBOffice をインストールします。

   ```bash
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper addrepo -f https://aitobox.github.io/ATBOffice/atboffice.repo
   sudo zypper refresh
   sudo zypper install atboffice
   ```

- **アップグレード**：`sudo zypper update atboffice`
- **アンインストール**：`sudo zypper remove atboffice`

#### Arch Linux / Manjaro / EndeavourOS (`x86_64`)

- **AUR ヘルパー経由**（`atboffice-bin`）：

  ```bash
  yay -S atboffice-bin    # または: paru -S atboffice-bin
  ```

- **リリースの `PKGBUILD` から直接ビルド**（[GitHub Releases](https://github.com/aitobox/ATBOffice/releases) から空のディレクトリに `PKGBUILD` をダウンロードしてください）：

  ```bash
  makepkg -si
  ```

- **アップグレード**：`yay -Syu`（または最新の `PKGBUILD` で `makepkg -si` を再実行）
- **アンインストール**：`sudo pacman -R atboffice-bin`

### 3.2 パッケージの手動ダウンロードとインストール

オフラインインストールを希望する場合、外部リポジトリを追加できない場合、または root 権限がない場合（ポータブル AppImage / `.tar.gz`）は、ディストリビューションと CPU アーキテクチャに合うパッケージを以下からダウンロードしてください。

- **GitHub Releases**：[github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **ダウンロードミラー**：[storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)

*（アーキテクチャは `uname -m` で確認できます。`x86_64` は `amd64` / `x86_64`、`aarch64` は `arm64` / `aarch64` に対応します。）*

1. **Debian / Ubuntu ローカル `.deb` パッケージ**（`x86_64` または `arm64`）：

   ```bash
   sudo apt update
   sudo apt install ./ATBOffice-<version>-linux-x86_64.deb    # ARM64 の場合は -linux-arm64.deb
   ```

   パッケージ `atboffice` を `/opt/atboffice` にインストールし、`/usr/bin/atboffice` に実行ファイルを配置してデスクトップランチャーアイコンを登録します。

2. **Fedora / RHEL / openSUSE ローカル `.rpm` パッケージ**（`x86_64` または `arm64`）：

   ```bash
   # Fedora / RHEL / Rocky / AlmaLinux
   sudo dnf install ./ATBOffice-<version>-linux-x86_64.rpm    # ARM64 の場合は -linux-arm64.rpm

   # openSUSE（署名済み RPM の検証のため、先に GPG キーをインポートしてください）
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper install ./ATBOffice-<version>-linux-x86_64.rpm    # ARM64 の場合は -linux-arm64.rpm
   ```

   *ヒント：共有デスクトップ依存関係（`libxcb-cursor`、`mesa-libGL` など）が自動解決されるよう、直接 `rpm -i` を使うよりも `dnf` または `zypper` の使用をおすすめします。*

3. **ポータブル AppImage**（`x86_64`、root 権限不要）：

   ```bash
   chmod +x ATBOffice-<version>-linux-x86_64.AppImage
   ./ATBOffice-<version>-linux-x86_64.AppImage
   ```

   お使いのシステムに FUSE 2（`libfuse2` / `libfuse2t64`）がない場合は、FUSE なしで実行してください。

   ```bash
   ./ATBOffice-<version>-linux-x86_64.AppImage --appimage-extract-and-run
   ```

4. **ポータブルバイナリ Tarball（`.tar.gz` — `x86_64` & `arm64`、root 権限不要）**：

   ```bash
   tar -xzf ATBOffice-<version>-linux-x86_64.tar.gz    # または -linux-arm64.tar.gz
   ./ATBOffice-<version>-linux-x86_64/bin/atboffice
   ```

   tarball には Python、Qt 6、XCB グルーライブラリ（`libxcb-cursor` を含む）が同梱されているため、最小構成のシステムでもその場で動作します。必要に応じて `./bin/atboffice` のシンボリックリンクを `~/.local/bin/atboffice`（または `/usr/local/bin/atboffice`）に作成し、`atboffice.desktop` / `atboffice.svg` を `~/.local/share/` にコピーしてください。

5. **チェックサム検証とアップデート**：
   - インストール前に対応する `.sha256` サイドカー（または `sha256sum -c --ignore-missing checksums.txt`）を使ってダウンロードしたパッケージを検証できます。

     ```bash
     sha256sum -c ATBOffice-<version>-linux-x86_64.tar.gz.sha256
     ```

   - **アップデート**：ポータブル `.AppImage` 版は**アプリ内アップデート**（スタートセンターの**アップデートを確認**、または**ヘルプ → アップデートを確認**。SHA-256 で検証されます）に対応しています。`.deb`・`.rpm`・AUR 版は `apt`・`dnf`・`zypper`・`yay` / `makepkg` で更新でき、ポータブル `.tar.gz` 版は新しいリリースの tarball を展開して更新します。

---

## 4. ソースからインストール（Python 3.12+） { #install-from-source }

ソースからの実行は、**Python 3.12 以上**があれば **macOS**（Apple Silicon と Intel `x86_64` の両方）、**Windows**、**Linux** で動作します。

```bash
git clone https://github.com/aitobox/ATBOffice.git
cd ATBOffice

python -m venv .venv
# 仮想環境を有効化します:
#   macOS / Linux:        source .venv/bin/activate
#   Windows (PowerShell): .venv\Scripts\Activate.ps1

python -m pip install -e .
```

セクション 1〜3 のビルド済みパッケージには、すべて [AI アシスタント（MCP）サーバー](mcp.md) が最初から同梱されています。ソースからインストールする場合は、オプションの `mcp` extra で有効化できます。

```bash
python -m pip install -e ".[mcp]"
```

統合スタートセンターまたは各スタンドアロンエディタを直接起動します。

```bash
atboffice            # スタートセンター（または: python -m atboffice）
atboffice-quire      # Quire — ワードプロセッサ
atboffice-ledger     # Ledger — スプレッドシート
atboffice-lectern    # Lectern — プレゼンテーション
```

---

## 5. リリースパッケージ命名ガイド

macOS・Windows・Linux でダウンロード可能なすべてのリリースパッケージは、統一された命名規則 **`ATBOffice-<version>-<platform>-<arch>.<ext>`** に従っています（内部の Debian/RPM メタデータではパッケージ名 `atboffice` を使用しているため、`sudo apt install atboffice` や `sudo dnf install atboffice` といったコマンドはバージョンをまたいで同じです）。

| GitHub Releases のファイル名 | プラットフォーム | アーキテクチャ | 形式 / 用途 |
|---|---|---|---|
| `ATBOffice-<ver>-macos-arm64.dmg` | macOS 12+ | Apple Silicon (`arm64`) | 署名・公証済みの独立版 macOS ディスクイメージインストーラー |
| `ATBOffice-<ver>-macos-arm64-mas.pkg` | macOS 12+ | Apple Silicon (`arm64`) | 署名済み Mac App Store 提出用バンドル *（Apple Transporter / App Store Connect アップロード専用。エンドユーザーの直接インストール用ではありません）* |
| `ATBOffice-<ver>-windows-x64-setup.exe` | Windows 10/11 | `x64` (`x86_64`) | ワンクリック Windows セットアップインストーラー（ガイド付きセットアップとショートカット作成におすすめ） |
| `ATBOffice-<ver>-windows-x64.zip` | Windows 10/11 | `x64` (`x86_64`) | ポータブル Windows アーカイブ（`ATBOffice/atboffice.exe`、インストーラー不要） |
| `ATBOffice-<ver>-linux-x86_64.AppImage` | Linux | `x86_64` | 単一ファイルのポータブル AppImage（アプリ内アップデート対応） |
| `ATBOffice-<ver>-linux-x86_64.tar.gz` | Linux | `x86_64` | 展開してすぐ使えるポータブルアーカイブ |
| `ATBOffice-<ver>-linux-arm64.tar.gz` | Linux | `arm64` / `aarch64` | 展開してすぐ使えるポータブルアーカイブ |
| `ATBOffice-<ver>-linux-x86_64.deb` | Debian / Ubuntu | `x86_64` (`amd64`) | ネイティブ `.deb` パッケージ（パッケージ名：`atboffice`） |
| `ATBOffice-<ver>-linux-arm64.deb` | Debian / Ubuntu | `arm64` (`aarch64`) | ネイティブ `.deb` パッケージ（パッケージ名：`atboffice`） |
| `ATBOffice-<ver>-linux-x86_64.rpm` | Fedora / RHEL / openSUSE | `x86_64` | GPG 署名済みネイティブ `.rpm` パッケージ（パッケージ名：`atboffice`） |
| `ATBOffice-<ver>-linux-arm64.rpm` | Fedora / RHEL / openSUSE | `arm64` (`aarch64`) | GPG 署名済みネイティブ `.rpm` パッケージ（パッケージ名：`atboffice`） |
| `PKGBUILD`, `.SRCINFO` | Arch Linux | `x86_64` | AUR（`atboffice-bin`）/ `makepkg` ビルドレシピ（`linux-x86_64.tar.gz` を使用） |
| `*.sha256`, `*.sig`, `checksums.txt`, `latest.json` | すべて | すべて | SHA-256 チェックサム、Ed25519 Linux 署名、内蔵アップデーターマニフェスト |
| `Packages`, `Packages.gz`, `Release`, `Release.gpg`, `InRelease`, `atboffice.gpg`, `atboffice.asc` | Linux (APT / RPM) | `amd64`, `arm64` | GPG 署名済みフラット APT リポジトリメタデータと公開署名キー（`apt` / `zypper` が自動使用します。手動ダウンロードの場合は無視して問題ありません） |
