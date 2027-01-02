# 11-Language Internationalization (i18n) Architecture & Content Sync Design

**Date:** 2027-01-02  
**Repository:** `aitobox/ATBOfficeDoc`  
**Scope Size:** Full project (shared-asset & single-source-of-truth i18n architecture refactor, 9 new full-language translations across the Astro landing page, 10 Zensical handbook chapters, and all 18 historical releases, `.agents/rules/` governance rule, updated release-sync skill, and expanded automated test suite)

---

## 1. Intent & Why

ATBOffice currently publishes its marketing landing page (`/{lang}/`) and Zensical user handbook (`/guide/{lang}/`) in English (`en`) and Simplified Chinese (`zh`). To expand ATBOffice's global user base, visitors need seamless native-language discovery (SEO / `hreflang` / sitemap), homepage conversion, download guidance, documentation, and full release history across **11 languages**:

- Existing (2): `en`, `zh`
- New (9): `zh-hant`, `de`, `es`, `fr`, `it`, `ja`, `ko`, `pt`, `ru`

The user explicitly selected:

1. **Both surfaces in scope:** Astro landing page (`/{lang}/`) and Zensical handbook (`/guide/{lang}/`) expand together to all 11 languages.
2. **Full release history parity:** All 18 existing releases (`v0.2.0`–`v1.9.0`) are translated across all 11 languages (no English fallback left on historical entries).
3. **Permanent sync rule:** A new rule under `.agents/rules/` requires every future content update to keep all 11 languages synchronized.
4. **Architecture:** Single source of truth (`data/locales.json`), shared static assets (`docs/_shared/` → `site/guide/assets/`), and dynamic Astro `[lang]` routes.

---

## 2. Approaches Considered & Selected

### Approach 1 (Selected): Single Source of Truth (`data/locales.json`) + Shared Static Assets (`docs/_shared/` → `site/guide/assets/`) + Astro Dynamic `[lang]` Routes

- Move identical handbook static assets (`images/`, `stylesheets/`, `javascripts/`, `vendor/` — ~3.8 MB total) into a single `docs/_shared/` directory and copy them once to `site/guide/assets/` during build.
- Consolidate locale metadata into `data/locales.json` and generate/validate all 11 `zensical.<lang>.toml` files, `root_index.html`, and `guide_index.html` via `scripts/sync_i18n_configs.py` (Python 3.12 stdlib only).
- Collapse Astro `landing/src/pages/{en,zh}/` into dynamic static routes `landing/src/pages/[lang]/index.astro` and `landing/src/pages/[lang]/privacy_policy/index.astro`.
- *Trade-offs:* Deduplicates ~3.8 MB of assets in both git and built `site/` (~17 MB instead of ~55 MB), enables browser cache reuse across language switches, and eliminates 11-way config/JS/CSS drift. Markdown image links change from relative `images/...` to root-relative `/guide/assets/images/...`; full local preview with images runs through `./test.sh` rather than single-locale `zensical serve`.

### Approach 2 (Rejected): Repo-Only Asset Deduplication with Relative Markdown Image Paths

- Deduplicates assets in git (`docs/_shared/`) while distributing copies into each `site/guide/<lang>/` at build time to preserve relative `images/...` paths.
- *Trade-offs:* Keeps single-locale `zensical serve` image rendering working out of the box, but still duplicates ~3.8 MB × 11 (~42 MB) in deployment artifacts and prevents cross-language browser caching.

### Approach 3 (Rejected): Flat Per-Locale Copy of Existing Bilingual Structure

- Manually maintain 11 `zensical.<lang>.toml` files, 11 `landing/src/pages/<lang>/` directories, and 11 copies of static assets inside `docs/<lang>/`.
- *Trade-offs:* Minimal script refactoring, but adds ~40 MB of duplicate files to both git and `site/` and creates severe 11-way maintenance drift across TOML configs, CSS, JS, and Astro pages.

---

## 3. Goals, Non-Goals & Anti-Goals

### Goals

