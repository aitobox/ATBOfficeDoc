# AI 도우미와 함께 ATBOffice 사용하기 (MCP)

ATBOffice에는 **MCP**(*Model Context Protocol*)라는 로컬 브리지가 기본 내장되어 있습니다. 이 기능을 켜면 **Claude Desktop**, **Cursor**, **Antigravity**, **Claude Code**처럼 평소 쓰던 AI 앱이 내 컴퓨터의 Word(`.docx`), Excel(`.xlsx`), PowerPoint(`.pptx`) 파일을 옆자리 동료처럼 직접 읽고, 쓰고, 서식을 꾸미고, 내보낼 수 있습니다.

- **켜기 전까지는 비활성** — **시작**을 클릭하지 않는 한 백그라운드에서 아무것도 실행되지 않습니다.
- **모든 변경 사항을 실시간 확인 및 언제든 실행 취소** — 수정 내용이 **Quire**, **Ledger**, **Lectern** 화면에 바로 나타나며, `Ctrl+Z`(macOS는 `Cmd+Z`)를 누르면 직접 입력한 것처럼 되돌릴 수 있습니다.
- **추가 설치 불필요** — 기본 **macOS(DMG)**, **Windows**, **Linux** 다운로드에 이미 포함되어 있습니다.

> [!NOTE]
> **Mac App Store** 버전은 Apple의 앱 샌드박스 안에서 실행되므로 로컬 MCP를 포함할 수 없습니다. macOS에서 이 기능을 사용하려면 [다운로드 및 설치](download.md)에서 공증된 직접 배포 DMG 릴리스를 다운로드하세요. *(Python 소스에서 ATBOffice를 실행하는 경우 `python -m pip install -e ".[mcp]"`로 선택적 엑스트라를 한 번 설치하세요.)*

---

## 일상에서 활용하는 두 가지 방법

| 방법 | 추천 상황 | 화면에 보이는 모습 |
| :--- | :--- | :--- |
| **1. 실시간으로 함께 편집** *(초보자 권장)* | 화면을 보면서 문서를 다듬거나 표를 추가하거나 슬라이드 스타일을 꾸밀 때 | 모든 변경이 열려 있는 ATBOffice 창 안에 바로 표시됩니다. 마음에 들지 않으면 `Ctrl+Z` / `Cmd+Z`를 누르세요. |
| **2. 백그라운드 일괄 작업** | 폴더 전체를 PDF로 변환하거나 여러 스프레드시트를 한 번에 요약할 때 | 창을 띄우지 않고 백그라운드에서 조용히 작업한 뒤 완성된 파일을 저장합니다. |

**스마트 모드**로 **한 번만** 설정해 두면 ATBOffice가 상황에 맞게 알아서 선택합니다(MCP가 켜진 채 ATBOffice가 실행 중이면 열린 창을 편집하고, 꺼져 있으면 파일을 직접 처리합니다).

---

## 단계별 설정 (쉬운 3단계)

명령어를 외우거나 복잡한 설정 파일을 처음부터 작성할 필요가 없습니다. ATBOffice 내장 **MCP 콘솔**이 복사해 붙여 넣을 정확한 텍스트를 만들어 줍니다.

### 1단계: ATBOffice에서 MCP 서버 켜기

1. ATBOffice를 열고 **도구 → AI 도우미 (MCP) 콘솔…**(또는 아무 창 오른쪽 하단의 작은 **MCP** 표시)을 클릭합니다.
2. 오른쪽 상단의 **MCP 서버 시작**을 클릭합니다.
3. 왼쪽 상단 상태 줄에 파란색 점과 `Listening on http://127.0.0.1:7345/mcp`가 보이면 준비가 완료된 것입니다.

*(팁: 상태 줄 바로 아래에 두 개의 선택형 체크박스가 있습니다.)*

- **ATBOffice 실행 시 자동으로 시작** — AI 도우미를 자주 쓰고 앱을 열 때마다 **시작**을 누르기 번거롭다면 체크하세요.
- **현재 열려 있는 문서로만 제한** — 더 안심하고 싶을 때 체크하세요. AI 앱이 화면에 이미 열어 둔 문서만 수정할 수 있으며, 컴퓨터의 다른 파일을 열거나 만들거나 덮어쓸 수 없습니다.

