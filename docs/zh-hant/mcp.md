# 搭配 AI 助理使用 ATBOffice（MCP）

ATBOffice 內建一套名為 **MCP**（*Model Context Protocol*）的本機橋接介面。開啟後，你平時使用的 AI 應用程式 —— 例如 **Claude Desktop**、**Cursor**、**Antigravity** 或 **Claude Code** —— 就能像坐在你旁邊的得力夥伴一樣，直接在你的電腦上讀取、撰寫、排版與匯出 Word（`.docx`）、Excel（`.xlsx`）與 PowerPoint（`.pptx`）檔案。

- **預設關閉，需要時才啟動** — 除非你點擊 **啟動（Start）**，否則不會有任何程序在背景執行。
- **即時看著每一次變更並隨時復原** — 修改會直接呈現在 **Quire**、**Ledger** 或 **Lectern** 視窗中，按下 `Ctrl+Z`（macOS 為 `Cmd+Z`）即可像復原自己打的字一樣還原。
- **無需額外安裝** — 已直接內建於標準 **macOS（DMG）**、**Windows** 與 **Linux** 下載套件中。

> [!NOTE]
> **Mac App Store** 版本於 Apple App Sandbox 內執行，無法包含本機 MCP。在 macOS 上，請從 [下載與安裝](download.md) 下載已公證的直裝 DMG 版本來使用此功能。*（若你從 Python 原始碼執行 ATBOffice，請先執行一次 `python -m pip install -e ".[mcp]"` 安裝選用元件。）*

---

## 兩種日常使用方式

| 方式 | 最適合情境 | 你會看到的畫面 |
| :--- | :--- | :--- |
| **1. 即時協同編輯** *（推薦新手使用）* | 一邊看著畫面一邊潤飾文件、插入表格或調整投影片樣式 | 所有變更直接顯示在開啟中的 ATBOffice 視窗內 —— 不滿意隨時按 `Ctrl+Z` / `Cmd+Z` 復原。 |
| **2. 背景批次處理** | 一次將整個資料夾轉成 PDF，或同時彙整多份試算表 | 在背景安靜執行、不跳出視窗，完成後自動儲存成品檔案。 |

你只需透過 **智慧模式（Smart mode）** 設定 **一次** —— ATBOffice 會自動幫你判斷（當 ATBOffice 正在執行且已開啟 MCP 時，直接編輯畫面上的視窗；未執行時則直接處理檔案）。

---

## 逐步設定教學（3 個簡單步驟）

你不必背誦指令，也不用從頭手寫複雜設定檔 —— ATBOffice 內建的 **MCP 控制台** 會自動產生精確的設定文字，讓你直接複製貼上即可。

### 步驟 1：在 ATBOffice 開啟 MCP 伺服器

1. 開啟 ATBOffice，點擊 **工具 → AI 助理（MCP）控制台…**（或點擊任一視窗右下角的 **MCP** 小指示器）。
2. 點擊右上角的 **啟動 MCP 伺服器（Start MCP Server）**。
3. 確認左上角狀態列 —— 一旦出現藍點與 `Listening on http://127.0.0.1:7345/mcp`，即代表伺服器已就緒。

*（小提示：狀態列正下方有兩個選用核取方塊。）*

- **隨 ATBOffice 自動啟動** — 若你經常使用 AI 助理，勾選後就不必每次開啟程式都手動按 **啟動**。
- **僅限目前已開啟的文件** — 勾選可多一層安心保障。你的 AI 應用程式將只能存取畫面中已開啟的文件，無法開啟、建立或覆蓋電腦上的任何其他檔案。

---

### 步驟 2：連接你的 AI 應用程式（方法 1 或方法 2 擇一）

多數使用者請選擇 **方法 1**。僅當你的 AI 應用程式明確要求填入本機網址時，才改用 **方法 2**。

#### 方法 1：標準應用程式設定 *（推薦 — 適用於 Claude Desktop、Cursor、Antigravity 與 Claude Code）*

1. 在 **AI 助理（MCP）控制台** 中，切換至 **用戶端設定（Client Setup）** 分頁。
2. 在 **用戶端（Client）** 下拉式選單選擇你的 AI 應用程式（例如 **Claude Desktop**）。
3. 維持選取第一個選項：**智慧模式：編輯畫面上已開啟的文件，或在 ATBOffice 未執行時直接處理檔案**。
4. 點擊底部的 **測試連線（Test Connection）** —— 確認顯示 **`Connected. Tools available: 15`**。
5. 點擊左下角的 **複製（Copy）**。
6. 查看文字方塊正上方的說明文字 —— 它會清楚標示你需要開啟哪個設定檔（請參考下方對應你作業系統的分頁）。用任一文字編輯器開啟該檔案，貼上剛複製的內容並儲存。