- Achieve full 11-language parity across the Astro landing page (`/{lang}/`, `/{lang}/privacy_policy/`) and the Zensical user handbook (`/guide/{lang}/`, all 10 chapters).
- Translate all 18 historical releases (`v0.2.0`–`v1.9.0`, ~60,723 chars of English source) into all 11 languages inside `data/releases.json` and render all 11 `docs/<lang>/releases.md` pages.
- Deduplicate static handbook assets into `docs/_shared/`, published once to `site/guide/assets/`.
- Maintain a single canonical locale registry in `data/locales.json` driving `scripts/sync_i18n_configs.py`, `scripts/sync_releases.py`, and parity checks against `landing/src/data/site.ts`.
- Correctly detect and route all 11 browser locales, distinguishing Traditional Chinese (`zh-TW`, `zh-HK`, `zh-MO`, `zh-Hant`) → `zh-hant` from Simplified Chinese (`zh-CN`, `zh-SG`, `zh-Hans`, `zh`) → `zh`, and safely matching hyphenated `zh-hant` URL segments.
- Add `.agents/rules/multilingual-sync.md` mandating synchronous 11-language updates for all future content changes, and update `.agents/skills/atboffice-version-management/SKILL.md` to cover all 11 languages.
- Extend `landing/tests/validate-data.mjs`, `tests/test_language_routing.py`, and `tests/test_site_build.py` to gate all 11 languages in CI.

### Non-Goals

- Re-capturing localized desktop app screenshots for the 9 new languages (existing screenshots in `docs/_shared/images/` are reused).
- Localizing compact universal header action labels in Zensical (`AppStore`, `Contact`, `Forum`, `GitHub`), which remain consistent with current `zh` site behavior.
- Adding third-party Python or npm runtime dependencies (all Python scripts remain Python 3.12 stdlib only).
- Supporting right-to-left (RTL) layouts (none of the 11 locales are RTL).

### Anti-Goals

- Leaving untranslated English fallback text silently in any of the 11 locales for either the 9 handbook chapters or the 18 existing releases.
- Naive character-by-character Simplified-to-Traditional conversion for `zh-hant` (must use idiomatic Traditional Chinese software terminology such as 檔案、資料夾、試算表、投影片、工作表、巨集、快捷鍵、擴充功能).
- Breaking `#2-windows` or `#install-from-source` anchor links, MD032 blank-line list spacing (`./test.sh -l`), or leaking forbidden/internal tokens (`Epic #`, PR URLs, commit hashes, `ATBCmder`, `ATBPlayer`).

---

## 4. Canonical 11-Language Matrix & Localization Standards

All 11 locales have verified built-in UI language packs in the installed Zensical Material theme (`0.0.51`). Note that `zh-TW` and `pt-BR` are chosen as the `zensical_lang` packs because they match our register rules and avoid upstream quality defects in `zh-Hant` and European `pt` (see Section 6).

| Code | Native Name | `html_lang` | `hreflang` | `zensical_lang` | Browser Locale Matching Rules | Register / Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `en` | `English` | `en` | `en` | `en` | `en`, `en-*` (and global default fallback) | Canonical source |
| `zh` | `简体中文` | `zh-CN` | `zh-Hans` | `zh` | `zh`, `zh-cn`, `zh-sg`, `zh-hans`, `zh-hans-*`, other non-Traditional `zh-*` | Simplified Chinese |
| `zh-hant` | `繁體中文` | `zh-Hant` | `zh-Hant` | `zh-TW` | `zh-hant`, `zh-hant-*`, `zh-tw`, `zh-tw-*`, `zh-hk`, `zh-hk-*`, `zh-mo`, `zh-mo-*` | Idiomatic Traditional Chinese |
| `de` | `Deutsch` | `de` | `de` | `de` | `de`, `de-*` | Standard German |
| `es` | `Español` | `es` | `es` | `es` | `es`, `es-*` | Neutral international Spanish |
| `fr` | `Français` | `fr` | `fr` | `fr` | `fr`, `fr-*` | Standard French |
| `it` | `Italiano` | `it` | `it` | `it` | `it`, `it-*` | Standard Italian |
| `ja` | `日本語` | `ja` | `ja` | `ja` | `ja`, `ja-*` | Polite standard Japanese (です・ます) |
| `ko` | `한국어` | `ko` | `ko` | `ko` | `ko`, `ko-*` | Polite standard Korean (합니다/해요) |
| `pt` | `Português` | `pt` | `pt` | `pt-BR` | `pt`, `pt-*` | General Brazilian Portuguese |
| `ru` | `Русский` | `ru` | `ru` | `ru` | `ru`, `ru-*` | Standard Russian |

