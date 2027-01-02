# 下载与安装 ATBOffice

感谢你关注 ATBOffice！ATBOffice 提供 **macOS**（`arm64` Apple 芯片）、**Windows**（`x64`）与 **Linux**（`x86_64` 与 `arm64` / `aarch64`）的预编译原生安装包，也支持在任意桌面平台上直接从 **Python 3.12+ 源码**运行。请根据你的操作系统选择对应章节。

---

## 1. macOS

> [!IMPORTANT]
> **系统与芯片架构要求**
>
> - **独立 DMG 安装包**：原生 **`arm64` DMG**，适用于 Apple 芯片（M1 / M2 / M3 / M4），支持 **macOS 12.0（Monterey）及更高版本**。已通过 Apple Developer ID 代码签名与公证。
> - **Mac App Store 版本**：目前**正在审核中（即将上线）**，支持 Apple 芯片（`arm64`）Mac。
> - **Intel（`x86_64`）Mac**：暂不提供预编译安装包；Intel Mac 用户可直接通过 Python 3.12+ 源码运行 ATBOffice（参见[第 4 节](#install-from-source)）。

| 你的 Mac 配置 | 推荐方式 | 最低系统版本 |
| :--- | :--- | :--- |
| **Apple 芯片（M1 / M2 / M3 / M4）** + macOS 12.0 及以上 | 独立 **`macos-arm64` DMG**（推荐）或 **Mac App Store** *（即将上线）* | macOS 12.0 |
| **Intel（`x86_64`）** | [从源码安装（Python 3.12+）](#install-from-source) | macOS 12.0+（Python 3.12+） |

*提示：不确定自己的芯片类型或系统版本？点击屏幕左上角 ** > 关于本机** 即可查看处理器/芯片与 macOS 版本。*

### 1.1 独立 DMG 安装包（推荐）

可从以下任一渠道下载已签名并公证的 Apple 芯片 DMG 安装包：

- **GitHub Releases**：[github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **下载镜像**：[storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-macos-arm64.dmg`**：适用于 Apple 芯片（M1 / M2 / M3 / M4）Mac（macOS 12.0+）

1. 双击 `ATBOffice-<version>-macos-arm64.dmg` 挂载磁盘映像。
2. 将 **ATBOffice.app** 拖入 **应用程序（Applications）** 文件夹。
3. 推出磁盘映像，然后从 `/Applications` 或启动台（Launchpad）打开 **ATBOffice**。

- **签名、更新与 AI（MCP）**：直装 DMG 版本经过 Apple **代码签名与公证**，内置 **[AI 助手（MCP）服务器](mcp.md)**，并支持**应用内更新**（在启动中心点击**检查更新**，或通过**帮助 → 检查更新**）。
- **校验文件哈希（可选）**：
  ```bash
  shasum -a 256 -c ATBOffice-<version>-macos-arm64.dmg.sha256
  ```

### 1.2 Mac App Store *（即将上线 — 审核中）*

ATBOffice 的 **Mac App Store** 版本目前正在审核中，很快将在官方 Mac App Store 面向 Apple 芯片 Mac 上线，提供自动商店更新与原生 macOS App Sandbox 沙盒保护。

*注意：Mac App Store 版本运行在 Apple App Sandbox 沙盒内——更新仅通过 App Store 推送，应用内 GitHub 更新检查与本地 [AI 助手（MCP）服务器](mcp.md)在商店版中均不可用。请**不要**手动下载 GitHub Releases 中的 `ATBOffice-<version>-macos-arm64-mas.pkg`；该文件仅用于 Apple Transporter 上传至 App Store Connect。*

---

## 2. Windows

ATBOffice 为 **64 位 Windows（`x64` / `x86_64`，Windows 10 或 Windows 11）** 提供 **一键安装包（`.exe`，推荐）** 与 **便携 ZIP 压缩包（`.zip`）** 两种分发形式。两个版本均已内置 Python、Qt 6、中文字体、拼写词典与 [AI 助手（MCP）服务器](mcp.md)，无需额外安装运行环境。

| 安装方式 | 适用场景 | 文件名 |
| :--- | :--- | :--- |
| **一键安装包（`.exe`，推荐）** | 普通与新手用户：双击向导完成安装，自动创建快捷方式并支持系统设置卸载 | `ATBOffice-<version>-windows-x64-setup.exe` |
| **便携 ZIP 压缩包（`.zip`）** | 进阶或免安装需求：解压即用，适合放在 U 盘或自定义目录 | `ATBOffice-<version>-windows-x64.zip` |

### 2.1 一键安装包（`.exe`，推荐）

可从以下任一渠道下载 Windows 一键安装包：

- **GitHub Releases**：[github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **下载镜像**：[storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64-setup.exe`**：适用于 64 位 Windows（`x64`）的一键安装向导

1. 双击下载好的 `ATBOffice-<version>-windows-x64-setup.exe` 启动安装向导。
2. 按提示一路点击**下一步**即可完成安装（会自动创建开始菜单快捷方式，可选创建桌面快捷方式，日后可通过 Windows **设置 → 应用** 正常卸载）。
3. 安装完成后，从桌面快捷方式或开始菜单打开 **ATBOffice**。

- **校验哈希与 SmartScreen 提示**：
  - 安装前可在 PowerShell 中校验安装包哈希，并与同名 `.sha256` 文件或 `checksums.txt` 比对：
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64-setup.exe -Algorithm SHA256
    ```

  - 若 Windows SmartScreen 首次运行提示“Windows 已保护你的电脑”，在确认上述 SHA-256 哈希一致后，点击**更多信息 → 仍要运行**。
- **更新**：支持**应用内更新**（在启动中心点击**检查更新**，或通过**帮助 → 检查更新**，自动校验 SHA-256）。

### 2.2 便携 ZIP 压缩包（`x64`）

可从以下任一渠道下载 Windows 便携版：

- **GitHub Releases**：[github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **下载镜像**：[storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64.zip`**：适用于 64 位 Windows（`x64`）的便携压缩包

1. 将 `ATBOffice-<version>-windows-x64.zip` 解压到**当前用户可写的目录**，例如 `%LOCALAPPDATA%\ATBOffice` 或 `D:\Apps\ATBOffice`。
   *（请避开需要管理员权限的目录，如 `C:\Program Files\`，以便应用内自动更新无需弹出权限提示。）*
2. 打开解压后的 `ATBOffice` 文件夹，双击 **`atboffice.exe`** 启动。
3. *（可选）* 右键点击 `atboffice.exe`，选择**固定到任务栏**或**发送到 → 桌面快捷方式**，方便日后快速打开。

- **校验哈希与 SmartScreen 提示**：
  - 首次启动前可在 PowerShell 中校验压缩包哈希，并与 `ATBOffice-<version>-windows-x64.zip.sha256` 或 `checksums.txt` 比对：
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64.zip -Algorithm SHA256
    ```

  - 若 Windows SmartScreen 首次启动时显示“Windows 已保护你的电脑”，在确认上述 SHA-256 哈希一致后，点击**更多信息 → 仍要运行**。
- **更新**：解压在用户可写目录中时，支持**应用内更新**（在启动中心点击**检查更新**，或通过**帮助 → 检查更新**，自动校验 SHA-256）。

---

## 3. Linux

ATBOffice 原生支持 **Wayland** 与 **X11**（`QT_QPA_PLATFORM` 默认为 `wayland;xcb`；如需强制使用 X11，可设置 `QT_QPA_PLATFORM=xcb`），覆盖 **`x86_64`**（`amd64`）与 **`arm64`**（`aarch64`）两大架构的 Linux 发行版：

- **`x86_64`（`amd64`）**：`glibc >= 2.28`、`libstdc++`（`GLIBCXX >= 3.4.25`）—— Ubuntu 20.04+、Debian 10+、Fedora 36+、RHEL / AlmaLinux / Rocky Linux 8+、openSUSE Leap 15+、Arch Linux。
- **`arm64`（`aarch64`）**：`glibc >= 2.31`、`libstdc++`（`GLIBCXX >= 3.4.28`）—— Ubuntu 20.04+、Debian 11+、Raspberry Pi OS Bullseye+、Fedora 36+、RHEL / AlmaLinux / Rocky Linux 9+、Arch Linux ARM。

### 3.1 通过官方软件包仓库安装（推荐）

从位于 **[aitobox.github.io/ATBOffice](https://aitobox.github.io/ATBOffice/)** 的 GPG 签名软件源安装后，ATBOffice 会融入发行版的包管理器，后续版本可随系统更新自动升级。

#### Ubuntu / Debian / Linux Mint / Deepin（`apt` — `amd64` & `arm64`）

1. 添加签名公钥与软件源（只需执行一次）：
   ```bash
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.gpg | sudo tee /usr/share/keyrings/atboffice.gpg >/dev/null
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.sources | sudo tee /etc/apt/sources.list.d/atboffice.sources >/dev/null
   ```

2. 安装 ATBOffice：
   ```bash
   sudo apt update
   sudo apt install atboffice
   ```

- **升级**：`sudo apt update && sudo apt upgrade`
- **卸载**：`sudo apt remove atboffice`

#### Fedora / RHEL / Rocky Linux / AlmaLinux（`dnf` — `x86_64` & `aarch64`）

1. 添加软件源定义并安装 ATBOffice（`dnf` 会在首次安装时自动导入并验证 GPG 密钥）：
   ```bash
   sudo curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.repo -o /etc/yum.repos.d/atboffice.repo
   sudo dnf install atboffice
   ```

- **升级**：`sudo dnf upgrade`
- **卸载**：`sudo dnf remove atboffice`

#### openSUSE（`zypper` — `x86_64` & `aarch64`）

1. 导入签名密钥、添加软件源并安装 ATBOffice：
   ```bash
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper addrepo -f https://aitobox.github.io/ATBOffice/atboffice.repo
   sudo zypper refresh
   sudo zypper install atboffice
   ```

- **升级**：`sudo zypper update atboffice`
- **卸载**：`sudo zypper remove atboffice`

#### Arch Linux / Manjaro / EndeavourOS（`x86_64`）

- **通过 AUR 助手安装**（`atboffice-bin`）：
  ```bash
  yay -S atboffice-bin    # 或：paru -S atboffice-bin
  ```

- **直接从发布版 `PKGBUILD` 构建**（从 [GitHub Releases](https://github.com/aitobox/ATBOffice/releases) 下载 `PKGBUILD` 到空目录）：
  ```bash
  makepkg -si
  ```

- **升级**：`yay -Syu`（或使用最新 `PKGBUILD` 重新执行 `makepkg -si`）
- **卸载**：`sudo pacman -R atboffice-bin`

### 3.2 手动下载安装包安装

如果你需要离线安装、无法添加外部软件源，或者没有管理员权限（便携版 AppImage / `.tar.gz`），请从以下渠道下载与你发行版和 CPU 架构匹配的安装包：

- **GitHub Releases**：[github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **下载镜像**：[storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)

*（可执行 `uname -m` 查看架构：`x86_64` 对应 `amd64` / `x86_64`；`aarch64` 对应 `arm64` / `aarch64`。）*

1. **Debian / Ubuntu 本地 `.deb` 包**（`x86_64` 或 `arm64`）：
   ```bash
   sudo apt update
   sudo apt install ./ATBOffice-<version>-linux-x86_64.deb    # ARM64 请改为 -linux-arm64.deb
   ```
   会将 `atboffice` 安装至 `/opt/atboffice`，在 `/usr/bin/atboffice` 创建命令入口并注册桌面应用图标。

2. **Fedora / RHEL / openSUSE 本地 `.rpm` 包**（`x86_64` 或 `arm64`）：
   ```bash
   # Fedora / RHEL / Rocky / AlmaLinux
   sudo dnf install ./ATBOffice-<version>-linux-x86_64.rpm    # ARM64 请改为 -linux-arm64.rpm

   # openSUSE（先导入 GPG 密钥以启用 RPM 签名验证）
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper install ./ATBOffice-<version>-linux-x86_64.rpm    # ARM64 请改为 -linux-arm64.rpm
   ```
   *提示：优先使用 `dnf` 或 `zypper` 而非直接 `rpm -i`，以便自动解析桌面共享依赖（如 `libxcb-cursor`、`mesa-libGL` 等）。*

3. **便携版 AppImage**（`x86_64`，无需 root 权限）：
   ```bash
   chmod +x ATBOffice-<version>-linux-x86_64.AppImage
   ./ATBOffice-<version>-linux-x86_64.AppImage
   ```
   若系统缺少 FUSE 2（`libfuse2` / `libfuse2t64`），可使用免 FUSE 方式运行：
   ```bash
   ./ATBOffice-<version>-linux-x86_64.AppImage --appimage-extract-and-run
   ```

4. **便携二进制压缩包（`.tar.gz` — `x86_64` & `arm64`，无需 root 权限）**：
   ```bash
   tar -xzf ATBOffice-<version>-linux-x86_64.tar.gz    # 或 -linux-arm64.tar.gz
   ./ATBOffice-<version>-linux-x86_64/bin/atboffice
   ```
   该压缩包已内置 Python、Qt 6 与 XCB 相关库（含 `libxcb-cursor`），即使在精简系统上也能直接解压运行。可选：将 `./bin/atboffice` 软链接到 `~/.local/bin/atboffice`（或 `/usr/local/bin/atboffice`），并将 `atboffice.desktop` / `atboffice.svg` 复制到 `~/.local/share/`。

5. **校验文件哈希与更新方式**：
   - 安装前可使用同名 `.sha256` 文件校验任意下载包（或执行 `sha256sum -c --ignore-missing checksums.txt`）：
     ```bash
     sha256sum -c ATBOffice-<version>-linux-x86_64.tar.gz.sha256
     ```

   - **更新**：便携 `.AppImage` 支持**应用内更新**（在启动中心点击**检查更新**，或通过**帮助 → 检查更新**，自动校验 SHA-256）。`.deb`、`.rpm` 与 AUR 安装可通过 `apt`、`dnf`、`zypper` 或 `yay` / `makepkg` 升级；便携 `.tar.gz` 解压新版本覆盖即可更新。

---

## 4. 从源码安装（Python 3.12+） { #install-from-source }

使用 **Python 3.12 及更高版本**，可在 **macOS**（Apple 芯片与 Intel `x86_64`）、**Windows** 与 **Linux** 上直接从源码运行：

```bash
git clone https://github.com/aitobox/ATBOffice.git
cd ATBOffice

python -m venv .venv
# 激活虚拟环境：
#   macOS / Linux:        source .venv/bin/activate
#   Windows (PowerShell): .venv\Scripts\Activate.ps1

python -m pip install -e .
```

第 1–3 节中的所有预编译安装包均已内置 [AI 助手（MCP）服务器](mcp.md)。从源码安装时，可加上可选的 `mcp` 扩展项来启用：

```bash
python -m pip install -e ".[mcp]"
```

启动统一的启动中心，或单独启动任一编辑器：

```bash
atboffice            # 启动中心（或：python -m atboffice）
atboffice-quire      # Quire — 文字处理
atboffice-ledger     # Ledger — 电子表格
atboffice-lectern    # Lectern — 演示文稿
```

---

## 5. 发布安装包命名说明

macOS、Windows 与 Linux 的所有发布包均遵循统一命名规范 **`ATBOffice-<version>-<platform>-<arch>.<ext>`**（而 Debian/RPM 内部包名保持为 `atboffice`，因此 `sudo apt install atboffice` 与 `sudo dnf install atboffice` 等命令在不同版本间始终一致）。

| GitHub Releases 文件名 | 平台 | 架构 | 格式 / 用途 |
| :--- | :--- | :--- | :--- |
| `ATBOffice-<ver>-macos-arm64.dmg` | macOS 12+ | Apple 芯片（`arm64`） | 已签名并公证的独立 macOS 磁盘映像安装包 |
| `ATBOffice-<ver>-macos-arm64-mas.pkg` | macOS 12+ | Apple 芯片（`arm64`） | 已签名的 Mac App Store 提交包*（仅供 Apple Transporter 上传至 App Store Connect，请勿终端用户直接安装）* |
| `ATBOffice-<ver>-windows-x64-setup.exe` | Windows 10/11 | `x64`（`x86_64`） | Windows 一键安装程序（推荐新手使用，支持向导安装与快捷方式） |
| `ATBOffice-<ver>-windows-x64.zip` | Windows 10/11 | `x64`（`x86_64`） | Windows 便携压缩包（`ATBOffice/atboffice.exe`，免安装） |
| `ATBOffice-<ver>-linux-x86_64.AppImage` | Linux | `x86_64` | 单文件便携 AppImage（支持应用内更新） |
| `ATBOffice-<ver>-linux-x86_64.tar.gz` | Linux | `x86_64` | 解压即用的便携二进制压缩包 |
| `ATBOffice-<ver>-linux-arm64.tar.gz` | Linux | `arm64` / `aarch64` | 解压即用的便携二进制压缩包 |
| `ATBOffice-<ver>-linux-x86_64.deb` | Debian / Ubuntu | `x86_64`（`amd64`） | 原生 `.deb` 安装包（包名：`atboffice`） |
| `ATBOffice-<ver>-linux-arm64.deb` | Debian / Ubuntu | `arm64`（`aarch64`） | 原生 `.deb` 安装包（包名：`atboffice`） |
| `ATBOffice-<ver>-linux-x86_64.rpm` | Fedora / RHEL / openSUSE | `x86_64` | GPG 签名原生 `.rpm` 安装包（包名：`atboffice`） |
| `ATBOffice-<ver>-linux-arm64.rpm` | Fedora / RHEL / openSUSE | `arm64`（`aarch64`） | GPG 签名原生 `.rpm` 安装包（包名：`atboffice`） |
| `PKGBUILD`、`.SRCINFO` | Arch Linux | `x86_64` | AUR（`atboffice-bin`）/ `makepkg` 构建脚本（基于 `linux-x86_64.tar.gz`） |
| `*.sha256`、`*.sig`、`checksums.txt`、`latest.json` | 全部 | 全部 | SHA-256 校验文件、Linux Ed25519 签名与内置更新清单 |
| `Packages`、`Packages.gz`、`Release`、`Release.gpg`、`InRelease`、`atboffice.gpg`、`atboffice.asc` | Linux（APT / RPM） | `amd64`、`arm64` | GPG 签名扁平 APT 软件源元数据与公钥（供 `apt` / `zypper` 自动使用；手动下载时可忽略） |
