# ATBOffice Download & MCP Documentation Integration Design

**Date:** 2026-12-28  
**Repository:** `aitobox/ATBOfficeDoc`  
**Scope Size:** Small incremental change (bilingual handbook integration, landing page alignment, and automated test updates)

---

## 1. Intent & Why

Integrate the newly added `docs/en/download.md` (cross-platform download and installation guide) and `docs/en/mcp.md` (AI assistant MCP guide) into the official bilingual (**English** and **Simplified Chinese**) ATBOffice User Handbook, and align the Astro landing page (`landing/`) so all platform messaging, download links, and documentation entry points reflect shipped **v1.7.0** capabilities consistently.

Verification against the upstream `ATBOffice` repository confirmed that Epic #1064 (`#1065`–`#1072`) has already shipped in `v1.7.0` (`atboffice --mcp` smart routing, MCP Console & status bar indicator, 15 tools + 2 read-only resources, and bundled MCP runtimes in desktop packages). Therefore, all outdated `*(Epic #1064)*` roadmap markers and v1.6.0-vs-future dual-track descriptions must be removed so the public handbook documents shipped features directly.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals

- **1:1 EN/ZH mirrored slugs**: Maintain both `download.md` and `mcp.md` under `docs/en/` and `docs/zh/` so the language switcher preserves paths on every page.
- **Zensical adaptation**: Remove manual top/bottom GitHub navigation bars from both new pages, upgrade callouts to GFM admonitions (`> [!NOTE]`), and pass strict MD032 blank-line-before-list linting.
- **Shipped-only MCP docs**: Remove all `Epic #1064` roadmap notices and v1.6.0 dual-track sections; merge the 15 tools + 2 resources cleanly, fix the stray Chinese error string in `docs/en/mcp.md`, and blend in verified v1.7.0 details (`claude mcp add`, exact console UI labels, `--log-level DEBUG` tip).
- **Landing page alignment (Option B-2)**: Update Hero and DownloadSection platform copy/links to match `download.md` (notarized macOS DMG recommended + Mac App Store coming soon; Linux official APT/DNF/Zypper/AUR repos + `.deb`/`.rpm`/AppImage/`.tar.gz`), link `/guide/{lang}/download/` and `/guide/{lang}/mcp/` from the download bar and footer, and add an AI/MCP bullet under Highlights.
- **Full verification**: Update `tests/test_site_build.py` and verify MD032 lint, landing data/type checks, full static site build, and `pytest -v`.

### Non-Goals

- Adding a new standalone AI/MCP showcase section or new screenshots to the landing page.
- Renaming existing Chapters 1–5 or `privacy_policy.md`, or changing Zensical theme CSS / `overrides/` templates.
- Adding languages beyond English (`en`) and Simplified Chinese (`zh`).

### Anti-Goals

- Leaving any `Epic #1064`, roadmap disclaimer, or `Back to Handbook Home` text in built HTML/JS.
- Introducing forbidden internal stack terms (`PySide6`, `Nuitka`, `lxml`) into `landing/src/i18n/`.
- Breaking existing landing or handbook test assertions (including preserving `https://apps.apple.com/app/atboffice/id6845010074` as the secondary macOS link).

---

## 3. Constraints

- All Markdown files under `docs/en/` and `docs/zh/` must pass `./test.sh -l` (`scripts/format_markdown_lists.py --check`).
- Simplified Chinese UI labels must match `ATBOffice/src/atboffice/resources/locale/zh-CN.json` (e.g., `工具 → AI 助手（MCP）控制台…`, `启动 MCP 服务器`, `仅限当前打开的文档`, `通信记录`, `客户端设置`, `检查更新`).
- `landing/src/i18n/en.ts` and `zh.ts` must preserve exact schema key parity and array lengths (`npm --prefix landing run test:data` and `npm --prefix landing run check`).

---

## 4. Approaches Considered

### Approach 1 (Selected): Flat Navigation + Polished Detailed Docs + Landing Alignment

- Keep Zensical's flat sidebar navigation with zero changes to existing chapter filenames (`index.md`, `download.md`, `01-` to `05-`, `mcp.md`, `privacy_policy.md`).
- Polish the detailed `docs/en/mcp.md` in place (stripping outdated `Epic #1064` labels and folding in verified v1.7.0 details) and translate both `download.md` and `mcp.md` 1:1 into `docs/zh/`.
- Align `landing/` download cards, Hero macOS CTA, Highlights bullets, and Footer links with the handbook.
- **Trade-offs**: Minimal structural churn, preserves the richest MCP reference documentation, and keeps marketing and docs aligned.

