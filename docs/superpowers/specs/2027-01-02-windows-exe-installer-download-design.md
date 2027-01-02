# Windows `.exe` One-Click Installer Download Design

**Date:** 2027-01-02  
**Repository:** `aitobox/ATBOfficeDoc`  
**Scope Size:** Small incremental change (landing page download card & Hero resolver, bilingual handbook sync, and build test updates)

---

## 1. Intent & Why

ATBOffice now ships a Windows one-click setup installer (`ATBOffice-<ver>-windows-x64-setup.exe`, e.g., `ATBOffice-1.9.0-windows-x64-setup.exe`) aimed at everyday Windows users who want guided installation instead of unzipping a portable folder.

This change updates the homepage Windows download card and Hero auto-detection CTA to prioritize the `.exe` installer while still offering the `.zip` portable archive and clear bilingual installation docs, matching the visual structure of the macOS and Linux cards.

---

## 2. Approaches Considered

### Download URL Resolution

- **Approach 1 (Selected): Client-side dynamic resolution via GitHub Releases API + `releases/latest` fallback**
  - Static HTML defaults every download link to `https://github.com/aitobox/ATBOffice/releases/latest`.
  - On page load, a small inline script fetches `https://api.github.com/repos/aitobox/ATBOffice/releases/latest` (cached for 10 minutes in `sessionStorage`), validates that matched URLs start with `https://github.com/aitobox/ATBOffice/releases/download/`, and upgrades `.exe` and `.zip` links to direct asset downloads.
  - Trade-offs: Gives beginners a direct download click with zero version bumps on future releases; gracefully falls back to `releases/latest` on API failure or rate limits.
- **Approach 2 (Rejected): Hardcoded version URL in `site.ts`**
  - Purely static, but requires manual edits and redeploys on every ATBOffice release.
- **Approach 3 (Rejected): Always link to `releases/latest`**
  - Zero maintenance, but forces beginners to pick the right file out of many cross-platform release assets.

### Card Secondary Links & Handbook Scope

- **Approach A (Selected): Dual inline secondary links + bilingual `download.md` sync**
  - Keeps one clean secondary row below the Windows primary button: direct `.zip` portable download and a link to `/guide/{lang}/download/#2-windows`.
  - Updates both `docs/zh/download.md` and `docs/en/download.md` (plus the single portable-only Windows note in `mcp.md`) so linked documentation matches the homepage.
- **Approach B (Rejected): Homepage-only single secondary link**
  - Leaves a gap between the homepage and the linked install guide.

---

## 3. Goals, Non-Goals & Anti-Goals

### Goals

- Prioritize `ATBOffice-<ver>-windows-x64-setup.exe` with a `推荐` / `Recommended` badge on the Windows card, visually aligned with macOS and Linux (including proper dark-mode badge contrast).
- Provide side-by-side secondary links for `.zip` portable download and the `#2-windows` guide section.
- Update Hero auto-detection on Windows to display `.exe` copy and resolve to the latest `*-windows-x64-setup.exe` direct URL.
- Synchronize `docs/zh/download.md`, `docs/en/download.md`, and the Windows note in `docs/{zh,en}/mcp.md`.
- Extend automated tests and verify lint, data parity, type-checking, build, and `pytest`.

### Non-Goals

- Changing download behavior or copy of the macOS or Linux cards.
- Adding new npm/Python dependencies or altering global theme styles.
- Changing the `#2-windows` heading anchor in either locale.

### Anti-Goals

- Allowing arbitrary external URLs returned by the API (strict `releasesDownloadPrefix` check required).
- Breaking 1:1 EN/ZH schema key parity in `landing/src/i18n/`.
- Introducing forbidden internal stack terms (`PySide6`, `Nuitka`, `lxml`) into `landing/src/i18n/`.

---

## 4. Constraints

- All Markdown files under `docs/en/` and `docs/zh/` must pass `./test.sh -l` (blank line before lists).
- `landing/src/i18n/en.ts` and `zh.ts` must keep identical deep key shapes (`npm --prefix landing run test:data`).
- Existing `SITE.*` keys tested by `landing/tests/validate-data.mjs` remain unchanged; only new properties are added.

---

## 5. Decided Specifications

1. **Landing constants (`landing/src/data/site.ts`)**: Add `releasesApiUrl` and `releasesDownloadPrefix` to `SITE`.
2. **Landing copy (`landing/src/i18n/{types,zh,en}.ts`)**: Add optional `secondaryGuideCta` to `PlatformDownloadCopy`; update `hero.ctaLabels.windows`, `hero.osSubtext.switchPlatformsLink`, and `download.platforms.windows`.
3. **Components (`DownloadSection.astro`, `Hero.astro`, `LandingPage.astro`)**:
   - Add `data-releases-api` and `data-releases-prefix` on `#download`.
   - Add `data-release-asset="-windows-x64-setup.exe"` and `recommendedBadge` to the Windows primary CTA, plus the `.zip` (`data-release-asset="-windows-x64.zip"`) and `#2-windows` secondary links.
   - Add `data-windows-asset="-windows-x64-setup.exe"` on `#hero-primary-cta` and propagate it during client OS detection.
   - Add progressive enhancement script with 10-minute `sessionStorage` cache and silent fallback to `releases/latest`.
4. **Handbook (`docs/{zh,en}/download.md`, `docs/{zh,en}/mcp.md`)**: Split Windows into `2.1` (`.exe` installer, recommended) and `2.2` (`.zip` portable), add comparison table and package naming row, and clarify the portable-folder note in `mcp.md`.
5. **Verification (`tests/test_site_build.py`)**: Assert landing asset attributes, API URL, `#2-windows` guide link, and handbook `.exe`/`.zip` coverage.

---

## 6. Calls Left to Implementation

- Final phrasing polish for EN/ZH copy, `sessionStorage` cache key (`atboffice_latest_release_assets_v1`), and exact test assertions.