### Terminology, Proper Nouns & Structural Invariants

- **Keep verbatim across all 11 languages:** `ATBOffice`, `Quire`, `Ledger`, `Lectern`, `Ribbon`, `SmartArt`, `MCP`, `DOCX`, `XLSX`, `PPTX`, `VML`, `EMF`, `PDF`, `Apple Modern`, `Luna Classic`, `Warm Paper`, `macOS`, `Windows`, `Linux`, `AppImage`, `Homebrew`, `AIToBox.com`, and all CLI commands, JSON snippets, code blocks, and file paths.
- **Deterministic anchors in `download.md` across all 11 languages:**
  - `## 1. macOS`
  - `## 2. Windows` (preserves auto-generated `id="2-windows"`, linked by `DownloadSection.astro` as `/guide/{lang}/download/#2-windows`)
  - `## 3. Linux`
  - `## 4. <localized title> { #install-from-source }` (internal links in Section 1 must target `#install-from-source`)
  - Note: Existing `docs/en/download.md` currently omits `{ #install-from-source }` and links to `#4-install-from-source-python-312`; align `en` to `{ #install-from-source }` so all 11 locales share identical anchor semantics.
- **Multi-platform tab labels in `mcp.md`:** Keep `=== "macOS"`, `=== "Windows"`, and `=== "Linux"` verbatim across all 11 locales.
- **Desktop app UI language count vs. docs site language count:** Keep references to the desktop application's "9 live UI languages / 9 live interface locales" (in `index.md`, `04-lectern-presentations.md`, and `landing/src/i18n/*.ts`) faithful to the English source; do not rewrite "9" to "11", because those describe the desktop app UI rather than the documentation site.

---

## 5. Detailed Architecture Specifications

### 5.1 Shared Static Assets (`docs/_shared/` → `site/guide/assets/`)

- Move `docs/en/{images,stylesheets,javascripts,vendor}` to `docs/_shared/{images,stylesheets,javascripts,vendor}`.
- Delete the duplicate `images/`, `stylesheets/`, `javascripts/`, and `vendor/` directories from `docs/en/` and `docs/zh/`.
- Each `docs/<lang>/` directory contains **only** the 10 Markdown chapter files:
  - `index.md`, `download.md`, `01-first-5-minutes.md`, `02-quire-writer.md`, `03-ledger-spreadsheet.md`, `04-lectern-presentations.md`, `05-highlights-and-tips.md`, `mcp.md`, `privacy_policy.md`, `releases.md`.
- Build step in `test.sh` copies `docs/_shared/.` → `site/guide/assets/` once.
- `landing/scripts/sync-screenshots.mjs` updates its source path from `../docs/en/images` to `../docs/_shared/images`.
- `overrides/main.html` loads `<script src="/guide/assets/javascripts/language-detector.js"></script>` (replacing the per-locale relative `url` filter reference).
- All generated `zensical.<lang>.toml` files reference `/guide/assets/...` in `extra_css` and `extra_javascript`.
- All Markdown image links across `docs/<lang>/*.md` use `/guide/assets/images/<filename>`.
- `docs/_shared/javascripts/ascii-diagram.js` extends `WIDE_REGEX` to cover Japanese Hiragana (`\u3040-\u309f`), Katakana (`\u30a0-\u30ff`), and Korean Hangul (`\uac00-\ud7af`, `\u1100-\u11ff`, `\u3130-\u318f`) so ASCII box diagrams align properly in `ja` and `ko` as well as `zh`/`zh-hant`.

