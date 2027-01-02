# Bilingual Release Notes Chapter & `atboffice-version-management` Skill Design

**Date:** 2027-01-02  
**Repository:** `aitobox/ATBOfficeDoc`  
**Scope Size:** Medium incremental feature (data layer, sync/render script, bilingual chapter, progressive live-latest JS, timeline CSS, navigation, local skill, and automated tests)

---

## 1. Intent & Why

ATBOffice ships frequent releases (18 releases from `v0.2.0` to `v1.9.0`, often every 1–2 days). Adding a dedicated **Release Notes / 版本更新记录** chapter at the end of the bilingual `guide` handbook gives visitors immediate visual proof that the suite is actively maintained and continuously refined, building trust with prospective and existing users.

At the same time, adding a project-local skill (`atboffice-version-management`) makes syncing future GitHub Releases, translating them into Simplified Chinese, rebuilding, and verifying the docs a repeatable one-step workflow.

---

## 2. Approaches Considered

### Approach 1 (Selected): Static Bilingual Docs + Sync Script + Progressive Live-Latest JS + Local Skill

- Store structured release records in `data/releases.json` (both `body_en` and `body_zh`).
- Generate `docs/en/releases.md` and `docs/zh/releases.md` deterministically via `scripts/sync_releases.py` (Python 3.12 stdlib only).
- Add a lightweight progressive-enhancement script (`docs/{en,zh}/javascripts/releases-live.js`) that checks the GitHub Releases API (10-minute `sessionStorage` cache) only on the Release Notes page and injects any newer releases above the static timeline (with strict URL prefix validation and silent fallback if offline/rate-limited).
- Provide `.agents/skills/atboffice-version-management/SKILL.md` so each new release can be synced, translated, rendered, and verified cleanly.
- *Trade-offs:* Combines fast static rendering, full-text site search, fluent Chinese translations, offline CI determinism, and immediate visibility of brand-new releases. Unsynced live releases temporarily show cleaned English text on the Chinese page until the skill is run.

### Approach 2 (Rejected): Pure Static Bilingual Pages + Manual Sync

- Simpler with zero runtime network requests, but the top date on the handbook stalls whenever a release ships before docs are re-synced, weakening the sense of active iteration.

### Approach 3 (Rejected): Daily Scheduled GitHub Actions Rebuild

- Keeps static HTML updated daily without client-side fetches, but adds CI network dependency, runs scheduled builds continuously, and lags up to 24 hours behind a fresh release.

---

## 3. Goals, Non-Goals & Anti-Goals

### Goals

- Add a single-page timeline chapter at the end of both `guide/en/` and `guide/zh/` navigation (`releases.md`).
- Show an activity summary banner at the top (total releases, latest version & date, recent 30-day release count, GitHub Releases link).
- Default-expand **only the latest 1 release** and collapse all older releases with date and change-count summaries in their titles so dense shipping cadence is visible above the fold.
- Translate all 18 existing releases (`v0.2.0`–`v1.9.0`) into fluent, natural Simplified Chinese for `docs/zh/releases.md`.
- Curate `v0.2.0` into a clean milestone summary (avoiding a 34 KB raw PR dump) and present `v0.3.0`–`v0.6.0` compare-only releases concisely with GitHub diff links.
- Support progressive live-latest injection via `releases-live.js` with 10-minute `sessionStorage` caching and silent failure handling.
- Add `.agents/skills/atboffice-version-management/SKILL.md` and automated tests covering data integrity, cleaning logic, live JS helpers, built HTML, and skill presence.

### Non-Goals

- Modifying the Astro landing page (`landing/`) layout or adding scheduled GitHub Actions cron workflows.
- Adding third-party Python or npm dependencies (`scripts/sync_releases.py` uses Python 3.12 stdlib only).
- Creating separate subpages per release in the sidebar.

### Anti-Goals

- Leaking internal development noise (`Epic #1064`, issue/PR numbers, commit hashes, raw `@aitoboxinc` PR URL walls) into user-facing handbook pages.
- Rendering unvalidated external URLs or unsafe HTML from GitHub API responses (all live DOM rendering uses `createElement`/`textContent` and strict URL prefix checks).
- Breaking offline builds, `./test.sh -l` (MD032 blank line spacing), or `pytest` checks.

---

## 4. Constraints

- `docs/en/stylesheets/extra.css` and `docs/zh/stylesheets/extra.css` must stay byte-for-byte identical.
- `docs/en/javascripts/releases-live.js` and `docs/zh/javascripts/releases-live.js` must stay byte-for-byte identical.
- All Markdown files under `docs/en/` and `docs/zh/` must pass `./test.sh -l` (`scripts/format_markdown_lists.py --check`).
- No forbidden leftover tokens (including `Epic #1064`) may appear anywhere in `site/`.
- Local skill follows Antigravity lowercase hyphenated naming under `.agents/skills/atboffice-version-management/SKILL.md`.

---

## 5. Decided Specifications

1. **Data layer (`data/releases.json`)**: Array of release objects sorted newest-first with `tag`, `name`, `published_at`, `html_url`, `body_en`, `body_zh`, `stats`, and optional `manual_en` / `kind`.
2. **Sync & render CLI (`scripts/sync_releases.py`)**:
   - `fetch`: Uses `gh api 'repos/aitobox/ATBOffice/releases?per_page=100' --paginate` with `urllib.request` fallback; skips drafts; cleans raw English markdown; preserves existing `body_zh` and `manual_en` entries; lists tags missing `body_zh`.
   - `render`: Deterministically writes `docs/en/releases.md` and `docs/zh/releases.md` with summary banner, live mount slot, expanded latest release (`???+ info`), and collapsed history (`??? note`), using bold category paragraphs instead of `#` headings to keep the right-hand TOC uncluttered, and strict MD032 blank lines before all lists.
3. **Progressive live-latest script (`docs/{en,zh}/javascripts/releases-live.js`)**:
   - Activates only when `#atb-releases-summary` exists.
   - Fetches `data-releases-api` with 10-minute `sessionStorage` cache, exports pure helpers for Node.js tests, validates `html_url` prefix, updates summary metrics, and prepends safe DOM release cards for newer versions.
4. **Styling (`docs/{en,zh}/stylesheets/extra.css`)**: Section 19 styles `.atb-releases-summary`, `.atb-releases-metrics`, `.atb-releases-metric`, `.atb-releases-cta`, `.atb-live-badge`, and `.atb-release-cat` in both light (`default`) and dark (`slate`) schemes.
5. **Navigation & index**: Register `javascripts/releases-live.js` and append `Release Notes` / `版本更新记录` at the end of `nav` in `zensical.{en,zh}.toml` and at the end of the chapter list in `docs/{en,zh}/index.md`.
6. **Local skill (`.agents/skills/atboffice-version-management/SKILL.md`)**: Documents the 5-step workflow (`fetch` → translate `body_zh` using handbook glossary → `render` → lint/build/pytest → report summary).
7. **Verification (`tests/test_site_build.py`)**: Extend `CHAPTER_SLUGS` and language switcher tests, plus unit/integration assertions for `data/releases.json`, `scripts/sync_releases.py`, `releases-live.js`, built HTML pages, asset parity, and the skill file.

---

## 6. Calls Left to Implementation

- Exact wording polish for curated `v0.2.0` summary bullets and Chinese translations consistent with existing `docs/zh/` terminology.
- Exact CSS spacing/visual polish within the existing Glacier & Ocean Tech design system.
