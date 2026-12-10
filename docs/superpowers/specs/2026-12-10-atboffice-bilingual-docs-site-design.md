# ATBOffice Bilingual Documentation Site Design

**Date:** 2026-12-10  
**Repository:** `aitobox/ATBOfficeDoc`  
**Production Domain:** `https://office.aitobox.com` (configured via root `CNAME`)  
**Scope Size:** Project (multilingual Zensical theme scaffold, English guide migration & adaptation, full Simplified Chinese translation, EN/ZH language routing, GitHub Pages CI/CD, and automated build/routing verification)

---

## 1. Intent & Why

Build the official bilingual (**English** and **Simplified Chinese**) static documentation site for **ATBOffice** on GitHub Pages (`https://office.aitobox.com`), powered by the **ATB Zensical Theme Starter** (`Glacier & Ocean Tech` design system, Apple glassmorphic UI, 23 Markdown extensions, offline KaTeX, and CJK ASCII diagram alignment).

The repository currently contains a 7-page English user handbook and 9 UI screenshots under `docs/guide/en/` authored for standalone GitHub Markdown browsing. Publishing this guide via Zensical under `/guide/en/` and `/guide/zh/` gives ATBOffice a polished, searchable, offline-capable bilingual web handbook while matching the URL conventions of sibling ATB documentation sites (`ATBPlayerDoc` at `player.aitobox.com` and `ATBCmderDoc` at `cmder.aitobox.com`), so a future marketing landing page (`landing/`) can be added at the site root without breaking any documentation URLs.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals

- **Standard bilingual Zensical architecture (Approach 1)**: Scaffold the site with `atb-zensical-theme-starter`, migrate `docs/guide/en/` into `docs/en/`, translate 1:1 into `docs/zh/`, and remove the legacy `docs/guide/` tree so `docs/en/` and `docs/zh/` are the single source of truth.
- **Future-proof `/guide/<lang>/` URL structure**: Compile `docs/en/` to `site/guide/en/` and `docs/zh/` to `site/guide/zh/`, with root `/` and `/guide/` auto-redirecting visitors to `/guide/en/` or `/guide/zh/` until a future landing page occupies `/`.
- **1:1 mirrored page slugs across EN and ZH**: Every chapter uses identical filenames/URLs across `/guide/en/` and `/guide/zh/` so switching languages from any page preserves the exact chapter path.
- **Clean adaptation for Zensical**: Strip manual top Markdown breadcrumb bars and bottom prev/next links from the migrated pages (relying on Zensical's sidebar navigation and native `navigation.footer`), preserve all 9 screenshots with localized alt text/captions, and ensure strict MD032 blank-line-before-list compliance.
- **Accurate EN/ZH language routing without template leftovers**: Rebrand and narrow `root_index.html` and `language-detector.js` from the starter template's `ATBCmder` / 11-language defaults to `ATBOffice` and `['en', 'zh']` only, ensuring zero 404 redirects for non-EN/ZH browser locales.
- **Confirmed Header & Footer navigation**: Wire all user-confirmed navigation actions (`App Store`, `GitHub`, `Contact`, `Forum`, `Language Switcher`, and localized `Privacy Policy` footer link) into both `zensical.en.toml` and `zensical.zh.toml`.
- **Automated GitHub Pages deployment & verification**: Provide `CNAME`, `.nojekyll`, `test.sh`, `.github/workflows/deploy.yml`, and a `pytest` verification suite covering build artifacts, links, images, metadata, and language routing.

### Non-Goals

- Building a separate marketing landing page (`landing/`) in this phase.
- Translating into languages beyond English (`en`) and Simplified Chinese (`zh`) in this phase (the multi-TOML structure remains ready to add more of ATBOffice's 9 UI languages later).
- Capturing new Chinese-localized app screenshots (the Chinese site reuses the 9 existing screenshots copied into `docs/zh/images/` with Chinese alt text and captions).
- Adding a Product Hunt badge or additional legal pages beyond Privacy Policy.
- Redesigning the `Glacier & Ocean Tech` CSS theme or altering starter Jinja2 partials beyond the supported `zensical.*.toml` configuration.

### Anti-Goals

- Leaving `ATBCmder` branding, `cmder.aitobox.com` links, or 11-language redirect targets (which would cause 404s for `ja`, `de`, `fr`, etc.) in `root_index.html`, `language-detector.js`, or `test.sh`.
- Setting `homepage = "/en/"` or redirecting `/` to `/en/` before a landing page exists (which would cause 404s on root visits or logo clicks).
- Double-loading `language-detector.js` in both `overrides/main.html` (`<head>`) and `extra_javascript`.
- Leaving duplicate documentation under both `docs/guide/en/` and `docs/en/`.
- Breaking Python-Markdown list rendering due to missing blank lines before lists (MD032).

---

## 3. Approaches Considered

### Approach 1 (Selected): Standard ATB Zensical Layout (`docs/en/` + `docs/zh/` → `site/guide/{en,zh}/`)

- Scaffold the repository using `atb-zensical-theme-starter` (`apply.py --multilingual`).
- Move the 7 English Markdown files and 9 screenshots from `docs/guide/en/` into `docs/en/`, adapt them for Zensical, remove `docs/guide/`, and write the 1:1 Simplified Chinese translation in `docs/zh/` (with its own copy of `images/`).
- Point `zensical.en.toml` (`docs_dir = "docs/en"`, `site_dir = "site/guide/en"`) and `zensical.zh.toml` (`docs_dir = "docs/zh"`, `site_dir = "site/guide/zh"`).
- **Trade-offs**: 100% consistent with `ATBPlayerDoc`, `ATBCmderDoc`, and `apply.py --multilingual`; cleanly separates theme assets from upstream copy-paste habits; trivial to add more languages or a `landing/` site later. Only trade-off is moving existing source files from `docs/guide/en/` to `docs/en/`.

### Approach 2 (Rejected): Keep `docs/guide/en/` + `docs/guide/zh/` In-Place

- Set `docs_dir = "docs/guide/en"` and `docs_dir = "docs/guide/zh"`, placing Zensical theme assets (`stylesheets/`, `javascripts/`, `vendor/`) inside `docs/guide/<lang>/`.
- **Trade-offs**: Preserves the original source directory path, but mixes theme assets into the guide folder (making future syncs from `ATBOffice/docs/guide/en/` messier) and diverges from `ATBPlayerDoc`, `ATBCmderDoc`, and `apply.py` conventions.

### Other Rejected Alternatives

- **Single-config MkDocs i18n plugin**: Incompatible with Zensical's multi-TOML architecture and `atb-zensical-theme-starter`.
- **Shared top-level assets folder outside `docs/<lang>/`**: Zensical resolves static assets relative to each config's `docs_dir`, so per-language copies of `stylesheets/`, `javascripts/`, `vendor/`, and `images/` are required for clean, self-contained builds.

---

## 4. Constraints

- **Toolchain**: Python 3.12+, `zensical>=0.0.46`, `pymdown-extensions>=10.0`, `Pygments>=2.16.0`, `markdown-gfm-admonition>=0.3.0`.
- **Offline self-contained assets**: KaTeX JS/CSS/fonts must be served locally from `vendor/katex/` (no external CDN dependencies).
- **Starter skill policy**: Scaffolding logs, configuration comments, scripts, and developer documentation default to English; user-facing site content is bilingual (`en` and `zh`).
- **Workspace Git state**: The current directory (`/Users/brainzhang/work/aitobox/ATBOfficeDoc`) is not yet a Git repository. Keep all deliverables clean on disk with an appropriate `.gitignore`; do not initialize a Git repository or push to a remote unless the user explicitly asks.
- **CI portability**: GitHub Actions `.github/workflows/deploy.yml` should require only Python 3.12 (no Node.js dependency needed until a future Astro `landing/` site is added), so `pytest` verification must run cleanly in Python without requiring Node.js.

---

## 5. Decided Architecture & Specifications

### 5.1 Domain & URL Map (User-Decided + Our Calls)

- **Custom domain (`CNAME`)** *(user-decided)*: `office.aitobox.com`
- **URL layout** *(user-decided: Approach A)*:
  - `/` (`site/index.html`) → redirects via `root_index.html` to `/guide/en/` or `/guide/zh/`
  - `/guide/` (`site/guide/index.html`) *(our call)* → same `root_index.html` redirect so bare `/guide/` never 404s
  - `/guide/en/` (`site/guide/en/`) → English Zensical site (`site_url = "https://office.aitobox.com/guide/en/"`)
  - `/guide/zh/` (`site/guide/zh/`) → Simplified Chinese Zensical site (`site_url = "https://office.aitobox.com/guide/zh/"`)
- **Logo homepage link** *(our call)*: Set `homepage = "/guide/en/"` in `zensical.en.toml` and `homepage = "/guide/zh/"` in `zensical.zh.toml` so clicking the header logo stays on the active documentation home rather than 404ing on a nonexistent `/en/` landing page.

### 5.2 Header, Footer & Metadata Configuration (User-Decided)

| Setting | English (`zensical.en.toml`) | Simplified Chinese (`zensical.zh.toml`) | Decision Owner |
| :--- | :--- | :--- | :--- |
| `site_name` | `"ATBOffice"` | `"ATBOffice"` | User |
| `site_url` | `"https://office.aitobox.com/guide/en/"` | `"https://office.aitobox.com/guide/zh/"` | User |
| `site_description` | `"Fast, private, offline-first desktop office suite for Windows, macOS, and Linux."` | `"快速、私密、离线优先的跨平台桌面办公套件，支持 Windows、macOS 与 Linux。"` | Our call |
| `copyright` | `"Copyright © 2026 ATBOffice"` | `"Copyright © 2026 ATBOffice"` | Our call |
| `repo_url` | `"https://github.com/aitobox/ATBOffice"` | `"https://github.com/aitobox/ATBOffice"` | User |
| `repo_name` | `"ATBOffice"` | `"ATBOffice"` | Our call |
| `app_store_url` | `"https://apps.apple.com/app/atboffice/id6845010074"` | `"https://apps.apple.com/app/atboffice/id6845010074"` | User |
| `contact_email` | `"aitobox@outlook.com"` | `"aitobox@outlook.com"` | User |
| `forum_url` | `"https://www.reddit.com/r/AIToBox/"` | `"https://www.reddit.com/r/AIToBox/"` | User |
| `product_hunt_embed` | *(omitted)* | *(omitted)* | User |
| `footer_links` | `[{ text = "Privacy Policy", url = "/guide/en/privacy_policy/" }]` | `[{ text = "隐私政策", url = "/guide/zh/privacy_policy/" }]` | User |
| `alternate` | `English` (`/guide/en/`, `en`), `简体中文` (`/guide/zh/`, `zh`) | `English` (`/guide/en/`, `en`), `简体中文` (`/guide/zh/`, `zh`) | User |

### 5.3 Theme, Overrides & Extensions

- **Theme**: `material` with `custom_dir = "overrides"`, `language = "en"` / `"zh"`, Glacier light (`default`, `light-blue`/`cyan`) and dark (`slate`, `light-blue`/`cyan`) palettes, `Inter` + `JetBrains Mono`, features `["navigation.top", "navigation.footer", "search.highlight", "content.code.copy"]`.
- **Overrides**: Use the starter templates (`overrides/main.html`, `overrides/partials/header.html`, `overrides/partials/source.html`, `overrides/partials/copyright.html`).
- **Scripts & Styles**:
  - `overrides/main.html` injects `javascripts/language-detector.js` in `<head>` when `config.extra.multilingual = true`.
  - `extra_javascript` includes `javascripts/ascii-diagram.js`, offline `vendor/katex/*` (`katex.min.js`, `auto-render.min.js`, `copy-tex.min.js`, `mhchem.min.js`), and `javascripts/katex.js`. **Do not** include `javascripts/language-detector.js` in `extra_javascript` to avoid double execution.
  - `extra_css` includes `vendor/katex/katex.min.css` and `stylesheets/extra.css`.
- **Markdown extensions**: All 23 extensions defined by `atb-zensical-theme-starter`.

### 5.4 Navigation & Content Mapping (1:1 Slugs)

Every page keeps the exact same filename under `docs/en/` and `docs/zh/`:

| Filename | English `nav` Title | Simplified Chinese `nav` Title |
| :--- | :--- | :--- |
| `index.md` | `Home` | `首页` |
| `01-first-5-minutes.md` | `1. First 5 Minutes` | `1. 最初 5 分钟` |
| `02-quire-writer.md` | `2. Quire — Word Processor` | `2. Quire — 文字处理` |
| `03-ledger-spreadsheet.md` | `3. Ledger — Spreadsheets` | `3. Ledger — 电子表格` |
| `04-lectern-presentations.md` | `4. Lectern — Presentations` | `4. Lectern — 演示文稿` |
| `05-highlights-and-tips.md` | `5. Highlights & Shortcuts` | `5. 特色功能与快捷键` |
| `privacy_policy.md` | `Privacy Policy` | `隐私政策` |

Content adaptation rules *(our call)*:

- Remove the manual line-1 breadcrumb bar (`**Home** · [1. First 5 Minutes]...`) and bottom prev/next footer line (`[← Previous: ...] | [Back to Handbook Home] | [Next: ...]`) from all 7 pages, since Zensical's sidebar and `navigation.footer` provide native navigation.
- Preserve all body links between chapters (relative links like `01-first-5-minutes.md`, `privacy_policy.md`) and all 9 image links (`images/*.png`).
- Keep brand/app names untranslated in Chinese (`ATBOffice`, `Quire`, `Ledger`, `Lectern`), and source all Simplified Chinese UI labels (menus, dialogs, theme/layout names, and built-in template names) directly from the authoritative app localization catalog at `/Users/brainzhang/work/aitobox/ATBOffice/src/atboffice/resources/locale/zh-CN.json` (e.g., `Apple 现代`, `暖纸青绿`, `经典 Office 2003`, `Paper 现代扁平`, `Ribbon 功能区`, `幻灯片浏览`, `表格自动套用格式`, `现代型信函`, `修订`).
- Because the Chinese site temporarily reuses the 9 English UI screenshots *(our call)*, use the official Chinese UI labels in body prose and add brief English parenthetical hints only where a reader matching an English screenshot button or tab would otherwise be confused (e.g., `启动中心（Start Center）`).
- Copy all 9 PNG screenshots (`classic-luna-2003.png`, `lectern-overview.png`, `ledger-overview.png`, `options-and-language.png`, `quire-overview.png`, `quire-ribbon.png`, `start-center-recent.png`, `start-center-templates.png`, `theme-chooser.png`) into both `docs/en/images/` and `docs/zh/images/`.

### 5.5 Language Detection & Redirection Contract

- **Supported languages**: `['en', 'zh']` (`en` = `English`, `zh` = `简体中文`).
- **Storage key**: `localStorage['preferred_language']`.
- **Locale normalization**:
  - Any `zh*` tag (`zh`, `zh-cn`, `zh-sg`, `zh-hans`, `zh-tw`, `zh-hk`, `zh-mo`, `zh-hant`, case-insensitive, `_` normalized to `-`) maps to `'zh'`.
  - Any other locale (including `en*`, `ja`, `de`, `fr`, etc.) maps to `'en'`.
- **Root redirect (`root_index.html`, copied to `site/index.html` and `site/guide/index.html`)**:
  - Resolution order: `?lang=` query param → `localStorage['preferred_language']` → `navigator.languages` / `navigator.language` → fallback `'en'`.
  - Redirects via `window.location.replace('/guide/' + targetLang + '/' + window.location.search + window.location.hash)`.
  - `<noscript>` refreshes to `/guide/en/`; `<link rel="canonical" href="https://office.aitobox.com/guide/en/">`; fallback body lists only `English` (`/guide/en/`) and `简体中文` (`/guide/zh/`).
- **In-page detector & switcher (`docs/{en,zh}/javascripts/language-detector.js`)**:
  - Guard flag: `window.__atboffice_lang_detector_initialized`.
  - `getCurrentPageLang(pathname)` extracts `en` or `zh` from `/guide/(en|zh)(/|$)` (with fallback `/(en|zh)(/|$)`).
  - `replaceLangInPath(pathname, fromLang, toLang)` swaps `/guide/<fromLang>` → `/guide/<toLang>` while preserving subpaths, search query, and hash.
  - Resolution order: (1) `?lang=` override (persisted to `localStorage`), (2) same-host internal navigation (`document.referrer` host === `window.location.host`) preserves current page language and persists it to `localStorage`, (3) saved `localStorage` preference, (4) browser locale detection.
  - UI hydration updates `#atb-lang-current-label` / `.atb-lang-current`, sets `.is-active` on the active `.atb-lang-item`, saves clicked `data-lang` to `localStorage`, and closes `<details id="atb-lang-switcher">` on outside click or `Escape`.

### 5.6 Build Script, CI/CD & Automated Verification

- **`test.sh`**:
  - Supports `-b/--build-only`, `-l/--lint`, `--fix-lists`, `-s/--serve` (defaults to `zensical.en.toml`), `-p/--port`, `--no-open`, `-h/--help`.
  - Cleans `site/` (`rm -rf site && mkdir -p site`) before building every `zensical.*.toml`.
  - Copies `root_index.html` to `site/index.html` and `site/guide/index.html`, copies `CNAME` to `site/CNAME`, and touches `site/.nojekyll`.
- **`.github/workflows/deploy.yml`**:
  - Triggers on `push` to `main` and `workflow_dispatch`.
  - Uses Python 3.12, installs `requirements.txt`, runs `./test.sh -l`, `./test.sh -b`, `pytest -v`, uploads `site` with `actions/upload-pages-artifact@v3`, and deploys with `actions/deploy-pages@v4`.
- **`tests/` (`pytest`)**:
  - Verifies `./test.sh -b` build output: all 7 pages in `site/guide/en/` and `site/guide/zh/`, all 9 images in both languages, `site/index.html`, `site/guide/index.html`, `site/CNAME` (`office.aitobox.com`), and `site/.nojekyll`.
  - Verifies zero leftover `ATBCmder` / `cmder.aitobox.com` / unsupported 11-language references in built HTML and JS.
  - Verifies Header/Footer links (`App Store`, `GitHub`, `Contact`, `Forum`, localized `Privacy Policy`) and language switcher hrefs (`/guide/en/...`, `/guide/zh/...`).
  - Verifies `language-detector.js` and `root_index.html` routing behavior (pure-Python structural/regex assertions plus optional `node` runtime test if `node` is present).

---

## 6. What Is Left to the Builder

- Exact Simplified Chinese translation prose and tone (while preserving accuracy, structure, and official ATBOffice terminology).
- Optional Markdown polish during migration (e.g., upgrading tip/callout blockquotes to GFM `> [!TIP]` / `> [!NOTE]` admonitions and formatting keyboard shortcuts with `<kbd>` keycaps where helpful).
- Exact `.gitignore` contents and developer `README.md` documenting local commands.
- Exact file layout and assertions inside `tests/` and whether `pytest` is listed in `requirements.txt` or installed in the CI step.