### 5.2 Single Source of Truth (`data/locales.json` + `scripts/sync_i18n_configs.py`)

- Create `data/locales.json` containing the ordered array of all 11 locale definitions, each with:
  - `code`, `native_name`, `html_lang`, `hreflang`, `zensical_lang`
  - `site_description`
  - `nav` (ordered list of 10 `{ "label": ..., "file": ... }` entries matching `CHAPTER_SLUGS`)
  - `footer_privacy_text`
  - `releases_ui` (localized strings for `scripts/sync_releases.py` and summary metrics: page title, intro, metric labels, recent-30d format string, CTA label, latest/history headings, latest badge, GitHub link text, maintenance/initial summaries, stat label templates, footer note, and fallback note template for unsynced live releases)
- Create `scripts/sync_i18n_configs.py` (Python 3.12 stdlib only) supporting `--write` and `--check`:
  - Deterministically generates and checks all 11 `zensical.<lang>.toml` files (committed to git):
    - Identical `alternate` array listing all 11 locales in canonical order.
    - Shared theme (`material`, `custom_dir = "overrides"`, palette, font, features), markdown extensions, and `/guide/assets/...` CSS/JS lists.
    - Locale-specific `site_url = "https://office.aitobox.com/guide/<lang>/"`, `site_description`, `docs_dir = "docs/<lang>"`, `site_dir = "site/guide/<lang>"`, `theme.language = <zensical_lang>`, `extra.homepage = "/<lang>/"`, `nav`, and `extra.footer_links = [{ text = <footer_privacy_text>, url = "/guide/<lang>/privacy_policy/" }]`.
  - Deterministically generates and checks `root_index.html` (redirecting to `/<lang>/`) and `guide_index.html` (redirecting to `/guide/<lang>/`):
    - Supports all 11 codes with `zh-hant` vs `zh` disambiguation.
    - Keeps `<noscript>` refresh fallback to `/en/` (or `/guide/en/`) and canonical URL pointing to the English root.
    - Renders fallback `<ul>` links for all 11 locales.
- Update `test.sh`:
  - Run `python3 scripts/sync_i18n_configs.py --check` prior to building.
  - Copy `docs/_shared/.` → `site/guide/assets/`.
  - Iterate over `zensical.*.toml` (all 11 configs) cleanly in deterministic order.
  - Note: `./test.sh -l` (`scripts/format_markdown_lists.py --check`) automatically checks all `docs/**/*.md` excluding `docs/superpowers/**` (no change needed to discovery glob; verify `_shared` has no `.md` files).

### 5.3 Client-Side Language Detection (`docs/_shared/javascripts/language-detector.js`)

- Populate `SUPPORTED_LANGS` with all 11 `{ code: nativeName }` pairs.
- Update `normalizeCode(code)` to normalize `_` → `-`, lowercase, and trim:
  - Check Traditional Chinese tags first: `zh-hant`, `zh-hant-*`, `zh-tw`, `zh-tw-*`, `zh-hk`, `zh-hk-*`, `zh-mo`, `zh-mo-*` → `'zh-hant'`.
  - Then `zh` or `zh-*` → `'zh'`.
  - Then exact match or `<code >-` prefix for `en`, `de`, `es`, `fr`, `it`, `ja`, `ko`, `pt`, `ru`.
- Update `getCurrentPageLang(pathname)` and `replaceLangInPath(pathname, fromLang, toLang)` regexes so `zh-hant` is matched **before** `zh` (avoiding partial prefix bugs on `/guide/zh-hant/...` or `/zh-hant/...`).
- Keep internal-navigation protection, `?lang=<code>` override, `localStorage` key `'preferred_language'`, dropdown active highlight, outside-click close, and Escape-key close behavior intact.

### 5.4 Astro Landing Page (`landing/`)

