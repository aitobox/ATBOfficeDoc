# 与 AI 助手协作（MCP）

ATBOffice 内置了一个名叫 **MCP**（*Model Context Protocol*）的本地连接桥。打开它之后，你平时在用的 AI 工具——比如 **Claude Desktop**、**Cursor**、**Antigravity** 或 **Claude Code**——就能像坐在旁边的同事一样，直接帮你阅读、修改、排版和导出电脑里的 Word（`.docx`）、Excel（`.xlsx`）和 PPT（`.pptx`）文件。

- **默认关闭，你开了才运行** — 不主动点击启动，后台不会开放任何连接。
- **边改边看，随时撤销** — AI 的每一次修改都会实时显示在 **Quire**、**Ledger** 或 **Lectern** 窗口里，不喜欢随时按 `Ctrl+Z`（macOS 按 `Cmd+Z`）就能撤回。
- **不用额外装插件** — **macOS（DMG）**、**Windows** 与 **Linux** 标准安装包已经自带，打开就能用。

> [!NOTE]
> **Mac App Store** 版本受苹果沙盒限制，不包含本地 MCP 功能。macOS 用户请前往[下载与安装](download.md)获取经过公证的直装 DMG 版本。*（如果你是从 Python 源码运行 ATBOffice，请先执行一次 `python -m pip install -e ".[mcp]"`。）*

---

## 两种常见用法

| 用法 | 适合做什么 | 你会看到什么 |
| :--- | :--- | :--- |
| **1. 实时一起改** *（最推荐新手）* | 润色报告、插入汇总表格、调整幻灯片样式 | 修改直接出现在你打开的 ATBOffice 窗口里，随时能按 `Ctrl+Z` / `Cmd+Z` 撤回。 |
| **2. 后台批量干活** | 把一整文件夹 Word 批量转成 PDF，或汇总多张表格 | 不弹出任何窗口，安静在后台处理并保存成品文件。 |

你只需要用**智能模式（Smart mode）**配置**一次**——ATBOffice 会自动判断：你开着窗口且开启了 MCP，就实时改窗口里的文件；没开着，就安静在后台帮你处理磁盘文件。

---

## 零基础三步上手

不用记命令行，也不用从头手写配置文件——ATBOffice 自带的 **MCP 控制台**会直接生成好需要复制粘贴的内容。

### 第 1 步：在 ATBOffice 里打开 MCP 开关

1. 打开 ATBOffice，点击顶部菜单 **工具 → AI 助手（MCP）控制台…**（`Tools → AI Assistant (MCP) Console…`），或者直接点任意窗口右下角状态栏里的 **MCP** 小标志。
2. 点击弹出窗口右上角的 **启动 MCP 服务器**（`Start MCP Server`）。
3. 看到左上角亮起蓝点并显示 `Listening on http://127.0.0.1:7345/mcp`，就说明已经启动好了。

*（状态行下面有两个可选小勾，按需要决定要不要勾：）*

- **启动 ATBOffice 时自动开启**（`Start automatically with ATBOffice`）— 经常用 AI 的话可以勾上，以后每次打开软件不用再手动点启动。
- **仅限当前打开的文档**（`Restrict to currently open documents only`）— 新手想更安心可以勾上。勾上后，AI **只能**动你此刻已经在窗口里打开的文件，绝对不能自己去打开、新建或覆盖电脑里的其他文件。

---

### 第 2 步：把配置复制进你的 AI 软件（二选一）

绝大多数用户直接用**方法 1** 就行；只有当你的 AI 软件明确让你填“本地网址 + 令牌”时，才用**方法 2**。

#### 方法 1：标准客户端配置 *（推荐，适合 Claude Desktop、Cursor、Antigravity、Claude Code）*

1. 在 **AI 助手（MCP）控制台**中，点到中间的 **客户端设置**（`Client Setup`）选项卡。
2. 在 **Client** 下拉框里选中你的 AI 软件（下面截图以 **Claude Desktop** 为例）。
3. 下面的两个单选保持默认第一个：**智能模式**（`Smart mode: edit the documents open on screen, or work on files directly when ATBOffice is not running`）。
4. 点左下角的 **测试连接**（`Test Connection`），确认旁边出现 **`Connected. Tools available: 15`**。
5. 点最左边的 **复制**（`Copy`）按钮。
6. 看文本框正上方那行小字——它写明了该粘贴到哪个文件里（三大系统具体路径见下方对应页签）。用记事本或任意文本编辑器打开那个文件，粘贴保存即可。

