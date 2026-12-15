# ATBOffice Website & Documentation

Official bilingual (**English** and **Simplified Chinese**) landing page and documentation site for [ATBOffice](https://github.com/aitobox/ATBOffice), published at **[https://office.aitobox.com](https://office.aitobox.com)** via GitHub Pages, **Astro 4 + Tailwind CSS**, and [Zensical](https://github.com/zensical).

## Site Structure

- `/` — Automatic language detection redirect (`root_index.html`) routing visitors to `/en/` or `/zh/`.
- `/en/` & `/zh/` — Bilingual product landing page (`landing/`) showcasing Quire, Ledger, and Lectern across macOS, Linux, and Windows.
- `/guide/` — Automatic language detection redirect (`guide_index.html`) routing visitors to `/guide/en/` or `/guide/zh/`.
- `/guide/en/` — English User Handbook (`docs/en/`, built with `zensical.en.toml`).
- `/guide/zh/` — Simplified Chinese User Handbook (`docs/zh/`, built with `zensical.zh.toml`).

## Repository Layout

```text
ATBOfficeDoc/
├── CNAME                          # Custom domain: office.aitobox.com
├── landing/                       # Astro 4 + Tailwind CSS + TypeScript bilingual landing page
├── zensical.en.toml               # English site configuration -> site/guide/en/
├── zensical.zh.toml               # Simplified Chinese site configuration -> site/guide/zh/
├── root_index.html                # Root redirector (/ -> /en/ or /zh/)
├── guide_index.html               # Guide redirector (/guide/ -> /guide/en/ or /guide/zh/)
├── overrides/                     # Apple glassmorphic header, source, copyright, head scripts
├── docs/
│   ├── en/                        # English Markdown chapters, images, CSS, JS, offline KaTeX
│   └── zh/                        # Simplified Chinese Markdown chapters, images, CSS, JS, offline KaTeX
├── scripts/
│   └── format_markdown_lists.py   # MD032 blank-line-before-list checker & fixer
├── tests/                         # Automated build, link, asset, and routing tests
├── test.sh                        # Unified local lint, Astro + Zensical build, and preview CLI
└── .github/workflows/deploy.yml   # GitHub Actions CI & GitHub Pages deployment
```

## Local Development

Install Python and Node.js (22+) dependencies:

```bash
pip install -r requirements.txt
npm --prefix landing ci
```

Validate landing data, build landing + documentation, and preview locally at `http://localhost:8000/`:

```bash
./test.sh
```

Useful commands:

```bash
npm --prefix landing run test:data  # Validate landing page data & EN/ZH parity
npm --prefix landing run check      # Type-check Astro components and TypeScript
./test.sh -b                        # Build static site into site/ without starting server
./test.sh -s                        # Live Zensical dev server (English config)
./test.sh -l                        # Check Markdown list blank spacing (MD032)
./test.sh --fix-lists               # Auto-fix Markdown list blank spacing
pytest -v                           # Run automated build and language-routing verification tests
```