- `landing/src/data/site.ts`:
  - Expand `LocaleCode` union to all 11 codes: `'en' | 'zh' | 'zh-hant' | 'de' | 'es' | 'fr' | 'it' | 'ja' | 'ko' | 'pt' | 'ru'`.
  - Expand `LOCALES` array to all 11 entries matching `data/locales.json` (order, `code`, `htmlLang`, `hreflang`, `nativeName`).
- `landing/src/i18n/`:
  - Keep `en.ts` and `zh.ts`; add 9 complete `LandingCopy` dictionaries: `zh-hant.ts`, `de.ts`, `es.ts`, `fr.ts`, `it.ts`, `ja.ts`, `ko.ts`, `pt.ts`, `ru.ts`.
  - Register all 11 dictionaries in `landing/src/i18n/index.ts`.
- `landing/src/pages/`:
  - Replace `landing/src/pages/en/` and `landing/src/pages/zh/` with dynamic static routes:
    - `landing/src/pages/[lang]/index.astro` using `getStaticPaths()` over `LOCALES`.
    - `landing/src/pages/[lang]/privacy_policy/index.astro` using `getStaticPaths()` over `LOCALES`, emitting locale-correct `<html lang={meta.htmlLang}>`, canonical URL, and redirect target `/guide/${lang}/privacy_policy/`.
- `landing/src/components/LanguageSwitcher.astro`:
  - Add `max-h-96 overflow-y-auto` to the dropdown menu container so 11 languages scroll cleanly on shorter screens.
- `landing/src/layouts/Layout.astro`:
  - Already iterates over `LOCALES`, so it automatically emits all 11 `<link rel="alternate" hreflang="...">` tags plus `hreflang="x-default"` pointing to `https://office.aitobox.com/en/`.
- `landing/tests/validate-data.mjs`:
  - Update expected locale count assertion from `2` to `11`.
  - Keep deep structural key parity against `DICTIONARIES.en`, non-empty string checks, copyright holder checks, screenshot existence checks, and forbidden-term scans across all 11 locales.

### 5.5 Release Notes Pipeline (`data/releases.json`, `scripts/sync_releases.py`, `docs/_shared/javascripts/releases-live.js`)

- Migrate `data/releases.json` schema for every release entry from top-level `body_en` / `body_zh` to a nested `bodies` map containing all 11 locale keys:
  ```json
  {
    "tag": "v1.9.0",
    "name": "v1.9.0",
    "published_at": "2027-01-01",
    "html_url": "https://github.com/aitobox/ATBOffice/releases/tag/v1.9.0",
    "bodies": {
      "en": "...",
      "zh": "...",
      "zh-hant": "...",
      "de": "...",
      "es": "...",
      "fr": "...",
      "it": "...",
      "ja": "...",
      "ko": "...",
      "pt": "...",
      "ru": "..."
    },
    "stats": { ... }
  }
  ```
- Populate all 18 existing releases (`v0.2.0`–`v1.9.0`) across all 11 locales with faithful, 1:1 bullet parity and zero internal engineering tokens (`Epic #`, PR links, commit hashes).
- Update `scripts/sync_releases.py`:
  - Load canonical locale order and `releases_ui` labels from `data/locales.json` (removing hardcoded `EN_STAT_LABELS` / `ZH_STAT_LABELS` and binary `is_zh` branches).
  - `fetch`: preserves existing `bodies[lang]` entries for all 11 locales and `manual_en` for `bodies["en"]`; prints missing translation counts per locale.
  - `render`: deterministically generates all 11 `docs/<lang>/releases.md` files with MD032-compliant blank lines before lists, localized summary headers/metrics/badges, and `data-lang="<lang>"`.
  - `check`: verifies every release has non-empty `bodies[lang]` for all 11 locales and contains no forbidden internal tokens; exits non-zero on any failure.
- Update `docs/_shared/javascripts/releases-live.js`:
  - Replace the binary `lang === 'zh'` check with an 11-locale `LIVE_I18N` dictionary providing `justReleased`, `viewOnGithub`, and `fallbackNote` (used only when a brand-new GitHub Release ships before `sync_releases.py` has been run locally).