![ATBOffice AI 助手（MCP）控制台：Claude Desktop 的 Stdio 客户端配置界面](/guide/assets/images/mcp-console-client-claude.png)
*照着界面从上到下走就行：① 确认左上角蓝点显示 `Listening on...`；② 选好 **Claude Desktop** 和 **Smart mode**；③ 点 **Test Connection** 看到 **`Connected. Tools available: 15`**；④ 点 **Copy** 复制整段配置。（Windows 与 Linux 的控制台界面布局与操作完全一致，点击 **Copy** 会自动填入本机真实路径。）*

按你的操作系统切换下方页签核对路径与配置（切一次，整页的平台页签都会同步切换）：

=== "macOS"

    **常见 AI 客户端配置文件位置**

    - **Claude Desktop**：`~/Library/Application Support/Claude/claude_desktop_config.json`
    - **Cursor**：`~/.cursor/mcp.json`
    - **Antigravity**：`~/.gemini/antigravity/mcp_config.json`

    **标准 JSON 配置参考**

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

    **Claude Code 一行命令**

    ```bash
    claude mcp add --scope user atboffice -- /Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp
    ```

    !!! important "macOS 特别提醒"

        点控制台里的 **Copy** 会自动填入正确路径。如果手动填写，请务必使用 `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher`（`Info.plist` 中真正的 `CFBundleExecutable`）。**不要**填 `.../Contents/MacOS/ATBOffice`——在大小写不敏感的 APFS 上，它会指向 `../Resources/atboffice` 数据目录符号链接，直接启动会报 `PermissionError: [Errno 13] Permission denied`。另外，**Mac App Store** 版本受沙盒限制不含本地 MCP，请改用[下载与安装](download.md)中的公证 DMG 版本。

=== "Windows"

    **常见 AI 客户端配置文件位置**

    - **Claude Desktop**：`%APPDATA%\Claude\claude_desktop_config.json`（通常在 `C:\Users\<你的用户名>\AppData\Roaming\Claude\claude_desktop_config.json`，可在文件资源管理器地址栏直接输入 `%APPDATA%\Claude` 打开）
    - **Cursor**：`%USERPROFILE%\.cursor\mcp.json`
    - **Antigravity**：`%USERPROFILE%\.gemini\antigravity\mcp_config.json`

    **标准 JSON 配置参考**（把路径换成你解压便携包后的实际位置，例如 `%LOCALAPPDATA%\ATBOffice` 或 `D:\Apps\ATBOffice`）

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "C:\\Users\\<你的用户名>\\AppData\\Local\\ATBOffice\\atboffice.exe",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Claude Code 一行命令**（PowerShell / 命令提示符）

    ```powershell
    claude mcp add --scope user atboffice -- "C:\Users\<你的用户名>\AppData\Local\ATBOffice\atboffice.exe" --mcp
    ```

    !!! note "Windows 特别提醒"

        - JSON 文件里的反斜杠必须双写为 `\\`（直接点控制台里的 **Copy** 会自动转义，无需手写）。
        - 若使用的是免安装 `.zip` 便携版，日后挪动解压文件夹位置后请回到 MCP 控制台重新点一次 **Copy** 更新路径；`.exe` 安装版使用固定安装目录，无需担心路径变动。
        - 首次运行如遇 Windows SmartScreen 提示“Windows 已保护你的电脑”，请按[下载与安装](download.md)核对 SHA-256 哈希后点击**更多信息 → 仍要运行**。

