# Using ATBOffice with AI Assistants (MCP)

ATBOffice has a built-in local bridge called **MCP** (*Model Context Protocol*). Once you turn it on, AI apps you already use — such as **Claude Desktop**, **Cursor**, **Antigravity**, or **Claude Code** — can read, write, format, and export your Word (`.docx`), Excel (`.xlsx`), and PowerPoint (`.pptx`) files right on your computer, like a helpful coworker sitting next to you.

- **Off until you turn it on** — nothing runs in the background unless you click **Start**.
- **Watch every change live & undo anytime** — edits appear right on screen in **Quire**, **Ledger**, or **Lectern**, and pressing `Ctrl+Z` (`Cmd+Z` on macOS) undoes them just like your own typing.
- **Nothing extra to install** — it is already built into the standard **macOS (DMG)**, **Windows**, and **Linux** downloads.

> [!NOTE]
> The **Mac App Store** version runs inside Apple's App Sandbox and cannot include local MCP. On macOS, download the notarized direct DMG release from [Download & Install](download.md) to use this feature. *(If you run ATBOffice from Python source, install the optional extra once with `python -m pip install -e ".[mcp]"`.)*

---

## Two Everyday Ways to Use It

| Way | Best For | What You See |
| :--- | :--- | :--- |
| **1. Edit Together Live** *(Recommended for beginners)* | Polishing a document, adding a table, or styling slides while watching | Every change shows up right inside your open ATBOffice window — press `Ctrl+Z` / `Cmd+Z` if you don't like it. |
| **2. Background Batch Work** | Converting a whole folder to PDF or summarizing several spreadsheets at once | Works quietly in the background without popping up windows, then saves the finished files. |

