# ATBOffice 다운로드 및 설치

ATBOffice에 관심을 가져 주셔서 감사합니다! ATBOffice는 **macOS**(`arm64` Apple Silicon), **Windows**(`x64`), **Linux**(`x86_64` 및 `arm64` / `aarch64`)용 사전 빌드된 네이티브 패키지로 제공되며, 모든 데스크톱 플랫폼에서 **Python 3.12+ 소스**로도 직접 실행할 수 있습니다. 아래에서 사용 중인 운영체제 섹션을 선택하세요.

---

## 1. macOS

> [!IMPORTANT]
> **시스템 및 아키텍처 요구 사항**
>
> - **독립형 DMG 설치 파일**: Apple Silicon(M1 / M2 / M3 / M4)용 네이티브 **`arm64` DMG**이며 **macOS 12.0(Monterey) 이상**을 지원합니다. Apple Developer ID로 코드 서명되고 Apple의 공증을 받았습니다.
> - **Mac App Store 에디션**: 현재 Apple Silicon(`arm64`) Mac용으로 **심사 중(출시 예정)**입니다.
> - **Intel(`x86_64`) Mac**: 사전 빌드된 Intel 패키지는 배포되지 않습니다. Intel Mac 사용자는 Python 3.12+ 소스에서 ATBOffice를 직접 실행할 수 있습니다([4절](#install-from-source) 참조).

| 사용 중인 Mac 사양 | 권장 옵션 | 최소 OS |
| :--- | :--- | :--- |
| **Apple Silicon (M1 / M2 / M3 / M4)** + macOS 12.0 이상 | 독립형 **`macos-arm64` DMG** (권장) 또는 **Mac App Store** *(출시 예정)* | macOS 12.0 |
| **Intel (`x86_64`)** | [소스에서 설치 (Python 3.12+)](#install-from-source) | macOS 12.0+ (Python 3.12+) |

*팁: 어떤 칩이나 macOS 버전을 사용하는지 확실하지 않다면, 왼쪽 상단의 ** > 이 Mac에 관하여**를 클릭해 칩/프로세서와 macOS 버전을 확인하세요.*

### 1.1 독립형 DMG 설치 파일 (권장)

아래 채널 중 하나에서 서명 및 공증된 Apple Silicon DMG를 다운로드하세요.

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **다운로드 미러**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-macos-arm64.dmg`**: Apple Silicon(M1 / M2 / M3 / M4) Mac용 (macOS 12.0+)

1. `ATBOffice-<version>-macos-arm64.dmg`를 두 번 클릭해 디스크 이미지를 마운트합니다.
2. **ATBOffice.app**을 **응용 프로그램(Applications)** 폴더로 드래그합니다.
3. 디스크 이미지를 추출한 뒤 `/Applications` 또는 Launchpad에서 **ATBOffice**를 실행합니다.

- **서명, 업데이트 및 AI (MCP)**: 직접 배포 DMG 릴리스는 Apple **코드 서명 및 공증**을 완료했으며, **[AI 도우미 (MCP) 서버](mcp.md)**가 내장되어 있고 **앱 내 업데이트**(시작 센터의 **업데이트 확인** 또는 **도움말 → 업데이트 확인**)를 지원합니다.
- **체크섬 확인 (선택 사항)**:
  ```bash
  shasum -a 256 -c ATBOffice-<version>-macos-arm64.dmg.sha256
  ```

### 1.2 Mac App Store *(출시 예정 — 심사 중)*

**Mac App Store** 에디션은 현재 심사 중이며 곧 Apple Silicon Mac용 공식 Mac App Store에 출시될 예정입니다. App Store 자동 업데이트와 네이티브 macOS 앱 샌드박스 보호를 제공합니다.

*참고: Mac App Store 빌드는 Apple 앱 샌드박스 내부에서 실행됩니다. 업데이트는 App Store를 통해서만 제공되며, 스토어 빌드에서는 앱 내 GitHub 업데이트 확인과 로컬 [AI 도우미 (MCP) 서버](mcp.md)가 비활성화됩니다. GitHub Releases의 `ATBOffice-<version>-macos-arm64-mas.pkg` 파일은 수동 설치용으로 다운로드하지 **마세요**. 해당 파일은 App Store Connect의 Apple Transporter 제출 전용으로 서명된 패키지입니다.*

---

## 2. Windows

ATBOffice는 **64비트 Windows(`x64` / `x86_64`, Windows 10 또는 Windows 11)**용으로 두 가지 독립형 형식으로 제공됩니다. **원클릭 `.exe` 설치 파일(권장)**과 **포터블 `.zip` 압축 파일** 모두 Python, Qt 6, CJK 글꼴, 맞춤법 사전 및 [AI 도우미 (MCP) 서버](mcp.md)를 내장하고 있어 별도의 런타임 설치가 필요하지 않습니다.

| 옵션 | 추천 대상 | 파일명 |
| :--- | :--- | :--- |
| **원클릭 설치 파일 (`.exe`, 권장)** | 일반 사용자: 단계별 설치 마법사, 바로 가기 생성, Windows 설정의 표준 제거 지원 | `ATBOffice-<version>-windows-x64-setup.exe` |
| **포터블 ZIP 압축 파일 (`.zip`)** | 파워 유저 또는 무설치 환경: 원하는 폴더나 USB 드라이브에 압축 해제 후 바로 실행 | `ATBOffice-<version>-windows-x64.zip` |

### 2.1 원클릭 설치 파일 (`.exe`, 권장)

아래 채널 중 하나에서 Windows 설치 파일을 다운로드하세요.

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **다운로드 미러**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64-setup.exe`**: 64비트 Windows(`x64`)용 원클릭 설치 마법사

1. `ATBOffice-<version>-windows-x64-setup.exe`를 두 번 클릭해 설치 마법사를 시작합니다.
2. 화면 안내에 따라 설치를 완료합니다(시작 메뉴 바로 가기, 선택적 바탕 화면 바로 가기 생성, **설정 → 앱**에서의 표준 제거 지원).
3. 바탕 화면 바로 가기 또는 시작 메뉴에서 **ATBOffice**를 실행합니다.

- **체크섬 확인 및 SmartScreen**:
  - 실행 전 PowerShell에서 설치 파일의 해시를 확인해 `.sha256` 파일 또는 `checksums.txt`와 비교하세요.
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64-setup.exe -Algorithm SHA256
    ```

  - 첫 실행 시 Windows SmartScreen에 *"Windows의 PC 보호"* 메시지가 표시되면 위 SHA-256 해시를 확인한 뒤 **추가 정보 → 실행**을 클릭하세요.
- **업데이트**: **앱 내 업데이트**(시작 센터의 **업데이트 확인** 또는 **도움말 → 업데이트 확인**, SHA-256 검증)를 지원합니다.

### 2.2 포터블 ZIP 압축 파일 (`x64`)

아래 채널 중 하나에서 포터블 Windows 압축 파일을 다운로드하세요.

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **다운로드 미러**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64.zip`**: 64비트 Windows(`x64`)용 포터블 압축 파일

1. `ATBOffice-<version>-windows-x64.zip`의 압축을 `%LOCALAPPDATA%\ATBOffice` 또는 `D:\Apps\ATBOffice` 같은 **사용자 쓰기 가능 폴더**에 풉니다.
   *(내장 앱 내 업데이트가 권한 확인 창 없이 실행되도록 `C:\Program Files\` 같은 관리자 보호 디렉터리는 피하세요.)*
2. 압축이 풀린 `ATBOffice` 폴더를 열고 **`atboffice.exe`**를 두 번 클릭합니다.
3. *(선택 사항)* 빠르게 실행하려면 `atboffice.exe`를 마우스 오른쪽 버튼으로 클릭하고 **작업 표시줄에 고정** 또는 **보내기 → 바탕 화면(바로 가기 만들기)**을 선택하세요.

- **체크섬 확인 및 SmartScreen**:
  - 첫 실행 전 PowerShell에서 해시를 확인해 `ATBOffice-<version>-windows-x64.zip.sha256` 또는 `checksums.txt`와 비교하세요.
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64.zip -Algorithm SHA256
    ```

  - 첫 실행 시 Windows SmartScreen에 *"Windows의 PC 보호"* 메시지가 표시되면 위 SHA-256 해시를 확인한 뒤 **추가 정보 → 실행**을 클릭하세요.
- **업데이트**: 사용자 쓰기 가능 폴더에 압축을 푼 경우 **앱 내 업데이트**(시작 센터의 **업데이트 확인** 또는 **도움말 → 업데이트 확인**, SHA-256 검증)를 지원합니다.

---

## 3. Linux

ATBOffice는 **`x86_64`**(`amd64`) 및 **`arm64`**(`aarch64`) Linux 배포판 모두에서 **Wayland** 및 **X11**로 네이티브 실행됩니다(`QT_QPA_PLATFORM` 기본값은 `wayland;xcb`; X11을 강제하려면 `QT_QPA_PLATFORM=xcb`로 설정하세요).

- **`x86_64` (`amd64`)**: `glibc >= 2.28`, `libstdc++` (`GLIBCXX >= 3.4.25`) — Ubuntu 20.04+, Debian 10+, Fedora 36+, RHEL / AlmaLinux / Rocky Linux 8+, openSUSE Leap 15+, Arch Linux.
- **`arm64` (`aarch64`)**: `glibc >= 2.31`, `libstdc++` (`GLIBCXX >= 3.4.28`) — Ubuntu 20.04+, Debian 11+, Raspberry Pi OS Bullseye+, Fedora 36+, RHEL / AlmaLinux / Rocky Linux 9+, Arch Linux ARM.

### 3.1 공식 패키지 저장소를 통한 설치 (권장)

**[aitobox.github.io/ATBOffice](https://aitobox.github.io/ATBOffice/)**의 GPG 서명 저장소에서 설치하면 배포판 패키지 관리자와 연동되어 이후 새 릴리스가 시스템 업데이트와 함께 자동으로 업그레이드됩니다.

#### Ubuntu / Debian / Linux Mint / Deepin (`apt` — `amd64` & `arm64`)

1. 서명 키와 저장소 소스를 한 번 추가합니다.
   ```bash
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.gpg | sudo tee /usr/share/keyrings/atboffice.gpg >/dev/null
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.sources | sudo tee /etc/apt/sources.list.d/atboffice.sources >/dev/null
   ```

2. ATBOffice를 설치합니다.
   ```bash
   sudo apt update
   sudo apt install atboffice
   ```

- **업그레이드**: `sudo apt update && sudo apt upgrade`
- **제거**: `sudo apt remove atboffice`

#### Fedora / RHEL / Rocky Linux / AlmaLinux (`dnf` — `x86_64` & `aarch64`)

1. 저장소 정의를 추가하고 ATBOffice를 설치합니다(`dnf`는 첫 설치 시 GPG 키를 자동으로 가져와 검증합니다).
   ```bash
   sudo curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.repo -o /etc/yum.repos.d/atboffice.repo
   sudo dnf install atboffice
   ```

- **업그레이드**: `sudo dnf upgrade`
- **제거**: `sudo dnf remove atboffice`

#### openSUSE (`zypper` — `x86_64` & `aarch64`)

1. 서명 키를 가져오고 저장소를 추가한 뒤 ATBOffice를 설치합니다.
   ```bash
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper addrepo -f https://aitobox.github.io/ATBOffice/atboffice.repo
   sudo zypper refresh
   sudo zypper install atboffice
   ```

- **업그레이드**: `sudo zypper update atboffice`
- **제거**: `sudo zypper remove atboffice`

#### Arch Linux / Manjaro / EndeavourOS (`x86_64`)

- **AUR 헬퍼 사용** (`atboffice-bin`):
  ```bash
  yay -S atboffice-bin    # 또는: paru -S atboffice-bin
  ```

- **릴리스 `PKGBUILD`로 직접 빌드** ([GitHub Releases](https://github.com/aitobox/ATBOffice/releases)에서 빈 디렉터리에 `PKGBUILD` 다운로드):
  ```bash
  makepkg -si
  ```

- **업그레이드**: `yay -Syu` (또는 최신 `PKGBUILD`로 `makepkg -si` 재실행)
- **제거**: `sudo pacman -R atboffice-bin`

### 3.2 수동 패키지 다운로드 및 설치

오프라인 설치를 원하거나 외부 저장소를 추가할 수 없거나 루트 권한이 없는 경우(포터블 AppImage / `.tar.gz`), 아래에서 배포판과 CPU 아키텍처에 맞는 패키지를 다운로드하세요.

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **다운로드 미러**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)

*(아키텍처는 `uname -m`으로 확인하세요: `x86_64`는 `amd64` / `x86_64`, `aarch64`는 `arm64` / `aarch64`에 해당합니다.)*

1. **Debian / Ubuntu 로컬 `.deb` 패키지** (`x86_64` 또는 `arm64`):
   ```bash
   sudo apt update
   sudo apt install ./ATBOffice-<version>-linux-x86_64.deb    # ARM64인 경우 -linux-arm64.deb
   ```
   `atboffice` 패키지를 `/opt/atboffice`에 설치하고 `/usr/bin/atboffice` 명령과 데스크톱 런처 아이콘을 등록합니다.

2. **Fedora / RHEL / openSUSE 로컬 `.rpm` 패키지** (`x86_64` 또는 `arm64`):
   ```bash
   # Fedora / RHEL / Rocky / AlmaLinux
   sudo dnf install ./ATBOffice-<version>-linux-x86_64.rpm    # ARM64인 경우 -linux-arm64.rpm

   # openSUSE (서명된 RPM 검증을 위해 먼저 GPG 키 가져오기)
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper install ./ATBOffice-<version>-linux-x86_64.rpm    # ARM64인 경우 -linux-arm64.rpm
   ```
   *팁: 공용 데스크톱 의존성(`libxcb-cursor`, `mesa-libGL` 등)이 자동으로 해결되도록 직접 `rpm -i`를 쓰기보다 `dnf` 또는 `zypper` 사용을 권장합니다.*

3. **포터블 AppImage** (`x86_64`, 루트 권한 불필요):
   ```bash
   chmod +x ATBOffice-<version>-linux-x86_64.AppImage
   ./ATBOffice-<version>-linux-x86_64.AppImage
   ```
   시스템에 FUSE 2(`libfuse2` / `libfuse2t64`)가 없다면 FUSE 없이 실행할 수 있습니다.
   ```bash
   ./ATBOffice-<version>-linux-x86_64.AppImage --appimage-extract-and-run
   ```

4. **포터블 바이너리 타볼 (`.tar.gz` — `x86_64` & `arm64`, 루트 권한 불필요)**:
   ```bash
   tar -xzf ATBOffice-<version>-linux-x86_64.tar.gz    # 또는 -linux-arm64.tar.gz
   ./ATBOffice-<version>-linux-x86_64/bin/atboffice
   ```
   타볼에는 Python, Qt 6, XCB 연동 라이브러리(`libxcb-cursor` 포함)가 포함되어 있어 최소 구성 시스템에서도 바로 실행됩니다. 선택 사항으로 `./bin/atboffice`를 `~/.local/bin/atboffice`(또는 `/usr/local/bin/atboffice`)에 심볼릭 링크하고 `atboffice.desktop` / `atboffice.svg`를 `~/.local/share/`에 복사할 수 있습니다.

5. **체크섬 확인 및 업데이트**:
   - 설치 전 해당 `.sha256` 파일(또는 `sha256sum -c --ignore-missing checksums.txt`)을 사용해 다운로드한 패키지를 검증하세요.
     ```bash
     sha256sum -c ATBOffice-<version>-linux-x86_64.tar.gz.sha256
     ```

   - **업데이트**: 포터블 `.AppImage` 빌드는 **앱 내 업데이트**(시작 센터의 **업데이트 확인** 또는 **도움말 → 업데이트 확인**, SHA-256 검증)를 지원합니다. `.deb`, `.rpm`, AUR 설치는 `apt`, `dnf`, `zypper`, `yay` / `makepkg`를 통해 깔끔하게 업데이트되며, 포터블 `.tar.gz` 압축 파일은 새 릴리스 타볼을 압축 해제해 업데이트합니다.

---

## 4. 소스에서 설치 (Python 3.12+) { #install-from-source }

소스 실행은 **Python 3.12 이상**이 설치된 **macOS**(Apple Silicon 및 Intel `x86_64` 모두), **Windows**, **Linux**에서 동작합니다.

```bash
git clone https://github.com/aitobox/ATBOffice.git
cd ATBOffice

python -m venv .venv
# 가상 환경 활성화:
#   macOS / Linux:        source .venv/bin/activate
#   Windows (PowerShell): .venv\Scripts\Activate.ps1

python -m pip install -e .
```

1~3절의 모든 사전 빌드 패키지에는 [AI 도우미 (MCP) 서버](mcp.md)가 이미 내장되어 있습니다. 소스에서 설치할 때는 선택 사항인 `mcp` 엑스트라로 활성화하세요.

```bash
python -m pip install -e ".[mcp]"
```

통합 시작 센터나 각 독립 편집기를 바로 실행할 수 있습니다.

```bash
atboffice            # 시작 센터 (또는: python -m atboffice)
atboffice-quire      # Quire — 워드 프로세서
atboffice-ledger     # Ledger — 스프레드시트
atboffice-lectern    # Lectern — 프레젠테이션
```

---

## 5. 릴리스 패키지 파일명 안내

macOS, Windows, Linux용 모든 다운로드 가능 릴리스 패키지는 통일된 규칙인 **`ATBOffice-<version>-<platform>-<arch>.<ext>`**를 따릅니다(단, 내부 Debian/RPM 메타데이터의 패키지명은 `atboffice`이므로 `sudo apt install atboffice`, `sudo dnf install atboffice` 같은 명령은 버전이 바뀌어도 동일하게 유지됩니다).

| GitHub Releases 파일명 | 플랫폼 | 아키텍처 | 형식 / 용도 |
|---|---|---|---|
| `ATBOffice-<ver>-macos-arm64.dmg` | macOS 12+ | Apple Silicon (`arm64`) | 서명 및 공증된 독립형 macOS 디스크 이미지 설치 파일 |
| `ATBOffice-<ver>-macos-arm64-mas.pkg` | macOS 12+ | Apple Silicon (`arm64`) | 서명된 Mac App Store 제출 번들 *(Apple Transporter / App Store Connect 업로드 전용 — 일반 사용자 직접 설치용 아님)* |
| `ATBOffice-<ver>-windows-x64-setup.exe` | Windows 10/11 | `x64` (`x86_64`) | 원클릭 Windows 설치 파일 (단계별 설치 및 바로 가기 권장) |
| `ATBOffice-<ver>-windows-x64.zip` | Windows 10/11 | `x64` (`x86_64`) | 포터블 Windows 압축 파일 (`ATBOffice/atboffice.exe`, 무설치) |
| `ATBOffice-<ver>-linux-x86_64.AppImage` | Linux | `x86_64` | 단일 파일 포터블 AppImage (앱 내 업데이트 지원) |
| `ATBOffice-<ver>-linux-x86_64.tar.gz` | Linux | `x86_64` | 압축 해제 후 실행하는 포터블 아카이브 |
| `ATBOffice-<ver>-linux-arm64.tar.gz` | Linux | `arm64` / `aarch64` | 압축 해제 후 실행하는 포터블 아카이브 |
| `ATBOffice-<ver>-linux-x86_64.deb` | Debian / Ubuntu | `x86_64` (`amd64`) | 네이티브 `.deb` 패키지 (패키지명: `atboffice`) |
| `ATBOffice-<ver>-linux-arm64.deb` | Debian / Ubuntu | `arm64` (`aarch64`) | 네이티브 `.deb` 패키지 (패키지명: `atboffice`) |
| `ATBOffice-<ver>-linux-x86_64.rpm` | Fedora / RHEL / openSUSE | `x86_64` | GPG 서명된 네이티브 `.rpm` 패키지 (패키지명: `atboffice`) |
| `ATBOffice-<ver>-linux-arm64.rpm` | Fedora / RHEL / openSUSE | `arm64` (`aarch64`) | GPG 서명된 네이티브 `.rpm` 패키지 (패키지명: `atboffice`) |
| `PKGBUILD`, `.SRCINFO` | Arch Linux | `x86_64` | AUR (`atboffice-bin`) / `makepkg` 빌드 레시피 (`linux-x86_64.tar.gz` 사용) |
| `*.sha256`, `*.sig`, `checksums.txt`, `latest.json` | 전체 | 전체 | SHA-256 체크섬, Ed25519 Linux 서명, 내장 업데이터 매니페스트 |
| `Packages`, `Packages.gz`, `Release`, `Release.gpg`, `InRelease`, `atboffice.gpg`, `atboffice.asc` | Linux (APT / RPM) | `amd64`, `arm64` | GPG 서명된 플랫 APT 저장소 메타데이터 및 공개 서명 키 (`apt` / `zypper`가 자동으로 사용하며 수동 다운로드 시 무시해도 됩니다) |