![ATBOffice AI 助理（MCP）控制台，顯示 Claude Desktop stdio 用戶端設定](/guide/assets/images/mcp-console-client-claude.png)
*由上而下操作控制台：確認藍點與 `Listening on...`（1）、選擇 **Claude Desktop** 與 **智慧模式**（2）、點擊 **測試連線** 確認顯示 **`Connected. Tools available: 15`**（3），最後點擊 **複製**（4）。（Windows 與 Linux 的控制台版面與按鈕完全相同 —— 點擊 **複製** 會自動帶入符合你電腦的路徑。）*

在下方選擇你的作業系統，以檢視設定檔路徑、JSON 範例與平台注意事項（切換一次即可同步更新本頁所有平台分頁）：

=== "macOS"

    **設定檔位置**

    - **Claude Desktop**: `~/Library/Application Support/Claude/claude_desktop_config.json`
    - **Cursor**: `~/.cursor/mcp.json`
    - **Antigravity**: `~/.gemini/antigravity/mcp_config.json`

    **JSON 設定範例**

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

    **Claude Code 單行指令**

    ```bash
    claude mcp add --scope user atboffice -- /Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp
    ```

    !!! important "macOS 注意事項"

        點擊控制台的 **複製（Copy）** 永遠會自動填入正確路徑。若需要手動輸入，請務必使用 `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher`（應用程式真正的 `CFBundleExecutable`）。切 **勿** 使用 `.../Contents/MacOS/ATBOffice` —— 在不區分大小寫的 APFS 檔案系統上，它會解析到 `../Resources/atboffice` 資料目錄符號連結，並導致 `PermissionError: [Errno 13] Permission denied`。另外請注意，**Mac App Store** 版本於 Apple App Sandbox 內執行且不含本機 MCP；請改用 [下載與安裝](download.md) 提供的已公證 DMG 版本。

=== "Windows"

    **設定檔位置**

    - **Claude Desktop**: `%APPDATA%\Claude\claude_desktop_config.json`（通常位於 `C:\Users\<YourName>\AppData\Roaming\Claude\claude_desktop_config.json` —— 在檔案總管網址列輸入 `%APPDATA%\Claude` 即可開啟）
    - **Cursor**: `%USERPROFILE%\.cursor\mcp.json`
    - **Antigravity**: `%USERPROFILE%\.gemini\antigravity\mcp_config.json`

    **JSON 設定範例**（請替換為你解壓縮可攜版 ZIP 的實際資料夾，例如 `%LOCALAPPDATA%\ATBOffice` 或 `D:\Apps\ATBOffice`）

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

    **Claude Code 單行指令**（PowerShell / 命令提示字元）

    ```powershell
    claude mcp add --scope user atboffice -- "C:\Users\<YourName>\AppData\Local\ATBOffice\atboffice.exe" --mcp
    ```

    !!! note "Windows 注意事項"

        - JSON 內的反斜線必須成對跳脫（`\\`）。在 MCP 控制台點擊 **複製（Copy）** 會自動幫你處理跳脫。
        - 若使用 `.zip` 可攜版且日後移動了解壓縮資料夾，請重新開啟 MCP 控制台並再次點擊 **複製** 以更新路徑；`.exe` 安裝版則使用固定安裝目錄。
        - 若首次啟動時 Windows SmartScreen 顯示 *「Windows 已保護您的電腦」*，請依照 [下載與安裝](download.md) 的說明驗證 SHA-256 雜湊值後，點擊 **其他資訊 → 仍要執行**。