---

### 2단계: AI 앱 연결하기 (방법 1 또는 방법 2 선택)

대부분의 경우 **방법 1**을 사용하세요. AI 앱이 로컬 웹 URL을 명시적으로 요구할 때만 **방법 2**를 사용하세요.

#### 방법 1: 표준 앱 설정 *(권장 — Claude Desktop, Cursor, Antigravity 및 Claude Code)*

1. **AI 도우미 (MCP) 콘솔**에서 **클라이언트 설정** 탭을 클릭합니다.
2. **클라이언트** 드롭다운에서 사용 중인 AI 앱(예: **Claude Desktop**)을 선택합니다.
3. 첫 번째 옵션을 유지합니다: **스마트 모드: 화면에 열린 문서를 편집하거나 ATBOffice가 실행되지 않았을 때 파일을 직접 작업**.
4. 하단의 **연결 테스트**를 클릭해 **`Connected. Tools available: 15`**가 표시되는지 확인합니다.
5. 왼쪽 하단의 **복사**를 클릭합니다.
6. 텍스트 상자 바로 위 줄에 어떤 파일을 열어야 하는지 정확히 표시됩니다(아래에서 운영체제 탭을 선택하세요). 아무 텍스트 편집기로 그 파일을 열고 복사한 내용을 붙여 넣은 뒤 저장합니다.

![Claude Desktop stdio 클라이언트 설정을 보여주는 ATBOffice AI 도우미 (MCP) 콘솔](/guide/assets/images/mcp-console-client-claude.png)
*콘솔을 위에서 아래로 따라가세요: 파란색 `Listening on...` 점을 확인하고(1), **Claude Desktop**과 **스마트 모드**를 선택한 뒤(2), **연결 테스트**로 **`Connected. Tools available: 15`**를 확인하고(3), **복사**를 클릭합니다(4). (Windows와 Linux에서도 콘솔 구성과 버튼은 동일하며, **복사**를 클릭하면 내 기기에 맞는 경로가 자동으로 입력됩니다.)*

아래에서 운영체제를 선택해 설정 파일 경로, JSON 예시, 플랫폼별 팁을 확인하세요(한 번 바꾸면 이 페이지의 모든 플랫폼 탭이 함께 전환됩니다).

=== "macOS"

    **설정 파일 위치**

    - **Claude Desktop**: `~/Library/Application Support/Claude/claude_desktop_config.json`
    - **Cursor**: `~/.cursor/mcp.json`
    - **Antigravity**: `~/.gemini/antigravity/mcp_config.json`

    **샘플 JSON 구성**

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Claude Code 한 줄 명령어**

    ```bash
    claude mcp add --scope user atboffice -- /Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp
    ```

    !!! important "macOS 참고 사항"

        콘솔에서 **복사**를 클릭하면 항상 올바른 경로가 자동으로 채워집니다. 직접 입력할 때는 반드시 앱의 실제 `CFBundleExecutable`인 `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher`를 사용하세요. `.../Contents/MacOS/ATBOffice`는 사용하지 **마세요**. 대소문자를 구분하지 않는 APFS에서는 `../Resources/atboffice` 데이터 디렉터리 심볼릭 링크로 연결되어 `PermissionError: [Errno 13] Permission denied` 오류가 발생합니다. 또한 **Mac App Store** 빌드는 Apple 앱 샌드박스 안에서 실행되어 로컬 MCP를 지원하지 않으므로 [다운로드 및 설치](download.md)의 공증된 DMG를 사용하세요.