=== "Linux"

    **常见 AI 客户端配置文件位置**

    - **Claude Desktop**：`~/.config/Claude/claude_desktop_config.json`
    - **Cursor**：`~/.cursor/mcp.json`
    - **Antigravity**：`~/.gemini/antigravity/mcp_config.json`

    **不同安装方式对应的可执行文件路径**

    - 通过 `apt` / `dnf` / `zypper` / AUR（`.deb`、`.rpm`、`atboffice-bin`）安装：`/usr/bin/atboffice`
    - 便携 **AppImage**：`/path/to/ATBOffice-<version>-linux-x86_64.AppImage`（控制台会自动写入 `.AppImage` 文件本体路径，而非临时挂载目录）
    - 便携 **`.tar.gz`**：`/path/to/ATBOffice-<version>-linux-x86_64/bin/atboffice`

    **标准 JSON 配置参考**（以包管理器安装为例；AppImage / `.tar.gz` 请换成上方对应路径）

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

    **Claude Code 一行命令**（AppImage 或 `.tar.gz` 请替换为对应绝对路径）

    ```bash
    claude mcp add --scope user atboffice -- /usr/bin/atboffice --mcp
    ```

    !!! note "Linux 特别提醒"

        使用 **AppImage** 时，请确认已赋予可执行权限（`chmod +x`）；若后续升级更换了带版本号的 `.AppImage` 文件名，或移动了文件位置，请回到 MCP 控制台重新点一次 **Copy** 更新路径。如果系统缺少 FUSE 2（`libfuse2` / `libfuse2t64`），推荐改用官方软件源安装（`.deb` / `.rpm`）或便携 `.tar.gz`。

> [!TIP]
> **配置文件里本来就有其他内容？** 别删掉原有的配置，只要把 `"atboffice": { ... }` 这一小块放进已有的 `"mcpServers": { ... }` 大括号里面，注意和上一项之间加一个英文逗号 `,`。

---

#### 方法 2：本地网址连接（`Streamable HTTP`）

**只有**当你的 AI 软件不支持运行本地程序、而是要求填写本地网址和访问令牌（Token）时，才选这种方式。

1. 保持第 1 步中的 MCP 服务器处于启动状态。
2. 在 **客户端设置**（`Client Setup`）选项卡里，把 **Client** 下拉框切换成 **Streamable HTTP**。
3. 点左下角 **复制**（`Copy`），粘贴到你的 AI 软件 HTTP 配置里。
4. 点 **测试连接**（`Test Connection`），确认显示 **`Connected. Tools available: 15`**。

![ATBOffice AI 助手（MCP）控制台：Streamable HTTP 客户端配置界面](/guide/assets/images/mcp-console-client-http.png)
*切到 **Streamable HTTP** 后，控制台会自动生成本机地址（`http://127.0.0.1:7345/mcp`）和本次启动的临时安全令牌。留意文本框上方的提示：**每次重启 MCP 服务器都会换新令牌，届时需要重新复制粘贴**。*

生成的配置长这样（供核对参考）：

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

出于安全考虑，每次重启服务器都会更换令牌，所以日常使用还是**方法 1 最省心**（配一次就行，不用每次重贴）。

---

### 第 3 步：重启 AI 软件，发第一句话试试

1. **完全退出并重新打开**你的 AI 软件（让它加载刚保存的配置）。
2. 在 ATBOffice 里随便打开一份 `.docx`、`.xlsx` 或 `.pptx` 文件。
3. 打开你的 AI 软件，直接用大白话吩咐它干活，比如试试下面三句：

- **测测连上没有：** *“帮我看看我当前在 ATBOffice 里打开了哪些文档？”*
- **实时改文档（Quire）：** *“把我打开的报告里第 3 段文字标红，并在末尾加一张汇总表。”*
- **后台批量转 PDF：** *“把 `/Users/me/Desktop/reports` 文件夹里的所有 `.docx` 都转成 PDF。”*

> [!TIP]
> 让 AI 去打开、转换或保存**还没在窗口里打开**的文件时，记得把**完整文件夹路径**写清楚（macOS 如 `/Users/me/Desktop/reports`，Windows 如 `C:\Users\me\Desktop\reports`，Linux 如 `/home/me/Desktop/reports`），因为 AI 软件和 ATBOffice 默认看的地方可能不一样。

---

## 实战案例：几分钟把“中秋 PPT”变成“国庆 PPT”

光看步骤可能还有点抽象，直接看一个真实操作例子：假设你手里已经有一份排版很好看的 20 页《传统节日中秋节民俗介绍PPT模板.pptx》，想借用它的版式和动画，**另做一份全新的国庆节 PPT**，而且**不能把原来的中秋模板改坏**。

以前自己动手，光是重写 20 页文案、重新找配图、抠透明背景、一页页对齐文字，往往就得忙上好几个小时。接上 ATBOffice 的 MCP 之后，你只需要跟 AI 像聊天一样说两句话：