=== "Linux"

    **設定檔位置**

    - **Claude Desktop**: `~/.config/Claude/claude_desktop_config.json`
    - **Cursor**: `~/.cursor/mcp.json`
    - **Antigravity**: `~/.gemini/antigravity/mcp_config.json`

    **依安裝方式區分的執行檔路徑**

    - 套件管理員（`apt` / `dnf` / `zypper` / AUR — `.deb`、`.rpm`、`atboffice-bin`）：`/usr/bin/atboffice`
    - 可攜版 **AppImage**：`/path/to/ATBOffice-<version>-linux-x86_64.AppImage`（控制台會記錄 `.AppImage` 檔案本身的路徑，而非暫時掛載目錄）
    - 可攜版 **`.tar.gz`**：`/path/to/ATBOffice-<version>-linux-x86_64/bin/atboffice`

    **JSON 設定範例**（套件管理員範例；AppImage 或 `.tar.gz` 請改用上方對應路徑）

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

    **Claude Code 單行指令**（AppImage 或 `.tar.gz` 請代換為你的絕對路徑）

    ```bash
    claude mcp add --scope user atboffice -- /usr/bin/atboffice --mcp
    ```

    !!! note "Linux 注意事項"

        使用 **AppImage** 時，請確認檔案已具備可執行權限（`chmod +x`）。若升級至檔名不同的新版本或移動檔案位置，請重新開啟 MCP 控制台並再次點擊 **複製**。若系統缺乏 FUSE 2（`libfuse2` / `libfuse2t64`），建議改用官方套件庫（`.deb` / `.rpm`）或可攜版 `.tar.gz`。

> [!TIP]
> **設定檔裡已經有其他內容了嗎？** 別刪除你原本的工具 —— 只要將 `"atboffice": { ... }` 區塊貼入現有的 `"mcpServers": { ... }` 區段即可（記得在各項目間加上逗號 `,`）。

---

#### 方法 2：本機網址設定（`Streamable HTTP`）

**僅在** 你的 AI 應用程式要求 HTTP 網址與權杖（Token）而非桌面應用程式指令時，才需使用此選項。

1. 維持 MCP 伺服器運作中（同步驟 1）。
2. 在 **用戶端設定** 分頁中，將 **用戶端** 下拉式選單改選為 **Streamable HTTP**。
3. 點擊 **複製**，將設定貼入 AI 應用程式的 HTTP MCP 組態中。
4. 點擊 **測試連線**，確認顯示 **`Connected. Tools available: 15`**。

![ATBOffice AI 助理（MCP）控制台，顯示 Streamable HTTP 用戶端設定](/guide/assets/images/mcp-console-client-http.png)
*選擇 **Streamable HTTP** 會產生本機網址（`http://127.0.0.1:7345/mcp`）與一次性安全權杖。請留意文字框上方的提醒：**每次重新啟動 MCP 伺服器後，都必須重新複製這些設定**。*

供參考，產生的組態內容如下：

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

為了保護你的安全，ATBOffice **每次啟動 MCP 伺服器都會產生全新的安全權杖**，因此日常使用強烈建議採用 **方法 1**（重新啟動後無需再次貼上）。

---

### 步驟 3：重新啟動 AI 應用程式並送出第一則指令

1. **完全結束並重新開啟** 你的 AI 應用程式（讓它重新讀取新的設定檔）。
2. 在 ATBOffice 中開啟任一 `.docx`、`.xlsx` 或 `.pptx` 檔案。
3. 在 AI 應用程式送出一則簡單訊息測試連線 —— 試試下面其中一則：

- **確認連線狀態：** *「我目前在 ATBOffice 開啟了哪些文件？」*
- **即時編輯報告（Quire）：** *「在我開啟的報告中，把第 3 段改成紅色，並在文末加上摘要表格。」*
- **背景批次轉檔：** *「將 `/Users/me/Desktop/reports` 資料夾內所有 `.docx` 檔案轉成 PDF。」*

> [!TIP]
> 每當你要請 AI 開啟、轉換或儲存尚未開啟的檔案時，請提供 **完整資料夾路徑**（例如 macOS 的 `/Users/me/Desktop/reports`、Windows 的 `C:\Users\me\Desktop\reports` 或 Linux 的 `/home/me/Desktop/reports`），因為 AI 應用程式的預設工作資料夾可能與 ATBOffice 不同。

---

## 實戰範例：將 20 頁節慶簡報轉換為全新主題

為了讓大家更直覺感受日常應用場景，以下是一個真實範例：你手邊已有一份設計精美的 20 頁 **中秋節** 簡報範本（`传统节日中秋节民俗介绍PPT模板.pptx`），版面與動畫都很完整，現在想沿用它的設計製作一份全新的 **國慶日** 簡報（`欢度国庆节主题介绍.pptx`）—— **且完全不更動原始檔案**。

如果全靠手動調整（重寫 20 頁文案、尋找風格一致的插圖、去背並重新對齊），通常得花上數小時。透過 ATBOffice MCP，只要幾句白話指令就能搞定：

