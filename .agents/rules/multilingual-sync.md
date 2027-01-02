# 11-Language Content Synchronization Rule

Every update to user-facing content in `aitobox/ATBOfficeDoc` MUST stay synchronized across all **11 canonical languages**:

| Code | Native Name | `html_lang` | `hreflang` | `zensical_lang` | Register / Notes |
| --- | --- | --- | --- | --- | --- |
| `en` | `English` | `en` | `en` | `en` | Canonical source |
| `zh` | `简体中文` | `zh-CN` | `zh-Hans` | `zh` | Simplified Chinese |
| `zh-hant` | `繁體中文` | `zh-Hant` | `zh-Hant` | `zh-TW` | Idiomatic Traditional Chinese (not char-by-char conversion) |
| `de` | `Deutsch` | `de` | `de` | `de` | Standard German |
| `es` | `Español` | `es` | `es` | `es` | Neutral international Spanish |
| `fr` | `Français` | `fr` | `fr` | `fr` | Standard French |
| `it` | `Italiano` | `it` | `it` | `it` | Standard Italian |
| `ja` | `日本語` | `ja` | `ja` | `ja` | Polite standard Japanese (です・ます) |
| `ko` | `한국어` | `ko` | `ko` | `ko` | Polite standard Korean (합니다/해요) |
| `pt` | `Português` | `pt` | `pt` | `pt-BR` | General Brazilian Portuguese |
| `ru` | `Русский` | `ru` | `ru` | `ru` | Standard Russian |

## Mandatory Sync Scope

Whenever you add, edit, or delete content in any of the areas below, update **all 11 languages** in the same change:

1. **Astro Landing Page (`landing/src/i18n/`)**
   - Update `en.ts`, `zh.ts`, `zh-hant.ts`, `de.ts`, `es.ts`, `fr.ts`, `it.ts`, `ja.ts`, `ko.ts`, `pt.ts`, and `ru.ts` with exact key parity (`LandingCopy`).
   - Keep `landing/src/data/site.ts` aligned 1:1 with `data/locales.json`.
2. **User Handbook Chapters (`docs/<lang>/*.md`)**
   - Update all 9 hand-authored chapters (`index.md`, `download.md`, `01-first-5-minutes.md`, `02-quire-writer.md`, `03-ledger-spreadsheet.md`, `04-lectern-presentations.md`, `05-highlights-and-tips.md`, `mcp.md`, `privacy_policy.md`) across all 11 locale folders.
   - Never leave untranslated English fallback text in any non-English chapter.
3. **Locale Registry, Navigation & Configs (`data/locales.json`)**
   - Never hand-edit generated `zensical.<lang>.toml`, `root_index.html`, or `guide_index.html` files directly.
   - Edit `data/locales.json` for all 11 locales, then run `python3 scripts/sync_i18n_configs.py --write`.
4. **Release Notes (`data/releases.json` & `docs/<lang>/releases.md`)**
   - Every release entry must populate `bodies[lang]` for all 11 locales with 1:1 heading and bullet parity.
   - Follow `.agents/skills/atboffice-version-management/SKILL.md` and run `python3 scripts/sync_releases.py render`.

## Shared Assets & Localization Invariants

- **Shared handbook assets:** Store shared images, CSS, JS, and vendor assets ONLY in `docs/_shared/`. Do NOT duplicate asset directories inside `docs/<lang>/`. All Markdown images must reference `/guide/assets/images/<filename>`.
- **Proper nouns & code verbatim:** Keep `ATBOffice`, `Quire`, `Ledger`, `Lectern`, `Ribbon`, `SmartArt`, `MCP`, `DOCX`, `XLSX`, `PPTX`, `VML`, `EMF`, `PDF`, `Apple Modern`, `Luna Classic`, `Warm Paper`, `macOS`, `Windows`, `Linux`, `AppImage`, `Homebrew`, `AIToBox.com`, CLI commands, JSON snippets, and file paths verbatim.
- **Traditional Chinese (`zh-hant`):** Always use idiomatic Traditional Chinese software terminology (e.g. `檔案`、`資料夾`、`試算表`、`投影片`、`工作表`、`巨集`、`快捷鍵`、`設定`、`複製`).
- **Deterministic anchors & tabs:**
  - In `download.md`, keep `## 1. macOS`, `## 2. Windows`, `## 3. Linux` verbatim, and attach `{ #install-from-source }` to Section 4 (with internal links targeting `#install-from-source`).
  - In `mcp.md`, keep `=== "macOS"`, `=== "Windows"`, and `=== "Linux"` tab labels verbatim.
- **Desktop app UI language count:** Keep references to the desktop application's "9 live UI languages / 9 live interface locales" as `9` — do not conflate them with the 11-language documentation site.
- **No internal engineering noise:** Never leak `Epic #...`, PR links, commit hashes, `ATBCmder`, or `ATBPlayer` into any locale.

## Required Verification

Before finishing any content or localization change, run:

```bash
python3 scripts/sync_i18n_configs.py --check && \
python3 scripts/sync_releases.py check && \
./test.sh -l && \
./test.sh -b && \
pytest -v
```
