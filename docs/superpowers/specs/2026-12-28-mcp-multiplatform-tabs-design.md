# MCP Docs Multi-Platform Tabs Design

- **Date:** 2026-12-28
- **Status:** Approved

## Intent & Why
The current bilingual MCP guides (`docs/zh/mcp.md` and `docs/en/mcp.md`) show macOS-only paths, JSON configs, and `claude mcp add` commands. Windows and Linux users need accurate, copy-ready setup details verified against `ATBOffice/src/atboffice/mcp/client_config.py`, `app_state.py`, and `download.md`, presented cleanly with synchronized platform tabs.

## Goals
- Organize platform-specific MCP setup details into linked `macOS` / `Windows` / `Linux` tabs in both `docs/zh/mcp.md` and `docs/en/mcp.md`.
- Enable `content.tabs.link` in `zensical.zh.toml` and `zensical.en.toml` so switching a platform once updates both tab blocks (Step 2 Method 1 and Advanced `--headless` mode).
- Cover platform config paths (Claude Desktop, Cursor, Antigravity), JSON config examples, Claude Code CLI commands, and platform-specific tips (macOS `atboffice_launcher` & App Store sandbox note; Windows `\\` escaping, portable folder moves & SmartScreen; Linux `apt`/`dnf`/AppImage/`.tar.gz` paths, `chmod +x` & FUSE 2).
- Fill small platform gaps outside tabs: Step 3 batch path examples, Windows `%USERPROFILE%\.atboffice\...` state/log paths, Windows/Linux FAQ rows, and platform debug commands.

## Non-Goals
- Do not edit legacy docs inside the main `ATBOffice` source repository.
- Do not retake console screenshots for Windows or Linux.
- Do not duplicate identical cross-platform sections (Step 1 server toggle, Streamable HTTP, PPT theme-swap walkthrough) inside tabs.

## Approaches Considered
1. **Shared steps & screenshots + linked platform tabs for differences (Chosen):** Uses the existing `pymdownx.tabbed` extension with `content.tabs.link`. Keeps the guide concise, easy to scan, and easy to maintain.
2. **Full duplicate walkthrough per platform tab:** Too repetitive since the console UI and workflow are identical across all three OSes.

## Files Touched
- `docs/superpowers/specs/2026-12-28-mcp-multiplatform-tabs-design.md`
- `zensical.zh.toml`, `zensical.en.toml`
- `docs/zh/mcp.md`, `docs/en/mcp.md`
- `tests/test_site_build.py`

## Verification
- `./test.sh -l` passes Markdown list spacing checks.
- `./test.sh -b` builds both Astro landing and Zensical EN/ZH sites cleanly.
- `pytest` passes all checks including new assertions verifying rendered `.tabbed-set` tabs, platform paths, and `content.tabs.link`.