1. **開啟範本，確認 AI 看得見檔案**

   在 MCP 伺服器執行中的情況下開啟原本的中秋節 PPT，接著傳送一句簡單確認：

   > *「連線到 ATBOffice MCP，告訴我目前開啟了哪些文件。」*

   AI 會立刻回報精確的檔名與路徑，確認連線正常。

2. **用白話說明修改目標，勾選幾個快速選項**

   以自然語言提出你的需求：

   > *「請以這份簡報作為範本建立新的 PPTX，將主題從中秋節改為國慶節。」*

   AI 不會盲目亂改，而是先完整讀取全部 20 頁投影片、辨識出書法字圖與玉兔/月餅插畫，接著主動提出 3 個簡短選擇題：**插畫替換程度**、**文案風格偏好**（例如人文歷史介紹）以及 **新檔案儲存位置**。只要點擊你的選擇即可。

3. **即時觀看簡報生成、逐頁自我檢查並儲存**

   AI 會建立副本並在 **全新的 Lectern 視窗** 中開啟 `欢度国庆节主题介绍.pptx`，原範本絲毫不動。在你眼前，20 頁投影片迅速蛻變：

   - 封面書法由中秋標題替換為 **「欢度国庆」**，搭配暖金紅祥雲與天安門剪影背景；
   - 所有玉兔與月餅插圖皆替換為透明背景的國慶主題插畫（天安門與華表、燈籠與和平鴿、大型花籃、歡慶人群與煙火、萬里長城與高鐵）；
   - 全部 20 頁內文重新撰寫為三大連貫章節（**節日由來與歷史**、**發展里程碑與成就** 與 **各地慶祝活動**）。

   更棒的是，AI 會自動匯出預覽圖逐頁自我檢查 —— 在儲存成品之前，先主動發現並修正分隔線壓到文字、插圖遮擋標籤與斷行不順等排版細節。

![並排的 ATBOffice Lectern 螢幕截圖：左側為全新的國慶主題簡報，右側為未更動的原始中秋節範本](/guide/assets/images/mcp-case-ppt-theme-swap.jpg)
*並排對照成果：左側是全新的國慶主題簡報（`欢度国庆节主题介绍.pptx`），右側的原始中秋節範本則完好無損。你隨時可以按下 `Ctrl+Z` / `Cmd+Z` 復原，或請 AI 微調任何單一投影片。*

> [!TIP]
> **可以直接複製使用的 3 個新手小技巧**
>
> - **先請 AI 看清楚：** 先問一句 *「我目前開啟了哪些文件？」*，確保它連上正確的檔案後再開始編輯。
> - **保護原始檔案：** 清楚交代 *「以這份為範本建立新檔案」*，讓 AI 在新視窗的副本上作業，保留原檔不動。
> - **直接指名頁碼要求修正：** 例如 *「把第 6 頁的標題換行」* 或 *「將第 18 頁兩張圖片縮小，不要遮到標籤」* —— 不用手動微調像素。

---

## 如何監看與復原 AI 的操作

你永遠掌握著文件的完整控制權：

- **右下角狀態列** — 隨時瞄一眼任何 ATBOffice 視窗的右下角：
  - `MCP is off` — 已關閉（點擊可開啟控制台）。
  - 顯示運作中與連接埠（例如 `7345`）— 已啟動並等待你的 AI 應用程式連線。
  - `AI assistant connected` — AI 應用程式已連線。
  - `AI assistant is editing` / `The AI assistant is running: <command>` — 顯示當下正在執行的確切動作。
- **如同平常一般復原** — 不喜歡 AI 做的修改？直接在文件裡按下 **`Ctrl+Z`**（macOS 為 **`Cmd+Z`**）即可。
- **MCP 控制台內部（3 個分頁）**：
  - **通訊記錄（Communication Log）** — 以清楚清單列出 AI 執行過的每項動作、時間與結果。點擊 **載入歷史紀錄** 可檢視先前工作階段（包含背景執行），或點擊 **復原此步驟** 一鍵還原 AI 最近一次修改。
  - **用戶端設定（Client Setup）** — 隨時回來複製設定片段或點擊 **測試連線**。
  - **已開啟的文件（Open Documents）** — 查看 AI 可存取的所有文件，一鍵切換至對應視窗（或將背景檔案開到螢幕上）。

---

## 安全性與隱私保護