### 5.6 Workspace Governance Rule & Updated Skill

- Create `.agents/rules/multilingual-sync.md`:
  - Declares the 11 canonical locales (`en`, `zh`, `zh-hant`, `de`, `es`, `fr`, `it`, `ja`, `ko`, `pt`, `ru`).
  - Mandates that every future change to landing page copy (`landing/src/i18n/`), handbook chapters (`docs/<lang>/*.md`), navigation/metadata (`data/locales.json`), or release notes (`data/releases.json` + `docs/<lang>/releases.md`) must update **all 11 languages** synchronously.
  - Summarizes terminology, proper-noun, anchor (`#2-windows`, `#install-from-source`), tab label (`macOS` / `Windows` / `Linux`), and shared-asset (`/guide/assets/...`) invariants, plus Traditional Chinese (`zh-hant`) localization quality requirements.
  - Lists the required verification commands: `python3 scripts/sync_i18n_configs.py --check && python3 scripts/sync_releases.py check && ./test.sh -l && ./test.sh -b && pytest -v`.
- Update `.agents/skills/atboffice-version-management/SKILL.md`:
  - Expand Step 2 to translate newly added releases into all 10 non-English locales in `data/releases.json` (`bodies`), providing the core heading/module terminology glossary.
  - Update Step 3 to render all 11 `docs/<lang>/releases.md` pages via `python3 scripts/sync_releases.py render`.
  - Update Step 4 to include `python3 scripts/sync_i18n_configs.py --check` and `python3 scripts/sync_releases.py check` alongside lint, build, and `pytest -v`.

### 5.7 Automated Verification & CI

- Update `tests/test_language_routing.py`:
  - Verify `docs/_shared/javascripts/language-detector.js` supports all 11 locales and contains no legacy template remnants (`ATBCmder`, `ATBPlayer`).
  - Verify `root_index.html` and `guide_index.html` (and built copies under `site/`) contain all 11 locale entries and correct canonical/fallback targets.
  - Expand Node.js runtime tests to verify all 11 locale prefixes, `zh-TW`/`zh-HK`/`zh-MO`/`zh-Hant` → `zh-hant`, `zh-CN`/`zh-SG`/`zh-Hans`/`zh` → `zh`, unknown locale fallback to `en`, and hyphenated `zh-hant` path extraction & replacement (`/guide/zh-hant/02-quire-writer/` ↔ `/guide/en/02-quire-writer/`).
- Update `tests/test_site_build.py`:
  - Drive locale list from `data/locales.json` and assert exact parity with `landing/src/data/site.ts` (`code`, `htmlLang`, `hreflang`, `nativeName`).
  - Assert `docs/_shared/` exists and no duplicate asset folders (`images/`, `stylesheets/`, `javascripts/`, `vendor/`) exist inside any `docs/<lang>/`.
  - Assert `site/guide/assets/` contains all 22 images, CSS, JS, and vendor assets.
  - Assert all 10 built HTML chapters exist for all 11 locales, and every `<img>`, `<script>`, and `<link rel="stylesheet">` resolves cleanly on disk (including `/guide/assets/...`).
  - Assert header/footer links and 11-locale language switcher preserve chapter slugs across all 11 locales.
  - Assert all 11 Astro landing pages (`site/<lang>/index.html`), privacy redirects, dynamic release hooks, and all 11 `hreflang` tags + `x-default`.
  - Assert `mcp.md` multi-platform tabs (`macOS`, `Windows`, `Linux`) render cleanly in all 11 locales.
  - Assert `download.md` contains `id="2-windows"` and `id="install-from-source"` in all 11 locales.
  - Assert `data/releases.json` has non-empty `bodies[lang]` for all 18+ releases × 11 locales with zero `Epic #` leaks, and all 11 rendered `releases/index.html` pages have open latest + collapsed historical `<details>` blocks.
  - Assert `python3 scripts/sync_i18n_configs.py --check` and `python3 scripts/sync_releases.py check` exit `0`.
  - Assert `releases-live.js` Node.js tests cover 11-locale `LIVE_I18N` lookup alongside existing semver/URL/cleaning checks.
  - Assert `.agents/rules/multilingual-sync.md` and updated `.agents/skills/atboffice-version-management/SKILL.md` exist and reference all 11 locales.
  - Update `FORBIDDEN_LEFTOVERS`: remove `/guide/ja/`, `/guide/zh-hant/`, and `/ja/` (now valid!), keep `ATBCmder`, `cmder.aitobox.com`, `ATBPlayer`, `player.aitobox.com`, `/guide/zh-tw/`, and `Epic #1064`.
