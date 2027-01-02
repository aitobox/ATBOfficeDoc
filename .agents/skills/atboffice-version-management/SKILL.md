---
name: atboffice-version-management
description: >-
  Sync new ATBOffice GitHub Releases into the bilingual user handbook
  (data/releases.json, docs/en/releases.md, and docs/zh/releases.md), translate
  new release notes into fluent Simplified Chinese, and verify lint, build, and
  pytest checks. Use whenever a new ATBOffice version is released or the user
  asks to update/sync Release Notes in this documentation repo.
---

# ATBOffice Version Management (Release Notes Sync & Translation)

Follow this procedure whenever a new ATBOffice version is published on
`https://github.com/aitobox/ATBOffice/releases`.

## Steps

1. **Fetch new releases from GitHub**

   Run:

   ```bash
   python3 scripts/sync_releases.py fetch
   ```

   This incrementally merges all non-draft releases into `data/releases.json`,
   cleans internal engineering noise (`Epic #xxx`, issue/PR numbers, commit
   hashes, raw contributor walls), preserves existing `body_zh` translations and
   `manual_en` entries (such as the curated `v0.2.0` summary), and prints any
   release tags missing `body_zh`.

   If `Missing body_zh (0): none`, proceed directly to Step 3.

2. **Translate newly added release notes into Simplified Chinese**

   For each tag listed under `Missing body_zh` in `data/releases.json`:

   - Translate every heading and bullet of `body_en` faithfully into natural,
     idiomatic Simplified Chinese — do **not** drop or summarize bullets.
   - Save the result to that entry's `body_zh` field in `data/releases.json`.
   - Maintain 1:1 top-level and nested bullet parity with `body_en`.
   - Ensure zero internal tokens leak into `body_zh` (no `Epic #1064`, PR links,
     or commit hashes).

   ### ATBOffice Terminology Glossary

   | English | Simplified Chinese |
   | --- | --- |
   | `### Added` | `### 新增` |
   | `### Changed` | `### 变更` |
   | `### Performance` | `### 性能优化` |
   | `### Fixed` | `### 修复` |
   | `### Documentation` | `### 文档` |
   | `### Maintenance` | `### 维护` |
   | `### Documentation & Maintenance` | `### 文档与维护` |
   | `Quire (word processor)` | `Quire（文字处理）` |
   | `Ledger (spreadsheets)` | `Ledger（电子表格）` |
   | `Lectern (presentations)` | `Lectern（演示文稿）` |
   | WordArt / Transform | 艺术字 / 转换 |
   | Track Changes | 修订 |
   | Comment / Balloon | 批注 / 批注气球 |
   | PivotTable | 数据透视表 |
   | Slide Master | 幻灯片母版 |
   | Header / Footer | 页眉与页脚 |
   | Formula | 公式 |
   | Keep proper names verbatim | `Quire`, `Ledger`, `Lectern`, `Ribbon`, `SmartArt`, `MCP`, `DOCX`, `XLSX`, `PPTX`, `VML`, `EMF`, `PDF` |

   For compare-only maintenance releases (`Maintenance and incremental improvements. [View full commit diff on GitHub](...)`), use:

   ```text
   维护与渐进改进。[在 GitHub 查看完整提交差异](<compare_url>)。
   ```

3. **Render the bilingual handbook pages**

   Run:

   ```bash
   python3 scripts/sync_releases.py render
   ```

   This deterministically regenerates `docs/en/releases.md` and
   `docs/zh/releases.md` with the latest release expanded, older releases
   collapsed with date and change-count summaries, and MD032-compliant blank
   lines before all lists.

4. **Lint, build, and verify**

   Run:

   ```bash
   ./test.sh -l && ./test.sh -b && pytest -v
   ```

   All three checks must exit `0` with no Markdown spacing errors, no broken
   links/assets, and no forbidden leftover tokens in `site/`.

5. **Report summary**

   Report the newly synced version tag(s), publication date(s), bullet counts
   translated, and the verification command results. Ask the user before
   committing or pushing.