=== "Windows"

    **설정 파일 위치**

    - **Claude Desktop**: `%APPDATA%\Claude\claude_desktop_config.json` (보통 `C:\Users\<YourName>\AppData\Roaming\Claude\claude_desktop_config.json` — 파일 탐색기 주소 표시줄에 `%APPDATA%\Claude`를 입력해 열 수 있습니다)
    - **Cursor**: `%USERPROFILE%\.cursor\mcp.json`
    - **Antigravity**: `%USERPROFILE%\.gemini\antigravity\mcp_config.json`

    **샘플 JSON 구성** (`%LOCALAPPDATA%\ATBOffice` 또는 `D:\Apps\ATBOffice`처럼 포터블 ZIP을 압축 해제한 폴더로 바꾸세요)

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "C:\\Users\\<YourName>\\AppData\\Local\\ATBOffice\\atboffice.exe",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Claude Code 한 줄 명령어** (PowerShell / 명령 프롬프트)

    ```powershell
    claude mcp add --scope user atboffice -- "C:\Users\<YourName>\AppData\Local\ATBOffice\atboffice.exe" --mcp
    ```

    !!! note "Windows 참고 사항"

        - JSON 안의 백슬래시는 반드시 두 번(`\\`) 써야 합니다. MCP 콘솔에서 **복사**를 클릭하면 자동으로 이스케이프됩니다.
        - 포터블 `.zip` 버전을 사용하다가 압축 해제한 폴더 위치를 옮겼다면 MCP 콘솔을 다시 열어 **복사**를 클릭해 경로를 갱신하세요. `.exe` 설치 파일은 고정 설치 경로를 사용합니다.
        - 첫 실행 시 Windows SmartScreen에 *"Windows의 PC 보호"*가 표시되면 [다운로드 및 설치](download.md)의 안내대로 SHA-256 해시를 확인한 뒤 **추가 정보 → 실행**을 클릭하세요.

=== "Linux"

    **설정 파일 위치**

    - **Claude Desktop**: `~/.config/Claude/claude_desktop_config.json`
    - **Cursor**: `~/.cursor/mcp.json`
    - **Antigravity**: `~/.gemini/antigravity/mcp_config.json`

    **설치 방법별 실행 파일 경로**

    - 패키지 관리자 (`apt` / `dnf` / `zypper` / AUR — `.deb`, `.rpm`, `atboffice-bin`): `/usr/bin/atboffice`
    - 포터블 **AppImage**: `/path/to/ATBOffice-<version>-linux-x86_64.AppImage` (콘솔은 임시 마운트 디렉터리가 아닌 `.AppImage` 파일 자체 경로를 기록합니다)
    - 포터블 **`.tar.gz`**: `/path/to/ATBOffice-<version>-linux-x86_64/bin/atboffice`

    **샘플 JSON 구성** (패키지 관리자 예시; AppImage 또는 `.tar.gz`는 위 경로로 바꾸세요)

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "/usr/bin/atboffice",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Claude Code 한 줄 명령어** (AppImage 또는 `.tar.gz`는 절대 경로로 바꾸세요)

    ```bash
    claude mcp add --scope user atboffice -- /usr/bin/atboffice --mcp
    ```

    !!! note "Linux 참고 사항"

        **AppImage** 사용 시 실행 권한(`chmod +x`)이 설정되어 있는지 확인하세요. 파일명이 다른 새 버전으로 업그레이드하거나 파일을 이동했다면 MCP 콘솔을 다시 열어 **복사**를 클릭하세요. 시스템에 FUSE 2(`libfuse2` / `libfuse2t64`)가 없다면 공식 패키지 저장소(`.deb` / `.rpm`) 또는 포터블 `.tar.gz` 아카이브를 권장합니다.

> [!TIP]
> **설정 파일에 이미 다른 내용이 있나요?** 기존 도구를 지우지 말고 기존 `"mcpServers": { ... }` 블록 안에 `"atboffice": { ... }` 블록만 추가하세요(항목 사이 쉼표 `,`를 잊지 마세요).

---

#### 방법 2: 로컬 URL 설정 (`Streamable HTTP`)

이 옵션은 AI 앱이 데스크톱 앱 명령 대신 HTTP URL과 토큰을 요구할 때**만** 사용하세요.

1. MCP 서버가 실행 중인 상태를 유지합니다(1단계 참조).
2. **클라이언트 설정** 탭에서 **클라이언트** 드롭다운을 **Streamable HTTP**로 바꿉니다.
3. **복사**를 클릭해 AI 앱의 HTTP MCP 구성에 붙여 넣습니다.
4. **연결 테스트**를 클릭해 **`Connected. Tools available: 15`**가 표시되는지 확인합니다.