1. **先打开原模板，确认 AI 能“看见”它**

   在 ATBOffice 里打开《传统节日中秋节民俗介绍PPT模板.pptx》，确保 MCP 服务器已经启动，然后在 AI 软件里问一句：

   > *“连接上 ATBOffice 的 MCP 服务，帮我看看我当前在 ATBOffice 里打开了哪些文档？”*

   AI 会马上报出你当前打开的文件名和位置，说明已经连稳了。

2. **告诉 AI 你想改成什么，选好几个小选项**

   接着直接说出需求：

   > *“我想用这个作为模板，新建一个 PPTX，把庆祝中秋改为庆祝国庆节。”*

   AI 不会闷头乱改，而是先通读全部 20 页，发现里面不光有文字，还有书法标题图、玉兔和月饼插画，然后弹出 3 个简单的选择题和你确认：**配图要不要全部换掉**、**文案偏好哪种风格**（如通用文化科普）、**新文件保存到哪里**。你点几下选好就行。

3. **看着 AI 实时干活、自己查错并保存**

   AI 会先复制出一份新文件，并在 ATBOffice 里单独弹出一个新窗口 **`欢度国庆节主题介绍.pptx`**（右边的原中秋模板一点都不会被改动）。紧接着，20 页内容就会在你眼前逐一变身：

   - 封面书法大字从 **「中秋佳節」** 换成 **「欢度国庆」**，底图换成暖金红祥云与天安门剪影；
   - 原本的玉兔、月饼插画全部换成风格统一的国庆国潮配图（天安门与华表、灯笼与和平鸽、国庆大花篮、欢庆家庭与烟花、长城与高铁等），且自动做好透明抠图；
   - 全部 20 页文案改写为国庆三大章节（**国庆由来与历史**、**光辉历程，盛世华章**、**各地国庆庆典习俗**）。

   改完后，AI 还会自动导出预览逐页检查——比如这次它就自己发现了“分隔线压到文字”“两张配图挡住了小标题”“圆圈里的标题换行不好看”等小瑕疵，全部自动修好再保存，不用你手忙脚乱一页页返工。

![ATBOffice Lectern 实拍对比：左侧为 AI 自动生成的《欢度国庆节主题介绍.pptx》，右侧为原封不动的《传统节日中秋节民俗介绍PPT模板.pptx》](/guide/assets/images/mcp-case-ppt-theme-swap.jpg)
*实拍效果对比：左侧是 AI 在新窗口里自动生成并保存的《欢度国庆节主题介绍.pptx》，右侧是原封未动的《传统节日中秋节民俗介绍PPT模板.pptx》。两份文件同时开在屏幕上，哪里想微调，直接按 `Ctrl+Z` / `Cmd+Z` 或再跟 AI 说一句就行。*

> [!TIP]
> **小白可以直接照抄的 3 个小窍门**
>
> - **先让 AI “看一眼”再动手：** 先问一句“我当前打开了哪些文档？”，确认连对了文件再开始改，心里更踏实。
> - **想保住原稿，直接说“作为模板，新建一个文件”：** AI 会另存并在新窗口里操作，原来的模板文件毫发无伤。
> - **哪里不满意，直接指着页码说：** 比如*“第 6 页标题换个行”*或*“第 18 页两张图再缩一点，别挡住标签”*，不用自己手调像素。

---

## 怎么看 AI 干了什么、不满意怎么撤销

每一步都在你眼皮底下进行，随时可以反悔：

- **看右下角状态栏** — 任意 ATBOffice 窗口右下角都能看到实时状态：
  - `MCP 未启动` — 当前关闭（点一下就能打开控制台）。
  - 显示端口（如 `7345`）— 已开启，正在等 AI 软件来连。
  - `AI 助手已连接` — AI 软件已经连上了。
  - `AI 助手正在编辑` / `AI 助手正在执行：<命令>` — 正在动你的文档。
- **直接按撤销** — 不满意 AI 改的地方？像平时打字一样，在文档里按 **`Ctrl+Z`**（macOS 按 **`Cmd+Z`**）就能退回去。
- **打开 MCP 控制台看 3 个选项卡**：
  - **通信记录**（`Communication Log`）— 清楚列出 AI 每次调用了什么、改了哪份文件、结果如何。点**载入历史记录**还能翻看以前的记录（包括后台批处理），点**撤消此步骤**（`Undo This Step`）就能一键撤销 AI 刚做的那一步。
  - **客户端设置**（`Client Setup`）— 随时回来重新复制配置或点 **Test Connection** 测连接。
  - **打开的文档**（`Open Documents`）— 查看 AI 能接触到的所有文档，点一下就能跳到对应窗口（或把后台文件弹出来查看）。