### Approach 2 (Rejected): Nested Sidebar Groups

- Group pages under collapsible categories (Getting Started / Apps / Advanced / Legal).
- **Trade-offs**: Adds extra click depth when the handbook only has 9 total pages.

### Approach 3 (Rejected): Replace with Upstream Concise `mcp.md`

- Drop the detailed `docs/en/mcp.md` draft in favor of the shorter upstream `ATBOffice/docs/guide/mcp.md`.
- **Trade-offs**: Faster to copy, but loses the full 15-tool reference, 271-command discovery walkthrough, live/headless workflows, and structured error-code troubleshooting table.

---

## 5. Decided Specifications

### 5.1 Handbook Navigation (`zensical.en.toml` & `zensical.zh.toml`)

| Filename | English `nav` Title | Simplified Chinese `nav` Title |
|---|---|---|
| `index.md` | `Home` | `首页` |
| `download.md` | `Download & Install` | `下载与安装` |
| `01-first-5-minutes.md` | `1. First 5 Minutes` | `1. 5 分钟快速上手` |
| `02-quire-writer.md` | `2. Quire — Word Processor` | `2. Quire — 文字处理` |
| `03-ledger-spreadsheet.md` | `3. Ledger — Spreadsheets` | `3. Ledger — 电子表格` |
| `04-lectern-presentations.md` | `4. Lectern — Presentations` | `4. Lectern — 演示文稿` |
| `05-highlights-and-tips.md` | `5. Highlights & Shortcuts` | `5. 特色亮点与快捷键` |
| `mcp.md` | `AI Assistants (MCP)` | `AI 助手（MCP）` |
| `privacy_policy.md` | `Privacy Policy` | `隐私政策` |

### 5.2 Content Adaptation

- **`download.md` (`en` / `zh`)**: Strip manual top/bottom navigation bars, preserve all 5 sections and download links, and use an explicit `#install-from-source` anchor attribute in `docs/zh/download.md`.
- **`mcp.md` (`en` / `zh`)**: Strip manual top/bottom navigation bars, outdated availability note, and all `*(Epic #1064)*` markers; unify into one 15-tool + 2-resource reference; add `claude mcp add` snippet and `--log-level DEBUG` tip; fix the stray Chinese error string in English troubleshooting; use `> [!NOTE]` for the Mac App Store sandbox disclaimer.
- **`index.md` (`en` / `zh`)**: Update hero image caption and chapter listing to match the 9-page navigation.

### 5.3 Landing Page Alignment (`landing/`)

- **`Hero.astro`**: Route macOS auto-detected primary CTA to `SITE.releasesUrl` (notarized DMG).
- **`DownloadSection.astro`**: Make notarized DMG the recommended macOS primary CTA and Mac App Store (`SITE.appStoreUrl`) the secondary Coming Soon link; update Linux card for x86_64/ARM64 repos and formats with an install-guide secondary link; add `installGuideLink` and `mcpGuideLink` to `openSourceBar`.
- **`Footer.astro`**: Add `downloadGuide` and `mcpGuide` links pointing to `/guide/{lang}/download/` and `/guide/{lang}/mcp/`.
- **`i18n/{types,en,zh}.ts`**: Add matching keys across both locales and add a 4th Highlights bullet describing local AI Assistant (MCP) support.

### 5.4 Verification

- Update `tests/test_site_build.py` to include `download.md` and `mcp.md` in `CHAPTER_SLUGS`, verify their EN↔ZH language-switcher links, assert zero `Epic #1064` leftovers, and verify `/guide/{lang}/download/` and `/guide/{lang}/mcp/` appear on both landing pages.
- Run: `python3 scripts/format_markdown_lists.py --fix && ./test.sh -l`, `npm --prefix landing run test:data && npm --prefix landing run check`, `./test.sh -b`, and `pytest -v`.

---

## 6. Calls Made During Design

- Retained `SITE.appStoreUrl` as the secondary "Coming Soon" link on the macOS download card to stay honest about review status and keep existing build tests passing.
- Pointed Hero macOS CTA directly to `SITE.releasesUrl` so Mac visitors get the working notarized DMG immediately.
- Upgraded `mcp.md` callouts to GFM `> [!NOTE]` admonitions to match existing handbook chapters.
- Left final Chinese prose phrasing, anchor formatting, and footer spacing to implementation.