![Streamable HTTP 클라이언트 설정을 보여주는 ATBOffice AI 도우미 (MCP) 콘솔](/guide/assets/images/mcp-console-client-http.png)
***Streamable HTTP**를 선택하면 로컬 주소(`http://127.0.0.1:7345/mcp`)와 일회용 보안 토큰이 생성됩니다. 상자 바로 위의 안내를 확인하세요: **MCP 서버를 다시 시작할 때마다 이 설정을 다시 복사해야 합니다**.*

참고용으로 생성된 구성은 다음과 같은 형태입니다.

```json
{
  "mcpServers": {
    "atboffice": {
      "type": "http",
      "url": "http://127.0.0.1:7345/mcp",
      "headers": {
        "Authorization": "Bearer <paste-token-from-ATBOffice>"
      }
    }
  }
}
```

보안을 위해 ATBOffice는 **MCP 서버를 시작할 때마다 완전히 새로운 보안 토큰을 생성**하므로, 평소에는 **방법 1**이 훨씬 편리합니다(재시작 후 다시 붙여 넣을 필요가 없습니다).

---

### 3단계: AI 앱을 다시 시작하고 첫 요청 보내기

1. AI 앱을 **완전히 종료했다가 다시 실행**합니다(새 설정 파일을 읽어 오기 위함).
2. ATBOffice에서 아무 `.docx`, `.xlsx`, `.pptx` 파일을 엽니다.
3. AI 앱에 간단한 메시지를 보내 테스트해 보세요.

- **연결 확인:** *"지금 ATBOffice에 열려 있는 문서가 뭐가 있어?"*
- **보고서 실시간 편집 (Quire):** *"열려 있는 보고서의 3번째 문단을 빨간색으로 바꾸고 맨 끝에 요약 표를 추가해 줘."*
- **백그라운드 파일 변환:** *"`/Users/me/Desktop/reports` 폴더의 모든 `.docx` 파일을 PDF로 변환해 줘."*

> [!TIP]
> 아직 열려 있지 않은 파일을 AI에게 열거나 변환하거나 저장해 달라고 요청할 때는 AI 앱의 기본 작업 폴더가 ATBOffice와 다를 수 있으므로 **전체 폴더 경로**(예: macOS `/Users/me/Desktop/reports`, Windows `C:\Users\me\Desktop\reports`, Linux `/home/me/Desktop/reports`)를 함께 적어 주세요.

---

## 실제 사례: 20슬라이드 명절 덱을 새 테마로 바꾸기

일상 작업에서 어떻게 쓰이는지 실제 사례를 살펴보겠습니다. 레이아웃과 애니메이션이 깔끔하게 꾸며진 20슬라이드 **중추절(추석)** 덱(`传统节日中秋节民俗介绍PPT模板.pptx`)을 가지고 있고, **원본 파일은 건드리지 않은 채** 같은 디자인으로 새로운 **국경절** 덱(`欢度国庆节主题介绍.pptx`)을 만들고 싶다고 가정해 봅시다.

수작업으로 하면(20장 문구 재작성, 어울리는 일러스트 찾기, 흰 배경 제거, 정렬 수정) 보통 몇 시간이 걸립니다. ATBOffice MCP를 쓰면 일상적인 대화 두세 번이면 끝납니다.

1. **템플릿을 열고 AI가 볼 수 있는지 확인하기**

   MCP 서버가 켜진 상태에서 원본 중추절 PPT를 ATBOffice로 연 뒤 간단한 확인 메시지를 보냅니다.

   > *"ATBOffice MCP에 연결해서 지금 열려 있는 문서가 무엇인지 알려 줘."*

   AI가 정확한 파일명과 경로를 바로 알려 주며 연결이 정상임을 확인시켜 줍니다.