---

## 安全与隐私说明

- **默认关闭：** 你不点 **启动 MCP 服务器**，什么都不会运行。
- **只认你这台电脑：** 服务器只监听本机地址（`127.0.0.1`），每次启动都会换一把新的随机钥匙（令牌），同 Wi-Fi 下的别人连不进来。
- **可锁死在已打开的文档里：** 勾上**仅限当前打开的文档**后，AI 就不能擅自打开、新建或覆盖硬盘上的其他文件。
- **不会手滑丢文件或覆盖旧稿：** 未保存的文档不能被直接关掉；覆盖已有文件必须明确确认；受密码保护的文件保存后依然保留密码。
- **日志只留在本机：** 操作记录存在 `~/.atboffice/logs/mcp-history.jsonl`（Windows 为 `%USERPROFILE%\.atboffice\logs\mcp-history.jsonl`，仅你的系统帐户可读，上限约 15 MB），密码和令牌会自动抹成 `"***"`。
- **ATBOffice 不上传任何东西：** ATBOffice 本身不会向互联网发数据。但你让 AI 读的内容会发给对应的 AI 服务商，适用该服务商的隐私政策。

---

## 常见问题与快速解决

| 遇到什么情况 / 报错 | 怎么解决 |
| :--- | :--- |
| macOS 报 `PermissionError: [Errno 13] Permission denied` | 配置写成了 `.../Contents/MacOS/ATBOffice`（在大小写不敏感 APFS 上会指向数据目录符号链接）。请改用 `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher`（或直接在控制台点 **Copy**）。 |
| Windows：JSON 报错或提示找不到 `atboffice.exe` | 检查 JSON 中路径反斜杠是否双写为 `\\`，以及是否移动了便携包解压目录；直接回 MCP 控制台点 **Copy** 重新粘贴最省心。 |
| Linux：AppImage 更新后连不上，或提示权限 / FUSE 错误 | 升级换了带版本号的文件名后需回控制台重新点 **Copy**；确认已执行 `chmod +x`；缺少 FUSE 2 时建议改用 `.deb` / `.rpm` 或 `.tar.gz` 安装。 |
| AI 说看不到我打开的文档 | 请确认在连线前已经在 ATBOffice 里点了**启动 MCP 服务器**，然后完全重启或重连 AI 软件。 |
| 重启 ATBOffice 后 Streamable HTTP 连不上了 | 每次重启服务器都会生成新令牌。回 **Client Setup** 点一次 **Copy** 重新粘贴——或者改用**方法 1** 就再也不用重贴了。 |
| 提示 `The ATBOffice desktop MCP server is no longer reachable` | 对话中途关闭了 ATBOffice 或停掉了 MCP。为了防止在你不注意时继续改文件，连接会主动报错停止。重新启动 MCP 并重连 AI 软件即可。 |
| `MCP 启动失败` / 端口 `7345` 被占用 | 别的软件占了这个端口。在右上角 **Port** 框里换个数字（比如 `7346`），再点启动就行。 |
| 提示 `permission_denied` | 你勾选了**仅限当前打开的文档**。先在 ATBOffice 里打开那个文件，或者取消勾选这个选项。 |
| 提示 `file_exists` | AI 试图覆盖一个已经存在的文件。让它换个新文件名，或者明确告诉它允许覆盖。 |
| 提示 `password_required` | 文件加了密码。先在 ATBOffice 窗口里输入密码打开它（或把密码告诉 AI）。 |
| 提示 `stale_revision` | 你和 AI 刚好同时改了文档。让 AI 重新读一遍文档再改就行。 |
| `show_document` 返回 `no_gui` | 当前处于纯后台模式，没有桌面窗口。先打开 ATBOffice 桌面程序并启动 MCP 即可。 |
| 提示 `未安装 MCP 组件` / `McpUnavailableError` | 只有从 Python 源码运行且没装可选依赖时才会出现。执行 `python -m pip install -e ".[mcp]"` 即可。 |
| 还是搞不定？ | 在终端加上 `--mcp --log-level DEBUG` 查看详细报错日志：macOS 运行 `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp --log-level DEBUG`，Windows 运行 `atboffice.exe --mcp --log-level DEBUG`，Linux / 源码运行 `atboffice --mcp --log-level DEBUG`。 |