You only need to set it up **once** using **Smart mode** — ATBOffice automatically picks the right one for you (edits your open windows when ATBOffice is running with MCP turned on, or handles files directly when it isn't).

---

## Step-by-Step Setup (3 Easy Steps)

You don't need to memorize commands or edit complicated settings from scratch — ATBOffice's built-in **MCP Console** generates the exact text to copy and paste.

### Step 1: Turn On the MCP Server in ATBOffice

1. Open ATBOffice and click **Tools → AI Assistant (MCP) Console…** (or click the small **MCP** indicator in the bottom-right corner of any window).
2. Click **Start MCP Server** in the top-right corner.
3. Check the top-left status line — once you see the blue dot and `Listening on http://127.0.0.1:7345/mcp`, the server is ready.

*(Tip: There are two optional checkboxes right below the status line.)*

- **Start automatically with ATBOffice** — tick this if you use AI assistants often and don't want to click **Start** every time you open the app.
- **Restrict to currently open documents only** — tick this for extra peace of mind. Your AI app will only be allowed to touch documents you already have open on screen, and cannot open, create, or overwrite any other files on your computer.

---

### Step 2: Connect Your AI App (Pick Method 1 or Method 2)

Most people should use **Method 1**. Only use **Method 2** if your AI app specifically asks for a local web URL.

#### Method 1: Standard App Setup *(Recommended — Works for Claude Desktop, Cursor, Antigravity & Claude Code)*

1. In the **AI Assistant (MCP) Console**, click the **Client Setup** tab.
2. In the **Client** dropdown, pick your AI app (for example, **Claude Desktop**).
3. Keep the first option selected: **Smart mode: edit the documents open on screen, or work on files directly when ATBOffice is not running**.
4. Click **Test Connection** at the bottom — confirm it says **`Connected. Tools available: 15`**.
5. Click **Copy** at the bottom-left.
6. Look at the line right above the text box — it tells you exactly which file to open (see the tab for your operating system below). Open that file in any text editor, paste the copied text inside, and save it.

![ATBOffice AI Assistant (MCP) Console showing Claude Desktop stdio client setup](/guide/assets/images/mcp-console-client-claude.png)
*Follow the console top to bottom: confirm the blue `Listening on...` dot (1), select **Claude Desktop** and **Smart mode** (2), check **`Connected. Tools available: 15`** with **Test Connection** (3), then click **Copy** (4). (The console layout and buttons are identical on Windows and Linux — clicking **Copy** automatically inserts the right path for your machine.)*

Pick your operating system below to check config paths, sample JSON, and platform tips (switching once updates every platform tab on this page):

=== "macOS"

    **Config file locations**

    - **Claude Desktop**: `~/Library/Application Support/Claude/claude_desktop_config.json`
    - **Cursor**: `~/.cursor/mcp.json`
    - **Antigravity**: `~/.gemini/antigravity/mcp_config.json`

    **Sample JSON configuration**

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

    **Claude Code one-line command**

    ```bash
    claude mcp add --scope user atboffice -- /Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp
    ```

    !!! important "macOS Notes"

        Clicking **Copy** in the console always fills in the right path automatically. If you ever type it by hand, always use `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher` (the app's real `CFBundleExecutable`). Do **not** use `.../Contents/MacOS/ATBOffice` — on case-insensitive APFS, it resolves to the `../Resources/atboffice` data directory symlink and fails with `PermissionError: [Errno 13] Permission denied`. Also note that the **Mac App Store** build runs in Apple's App Sandbox without local MCP; use the notarized DMG from [Download & Install](download.md) instead.

=== "Windows"

    **Config file locations**

    - **Claude Desktop**: `%APPDATA%\Claude\claude_desktop_config.json` (usually `C:\Users\<YourName>\AppData\Roaming\Claude\claude_desktop_config.json` — type `%APPDATA%\Claude` in File Explorer's address bar to open it)
    - **Cursor**: `%USERPROFILE%\.cursor\mcp.json`
    - **Antigravity**: `%USERPROFILE%\.gemini\antigravity\mcp_config.json`

    **Sample JSON configuration** (replace with the folder where you extracted the portable ZIP, such as `%LOCALAPPDATA%\ATBOffice` or `D:\Apps\ATBOffice`)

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

    **Claude Code one-line command** (PowerShell / Command Prompt)

    ```powershell
    claude mcp add --scope user atboffice -- "C:\Users\<YourName>\AppData\Local\ATBOffice\atboffice.exe" --mcp
    ```

    !!! note "Windows Notes"

        - Backslashes inside JSON must be doubled (`\\`). Clicking **Copy** in the MCP Console escapes them automatically.
        - If you use the portable `.zip` edition and ever move the extracted folder, reopen the MCP Console and click **Copy** again to update the path; the `.exe` installer uses a fixed install directory.
        - If Windows SmartScreen displays *"Windows protected your PC"* on first launch, verify the SHA-256 hash as shown in [Download & Install](download.md), then click **More info → Run anyway**.

=== "Linux"

    **Config file locations**

    - **Claude Desktop**: `~/.config/Claude/claude_desktop_config.json`
    - **Cursor**: `~/.cursor/mcp.json`
    - **Antigravity**: `~/.gemini/antigravity/mcp_config.json`

    **Executable path by installation method**

    - Package manager (`apt` / `dnf` / `zypper` / AUR — `.deb`, `.rpm`, `atboffice-bin`): `/usr/bin/atboffice`
    - Portable **AppImage**: `/path/to/ATBOffice-<version>-linux-x86_64.AppImage` (the console records the `.AppImage` file path itself, not the temporary mount directory)
    - Portable **`.tar.gz`**: `/path/to/ATBOffice-<version>-linux-x86_64/bin/atboffice`

    **Sample JSON configuration** (package manager example; substitute the path above for AppImage or `.tar.gz`)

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

    **Claude Code one-line command** (substitute your absolute path for AppImage or `.tar.gz`)

    ```bash
    claude mcp add --scope user atboffice -- /usr/bin/atboffice --mcp
    ```

    !!! note "Linux Notes"

        When using an **AppImage**, make sure it is executable (`chmod +x`). If you upgrade to a new version with a different filename or move the file, reopen the MCP Console and click **Copy** again. If your system lacks FUSE 2 (`libfuse2` / `libfuse2t64`), prefer the official package repository (`.deb` / `.rpm`) or the portable `.tar.gz` archive.

> [!TIP]
> **Already have something in your config file?** Don't delete your other tools — just paste the `"atboffice": { ... }` block inside the existing `"mcpServers": { ... }` section (remember a comma `,` between entries).

---

#### Method 2: Local URL Setup (`Streamable HTTP`)

Use this option **only** if your AI app asks for an HTTP URL and token instead of a desktop app command.

1. Keep the MCP server running (from Step 1).
2. On the **Client Setup** tab, change the **Client** dropdown to **Streamable HTTP**.
3. Click **Copy** and paste the settings into your AI app's HTTP MCP configuration.
4. Click **Test Connection** to verify it reads **`Connected. Tools available: 15`**.

![ATBOffice AI Assistant (MCP) Console showing Streamable HTTP client setup](/guide/assets/images/mcp-console-client-http.png)
*Choosing **Streamable HTTP** generates a local address (`http://127.0.0.1:7345/mcp`) and a one-time security token. Notice the reminder right above the box: **copy these settings again whenever you restart the MCP server**.*

For reference, the generated configuration looks like this:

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

Because ATBOffice creates a **brand-new security token every time the MCP server starts** for your safety, **Method 1** is much easier for everyday use (you never have to re-paste after restarting).

---

### Step 3: Restart Your AI App & Try Your First Request

1. **Fully quit and reopen** your AI app (so it reads the new configuration file).
2. Open any `.docx`, `.xlsx`, or `.pptx` file in ATBOffice.
3. Send a simple message in your AI app to test it out — try one of these:

- **Check the connection:** *"What documents do I currently have open in ATBOffice?"*
- **Edit a report live (Quire):** *"In my open report, color the 3rd paragraph red and add a summary table at the end."*
- **Convert files in the background:** *"Convert every `.docx` file in `/Users/me/Desktop/reports` to PDF."*

> [!TIP]
> Whenever you ask the AI to open, convert, or save a file that isn't already open, include the **full folder path** (for example, `/Users/me/Desktop/reports` on macOS, `C:\Users\me\Desktop\reports` on Windows, or `/home/me/Desktop/reports` on Linux), because your AI app may look in a different default folder than ATBOffice.

---

## Real-World Example: Turning a 20-Slide Holiday Deck into a Brand-New Theme

To see what this looks like in everyday work, here is a real example: you already have a nicely designed 20-slide **Mid-Autumn Festival** deck (`传统节日中秋节民俗介绍PPT模板.pptx`) with polished layouts and animations, and you want to reuse its design for a brand-new **National Day** deck (`欢度国庆节主题介绍.pptx`) — **without touching the original file**.

Doing that by hand (rewriting 20 slides, finding matching illustrations, removing white backgrounds, and fixing alignment) usually takes hours. With ATBOffice MCP, it takes just a couple of plain-English (or plain-Chinese) messages:

1. **Open your template and check that the AI can see it**

   Open the original Mid-Autumn PPT in ATBOffice with the MCP server running, then send a simple check:

   > *"Connect to ATBOffice MCP and tell me what documents I currently have open."*

   The AI immediately reports the exact filename and location, confirming the connection is live.

2. **Tell the AI what to change and pick a few quick choices**

   Send your goal in plain language:

   > *"Use this as a template to create a new PPTX changing the theme from Mid-Autumn Festival to National Day."*

   Instead of guessing blindly, the AI reads all 20 slides first, spots the calligraphy graphics and rabbit/mooncake illustrations, and asks 3 quick multiple-choice questions: **how thoroughly to replace the artwork**, **what writing style you prefer** (such as general cultural intro), and **where to save the new copy**. Just click your answers.

3. **Watch it build the new deck, spot-check every page, and save**

   The AI makes a copy and opens a **brand-new Lectern window** for `欢度国庆节主题介绍.pptx`, leaving your original template untouched. Right before your eyes, all 20 slides transform:

   - The cover calligraphy swaps from the Mid-Autumn title to **「欢度国庆」**, backed by warm golden-red clouds and a subtle Tiananmen silhouette;
   - Every rabbit and mooncake illustration is replaced with matching transparent-background National Day artwork (Tiananmen & Huabiao pillar, lanterns & peace dove, giant flower basket, cheering families & fireworks, Great Wall & high-speed train);
   - All 20 slides of copy are rewritten into three cohesive chapters (**Origin & History**, **Milestones & Achievements**, and **Celebrations Across China**).

   Best of all, the AI automatically exports a preview to inspect every single slide itself — catching and fixing divider lines crossing text, illustrations overlapping labels, and awkward line breaks before saving the finished file.

![Side-by-side ATBOffice Lectern screenshot: new National Day presentation on the left and untouched original Mid-Autumn template on the right](/guide/assets/images/mcp-case-ppt-theme-swap.jpg)
*Side-by-side result: the brand-new National Day deck (`欢度国庆节主题介绍.pptx`) sits on the left, while the original Mid-Autumn template stays completely untouched on the right. You can press `Ctrl+Z` / `Cmd+Z` anytime or ask the AI to tweak any single slide.*

> [!TIP]
> **3 Quick Beginner Tips You Can Copy**
>
> - **Ask the AI to look first:** Start with *"What documents do I have open?"* so you know for sure it is connected to the right file before editing.
> - **Protect your original file:** Say *"use this as a template and create a new file"* so the AI works on a copy in a new window and leaves your original untouched.
> - **Ask for fixes by slide number:** Say *"wrap the title on slide 6"* or *"shrink the two pictures on slide 18 so they don't cover the labels"* — no manual pixel nudging needed.

---

## How to Watch & Undo What the AI Does

You are always in control of what happens to your documents:

- **Bottom-right status bar** — glance at the corner of any ATBOffice window anytime:
  - `MCP is off` — turned off (click to open the console).
  - Running with port (e.g., `7345`) — on and waiting for your AI app.
  - `AI assistant connected` — your AI app is connected.
  - `AI assistant is editing` / `The AI assistant is running: <command>` — shows the exact action running right now.
- **Undo like normal** — don't like what the AI changed? Just press **`Ctrl+Z`** (or **`Cmd+Z`** on macOS) right inside the document.
- **Inside the MCP Console (3 tabs)**:
  - **Communication Log** — a plain list of every action your AI took, with time and result. Click **Load History** to check earlier sessions (even background ones), or click **Undo This Step** to roll back the AI's latest edit with one click.
  - **Client Setup** — come back here anytime to copy config snippets or click **Test Connection**.
  - **Open Documents** — see every document the AI can access and jump straight to its window (or open a background file on screen).

---

## Your Safety & Privacy

- **Off by default:** Nothing listens until you click **Start MCP Server**.
- **This computer only:** The server only accepts connections from your own machine (`127.0.0.1`) with a fresh random security token generated every time it starts — other computers on your Wi-Fi cannot connect.
- **Optional "open documents only" lock:** Tick **Restrict to currently open documents only** if you never want the AI opening, creating, or writing other files on disk.
- **No accidental overwrites or lost drafts:** The AI cannot close a document with unsaved edits or replace an existing file unless explicitly told to, and password-protected files stay password-protected when saved.
- **Private local log:** Action logs stay inside `~/.atboffice/logs/mcp-history.jsonl` (`%USERPROFILE%\.atboffice\logs\mcp-history.jsonl` on Windows; readable only by your account, capped at ~15 MB). Passwords and tokens are automatically scrubbed to `"***"`.
- **No ATBOffice cloud:** ATBOffice itself sends zero data to the internet. Keep in mind that text your AI assistant reads is sent to that AI provider under its own privacy policy.

---

## Common Questions & Quick Fixes

| Problem / Message | Simple Fix |
| :--- | :--- |
| `PermissionError: [Errno 13] Permission denied` on macOS | Your config points to `.../Contents/MacOS/ATBOffice` instead of the real launcher. Change `command` to `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher` (or click **Copy** in **Client Setup**). |
| Windows: JSON parse error or `atboffice.exe` not found | Check that backslashes in JSON are doubled (`\\`) and that you haven't moved the portable folder — clicking **Copy** in the MCP Console again is the easiest fix. |
| Linux: AppImage stopped connecting after update, or permission / FUSE error | Re-click **Copy** in the MCP Console if the versioned filename changed; ensure `chmod +x` is set; if FUSE 2 is missing, prefer `.deb` / `.rpm` or `.tar.gz`. |
| AI says it can't see my open window | Make sure you clicked **Start MCP Server** in ATBOffice *before* connecting, then fully restart or reconnect your AI app. |
| Streamable HTTP stopped working after restarting ATBOffice | The security token refreshes on every start. Click **Copy** again on the **Client Setup** tab and update your AI app — or switch to **Method 1** so you don't have to re-copy. |
| `The ATBOffice desktop MCP server is no longer reachable` | ATBOffice was closed (or MCP was stopped) mid-chat. For safety, the AI stops instead of editing behind your back. Start MCP again and reconnect your AI app. |
| `MCP did not start` / Port `7345` already in use | Another app is using port `7345`. Pick another number in the **Port** box (e.g., `7346`) and click **Start MCP Server** again. |
| `permission_denied` | **Restrict to currently open documents only** is turned on. Open the file in ATBOffice first, or untick that checkbox. |
| `file_exists` | The AI tried to overwrite an existing file. Ask it to use a new filename or explicitly confirm overwriting. |
| `password_required` | The file is locked with a password. Open and unlock it in ATBOffice first (or give the AI the password to pass to `open_document`). |
| `stale_revision` | You typed in the document at the same time as the AI. Simply ask the AI to re-read the document and try again. |
| `no_gui` on `show_document` | The AI is running in background-only mode with no window. Launch the ATBOffice desktop app and turn on MCP first. |
| `The MCP component is not installed` / `McpUnavailableError` | Only happens when running from Python source without the extra installed. Run `python -m pip install -e ".[mcp]"`. |
| Still stuck? | Run with `--mcp --log-level DEBUG` in a terminal to see detailed errors: `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp --log-level DEBUG` on macOS, `atboffice.exe --mcp --log-level DEBUG` on Windows, or `atboffice --mcp --log-level DEBUG` on Linux / source. |

---

## Advanced Reference *(For Power Users & Developers)*

Everything above is all you need for everyday use. This section lists technical details if you build scripts, automation pipelines, or custom MCP clients.

### Pure Headless Mode & CLI Alias

To guarantee an AI client never bridges to an open desktop window (for automated batch scripts), pass `--headless`:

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

On Linux package installs or Python source checkouts (where commands are on `PATH`), you can also run the `atboffice-mcp` CLI alias directly and pre-open files on startup:

```bash
atboffice-mcp report.docx financials.xlsx
```

### Tools, Resources & Command Discovery

Instead of loading 271 separate tool schemas into an AI model's context, ATBOffice exposes **15 generic tools** and **2 read-only resources**. An assistant discovers editor commands on demand:

```text
open_document / list_sessions  →  list_commands  →  describe_command  →  execute_command
```

Currently **271 Control-layer commands** are registered across the three editors (**Quire:** 94 · **Ledger:** 93 · **Lectern:** 84).

| Tool | Purpose |
| :--- | :--- |
| `list_sessions` | List all open documents (headless or windowed) with `session_id`, `kind`, `path`, `revision`, `dirty`, `has_window`, and undo/redo state. |
| `open_document` | Open a document from disk (with optional `password` and `read_only`). Returns the live session if already open in a window. |
| `create_document` | Create a blank `writer`, `spreadsheet`, or `presentation` document (optionally binding a save path or opening a window with `show=true`). |
| `show_document` | Attach a GUI window to an open headless session for live viewing and co-editing. |
| `read_document_overview` | Fetch a structural summary (headings/tables, sheets/used ranges, or slide titles/shapes) plus the current editor selection. |
| `save_document` | Save a document to its current path or a new path (preserving encryption and unmodeled OOXML parts). |
| `export_document` | Convert or export an open session to PDF, PNG pages/slides, or any supported format (`.docx`, `.rtf`, `.html`, `.md`, `.txt`, `.xlsx`, `.csv`, `.tsv`, `.xml`, `.pptx`) without modifying the open document. |
| `close_document` | Close a headless session (requires `discard=true` if unsaved; refuses to close windowed documents). |
| `list_commands` | List available command names, optionally filtered by `session_id` or `kind` (`writer`, `spreadsheet`, `presentation`). |
| `describe_command` | Return a command's description and parameter JSON Schema. |
| `execute_command` | Run any registered editor command (`origin="agent"`), with optional `expected_revision` optimistic concurrency check. |
| `undo` | Undo `steps` actions in the document's shared history. |
| `redo` | Redo `steps` actions in the document's shared history. |
| `history` | Inspect undo/redo stacks with each step's `origin` (`"ui"`, `"agent"`, or `"script"`). |
| `get_runtime_status` | Report runtime mode (`live_gui` or `headless`), version, redacted listener state, and active policy settings. |

| Read-Only Resource URI | Purpose |
| :--- | :--- |
| `atboffice://sessions` | Read-only JSON listing of open sessions. |
| `atboffice://session/{session_id}/overview` | Read-only JSON structural overview for one session. |

### Under the Hood Security Details

- **Runtime discovery file:** `~/.atboffice/mcp-runtime.json` (`%USERPROFILE%\.atboffice\mcp-runtime.json` on Windows; `0600` owner-only permissions, deleted automatically when the desktop MCP server stops).
- **Token verification:** Fresh 32-byte cryptographically random bearer token compared with constant-time `secrets.compare_digest`; unauthenticated requests receive `401 Unauthorized`.
- **Log redaction:** Keys matching `password`, `passcode`, `token`, `secret`, or `authorization` are scrubbed to `"***"`, and large base64 payloads are summarized by byte size.