2. **바꿀 내용을 말하고 몇 가지 선택지 고르기**

   원하는 목표를 자연스럽게 전달합니다.

   > *"이 파일을 템플릿으로 삼아 테마를 중추절에서 국경절로 바꾼 새 PPTX를 만들어 줘."*

   AI는 무작정 추측하는 대신 먼저 20장 전체를 읽고 서예 그래픽과 토끼/월병 일러스트를 파악한 뒤, **아트워크 교체 범위**, **원하는 문체**(예: 일반 문화 소개), **새 사본 저장 위치**에 대한 객관식 질문 3가지를 묻습니다. 원하는 답만 클릭하면 됩니다.

3. **새 덱 생성, 전 페이지 자체 점검 및 저장 지켜보기**

   AI는 사본을 만들어 `欢度国庆节主题介绍.pptx`용 **새 Lectern 창**을 열고 원본 템플릿은 손대지 않은 채 그대로 둡니다. 눈앞에서 20장 전체가 변신합니다.

   - 표지 서예 제목이 중추절에서 **「欢度国庆」**로 바뀌고, 따뜻한 황금빛 붉은 구름과 은은한 톈안먼 실루엣이 배경에 들어갑니다.
   - 모든 토끼와 월병 일러스트가 배경이 투명한 국경절 테마 아트워크(톈안먼과 화표 기둥, 등불과 평화의 비둘기, 대형 꽃바구니, 환호하는 가족과 불꽃놀이, 만리장성과 고속열차)로 교체됩니다.
   - 20장 전체 본문이 일관된 세 개의 장(**기원과 역사**, **주요 성과**, **중국 전역의 축하 행사**)으로 재작성됩니다.

   무엇보다 좋은 점은, AI가 스스로 미리보기를 내보내 모든 슬라이드를 직접 점검하고 텍스트를 가로지르는 구분선, 레이블을 가리는 일러스트, 어색한 줄 바꿈까지 잡아 수정한 뒤 최종 파일을 저장한다는 것입니다.

![ATBOffice Lectern 나란히 비교 스크린샷: 왼쪽은 새 국경절 프레젠테이션, 오른쪽은 건드리지 않은 원본 중추절 템플릿](/guide/assets/images/mcp-case-ppt-theme-swap.jpg)
*나란히 비교 결과: 왼쪽에는 새로 만든 국경절 덱(`欢度国庆节主题介绍.pptx`)이, 오른쪽에는 전혀 건드리지 않은 원본 중추절 템플릿이 열려 있습니다. 언제든 `Ctrl+Z` / `Cmd+Z`를 누르거나 AI에게 특정 슬라이드만 고쳐 달라고 요청할 수 있습니다.*

> [!TIP]
> **그대로 따라 하기 좋은 초보자 팁 3가지**
>
> - **먼저 살펴보라고 요청하세요:** 편집 전에 *"지금 열려 있는 문서가 뭐야?"*로 시작하면 올바른 파일에 연결됐는지 확실히 알 수 있습니다.
> - **원본 파일을 보호하세요:** *"이걸 템플릿으로 새 파일을 만들어 줘"*라고 말하면 AI가 새 창의 사본에서 작업해 원본은 그대로 유지됩니다.
> - **슬라이드 번호로 수정을 요청하세요:** *"6번 슬라이드 제목 줄 바꿈해 줘"* 또는 *"18번 슬라이드 그림 두 개가 글자를 가리지 않게 줄여 줘"*처럼 말하면 직접 픽셀을 맞출 필요가 없습니다.

---

## AI의 작업 확인 및 실행 취소 방법

문서의 모든 제어권은 항상 사용자에게 있습니다.

- **오른쪽 하단 상태 표시줄** — 언제든 ATBOffice 창 모서리를 확인하세요.
  - `MCP is off` — 꺼져 있음(클릭하면 콘솔이 열립니다).
  - 포트 번호와 함께 실행 중(예: `7345`) — 켜져 있으며 AI 앱 연결 대기 중.
  - `AI assistant connected` — AI 앱이 연결됨.
  - `AI assistant is editing` / `The AI assistant is running: <command>` — 현재 실행 중인 정확한 동작 표시.