- **預設關閉：** 除非你點擊 **啟動 MCP 伺服器**，否則不會有任何服務監聽連線。
- **僅限本機連線：** 伺服器僅接受來自本機（`127.0.0.1`）的連線，且每次啟動皆產生全新隨機安全權杖 —— 同一個 Wi-Fi 下的其他電腦無法連入。
- **可選「僅限目前已開啟的文件」鎖定：** 若不希望 AI 開啟、建立或寫入磁碟上的其他檔案，請勾選 **僅限目前已開啟的文件**。
- **避免意外覆蓋或遺失草稿：** AI 無法關閉尚有未儲存變更的文件，也不能在未經明確指示下覆蓋既有檔案；受密碼保護的檔案儲存後仍維持加密保護。
- **私密本機日誌：** 操作紀錄僅保存在 `~/.atboffice/logs/mcp-history.jsonl`（Windows 為 `%USERPROFILE%\.atboffice\logs\mcp-history.jsonl`，僅限你的帳號讀取，上限約 15 MB）。密碼與權杖會自動遮蔽為 `"***"`。
- **沒有 ATBOffice 雲端：** ATBOffice 本身不會傳送任何資料至網際網路。請留意，你的 AI 助理所讀取的文字內容會依據該 AI 服務商的隱私權政策傳送給對方。

---

## 常見問題與快速排解

| 問題 / 訊息 | 簡易排解方式 |
| :--- | :--- |
| macOS 出現 `PermissionError: [Errno 13] Permission denied` | 你的設定指向了 `.../Contents/MacOS/ATBOffice` 而非真正的啟動檔。請將 `command` 改為 `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher`（或在 **用戶端設定** 重新點擊 **複製**）。 |
| Windows 出現 JSON 解析錯誤或找不到 `atboffice.exe` | 請檢查 JSON 內的反斜線是否成對跳脫（`\\`），並確認是否移動過可攜版資料夾 —— 最快的方法是回到 MCP 控制台再按一次 **複製**。 |
| Linux：AppImage 更新後無法連線，或出現權限 / FUSE 錯誤 | 若檔名因版本更新而改變，請重新在 MCP 控制台點擊 **複製**；確認已設定 `chmod +x`；若缺少 FUSE 2，建議改用 `.deb` / `.rpm` 或 `.tar.gz`。 |
| AI 說找不到我開啟的視窗 | 請確認你在連線 *之前* 已於 ATBOffice 點擊 **啟動 MCP 伺服器**，接著完全重啟或重新連線你的 AI 應用程式。 |
| 重啟 ATBOffice 後 Streamable HTTP 失效 | 安全權杖每次啟動都會重新產生。請至 **用戶端設定** 分頁重新點擊 **複製** 並更新至你的 AI 應用程式 —— 或改用 **方法 1** 省去重複複製的麻煩。 |
| `The ATBOffice desktop MCP server is no longer reachable` | 對話途中 ATBOffice 被關閉（或 MCP 被停止）。基於安全考量，AI 會停止而非背地裡繼續修改檔案。重新啟動 MCP 並重連 AI 應用程式即可。 |
| `MCP did not start` / 連接埠 `7345` 已被占用 | 其他應用程式正占用連接埠 `7345`。請在 **連接埠（Port）** 欄位改填其他數字（例如 `7346`），再重新點擊 **啟動 MCP 伺服器**。 |
| `permission_denied` | **僅限目前已開啟的文件** 已勾選。請先在 ATBOffice 中開啟該檔案，或取消勾選該選項。 |
| `file_exists` | AI 嘗試覆蓋既有的檔案。請叫它使用新檔名，或明確確認允許覆蓋。 |
| `password_required` | 該檔案受密碼鎖定。請先在 ATBOffice 中開啟並解鎖（或提供密碼讓 AI 傳給 `open_document`）。 |
| `stale_revision` | 你與 AI 同時修改了同一份文件。只需請 AI 重新讀取文件後再試一次即可。 |
| `no_gui` 於 `show_document` 出現 | AI 目前正於無視窗的純背景模式執行。請先啟動 ATBOffice 桌面應用程式並開啟 MCP。 |
| `The MCP component is not installed` / `McpUnavailableError` | 僅在從 Python 原始碼執行且未安裝選用套件時出現。請執行 `python -m pip install -e ".[mcp]"`。 |
| 還是無法解決？ | 請在終端機加上 `--mcp --log-level DEBUG` 執行以檢視詳細錯誤訊息：macOS 為 `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp --log-level DEBUG`，Windows 為 `atboffice.exe --mcp --log-level DEBUG`，Linux / 原始碼為 `atboffice --mcp --log-level DEBUG`。 |

---

