# ATBOffice Bilingual Landing Page Design

**Date:** 2026-12-15  
**Repository:** `aitobox/ATBOfficeDoc`  
**Production Domain:** `https://office.aitobox.com`  
**Scope Size:** Project (Astro 4 + Tailwind CSS bilingual landing page at `/en/` & `/zh/`, OS-aware free/open-source downloads, root & `/guide/` routing integration, Zensical homepage linking, CI/CD, and automated verification)

---

## 1. Intent & Why

Build the official bilingual (**English** and **Simplified Chinese**) landing page for **ATBOffice** at the root of `https://office.aitobox.com` (`/` → `/en/` or `/zh/`), while preserving the existing Zensical user handbook at `/guide/en/` and `/guide/zh/`.

ATBOffice is a clean, standalone, offline-first desktop office suite across **macOS, Linux, and Windows**. It is distributed **free across all three platforms** and **open source** on GitHub. The landing page is designed for everyday, non-technical users: warm, plainspoken copy with zero developer jargon, clear screenshots of the real suite (Quire, Ledger, Lectern), and frictionless OS-aware trial downloads.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals

- **Beginner-friendly story flow (Approach 1)**: Lead with an OS-aware Hero + interactive 3-app preview, followed by a calm 4-item Clean Promise Bar (`No Ads`, `No Subscriptions`, `No Forced Login`, `Free & Open Source`), beginner resonance cards, three interactive screenshot showcases, a 3-platform download matrix, and a gentle trial banner.
- **Scheme A platform distribution**: Auto-detect the visitor's OS on the client for the Hero CTA and download card highlight:
  - **macOS**: Primary **Mac App Store** button (`https://apps.apple.com/app/atboffice/id6845010074`, recommended) + secondary **GitHub Releases DMG** link.
  - **Windows**: Portable ZIP download via **GitHub Releases** with a 1-line unzip & launch hint.
  - **Linux**: Self-contained AppImage download via **GitHub Releases** with a 1-line executable permission hint.
- **Zero framework bloat**: Pure Astro 4 + Tailwind CSS + TypeScript static build with tiny inline `<script is:inline>` enhancements and zero-FOUC theme detection.
- **Bilingual parity (`en` and `zh`)**: 1:1 mirrored routes (`/en/`, `/zh/`) and `/guide/{en,zh}/` cross-links, sharing `localStorage['preferred_language']`.
- **Single source of truth for screenshots**: Sync the 10 selected screenshots from `docs/en/images/` during build/validation rather than duplicating committed image files.

### Non-Goals

- Adding client frameworks (React, Vue, Svelte) or external analytics/tracking scripts.
- Building translations beyond `en` and `zh` in this phase (designed so extra locales can be added later cleanly).
- Exposing internal engineering terms (`PySide6`, `Qt 6`, `Nuitka`, `lxml`) in user-facing copy.

### Anti-Goals

- Breaking existing `/guide/en/` or `/guide/zh/` URLs or leaving `/guide/` without a redirector.
- Writing to `localStorage` on initial load inside the anti-FOUC theme script or calling `localStorage` without `try/catch`.
- Leaving `ATBPlayer` or `ATBCmder` template leftovers in built HTML or JS.

---

## 3. Approaches Considered

### Approach 1 (Selected): Story-Flow + Interactive App Preview + Clean Promise Bar

- Hero with OS-aware CTA and interactive 3-app screenshot switcher (`Quire` / `Ledger` / `Lectern`), followed by a 4-point Clean Promise Bar, 4 beginner pain-point cards, 3 alternating screenshot showcases (`Templates & Start Center`, `Modern vs. Classic 2003 Themes`, `9 Languages & Local Privacy`), 3-platform download cards, and a conversion banner.
- **Trade-offs**: Matches ATB family visual craft, builds trust with real screenshots and live tab switching, and guides beginners directly to the right installer. Requires disciplined copy length so the 6-section flow stays scannable.

### Approach 2 (Rejected): 2–3 Screen Ultra-Minimal Download Page

- Short hero + 3 platform buttons + brief summary cards.
- **Trade-offs**: Minimal scrolling, but leaves out visual proof of the dual-era themes, built-in templates, and three editors that reassure first-time users.

### Approach 3 (Rejected): High-Density Bento Comparison Grid

- Multi-cell grid centered on an explicit feature comparison table against commercial cloud office suites.
- **Trade-offs**: Fast scanning, but shrinks screenshot clarity and risks an adversarial tone instead of a calm, independent aesthetic.

---

## 4. Architecture & Routing

### URL Map

- `/` (`root_index.html` → `site/index.html`) → detects `?lang=` / `localStorage['preferred_language']` / browser language and redirects to `/en/` or `/zh/` (default `/en/`).
- `/en/` and `/zh/` → Astro landing pages (`landing/src/pages/{en,zh}/index.astro`).
- `/en/privacy_policy/` and `/zh/privacy_policy/` → static redirects to `/guide/{en,zh}/privacy_policy/`.
- `/guide/` (`guide_index.html` → `site/guide/index.html`) → redirects to `/guide/en/` or `/guide/zh/`.
- `/guide/en/` and `/guide/zh/` → Zensical documentation sites (`homepage` updated to `/en/` and `/zh/` so clicking the docs logo returns to the matching landing page).

### Official Links & Brand Palette

- **Domain**: `https://office.aitobox.com`
- **Mac App Store**: `https://apps.apple.com/app/atboffice/id6845010074`
- **GitHub Repository**: `https://github.com/aitobox/ATBOffice`
- **GitHub Releases**: `https://github.com/aitobox/ATBOffice/releases/latest`
- **Reddit Forum**: `https://www.reddit.com/r/AIToBox/`
- **Contact Email**: `aitobox@outlook.com`
- **Brand Colors** (from `app_icon.svg`): Quire Blue `#2B66C5` / `#1F56B0`, Ledger Green `#2F8F45`, Lectern Orange `#D2602A`.

---

## 5. Build, CI & Verification

- `test.sh` runs `npm --prefix landing run test:data` and `npm --prefix landing run build`, copies `landing/dist/` into `site/`, compiles `zensical.en.toml` and `zensical.zh.toml` into `site/guide/{en,zh}/`, and installs `root_index.html`, `guide_index.html`, `CNAME`, and `.nojekyll`.
- `.github/workflows/deploy.yml` sets up Node.js 22 alongside Python 3.12, runs `npm --prefix landing ci`, `./test.sh -l`, `./test.sh -b`, and `pytest -v`.
- `landing/tests/validate-data.mjs` asserts EN/ZH schema parity, link invariants, screenshot existence, and clean copy.
- `tests/test_site_build.py` and `tests/test_language_routing.py` verify root/guide redirects, built landing + guide HTML, image resolution, header/footer links, `hreflang`, and zero leftovers.