- **평소처럼 실행 취소** — AI가 바꾼 내용이 마음에 들지 않나요? 문서 안에서 바로 **`Ctrl+Z`**(macOS는 **`Cmd+Z`**)를 누르세요.
- **MCP 콘솔 내부 (3개 탭)**:
  - **통신 로그(Communication Log)** — AI가 수행한 모든 작업이 시간·결과와 함께 간단히 정리됩니다. **기록 불러오기**로 이전 세션(백그라운드 포함)을 확인하거나, **이 단계 실행 취소**를 클릭해 AI의 최근 편집을 한 번에 되돌릴 수 있습니다.
  - **클라이언트 설정(Client Setup)** — 언제든 돌아와 설정 스니펫을 복사하거나 **연결 테스트**를 클릭하세요.
  - **열린 문서(Open Documents)** — AI가 접근할 수 있는 모든 문서를 확인하고 해당 창으로 바로 이동(또는 백그라운드 파일을 화면에 표시)할 수 있습니다.

---

## 안전 및 개인정보 보호

- **기본값은 꺼짐:** **MCP 서버 시작**을 클릭하기 전에는 아무 포트도 열리지 않습니다.
- **내 컴퓨터 전용:** 서버는 매번 새로 생성되는 무작위 보안 토큰과 함께 내 컴퓨터(`127.0.0.1`)에서의 연결만 허용하므로, 같은 Wi-Fi의 다른 컴퓨터는 접속할 수 없습니다.
- **선택형 "열린 문서만 허용" 잠금:** AI가 디스크의 다른 파일을 열거나 만들거나 쓰지 못하게 하려면 **현재 열려 있는 문서로만 제한**을 체크하세요.
- **실수 덮어쓰기 및 초안 유실 방지:** AI는 저장하지 않은 변경 사항이 있는 문서를 닫거나 명시적 지시 없이 기존 파일을 덮어쓸 수 없으며, 암호 보호 파일은 저장 후에도 암호가 유지됩니다.
- **개인 로컬 로그:** 작업 로그는 `~/.atboffice/logs/mcp-history.jsonl`(Windows는 `%USERPROFILE%\.atboffice\logs\mcp-history.jsonl`; 본인 계정만 읽기 가능, 최대 약 15MB)에만 저장되며 암호와 토큰은 자동으로 `"***"`로 가려집니다.
- **ATBOffice 클라우드 없음:** ATBOffice 자체는 인터넷으로 데이터를 전혀 보내지 않습니다. 단, AI 도우미가 읽은 텍스트는 해당 AI 제공업체의 개인정보처리방침에 따라 그 서비스로 전송된다는 점을 유의하세요.

---

## 자주 묻는 질문 및 빠른 해결