- Update `.github/workflows/deploy.yml`:
  - Run `python3 scripts/sync_i18n_configs.py --check` and `python3 scripts/sync_releases.py check` (or invoke them cleanly in CI steps alongside `./test.sh -l`, `./test.sh -b`, `pytest -v`).
  - Rename the build step label from "bilingual" to "11-language".

---

## 6. Engineering Calls Made (For User Review)

1. **Universal Zensical header action labels:** `AppStore`, `Contact`, `Forum`, and `GitHub` in `overrides/partials/header.html` and `overrides/partials/source.html` remain compact English labels across all 11 locales, matching current `zh` behavior.
2. **Release data schema migration:** `data/releases.json` migrates from `body_en`/`body_zh` to `bodies: { <lang>: "..." }` so adding or checking any locale is uniform and data-driven.
3. **Japanese & Korean ASCII diagram alignment:** `docs/_shared/javascripts/ascii-diagram.js` extends `WIDE_REGEX` to cover Hiragana, Katakana, and Hangul ranges alongside CJK ideographs.
4. **Landing page dropdown overflow:** `landing/src/components/LanguageSwitcher.astro` adds `max-h-96 overflow-y-auto` so the 11-language menu remains usable on compact viewports.
5. **Local preview workflow:** Single-locale `zensical serve` stays usable for quick Markdown edits, while full preview with shared `/guide/assets/` images/CSS/JS uses `./test.sh`.
6. **English `download.md` anchor alignment:** Align `docs/en/download.md` Section 4 to `{ #install-from-source }` (matching `docs/zh/download.md`) so all 11 locales use the same explicit anchor ID.
7. **Zensical theme pack selection (`zh-TW` and `pt-BR`):** While URL codes, `html_lang`, and `hreflang` stay `zh-hant` / `zh-Hant` and `pt`, set `zensical_lang` to `"zh-TW"` and `"pt-BR"`:
   - In Zensical `0.0.51`, `zh-Hant.html` contains Mainland/hybrid phrasing (`拷貝`, `管理設置`, `回到頂部`), a Simplified character typo (`"找到 1 个符合條件的結果"`), and overrides `search.config.separator` to a narrower regex (`[\s\-，。]+`). `zh-TW.html` uses idiomatic Traditional Chinese (`複製`, `管理設定`, `回到頂端`), fixes the typo, and preserves the full CJK punctuation separator regex (`[\s\u200b\u3000\-、。，．？！；]+`).
   - `pt.html` is European Portuguese (`Gerir configurações`), whereas `pt-BR.html` matches our stated general Brazilian Portuguese register (`Gerenciar configurações`).
8. **Smoke-test root-relative `/guide/assets/...` paths early:** During implementation, verify Zensical's `extra_css`, `extra_javascript`, and Markdown image rendering with root-relative `/guide/assets/...` paths on the first migrated locale before fanning out translations.

---

## 7. Left to the Implementation Plan / Builder

- Translation batching / parallelization strategy (e.g., fanning out translation subagents per locale or per document group with the shared glossary and verification scripts).
- Exact phrasing of localized UI labels in `data/locales.json`, `docs/_shared/javascripts/releases-live.js`, and `landing/src/i18n/*.ts` adhering to the register rules in Section 4.
- Step ordering so infrastructure migration, translations, and test updates can be verified incrementally.