## 進階參考 *（供進階使用者與開發者）*

日常使用只需參考上方內容即可。若你需要撰寫腳本、自動化管線或自訂 MCP 用戶端，本節提供相關技術細節。

### 純無介面模式與 CLI 別名

若要確保 AI 用戶端絕不橋接至已開啟的桌面視窗（例如自動化批次腳本），請傳入 `--headless`：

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

在 Linux 套件安裝版或 Python 原始碼環境（指令已位於 `PATH` 中），你也可以直接執行 `atboffice-mcp` CLI 別名並在啟動時預先開啟檔案：

```bash
atboffice-mcp report.docx financials.xlsx
```

### 工具、資源與命令探勘

ATBOffice 不會一次把 271 個獨立工具的結構描述全部塞進 AI 模型的上下文，而是僅公開 **15 個通用工具** 與 **2 個唯讀資源**。助理會依需要動態探勘編輯器命令：

```text
open_document / list_sessions  →  list_commands  →  describe_command  →  execute_command
```

目前三大編輯器共註冊了 **271 個控制層命令**（**Quire：** 94 · **Ledger：** 93 · **Lectern：** 84）。

| 工具 | 用途 |
| :--- | :--- |
| `list_sessions` | 列出所有已開啟的文件（無介面或有視窗），包含 `session_id`、`kind`、`path`、`revision`、`dirty`、`has_window` 與復原/重做狀態。 |
| `open_document` | 從磁碟開啟文件（支援選用參數 `password` 與 `read_only`）。若該檔案已於視窗中開啟，則直接回傳現有工作階段。 |
| `create_document` | 建立空白的 `writer`、`spreadsheet` 或 `presentation` 文件（可選用綁定儲存路徑或以 `show=true` 開啟視窗）。 |
| `show_document` | 為已開啟的無介面工作階段掛載 GUI 視窗，以便即時檢視與協同編輯。 |
| `read_document_overview` | 取得結構摘要（標題/表格、工作表/已使用範圍，或投影片標題/圖案）以及目前編輯器選取區。 |
| `save_document` | 將文件儲存至原路徑或新路徑（保留加密設定與未建模的 OOXML 元件）。 |
| `export_document` | 在不修改已開啟文件的前提下，將工作階段轉換或匯出為 PDF、PNG 頁面/投影片或任何支援格式（`.docx`、`.rtf`、`.html`、`.md`、`.txt`、`.xlsx`、`.csv`、`.tsv`、`.xml`、`.pptx`）。 |
| `close_document` | 關閉無介面工作階段（若有未儲存變更須傳入 `discard=true`；拒絕關閉有視窗的文件）。 |
| `list_commands` | 列出可用的命令名稱，可選用依 `session_id` 或 `kind`（`writer`、`spreadsheet`、`presentation`）篩選。 |
| `describe_command` | 回傳指定命令的說明與參數 JSON Schema。 |
| `execute_command` | 執行任何已註冊的編輯器命令（`origin="agent"`），支援選用 `expected_revision` 樂觀並行檢查。 |
| `undo` | 在文件的共用歷程中復原 `steps` 個動作。 |
| `redo` | 在文件的共用歷程中重做 `steps` 個動作。 |
| `history` | 檢視復原/重做堆疊及各步驟的 `origin`（`"ui"`、`"agent"` 或 `"script"`）。 |
| `get_runtime_status` | 回報執行模式（`live_gui` 或 `headless`）、版本、遮蔽後的監聽狀態與作用中原則設定。 |

| 唯讀資源 URI | 用途 |
| :--- | :--- |
| `atboffice://sessions` | 已開啟工作階段的唯讀 JSON 清單。 |
| `atboffice://session/{session_id}/overview` | 單一工作階段的唯讀 JSON 結構總覽。 |

### 底層安全細節

- **執行階段探勘檔：** `~/.atboffice/mcp-runtime.json`（Windows 為 `%USERPROFILE%\.atboffice\mcp-runtime.json`；`0600` 僅限擁有者存取權限，當桌面 MCP 伺服器停止時會自動刪除）。
- **權杖驗證：** 每次產生全新的 32 位元組密碼學隨機 Bearer 權杖，並以常數時間的 `secrets.compare_digest` 比對；未經授權的請求會收到 `401 Unauthorized`。
- **日誌遮蔽：** 鍵名符合 `password`、`passcode`、`token`、`secret` 或 `authorization` 者會被遮蔽為 `"***"`，大型 base64 負載則僅摘要記錄位元組大小。