| 문제 / 메시지 | 간단한 해결 방법 |
| :--- | :--- |
| macOS에서 `PermissionError: [Errno 13] Permission denied` | 설정이 실제 런처 대신 `.../Contents/MacOS/ATBOffice`를 가리키고 있습니다. `command`를 `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher`로 바꾸거나 **클라이언트 설정**에서 **복사**를 클릭하세요. |
| Windows: JSON 구문 오류 또는 `atboffice.exe`를 찾을 수 없음 | JSON 안의 백슬래시가 두 번(`\\`) 입력됐는지, 포터블 폴더를 이동하지 않았는지 확인하세요. MCP 콘솔에서 다시 **복사**하는 것이 가장 쉽습니다. |
| Linux: 업데이트 후 AppImage 연결 끊김 또는 권한/FUSE 오류 | 버전별 파일명이 바뀌었다면 MCP 콘솔에서 다시 **복사**하세요. `chmod +x` 권한을 확인하고, FUSE 2가 없다면 `.deb` / `.rpm` 또는 `.tar.gz`를 권장합니다. |
| AI가 열린 창이 보이지 않는다고 함 | 연결하기 *전에* ATBOffice에서 **MCP 서버 시작**을 클릭했는지 확인한 뒤 AI 앱을 완전히 재시작하거나 다시 연결하세요. |
| ATBOffice 재시작 후 Streamable HTTP가 동작하지 않음 | 보안 토큰은 시작할 때마다 새로 바뀝니다. **클라이언트 설정** 탭에서 다시 **복사**해 AI 앱을 업데이트하거나, 다시 복사할 필요 없는 **방법 1**로 전환하세요. |
| `The ATBOffice desktop MCP server is no longer reachable` | 대화 도중 ATBOffice가 닫혔거나 MCP가 중지되었습니다. 안전을 위해 AI는 임의로 편집하는 대신 작업을 멈춥니다. MCP를 다시 시작하고 AI 앱을 재연결하세요. |
| `MCP did not start` / 포트 `7345`가 이미 사용 중 | 다른 앱이 `7345` 포트를 쓰고 있습니다. **포트** 입력란에 다른 번호(예: `7346`)를 넣고 **MCP 서버 시작**을 다시 클릭하세요. |
| `permission_denied` | **현재 열려 있는 문서로만 제한**이 켜져 있습니다. ATBOffice에서 파일을 먼저 열거나 해당 체크박스를 해제하세요. |
| `file_exists` | AI가 기존 파일을 덮어쓰려 했습니다. 새 파일 이름을 쓰게 하거나 덮어쓰기를 명시적으로 확인해 주세요. |
| `password_required` | 파일이 암호로 잠겨 있습니다. ATBOffice에서 먼저 열어 잠금을 해제하세요(또는 AI에게 암호를 알려 주어 `open_document`에 전달하게 하세요). |
| `stale_revision` | AI와 동시에 문서에 입력했습니다. AI에게 문서를 다시 읽고 재시도해 달라고 요청하면 됩니다. |
| `show_document`에서 `no_gui` 오류 | AI가 창 없는 백그라운드 전용 모드로 실행 중입니다. ATBOffice 데스크톱 앱을 실행하고 먼저 MCP를 켜세요. |
| `The MCP component is not installed` / `McpUnavailableError` | Python 소스에서 엑스트라를 설치하지 않고 실행할 때만 발생합니다. `python -m pip install -e ".[mcp]"`를 실행하세요. |
| 그래도 해결되지 않나요? | 터미널에서 `--mcp --log-level DEBUG`로 실행해 자세한 오류를 확인하세요: macOS `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp --log-level DEBUG`, Windows `atboffice.exe --mcp --log-level DEBUG`, Linux / 소스 `atboffice --mcp --log-level DEBUG`. |

---

## 고급 참고 자료 *(파워 유저 및 개발자용)*

일상적인 사용에는 위 내용만으로도 충분합니다. 스크립트, 자동화 파이프라인 또는 사용자 지정 MCP 클라이언트를 구축한다면 아래 기술 세부 정보를 참고하세요.

### 순수 헤드리스 모드 및 CLI 별칭

자동화 일괄 스크립트 등에서 AI 클라이언트가 열려 있는 데스크톱 창에 절대 연결되지 않도록 하려면 `--headless`를 전달하세요.

=== "macOS"

    ```json
    {
      "mcpServers": {
        "atboffice-headless": {
          "command": "/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher",
          "args": [
            "--mcp",
            "--headless"
          ]
        }
      }
    }
    ```

=== "Windows"

    ```json
    {
      "mcpServers": {
        "atboffice-headless": {
          "command": "C:\\Users\\<YourName>\\AppData\\Local\\ATBOffice\\atboffice.exe",
          "args": [
            "--mcp",
            "--headless"
          ]
        }
      }
    }
    ```

=== "Linux"

    ```json
    {
      "mcpServers": {
        "atboffice-headless": {
          "command": "/usr/bin/atboffice",
          "args": [
            "--mcp",
            "--headless"
          ]
        }
      }
    }
    ```

Linux 패키지 설치 또는 Python 소스 체크아웃(`PATH`에 명령이 등록된 환경)에서는 `atboffice-mcp` CLI 별칭을 직접 실행하고 시작 시 파일을 미리 열 수도 있습니다.

```bash
atboffice-mcp report.docx financials.xlsx
```

### 도구, 리소스 및 명령 검색

271개의 개별 도구 스키마를 AI 모델 컨텍스트에 모두 로드하는 대신 ATBOffice는 **15개의 범용 도구**와 **2개의 읽기 전용 리소스**를 제공합니다. 도우미는 필요할 때 편집기 명령을 탐색합니다.

