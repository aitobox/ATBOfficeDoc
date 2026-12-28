# Using ATBOffice with AI Assistants (MCP)

ATBOffice includes a built-in **[Model Context Protocol](https://modelcontextprotocol.io) (MCP) Server** that lets external AI assistants — such as **Claude Desktop**, **Cursor**, **Antigravity**, and **Claude Code** — create, read, edit, format, export, and save your local Office documents (`.docx`, `.xlsx`, `.pptx`, and more) directly on your machine.

Every AI edit flows through the **same Control layer and undo stack** as menu items and toolbar buttons:

- **100% local & private** — your files stay on your computer, and the local server is off until you turn it on.
- **Lossless compatibility** — saves run through ATBOffice's in-place OOXML writers so untouched parts of your files survive intact.
- **Instant `Ctrl+Z` undo** — every AI edit is tagged (`origin: "agent"`) and lands directly in the document's undo history.

> [!NOTE]
> All prebuilt desktop downloads for **macOS (DMG)**, **Windows**, and **Linux** already bundle the MCP server out of the box. If you run ATBOffice from source, install the optional extra first: `python -m pip install -e ".[mcp]"`. Mac App Store builds run inside the Apple App Sandbox and do not include local MCP services.

---

## Two Operating Modes

ATBOffice supports two complementary ways to work with AI assistants:

| Mode | Best For | Command | How It Works |
| :--- | :--- | :--- | :--- |
| **1. Live UI Co-Editing** | Interactive "AI copilot" editing while you review a document on screen | `atboffice --mcp` | Connects to your running ATBOffice desktop window. Edits repaint the canvas in real time in **Quire**, **Ledger**, or **Lectern**, and you can press `Ctrl+Z` (`Cmd+Z` on macOS) at any time to undo them. |
| **2. Headless Batch CLI** | Automated pipelines, bulk file processing, data extraction, format conversion | `atboffice --mcp --headless` *(or `atboffice-mcp`)* | Runs offscreen with no GUI windows, reading, editing, exporting, and saving files directly on disk. |

### Unified Smart Routing

You only need to configure your AI client **once** with `atboffice --mcp`:

- **Desktop GUI running with MCP enabled:** `atboffice --mcp` detects the active desktop session via a private (`0600`) runtime discovery file (`~/.atboffice/mcp-runtime.json`) and transparently bridges stdio requests to your open windows (**Live UI mode**).
- **No desktop MCP server running (or `--headless` passed):** `atboffice --mcp` automatically runs locally in **Headless Batch mode** without opening any windows.
- **Safety on disconnect:** If ATBOffice closes or stops MCP in the middle of a session, the stdio bridge returns an explicit error and asks the client to reconnect — it never silently falls back to headless mode and risks dual-write conflicts.

---

## Quick Start (GUI-First)

Because ATBOffice is a desktop application first, you do not need to remember CLI flags or manually copy tokens to use Live UI mode.

1. Open **Tools → AI Assistant (MCP) Console…** — or click the **MCP** status indicator in the bottom-right status bar of **Start Center**, **Quire**, **Ledger**, or **Lectern**. *(The same settings also stay in sync under **Tools → Options → AI Assistant (MCP)**.)*
2. Click **Start MCP Server** to start listening locally (default port `7345`). Optionally enable **Start automatically with ATBOffice** and **Restrict to currently open documents only**.
3. Open the **Client Setup** tab, pick your AI client and mode, click **Copy**, and paste the configuration where the tab instructs. Click **Test Connection** to verify the local server responds.
4. Restart your AI client and ask it to list the documents open in ATBOffice.

### Status Bar Indicators

Watch live MCP activity directly in the bottom-right status bar of any window:

- `MCP is off` — server is stopped (click to open the MCP Console).
- Running indicator with port (e.g., `7345`) — listening locally, waiting for a client.
- `AI assistant connected` — one or more AI clients are connected.
- `AI assistant is editing` / `The AI assistant is running: <command>` — an AI tool or command is executing, followed by completion latency or an error badge.

### Inside the MCP Console

The non-modal **MCP Console** has three tabs:

1. **Communication Log** — live and historical call stream (click **Load History** to load rotating JSONL logs, including past headless CLI runs), filterable by status, transport, or keyword, with redacted parameter/result inspection, log export, and a one-click **Undo This Step** button for the latest AI edit.
2. **Client Setup** — auto-detects your installed ATBOffice binary path, generates ready-to-paste snippets for **Claude Desktop**, **Cursor**, **Antigravity**, **Claude Code**, and **Streamable HTTP** (in either Smart Live or Pure Headless mode), and runs a local **Test Connection** check.
3. **Open Sessions** — lists every open document session (windowed or headless), letting you focus an open window or open a headless session in a window (`show_document`).

> [!NOTE]
> **Mac App Store note:** Mac App Store builds run under Apple App Sandbox restrictions and disable local MCP services. To use MCP Live UI or CLI workflows on macOS, download the notarized direct DMG release from [Download & Install](download.md).

---

## Connecting External AI Clients

### Option A: Stdio Configuration *(Recommended — Works Across Clients)*

Add ATBOffice to your AI client's MCP server configuration file — for example, **Claude Desktop** (`claude_desktop_config.json`), **Cursor** (`~/.cursor/mcp.json`), or **Antigravity** (`~/.gemini/antigravity/mcp_config.json`):

#### Smart Live + Automatic Headless Fallback (Default)

```json
{
  "mcpServers": {
    "atboffice": {
      "command": "/Applications/ATBOffice.app/Contents/MacOS/ATBOffice",
      "args": ["--mcp"]
    }
  }
}
```

#### Pure Headless Batch Mode (Never Bridges to GUI)

```json
{
  "mcpServers": {
    "atboffice-headless": {
      "command": "/Applications/ATBOffice.app/Contents/MacOS/ATBOffice",
      "args": ["--mcp", "--headless"]
    }
  }
}
```

#### Claude Code (One-Line Setup)

```bash
claude mcp add --scope user atboffice -- /Applications/ATBOffice.app/Contents/MacOS/ATBOffice --mcp
```

*(On Windows, use the path to `atboffice.exe`; on Linux or source installs, use `atboffice`. The `atboffice-mcp` CLI alias is also available for headless runs and lets you pre-open documents on startup, e.g. `atboffice-mcp report.docx financials.xlsx`. The **Client Setup** tab in the MCP Console fills in the exact executable path for your machine automatically.)*

### Option B: Direct Loopback Streamable HTTP

Clients that speak Streamable HTTP can also connect directly to the running ATBOffice desktop app:

- **Endpoint:** `http://127.0.0.1:7345/mcp` (or the port you configured)
- **Header:** `Authorization: Bearer <per-run-token>`

```json
{
  "mcpServers": {
    "atboffice-live": {
      "url": "http://127.0.0.1:7345/mcp",
      "headers": {
        "Authorization": "Bearer <paste-token-from-ATBOffice>"
      }
    }
  }
}
```

Because the bearer token rotates every time the MCP server starts, **Option A (stdio)** is recommended whenever a client supports both options.

---

## Tools, Resources & Command Discovery

Instead of flooding an AI model's context window with 271 separate tool schemas, ATBOffice exposes **15 generic tools** and **2 read-only resources**. An AI assistant discovers editor capabilities on demand:

```text
open_document / list_sessions  →  list_commands  →  describe_command  →  execute_command
```

Currently **271 Control-layer commands** are registered across the three editors (**Quire:** 94 · **Ledger:** 93 · **Lectern:** 84), covering text formatting, tables, styles, citations, formulas, charts, AutoFilter, slides, shapes, animations, and more.

### MCP Tools (15)

| Tool | Purpose |
| :--- | :--- |
| `list_sessions` | List all open documents (headless or windowed) with `session_id`, `kind`, `path`, `revision`, `dirty`, `has_window`, and undo/redo state. |
| `open_document` | Open a document from disk (with optional `password` and `read_only`). If the file is already open in a window, returns that live session. |
| `create_document` | Create a blank `writer`, `spreadsheet`, or `presentation` document (optionally binding a save path or opening a window with `show=true`). |
| `show_document` | Attach a GUI window to an open headless session so you can watch and co-edit live. |
| `read_document_overview` | Fetch a one-shot structural summary (headings/tables, sheets/used ranges, or slide titles/shapes) plus the current editor selection. |
| `save_document` | Save a document to its current path or a new path (preserving encryption and unmodeled OOXML parts). |
| `export_document` | Convert or export an open session to PDF, PNG pages/slides, or any supported format (`.docx`, `.rtf`, `.html`, `.md`, `.txt`, `.xlsx`, `.csv`, `.tsv`, `.xml`, `.pptx`) without modifying the open document. |
| `close_document` | Close a headless session. Refuses to close unsaved documents unless `discard=true`, and refuses to close windowed documents. |
| `list_commands` | List available command names, optionally filtered by `session_id` or document `kind` (`writer`, `spreadsheet`, `presentation`). |
| `describe_command` | Return a command's description and parameter JSON Schema. |
| `execute_command` | Run any registered editor command (`origin="agent"`). Accepts `expected_revision` to prevent overwriting concurrent user edits. |
| `undo` | Undo `steps` actions in the document's shared history. |
| `redo` | Redo `steps` actions in the document's shared history. |
| `history` | Inspect undo/redo stacks with each step's `origin` (`"ui"`, `"agent"`, or `"script"`). |
| `get_runtime_status` | Report whether the server is running in `live_gui` or `headless` mode, version, redacted listener state, and active policy settings. |

### Read-Only Resources (2)

| URI | Purpose |
| :--- | :--- |
| `atboffice://sessions` | Read-only JSON listing of open sessions. |
| `atboffice://session/{session_id}/overview` | Read-only JSON structural overview for one session. |

> [!TIP]
> Always use **absolute file paths** when asking an assistant to open, save, or export files, because your AI client and ATBOffice may run in different working directories.

---

## Example Workflows

### 1. Live UI Copilot ("Highlight Paragraph 3 in Red & Insert a Summary Table")

1. Open `Q4-Financial-Report.docx` in **Quire** and start the MCP server from the **MCP Console**.
2. In your AI assistant, ask: *"In my open financial report, highlight the 3rd paragraph in red and add a summary table at the end."*
3. Behind the scenes, the assistant calls:
   - `list_sessions()` → locates `Q4-Financial-Report.docx` (`has_window: true`, `revision: 0`).
   - `execute_command(..., "quire.read.text")` → reads paragraph ranges.
   - `execute_command(..., "quire.format.run", {"range": ..., "color": "#CC0000"}, expected_revision=0)` → colors paragraph 3 red.
   - `execute_command(..., "quire.table.insert", ...)` and `execute_command(..., "quire.table.set_cells", ...)` → builds the summary table.
4. Quire repaints immediately as each command runs. If you dislike a change, press **`Ctrl+Z`** (or **`Cmd+Z`** on macOS) — or click **Undo This Step** in the MCP Console — to revert it cleanly.

### 2. Headless Batch Processing & Conversion

1. With your AI client configured for `atboffice --mcp` (with desktop MCP stopped) or `atboffice --mcp --headless`, ask: *"Convert every `.docx` in `/Users/me/reports` to PDF, and summarize all `.xlsx` totals into a new workbook."*
2. ATBOffice processes every document offscreen without popping up windows, recalculates formulas automatically after edits, and writes lossless `.xlsx` / `.docx` / `.pptx` files (or exports PDF, PNG, CSV, and Markdown via `export_document`).

---

## Security & Privacy Controls

ATBOffice is designed to keep you in full control of local AI access:

- **Opt-in only:** The in-app server is disabled by default and never listens until you explicitly start it.
- **Loopback only:** The server binds exclusively to `127.0.0.1` — other machines on your network cannot reach it.
- **Per-run Bearer Token:** A fresh 32-byte cryptographically random token is generated on every start and verified with constant-time comparison (`secrets.compare_digest`); unauthenticated requests receive `401 Unauthorized`.
- **Private local state (`0600`):** Runtime discovery files (`~/.atboffice/mcp-runtime.json`, deleted when the server stops) and rotating history logs (`~/.atboffice/logs/mcp-history.jsonl`, capped at ~15 MB) are readable only by your user account.
- **Automatic credential redaction:** Keys matching `password`, `passcode`, `token`, `secret`, or `authorization` are scrubbed to `"***"` in logs, and large base64 payloads are truncated to byte-size summaries.
- **Concurrent-edit safety:** Passing `expected_revision` causes `execute_command` to reject stale writes with `stale_revision` instead of silently clobbering edits you just typed.
- **Disk safety guards:** Unsaved documents cannot be closed without `discard=true`, saving or exporting over an existing file requires `overwrite=true`, and saving a password-protected document preserves its encryption.
- **Restrict to open documents:** Enable **Restrict to currently open documents only** in the MCP Console or Options to block live-GUI agents from opening new disk paths, creating files, saving elsewhere, or exporting to arbitrary paths (including file-taking editor commands). Headless CLI batch runs remain unaffected.

ATBOffice sends no data to the internet for MCP. Content an AI assistant reads is sent to that assistant and governed by its provider's terms.

---

## Troubleshooting

| Symptom / Error Code | Cause & Fix |
| :--- | :--- |
| `The MCP component is not installed` / `McpUnavailableError` | You are running from source without the optional `mcp` SDK. Run `python -m pip install -e ".[mcp]"`. (Prebuilt desktop packages bundle MCP automatically.) |
| `MCP did not start` / Port `7345` already in use | Another process is bound to that port. Pick a different port in the **MCP Console** or **Options** (1024–65535) and restart the server. |
| `The ATBOffice desktop MCP server is no longer reachable` | You stopped MCP or closed ATBOffice mid-session. The stdio bridge returns an explicit error instead of silently switching to headless mode. Start MCP again and reconnect your client (or use `--headless`). |
| Assistant does not see your open window | ATBOffice was not running (or MCP was off) when the client connected. Start the MCP server and reconnect the client. |
| `stale_revision` | You edited the document while the AI was preparing its command. The AI should re-read the document and retry with the latest `revision`. |
| `password_required` | The file is encrypted. Pass `password` to `open_document`, or unlock and open it in the ATBOffice desktop window first. |
| `no_gui` on `show_document` | The MCP server is running in pure headless mode with no desktop GUI. Launch the ATBOffice desktop app and enable Live UI MCP instead. |
| `permission_denied` | **Restrict to currently open documents only** is enabled. Open the target document in ATBOffice first, or turn off that restriction in the MCP Console. |
| `file_exists` | `save_document` or `export_document` refused to overwrite an existing file. Pass `overwrite=true` explicitly if overwriting is intended. |
| Still stuck? | Run `atboffice --mcp --log-level DEBUG` in a terminal to inspect diagnostic logs on standard error. |
