# Baixar e Instalar o ATBOffice

Obrigado pelo seu interesse no ATBOffice! O ATBOffice está disponível em pacotes nativos pré-compilados para **macOS** (`arm64` Apple Silicon), **Windows** (`x64`) e **Linux** (`x86_64` e `arm64` / `aarch64`), e também pode ser executado diretamente a partir do **código-fonte Python 3.12+** em qualquer plataforma de desktop. Escolha abaixo a seção correspondente ao seu sistema operacional.

---

## 1. macOS

> [!IMPORTANT]
> **Requisitos de sistema e arquitetura**
>
> - **Instalador DMG independente**: **`arm64` DMG** nativo para Apple Silicon (M1 / M2 / M3 / M4), compatível com **macOS 12.0 (Monterey) ou posterior**. Assinado com Apple Developer ID e notarizado pela Apple.
> - **Edição Mac App Store**: Atualmente **em análise (em breve)** para Macs com Apple Silicon (`arm64`).
> - **Macs Intel (`x86_64`)**: Não são publicados pacotes Intel pré-compilados; usuários de Mac Intel podem executar o ATBOffice diretamente pelo código-fonte Python 3.12+ (veja a [Seção 4](#install-from-source)).

| Configuração do seu Mac | Opção recomendada | Sistema mínimo |
| :--- | :--- | :--- |
| **Apple Silicon (M1 / M2 / M3 / M4)** + macOS 12.0 ou posterior | **`macos-arm64` DMG** independente (Recomendado) ou **Mac App Store** *(Em breve)* | macOS 12.0 |
| **Intel (`x86_64`)** | [Instalar pelo código-fonte (Python 3.12+)](#install-from-source) | macOS 12.0+ (Python 3.12+) |

*Dica: Não sabe qual chip ou versão do macOS você tem? Clique em ** > Sobre Este Mac** no canto superior esquerdo para verificar o chip/processador e a versão do macOS.*

### 1.1 Instalador DMG independente (Recomendado)

Baixe o DMG para Apple Silicon assinado e notarizado em um dos canais abaixo:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Espelho de download**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-macos-arm64.dmg`**: Para Macs com Apple Silicon (M1 / M2 / M3 / M4) (macOS 12.0+)

1. Clique duas vezes em `ATBOffice-<version>-macos-arm64.dmg` para montar a imagem de disco.
2. Arraste **ATBOffice.app** para a sua pasta **Aplicativos**.
3. Ejete a imagem de disco e abra o **ATBOffice** em `/Applications` ou pelo Launchpad.

- **Assinatura, atualizações e IA (MCP)**: Os lançamentos diretos em DMG são **assinados e notarizados** pela Apple, incluem o **[servidor de Assistente de IA (MCP)](mcp.md)** integrado e aceitam **atualizações no próprio aplicativo** (**Verificar atualizações** na Central de Início ou **Ajuda → Verificar atualizações**).
- **Verificar checksum (opcional)**:
  ```bash
  shasum -a 256 -c ATBOffice-<version>-macos-arm64.dmg.sha256
  ```

### 1.2 Mac App Store *(Em breve — Em análise)*

A edição do ATBOffice na **Mac App Store** está atualmente em análise e estará disponível em breve na loja oficial para Macs com Apple Silicon, oferecendo atualizações automáticas da App Store e proteção nativa do App Sandbox do macOS.

*Observação: As compilações da Mac App Store executam dentro do Apple App Sandbox — as atualizações são entregues exclusivamente pela App Store, e tanto a verificação de atualizações do GitHub quanto o [servidor local de Assistente de IA (MCP)](mcp.md) ficam desativados nessa edição. **Não** baixe `ATBOffice-<version>-macos-arm64-mas.pkg` do GitHub Releases para instalação manual; esse arquivo é assinado exclusivamente para envio via Apple Transporter ao App Store Connect.*

---

## 2. Windows

O ATBOffice é distribuído em dois formatos autossuficientes para **Windows de 64 bits (`x64` / `x86_64`, Windows 10 ou Windows 11)**: o **instalador `.exe` em um clique (recomendado)** e o **arquivo portátil `.zip`**. Ambos incluem Python, Qt 6, fontes CJK, dicionários de ortografia e o [servidor de Assistente de IA (MCP)](mcp.md) — sem precisar configurar nenhum runtime à parte.

| Opção | Ideal para | Nome do arquivo |
| :--- | :--- | :--- |
| **Instalador em um clique (`.exe`, Recomendado)** | Uso diário: assistente guiado, atalhos e desinstalação padrão nas Configurações do Windows | `ATBOffice-<version>-windows-x64-setup.exe` |
| **Arquivo portátil ZIP (`.zip`)** | Usuários avançados ou fluxos sem instalação: extraia e execute de uma pasta personalizada ou pendrive | `ATBOffice-<version>-windows-x64.zip` |

### 2.1 Instalador em um clique (`.exe`, Recomendado)

Baixe o instalador do Windows em um dos canais abaixo:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Espelho de download**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64-setup.exe`**: Assistente de instalação em um clique para Windows 64 bits (`x64`)

1. Clique duas vezes em `ATBOffice-<version>-windows-x64-setup.exe` para iniciar o assistente de instalação.
2. Siga as instruções para concluir (cria atalhos no Menu Iniciar, atalho opcional na Área de Trabalho e permite remoção padrão em **Configurações → Aplicativos**).
3. Abra o **ATBOffice** pelo atalho da Área de Trabalho ou pelo Menu Iniciar.

- **Verificar checksum e SmartScreen**:
  - Verifique o instalador no PowerShell antes de executá-lo e compare o hash com o arquivo `.sha256` ou `checksums.txt`:
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64-setup.exe -Algorithm SHA256
    ```

  - Se o Windows SmartScreen exibir *"O Windows protegeu seu computador"* na primeira execução, confirme o hash SHA-256 acima e clique em **Mais informações → Executar assim mesmo**.
- **Atualizações**: Oferece suporte a **atualizações no aplicativo** (**Verificar atualizações** na Central de Início ou **Ajuda → Verificar atualizações**, verificadas por SHA-256).

### 2.2 Arquivo portátil ZIP (`x64`)

Baixe o pacote portátil para Windows em um dos canais abaixo:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Espelho de download**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)
  - **`ATBOffice-<version>-windows-x64.zip`**: Arquivo portátil para Windows 64 bits (`x64`)

1. Extraia `ATBOffice-<version>-windows-x64.zip` para uma **pasta com permissão de gravação do usuário**, como `%LOCALAPPDATA%\ATBOffice` ou `D:\Apps\ATBOffice`.
   *(Evite diretórios protegidos por administrador, como `C:\Program Files\`, para que as atualizações internas possam rodar sem pedidos de permissão.)*
2. Abra a pasta `ATBOffice` extraída e clique duas vezes em **`atboffice.exe`**.
3. *(Opcional)* Clique com o botão direito em `atboffice.exe` e escolha **Fixar na barra de tarefas** ou **Enviar para → Área de trabalho (criar atalho)** para acesso rápido.

- **Verificar checksum e SmartScreen**:
  - Verifique o arquivo no PowerShell antes da primeira execução e compare o hash com `ATBOffice-<version>-windows-x64.zip.sha256` ou `checksums.txt`:
    ```powershell
    Get-FileHash .\ATBOffice-<version>-windows-x64.zip -Algorithm SHA256
    ```

  - Se o Windows SmartScreen exibir *"O Windows protegeu seu computador"* na primeira execução, confirme o hash SHA-256 acima e clique em **Mais informações → Executar assim mesmo**.
- **Atualizações**: Oferece suporte a **atualizações no aplicativo** (**Verificar atualizações** na Central de Início ou **Ajuda → Verificar atualizações**, verificadas por SHA-256) quando extraído em uma pasta gravável pelo usuário.

---

## 3. Linux

O ATBOffice roda nativamente em **Wayland** e **X11** (`QT_QPA_PLATFORM` usa `wayland;xcb` por padrão; defina `QT_QPA_PLATFORM=xcb` para forçar X11) em distribuições Linux **`x86_64`** (`amd64`) e **`arm64`** (`aarch64`):

- **`x86_64` (`amd64`)**: `glibc >= 2.28`, `libstdc++` (`GLIBCXX >= 3.4.25`) — Ubuntu 20.04+, Debian 10+, Fedora 36+, RHEL / AlmaLinux / Rocky Linux 8+, openSUSE Leap 15+, Arch Linux.
- **`arm64` (`aarch64`)**: `glibc >= 2.31`, `libstdc++` (`GLIBCXX >= 3.4.28`) — Ubuntu 20.04+, Debian 11+, Raspberry Pi OS Bullseye+, Fedora 36+, RHEL / AlmaLinux / Rocky Linux 9+, Arch Linux ARM.

### 3.1 Instalar pelos repositórios oficiais de pacotes (Recomendado)

Instalar a partir dos nossos repositórios assinados com GPG em **[aitobox.github.io/ATBOffice](https://aitobox.github.io/ATBOffice/)** integra o ATBOffice ao gerenciador de pacotes da sua distribuição para que as futuras versões sejam atualizadas automaticamente junto com o sistema.

#### Ubuntu / Debian / Linux Mint / Deepin (`apt` — `amd64` e `arm64`)

1. Adicione a chave de assinatura e a fonte do repositório uma única vez:
   ```bash
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.gpg | sudo tee /usr/share/keyrings/atboffice.gpg >/dev/null
   curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.sources | sudo tee /etc/apt/sources.list.d/atboffice.sources >/dev/null
   ```

2. Instale o ATBOffice:
   ```bash
   sudo apt update
   sudo apt install atboffice
   ```

- **Atualizar**: `sudo apt update && sudo apt upgrade`
- **Desinstalar**: `sudo apt remove atboffice`

#### Fedora / RHEL / Rocky Linux / AlmaLinux (`dnf` — `x86_64` e `aarch64`)

1. Adicione a definição do repositório e instale o ATBOffice (o `dnf` importa e verifica automaticamente a chave GPG na primeira instalação):
   ```bash
   sudo curl -fsSL https://aitobox.github.io/ATBOffice/atboffice.repo -o /etc/yum.repos.d/atboffice.repo
   sudo dnf install atboffice
   ```

- **Atualizar**: `sudo dnf upgrade`
- **Desinstalar**: `sudo dnf remove atboffice`

#### openSUSE (`zypper` — `x86_64` e `aarch64`)

1. Importe a chave de assinatura, adicione o repositório e instale o ATBOffice:
   ```bash
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper addrepo -f https://aitobox.github.io/ATBOffice/atboffice.repo
   sudo zypper refresh
   sudo zypper install atboffice
   ```

- **Atualizar**: `sudo zypper update atboffice`
- **Desinstalar**: `sudo zypper remove atboffice`

#### Arch Linux / Manjaro / EndeavourOS (`x86_64`)

- **Via auxiliar AUR** (`atboffice-bin`):
  ```bash
  yay -S atboffice-bin    # ou: paru -S atboffice-bin
  ```

- **Compilar diretamente a partir do `PKGBUILD` de um lançamento** (baixe o `PKGBUILD` em [GitHub Releases](https://github.com/aitobox/ATBOffice/releases) em uma pasta vazia):
  ```bash
  makepkg -si
  ```

- **Atualizar**: `yay -Syu` (ou execute novamente `makepkg -si` com o `PKGBUILD` mais recente)
- **Desinstalar**: `sudo pacman -R atboffice-bin`

### 3.2 Download e instalação manual de pacotes

Se você preferir instalação offline, não puder adicionar repositórios externos ou não tiver privilégios de root (AppImage / `.tar.gz` portátil), baixe o pacote correspondente à sua distribuição e arquitetura de CPU em:

- **GitHub Releases**: [github.com/aitobox/ATBOffice/releases](https://github.com/aitobox/ATBOffice/releases)
- **Espelho de download**: [storage.aitobox.com/@s/atbcenter/ATBOffice](https://storage.aitobox.com/@s/atbcenter/ATBOffice)

*(Verifique sua arquitetura com `uname -m`: `x86_64` corresponde a `amd64` / `x86_64`; `aarch64` corresponde a `arm64` / `aarch64`.)*

1. **Pacote `.deb` local para Debian / Ubuntu** (`x86_64` ou `arm64`):
   ```bash
   sudo apt update
   sudo apt install ./ATBOffice-<version>-linux-x86_64.deb    # or -linux-arm64.deb on ARM64
   ```
   Instala o pacote `atboffice` em `/opt/atboffice`, expõe `atboffice` em `/usr/bin/atboffice` e registra o ícone de inicialização no desktop.

2. **Pacote `.rpm` local para Fedora / RHEL / openSUSE** (`x86_64` ou `arm64`):
   ```bash
   # Fedora / RHEL / Rocky / AlmaLinux
   sudo dnf install ./ATBOffice-<version>-linux-x86_64.rpm    # or -linux-arm64.rpm on ARM64

   # openSUSE (import the GPG key first for signed RPM verification)
   sudo rpm --import https://aitobox.github.io/ATBOffice/atboffice.asc
   sudo zypper install ./ATBOffice-<version>-linux-x86_64.rpm    # or -linux-arm64.rpm on ARM64
   ```
   *Dica: Prefira `dnf` ou `zypper` em vez de `rpm -i` direto para que as dependências compartilhadas de desktop (`libxcb-cursor`, `mesa-libGL`, etc.) sejam resolvidas automaticamente.*

3. **AppImage portátil** (`x86_64`, sem precisar de root):
   ```bash
   chmod +x ATBOffice-<version>-linux-x86_64.AppImage
   ./ATBOffice-<version>-linux-x86_64.AppImage
   ```
   Se o seu sistema não tiver FUSE 2 (`libfuse2` / `libfuse2t64`), execute sem FUSE:
   ```bash
   ./ATBOffice-<version>-linux-x86_64.AppImage --appimage-extract-and-run
   ```

4. **Pacote binário portátil (`.tar.gz` — `x86_64` e `arm64`, sem precisar de root)**:
   ```bash
   tar -xzf ATBOffice-<version>-linux-x86_64.tar.gz    # or -linux-arm64.tar.gz
   ./ATBOffice-<version>-linux-x86_64/bin/atboffice
   ```
   O arquivo `.tar.gz` inclui Python, Qt 6 e bibliotecas de integração XCB (incluindo `libxcb-cursor`), rodando no local mesmo em sistemas mínimos. Opcional: crie um link simbólico de `./bin/atboffice` em `~/.local/bin/atboffice` (ou `/usr/local/bin/atboffice`) e copie `atboffice.desktop` / `atboffice.svg` para `~/.local/share/`.

5. **Verificar checksums e atualizações**:
   - Verifique qualquer pacote baixado antes de instalar usando o arquivo `.sha256` correspondente (ou `sha256sum -c --ignore-missing checksums.txt`):
     ```bash
     sha256sum -c ATBOffice-<version>-linux-x86_64.tar.gz.sha256
     ```

   - **Atualizações**: As compilações portáteis `.AppImage` aceitam **atualizações no aplicativo** (**Verificar atualizações** na Central de Início ou **Ajuda → Verificar atualizações**, verificadas via SHA-256). Instalações `.deb`, `.rpm` e AUR são atualizadas pelo `apt`, `dnf`, `zypper` ou `yay` / `makepkg`, enquanto os arquivos portáteis `.tar.gz` são atualizados extraindo uma versão mais recente.

---

## 4. Instalar a partir do código-fonte (Python 3.12+) { #install-from-source }

Executar a partir do código-fonte funciona no **macOS** (Apple Silicon e Intel `x86_64`), **Windows** e **Linux** com **Python 3.12 ou superior**:

```bash
git clone https://github.com/aitobox/ATBOffice.git
cd ATBOffice

python -m venv .venv
# Activate your virtual environment:
#   macOS / Linux:        source .venv/bin/activate
#   Windows (PowerShell): .venv\Scripts\Activate.ps1

python -m pip install -e .
```

Todos os pacotes pré-compilados nas Seções 1–3 já incluem o [servidor de Assistente de IA (MCP)](mcp.md). Ao instalar pelo código-fonte, ative-o com o extra opcional `mcp`:

```bash
python -m pip install -e ".[mcp]"
```

Inicie a Central de Início unificada ou qualquer editor diretamente:

```bash
atboffice            # Start Center (or: python -m atboffice)
atboffice-quire      # Quire — Word Processor
atboffice-ledger     # Ledger — Spreadsheet
atboffice-lectern    # Lectern — Presentations
```

---

## 5. Guia de nomenclatura dos pacotes de lançamento

Todos os pacotes disponíveis para download no macOS, Windows e Linux seguem a convenção unificada **`ATBOffice-<version>-<platform>-<arch>.<ext>`** (enquanto os metadados internos Debian/RPM usam o nome de pacote `atboffice`, mantendo consistentes comandos como `sudo apt install atboffice` e `sudo dnf install atboffice` em todas as versões).

| Arquivo no GitHub Releases | Plataforma | Arquitetura | Formato / Finalidade |
|---|---|---|---|
| `ATBOffice-<ver>-macos-arm64.dmg` | macOS 12+ | Apple Silicon (`arm64`) | Instalador de imagem de disco independente para macOS, assinado e notarizado |
| `ATBOffice-<ver>-macos-arm64-mas.pkg` | macOS 12+ | Apple Silicon (`arm64`) | Pacote assinado para envio à Mac App Store *(somente para upload via Apple Transporter / App Store Connect — não é para instalação direta)* |
| `ATBOffice-<ver>-windows-x64-setup.exe` | Windows 10/11 | `x64` (`x86_64`) | Instalador em um clique para Windows (recomendado para configuração guiada e atalhos) |
| `ATBOffice-<ver>-windows-x64.zip` | Windows 10/11 | `x64` (`x86_64`) | Arquivo portátil para Windows (`ATBOffice/atboffice.exe`, sem necessidade de instalador) |
| `ATBOffice-<ver>-linux-x86_64.AppImage` | Linux | `x86_64` | AppImage portátil em arquivo único (aceita atualizações no aplicativo) |
| `ATBOffice-<ver>-linux-x86_64.tar.gz` | Linux | `x86_64` | Pacote portátil para extrair e executar |
| `ATBOffice-<ver>-linux-arm64.tar.gz` | Linux | `arm64` / `aarch64` | Pacote portátil para extrair e executar |
| `ATBOffice-<ver>-linux-x86_64.deb` | Debian / Ubuntu | `x86_64` (`amd64`) | Pacote nativo `.deb` (nome do pacote: `atboffice`) |
| `ATBOffice-<ver>-linux-arm64.deb` | Debian / Ubuntu | `arm64` (`aarch64`) | Pacote nativo `.deb` (nome do pacote: `atboffice`) |
| `ATBOffice-<ver>-linux-x86_64.rpm` | Fedora / RHEL / openSUSE | `x86_64` | Pacote nativo `.rpm` assinado com GPG (nome do pacote: `atboffice`) |
| `ATBOffice-<ver>-linux-arm64.rpm` | Fedora / RHEL / openSUSE | `arm64` (`aarch64`) | Pacote nativo `.rpm` assinado com GPG (nome do pacote: `atboffice`) |
| `PKGBUILD`, `.SRCINFO` | Arch Linux | `x86_64` | Receita de compilação AUR (`atboffice-bin`) / `makepkg` (usa `linux-x86_64.tar.gz`) |
| `*.sha256`, `*.sig`, `checksums.txt`, `latest.json` | Todas | Todas | Checksums SHA-256, assinaturas Ed25519 para Linux e manifesto do atualizador integrado |
| `Packages`, `Packages.gz`, `Release`, `Release.gpg`, `InRelease`, `atboffice.gpg`, `atboffice.asc` | Linux (APT / RPM) | `amd64`, `arm64` | Metadados do repositório APT plano assinado com GPG e chaves públicas (usados automaticamente por `apt` / `zypper`; quem baixa manualmente pode ignorá-los) |