---

## 进阶参考 *（面向开发者与自动化用户）*

普通日常使用看到上面就足够了。如果你要写自动化脚本或自定义 MCP 客户端，可以查阅以下技术细节。

### 纯无界面模式与 CLI 别名

如果希望自动化脚本绝不连接桌面窗口，请加上 `--headless` 参数：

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
          "command": "C:\\Users\\<你的用户名>\\AppData\\Local\\ATBOffice\\atboffice.exe",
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

Linux 软件源或 Python 源码安装（已加入 `PATH`）时，也可以直接使用 `atboffice-mcp` 命令行别名并在启动时预打开文档：

```bash
atboffice-mcp report.docx financials.xlsx
```

### 工具、资源与命令发现机制

ATBOffice 不向 AI 上下文塞入 271 个独立工具定义，而是暴露 **15 个通用工具**与 **2 个只读资源**，让助手按需发现全部能力：

```text
open_document / list_sessions  →  list_commands  →  describe_command  →  execute_command
```

三大编辑器目前共注册了 **271 条控制层命令**（**Quire：** 94 · **Ledger：** 93 · **Lectern：** 84）。

| 工具 | 作用 |
| :--- | :--- |
| `list_sessions` | 列出所有已打开的文档（无界面或窗口模式），包含 `session_id`、`kind`、`path`、`revision`、`dirty`、`has_window` 与撤销/重做状态。 |
| `open_document` | 从磁盘打开文档（可选 `password` 与 `read_only`）。若已在窗口中打开，则直接返回实时会话。 |
| `create_document` | 新建空白 `writer`、`spreadsheet` 或 `presentation` 文档（可选绑定保存路径，或通过 `show=true` 在窗口中显示）。 |
| `show_document` | 为已打开的无界面会话附加 GUI 窗口，实时查看并协同编辑。 |
| `read_document_overview` | 一次性获取文档结构概览（标题/表格、工作表/已用区域或幻灯片标题/形状）与当前选区。 |
| `save_document` | 将文档保存到当前路径或新路径（保留加密与未建模的 OOXML 内部结构）。 |
| `export_document` | 转换或导出为 PDF、PNG（每页或每张幻灯片一张图）或编辑器支持的任意格式（`.docx`、`.rtf`、`.html`、`.md`、`.txt`、`.xlsx`、`.csv`、`.tsv`、`.xml`、`.pptx`），不改动已打开文档。 |
| `close_document` | 关闭无界面会话（有未保存更改时须传 `discard=true`，不能直接关闭窗口文档）。 |
| `list_commands` | 列出可用命令名称，可按 `session_id` 或 `kind`（`writer`、`spreadsheet`、`presentation`）筛选。 |
| `describe_command` | 返回指定命令的功能说明与参数 JSON Schema。 |
| `execute_command` | 执行任意已注册的编辑器命令（`origin="agent"`），支持 `expected_revision` 防止并发覆盖。 |
| `undo` | 在文档共享历史中撤销指定 `steps` 步操作。 |
| `redo` | 在文档共享历史中重做指定 `steps` 步操作。 |
| `history` | 查看撤销/重做栈以及每一步的来源 `origin`（`"ui"`、`"agent"` 或 `"script"`）。 |
| `get_runtime_status` | 返回当前运行模式（`live_gui` 或 `headless`）、版本号、脱敏监听状态与生效中的安全策略。 |

| 只读资源 URI | 作用 |
| :--- | :--- |
| `atboffice://sessions` | 已打开会话列表的只读 JSON 数据。 |
| `atboffice://session/{session_id}/overview` | 单个会话结构概览的只读 JSON 数据。 |

### 底层安全实现细节

- **运行时发现文件：** `~/.atboffice/mcp-runtime.json`（Windows 为 `%USERPROFILE%\.atboffice\mcp-runtime.json`；`0600` 仅当前帐户可读，桌面 MCP 服务停止后自动删除）。
- **令牌校验：** 每次启动生成全新的 32 字节加密随机 Bearer 令牌，使用常量时间比对（`secrets.compare_digest`），未认证请求返回 `401 Unauthorized`。
- **日志脱敏：** 键名匹配 `password`、`passcode`、`token`、`secret` 或 `authorization` 的字段自动替换为 `"***"`，过大的 base64 内容自动截断为字节大小摘要。
