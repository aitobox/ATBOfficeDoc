# 与 AI 助手协作（MCP）

ATBOffice 内置 **[Model Context Protocol](https://modelcontextprotocol.io)（MCP）服务器**，可让外部 AI 助手——例如 **Claude Desktop**、**Cursor**、**Antigravity** 和 **Claude Code**——直接在你的电脑上新建、读取、编辑、排版、导出和保存本地 Office 文档（`.docx`、`.xlsx`、`.pptx` 等）。

AI 助手发起的每一次编辑，都会走与菜单栏和工具栏按钮**完全相同的控制层（Control）与撤销栈**：

- **100% 本地且私密** — 文件始终留在你的电脑上，本地服务器默认关闭，仅在你主动开启后运行。
- **无损格式兼容** — 保存操作经由 ATBOffice 的原位 OOXML 写入器，你未改动的文件结构会完整保留。
- **即时 `Ctrl+Z` 撤销** — 每次 AI 修改都会标记来源（`origin: "agent"`），直接进入文档自身的撤销历史。

> [!NOTE]
> **macOS（DMG）**、**Windows** 与 **Linux** 的所有预编译桌面安装包均已内置 MCP 服务器。从源码运行 ATBOffice 时，请先安装可选扩展项：`python -m pip install -e ".[mcp]"`。Mac App Store 版本运行于 Apple App Sandbox 沙盒内，不包含本地 MCP 服务。

---

## 两种运行模式

ATBOffice 支持两种互补的 AI 助手协作方式：

| 模式 | 适用场景 | 命令 | 工作方式 |
| :--- | :--- | :--- | :--- |
| **1. 实时界面协同编辑** | 你在屏幕上审阅文档，让 AI 充当实时副驾驶一起改 | `atboffice --mcp` | 连接到正在运行的 ATBOffice 桌面窗口。修改会实时重绘 **Quire**、**Ledger** 或 **Lectern** 画布，随时可按 `Ctrl+Z`（macOS 为 `Cmd+Z`）撤销。 |
| **2. 无界面批处理 CLI** | 自动化流水线、批量处理、数据提取、格式转换 | `atboffice --mcp --headless`*（或 `atboffice-mcp`）* | 不弹出任何 GUI 窗口，直接在后台读写、导出并保存磁盘文件。 |

### 统一智能路由

你只需用 `atboffice --mcp` 配置 AI 客户端**一次**：

- **桌面端正在运行且已启动 MCP：** `atboffice --mcp` 会通过仅当前帐户可读的（`0600`）运行时发现文件（`~/.atboffice/mcp-runtime.json`）识别活动会话，并将 stdio 请求透明桥接到你打开的窗口（**实时界面模式**）。
- **未运行桌面 MCP 服务器（或传入 `--headless`）：** `atboffice --mcp` 会自动在本地以**无界面批处理模式**运行，不打开任何窗口。
- **断连保护：** 若对话进行到一半时 ATBOffice 关闭或停止了 MCP，stdio 桥接器会明确返回错误并提示重新连接，绝不会在你不知情的情况下静默回退到无界面模式，避免双写冲突。

---

## 快速上手（图形界面优先）

ATBOffice 首先是一款桌面应用，使用实时界面模式无需记忆命令行参数，也无需手动复制令牌。

1. 打开 **工具 → AI 助手（MCP）控制台…**，或单击**启动中心**、**Quire**、**Ledger** 或 **Lectern** 右下角状态栏中的 **MCP** 指示器。*（**工具 → 选项 → AI 助手（MCP）** 中的设置会与之保持实时同步。）*
2. 点击**启动 MCP 服务器**在本地开始监听（默认端口 `7345`）。你还可以按需勾选**启动 ATBOffice 时自动开启**与**仅限当前打开的文档**。
3. 切换到**客户端设置**选项卡，选择客户端和模式，点击**复制**，按提示粘贴到相应配置文件中；点击**测试连接**即可验证本地服务是否响应正常。
4. 重启你的 AI 客户端，让它列出 ATBOffice 中当前打开的文档。

### 状态栏指示器

在任意窗口右下角状态栏即可实时查看 MCP 状态：

- `MCP 未启动` — 服务器当前关闭（单击即可打开 MCP 控制台）。
- 运行状态与端口（如 `7345`）— 正在本机监听，等待客户端连接。
- `AI 助手已连接` — 已有一个或多个 AI 客户端建立连接。
- `AI 助手正在编辑` / `AI 助手正在执行：<command>` — 正在执行某项工具或编辑命令，完成后会显示耗时或错误提示。

### MCP 控制台功能概览

非模态的 **MCP 控制台** 包含三个选项卡：

1. **通信记录** — 实时显示并可回看历史调用记录（点击**载入历史记录**读取轮转 JSONL 日志，包括过往的无界面 CLI 会话），支持按状态、传输方式或关键词筛选，支持脱敏参数/结果查看、导出列表，并可点击**撤消此步骤**一键撤销助手最近一次修改。
2. **客户端设置** — 自动检测你电脑上的 ATBOffice 可执行文件路径，为 **Claude Desktop**、**Cursor**、**Antigravity**、**Claude Code** 和 **Streamable HTTP** 生成开箱即用的配置片段（支持智能实时模式与纯无界面模式），并提供本地**测试连接**自检。
3. **打开的会话** — 列出所有已打开的文档会话（窗口模式或无界面模式），可一键切换到对应窗口，或将无界面会话在窗口中打开显示（`show_document`）。

> [!NOTE]
> **Mac App Store 说明：** Mac App Store 版本受 Apple App Sandbox 沙盒限制，已禁用本地 MCP 服务。如需在 macOS 上使用 MCP 实时界面或 CLI 工作流，请前往[下载与安装](download.md)获取经过公证的独立 DMG 版本。

---

## 连接外部 AI 客户端

### 方式 A：Stdio 配置 *（推荐，通用各类客户端）*

将 ATBOffice 添加到 AI 客户端的 MCP 配置文件中——例如 **Claude Desktop**（`claude_desktop_config.json`）、**Cursor**（`~/.cursor/mcp.json`）或 **Antigravity**（`~/.gemini/antigravity/mcp_config.json`）：

#### 智能实时 + 无界面自动回退（默认）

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

#### 纯无界面批处理模式（不连接 GUI）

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

#### Claude Code（一行命令配置）

```bash
claude mcp add --scope user atboffice -- /Applications/ATBOffice.app/Contents/MacOS/ATBOffice --mcp
```

*（在 Windows 上请填写 `atboffice.exe` 的路径；在 Linux 或源码安装环境下请使用 `atboffice`。此外也提供 `atboffice-mcp` 命令行别名用于无界面运行，支持启动时预打开文档，例如 `atboffice-mcp report.docx financials.xlsx`。MCP 控制台的**客户端设置**选项卡会自动为你填入本机的准确可执行文件路径。）*

### 方式 B：直连本机 Streamable HTTP

支持 Streamable HTTP 的客户端也可以直接连接到正在运行的 ATBOffice 桌面应用：

- **端点地址：** `http://127.0.0.1:7345/mcp`（或你自定义的端口）
- **请求头：** `Authorization: Bearer <per-run-token>`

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

由于 Bearer 令牌在服务器每次启动时都会重新生成，当客户端同时支持两种方式时，建议优先选用**方式 A（stdio）**。

---

## 工具、资源与命令发现机制

ATBOffice 没有向 AI 上下文塞入 271 个独立的工具 Schema，而是只暴露 **15 个通用工具**和 **2 个只读资源**，让助手按需发现编辑器的全部能力：

```text
open_document / list_sessions  →  list_commands  →  describe_command  →  execute_command
```

三大编辑器目前共注册了 **271 条控制层命令**（**Quire：** 94 · **Ledger：** 93 · **Lectern：** 84），涵盖文字排版、表格、样式、引用、公式、图表、自动筛选、幻灯片、形状与动画等。

### MCP 工具列表（15 个）

| 工具 | 作用 |
| :--- | :--- |
| `list_sessions` | 列出所有已打开的文档（无界面或窗口模式），包含 `session_id`、`kind`、`path`、`revision`、`dirty`、`has_window` 与撤销/重做状态。 |
| `open_document` | 从磁盘打开文档（可选 `password` 与 `read_only`）。若该文件已在窗口中打开，则直接返回对应的实时会话。 |
| `create_document` | 新建空白 `writer`、`spreadsheet` 或 `presentation` 文档（可选绑定保存路径，或通过 `show=true` 在窗口中显示）。 |
| `show_document` | 为已打开的无界面会话附加 GUI 窗口，方便你实时查看并协同编辑。 |
| `read_document_overview` | 一次性获取文档结构概览（标题/表格、工作表/已用区域或幻灯片标题/形状）以及当前编辑器选区。 |
| `save_document` | 将文档保存到当前路径或新路径（保留加密与未建模的 OOXML 内部结构）。 |
| `export_document` | 将当前会话转换或导出为 PDF、PNG（每页或每张幻灯片一张图片）或编辑器支持的任意格式（`.docx`、`.rtf`、`.html`、`.md`、`.txt`、`.xlsx`、`.csv`、`.tsv`、`.xml`、`.pptx`），不改动已打开的文档。 |
| `close_document` | 关闭无界面会话。存在未保存更改时必须显式传入 `discard=true`，且不允许直接关闭窗口文档。 |
| `list_commands` | 列出可用命令名称，可按 `session_id` 或文档类型 `kind`（`writer`、`spreadsheet`、`presentation`）筛选。 |
| `describe_command` | 返回指定命令的功能说明与参数 JSON Schema。 |
| `execute_command` | 执行任意已注册的编辑器命令（`origin="agent"`）。支持传入 `expected_revision`，防止覆盖你刚键入的内容。 |
| `undo` | 在文档共享历史中撤销指定 `steps` 步操作。 |
| `redo` | 在文档共享历史中重做指定 `steps` 步操作。 |
| `history` | 查看撤销/重做栈以及每一步的来源 `origin`（`"ui"`、`"agent"` 或 `"script"`）。 |
| `get_runtime_status` | 返回当前运行模式（`live_gui` 或 `headless`）、版本号、脱敏监听状态与生效中的安全策略。 |

### 只读资源（2 个）

| URI | 作用 |
| :--- | :--- |
| `atboffice://sessions` | 已打开会话列表的只读 JSON 数据。 |
| `atboffice://session/{session_id}/overview` | 单个会话结构概览的只读 JSON 数据。 |

> [!TIP]
> 让 AI 助手打开、保存或导出文件时，请始终使用**绝对路径**，因为 AI 客户端与 ATBOffice 可能运行在不同的工作目录中。

---

## 示例工作流

### 1. 实时界面副驾驶（“把第三段标红并插入汇总表”）

1. 在 **Quire** 中打开 `Q4-Financial-Report.docx`，并在 **MCP 控制台**中启动 MCP 服务器。
2. 对你的 AI 助手说：*“把我打开的财务报告里第 3 段标成红色，并在文档末尾加一张汇总表。”*
3. 助手在后台依次调用：
   - `list_sessions()` → 找到 `Q4-Financial-Report.docx`（`has_window: true`，`revision: 0`）。
   - `execute_command(..., "quire.read.text")` → 读取各段落范围。
   - `execute_command(..., "quire.format.run", {"range": ..., "color": "#CC0000"}, expected_revision=0)` → 将第 3 段文字设为红色。
   - `execute_command(..., "quire.table.insert", ...)` 与 `execute_command(..., "quire.table.set_cells", ...)` → 插入并填充汇总表格。
4. 每执行一条命令，Quire 都会立即重绘画面。若不满意某次修改，随时按 **`Ctrl+Z`**（macOS 为 **`Cmd+Z`**）——或在 MCP 控制台中点击**撤消此步骤**——即可干净回退。

### 2. 无界面批处理与格式转换

1. 在桌面 MCP 关闭时通过 `atboffice --mcp`（或直接用 `atboffice --mcp --headless`）对助手说：*“把 `/Users/me/reports` 里的所有 `.docx` 转为 PDF，并把所有 `.xlsx` 的合计项汇总成一个新工作簿。”*
2. ATBOffice 会在后台无窗口处理所有文档，编辑后自动重算公式，并输出无损的 `.xlsx` / `.docx` / `.pptx` 文件（或通过 `export_document` 导出 PDF、PNG、CSV 与 Markdown）。

---

## 安全与隐私控制

ATBOffice 让你始终掌握本地 AI 访问的完全控制权：

- **默认关闭，按需开启：** 应用内服务器默认不启动，在你显式开启之前不会监听任何端口。
- **仅限本机回环：** 服务器仅绑定 `127.0.0.1`，局域网内的其他设备无法访问。
- **每次启动随机令牌：** 每次启动都会生成全新的 32 字节加密随机 Bearer 令牌，并通过常量时间比对（`secrets.compare_digest`）校验；未认证请求返回 `401 Unauthorized`。
- **仅当前帐户可读（`0600`）：** 运行时发现文件（`~/.atboffice/mcp-runtime.json`，停止服务时自动删除）与轮转历史日志（`~/.atboffice/logs/mcp-history.jsonl`，上限约 15 MB）仅你的系统帐户可读取。
- **凭据自动脱敏：** 日志中匹配 `password`、`passcode`、`token`、`secret` 或 `authorization` 的字段会自动替换为 `"***"`，过大的 base64 内容会被截断为字节大小摘要。
- **并发编辑保护：** 传入 `expected_revision` 后，若你在助手准备命令期间修改了文档，`execute_command` 会以 `stale_revision` 拒绝过期写入，避免静默覆盖。
- **磁盘安全保护：** 未保存文档未传 `discard=true` 时拒绝关闭；覆盖已有文件必须显式传入 `overwrite=true`；由助手保存加密文档时会保留原有密码保护。
- **仅限当前打开的文档：** 在 MCP 控制台或选项中勾选**仅限当前打开的文档**后，实时界面模式下的助手将无法打开新路径、新建文档、另存到别处或导出到任意路径（涉及文件读写的编辑器命令同样受控）。无界面 CLI 批处理不受此开关影响。

ATBOffice 不会为 MCP 功能向互联网发送任何数据。但 AI 助手读取的文档内容会发送给该助手，并适用对应服务提供商的条款。

---

## 疑难解答

| 现象 / 错误码 | 原因与解决方法 |
| :--- | :--- |
| `未安装 MCP 组件` / `McpUnavailableError` | 从源码运行且未安装可选的 `mcp` SDK。请运行 `python -m pip install -e ".[mcp]"`。*（预编译桌面安装包已自动内置 MCP。）* |
| `MCP 启动失败` / 端口 `7345` 已被占用 | 其他进程占用了该端口。请在 **MCP 控制台**或**选项**中更换端口（1024–65535）并重新启动服务器。 |
| `The ATBOffice desktop MCP server is no longer reachable` | 会话进行中停止了 MCP 或关闭了 ATBOffice。stdio 桥接器会明确报错，不会静默切换至无界面模式。请重新启动 MCP 并在客户端重连（或改用 `--headless`）。 |
| 助手看不到你打开的窗口 | 客户端连接时 ATBOffice 尚未运行（或 MCP 未开启）。请先启动 MCP 服务器，然后在客户端中重新连接。 |
| `stale_revision` | 助手准备命令期间你编辑了文档。让助手重新读取文档，并使用最新 `revision` 重试即可。 |
| `password_required` | 文件已加密。请在调用 `open_document` 时传入 `password`，或先在 ATBOffice 桌面窗口中解锁打开。 |
| `show_document` 返回 `no_gui` | 当前 MCP 服务器运行在纯无界面模式下，没有桌面 GUI。请启动 ATBOffice 桌面应用并开启实时界面 MCP。 |
| `permission_denied` | 已开启**仅限当前打开的文档**。请先在 ATBOffice 中打开目标文档，或在 MCP 控制台中取消该限制。 |
| `file_exists` | `save_document` 或 `export_document` 拒绝覆盖已存在的文件。若确需覆盖，请明确传入 `overwrite=true`。 |
| 仍然无法解决？ | 在终端运行 `atboffice --mcp --log-level DEBUG`，诊断日志会输出到标准错误。 |