```text
open_document / list_sessions  →  list_commands  →  describe_command  →  execute_command
```

현재 세 편집기에 총 **271개의 Control 계층 명령**이 등록되어 있습니다(**Quire:** 94 · **Ledger:** 93 · **Lectern:** 84).

| 도구 | 용도 |
| :--- | :--- |
| `list_sessions` | 열려 있는 모든 문서(헤드리스 또는 창 모드)를 `session_id`, `kind`, `path`, `revision`, `dirty`, `has_window`, 실행 취소/다시 실행 상태와 함께 나열합니다. |
| `open_document` | 디스크에서 문서를 엽니다(선택적 `password` 및 `read_only` 지원). 이미 창에 열려 있으면 라이브 세션을 반환합니다. |
| `create_document` | 빈 `writer`, `spreadsheet`, `presentation` 문서를 새로 만듭니다(선택적으로 저장 경로 지정 또는 `show=true`로 창 열기). |
| `show_document` | 열린 헤드리스 세션에 GUI 창을 연결해 실시간 보기 및 공동 편집을 가능하게 합니다. |
| `read_document_overview` | 구조 요약(제목/표, 시트/사용 범위 또는 슬라이드 제목/도형)과 현재 편집기 선택 영역을 가져옵니다. |
| `save_document` | 문서를 현재 경로 또는 새 경로에 저장합니다(암호화 및 미모델링 OOXML 부분 보존). |
| `export_document` | 열린 문서를 변경하지 않고 PDF, PNG 페이지/슬라이드 또는 지원 형식(`.docx`, `.rtf`, `.html`, `.md`, `.txt`, `.xlsx`, `.csv`, `.tsv`, `.xml`, `.pptx`)으로 변환/내보냅니다. |
| `close_document` | 헤드리스 세션을 닫습니다(저장되지 않은 경우 `discard=true` 필요; 창이 열린 문서는 닫기를 거부합니다). |
| `list_commands` | 사용 가능한 명령 이름을 나열합니다(선택적으로 `session_id` 또는 `kind`(`writer`, `spreadsheet`, `presentation`)로 필터링). |
| `describe_command` | 명령 설명과 매개변수 JSON 스키마를 반환합니다. |
| `execute_command` | 등록된 편집기 명령을 실행합니다(`origin="agent"`, 선택적 `expected_revision` 낙관적 동시성 검사 지원). |
| `undo` | 문서의 공유 기록에서 `steps`만큼 실행 취소합니다. |
| `redo` | 문서의 공유 기록에서 `steps`만큼 다시 실행합니다. |
| `history` | 각 단계의 `origin`(`"ui"`, `"agent"`, `"script"`)과 함께 실행 취소/다시 실행 스택을 확인합니다. |
| `get_runtime_status` | 런타임 모드(`live_gui` 또는 `headless`), 버전, 민감 정보가 가려진 리스너 상태, 활성 정책 설정을 보고합니다. |

| 읽기 전용 리소스 URI | 용도 |
| :--- | :--- |
| `atboffice://sessions` | 열린 세션의 읽기 전용 JSON 목록. |
| `atboffice://session/{session_id}/overview` | 단일 세션의 읽기 전용 JSON 구조 개요. |

### 내부 보안 세부 정보

- **런타임 검색 파일:** `~/.atboffice/mcp-runtime.json`(Windows는 `%USERPROFILE%\.atboffice\mcp-runtime.json`; `0600` 소유자 전용 권한, 데스크톱 MCP 서버가 중지되면 자동 삭제).
- **토큰 검증:** 매번 생성되는 32바이트 암호학적 무작위 Bearer 토큰을 상수 시간 `secrets.compare_digest`로 비교하며, 미인증 요청에는 `401 Unauthorized`를 반환합니다.
- **로그 마스킹:** `password`, `passcode`, `token`, `secret`, `authorization`과 일치하는 키는 `"***"`로 가려지며, 큰 base64 페이로드는 바이트 크기로 요약됩니다.
