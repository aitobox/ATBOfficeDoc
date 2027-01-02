---
name: atboffice-version-management
description: >-
  Sync new ATBOffice GitHub Releases into the 11-language user handbook
  (data/releases.json and docs/<lang>/releases.md across en, zh, zh-hant, de,
  es, fr, it, ja, ko, pt, ru), translate new release notes into all 10
  non-English locales, and verify config sync, completeness, lint, build, and
  pytest checks. Use whenever a new ATBOffice version is released or the user
  asks to update/sync Release Notes in this documentation repo.
---

# ATBOffice Version Management (11-Language Release Notes Sync & Translation)

Follow this procedure whenever a new ATBOffice version is published on
`https://github.com/aitobox/ATBOffice/releases`.

Canonical 11 locales:
`en`, `zh`, `zh-hant`, `de`, `es`, `fr`, `it`, `ja`, `ko`, `pt`, `ru`.

## Steps

1. **Fetch new releases from GitHub**

   Run:

   ```bash
   python3 scripts/sync_releases.py fetch
   ```

   This incrementally merges all non-draft releases into `data/releases.json`
   (under each entry's `bodies` map), cleans internal engineering noise
   (`Epic #xxx`, issue/PR numbers, commit hashes, raw contributor walls),
   preserves all existing `bodies[lang]` translations and `manual_en` entries
   (such as the curated `v0.2.0` summary), and prints any release tags missing
   translations for each of the 10 non-English locales.

   If all 10 non-English locales report `(0): none`, proceed directly to Step 3.

2. **Translate newly added release notes into all 10 non-English locales**

   For each tag listed as missing in `data/releases.json`, translate every
   heading and bullet of `bodies["en"]` faithfully into natural, idiomatic
   prose for **all 10 non-English locales**:

   - `zh` (Simplified Chinese)
   - `zh-hant` (Idiomatic Traditional Chinese — e.g. `檔案`、`資料夾`、`試算表`、`投影片`、`效能`、`設定`、`複製`, NOT mechanical char-by-char conversion)
   - `de` (Standard German)
   - `es` (Neutral international Spanish)
   - `fr` (Standard French)
   - `it` (Standard Italian)
   - `ja` (Polite standard Japanese: です・ます)
   - `ko` (Polite standard Korean: 합니다/해요)
   - `pt` (General Brazilian Portuguese)
   - `ru` (Standard Russian)

   Requirements:

   - Save each translation to `entry["bodies"][lang]` in `data/releases.json`.
   - Maintain **1:1 heading and bullet parity** with `bodies["en"]` — do **not** drop or summarize bullets.
   - Keep proper names, format names, code spans, and URLs verbatim: `Quire`, `Ledger`, `Lectern`, `Ribbon`, `SmartArt`, `MCP`, `DOCX`, `XLSX`, `PPTX`, `VML`, `EMF`, `PDF`.
   - Ensure zero internal tokens leak into any locale (no `Epic #1064`, PR links, or commit hashes).
   - For compare-only maintenance releases (`Maintenance and incremental improvements. [View full commit diff on GitHub](<compare_url>).`), translate the sentence idiomatically while preserving the exact URL.

   ### Core Heading Terminology Reference

   | English | `zh` | `zh-hant` | `de` | `es` | `fr` | `it` | `ja` | `ko` | `pt` | `ru` |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | `### Added` | `### 新增` | `### 新增` | `### Hinzugefügt` | `### Añadido` | `### Ajouté` | `### Aggiunto` | `### 追加` | `### 추가` | `### Adicionado` | `### Добавлено` |
   | `### Changed` | `### 变更` | `### 變更` | `### Geändert` | `### Cambiado` | `### Modifié` | `### Modificato` | `### 変更` | `### 변경` | `### Alterado` | `### Изменено` |
   | `### Performance` | `### 性能优化` | `### 效能最佳化` | `### Leistung` | `### Rendimiento` | `### Performances` | `### Prestazioni` | `### パフォーマンス` | `### 성능` | `### Desempenho` | `### Производительность` |
   | `### Fixed` | `### 修复` | `### 修復` | `### Behoben` | `### Corregido` | `### Corrigé` | `### Corretto` | `### 修正` | `### 수정` | `### Corrigido` | `### Исправлено` |
   | `### Documentation` | `### 文档` | `### 文件` | `### Dokumentation` | `### Documentación` | `### Documentation` | `### Documentazione` | `### ドキュメント` | `### 문서` | `### Documentação` | `### Документация` |
   | `### Maintenance` | `### 维护` | `### 維護` | `### Wartung` | `### Mantenimiento` | `### Maintenance` | `### Manutenzione` | `### 保守` | `### 유지보수` | `### Manutenção` | `### Обслуживание` |

3. **Render all 11 handbook release pages**

   Run:

   ```bash
   python3 scripts/sync_releases.py render
   ```

   This deterministically regenerates `docs/<lang>/releases.md` for all 11
   locales using UI strings from `data/locales.json`, with the latest release
   expanded, older releases collapsed with localized date and change-count
   summaries, and MD032-compliant blank lines before all lists.

4. **Check, lint, build, and verify**

   Run:

   ```bash
   python3 scripts/sync_i18n_configs.py --check && \
   python3 scripts/sync_releases.py check && \
   ./test.sh -l && \
   ./test.sh -b && \
   pytest -v
   ```

   All five checks must exit `0` with complete 11-language coverage, no
   Markdown spacing errors, no broken links/assets, and no forbidden leftover
   tokens in `site/`.

5. **Report summary**

   Report the newly synced version tag(s), publication date(s), bullet counts
   translated across all 10 non-English locales, and the verification command
   results. Ask the user before committing or pushing.
