# ATBOffice Documentation

Official bilingual (**English** and **Simplified Chinese**) static documentation site for [ATBOffice](https://github.com/aitobox/ATBOffice), published at **[https://office.aitobox.com](https://office.aitobox.com)** via GitHub Pages and [Zensical](https://github.com/zensical).

## Site Structure

- `/` & `/guide/` — Automatic language detection redirect (`root_index.html`) routing visitors to `/guide/en/` or `/guide/zh/`.
- `/guide/en/` — English User Handbook (`docs/en/`, built with `zensical.en.toml`).
- `/guide/zh/` — Simplified Chinese User Handbook (`docs/zh/`, built with `zensical.zh.toml`).

## Repository Layout

```text
ATBOfficeDoc/
├── CNAME                          # Custom domain: office.aitobox.com
├── zensical.en.toml               # English site configuration -> site/guide/en/
├── zensical.zh.toml               # Simplified Chinese site configuration -> site/guide/zh/
├── root_index.html                # Root & /guide/ redirector (en / zh)
├── overrides/                     # Apple glassmorphic header, source, copyright, head scripts
├── docs/
│   ├── en/                        # English Markdown chapters, images, CSS, JS, offline KaTeX
│   └── zh/                        # Simplified Chinese Markdown chapters, images, CSS, JS, offline KaTeX
├── scripts/
│   └── format_markdown_lists.py   # MD032 blank-line-before-list checker & fixer
├── tests/                         # Automated build, link, asset, and routing tests
├── test.sh                        # Local build, lint, and preview CLI
└── .github/workflows/deploy.yml   # GitHub Actions CI & GitHub Pages deployment
```

## Local Development

Install Python dependencies:

```bash
pip install -r requirements.txt
```

Build and preview locally at `http://localhost:8000/`:

```bash
./test.sh
```

Useful commands:

```bash
./test.sh -b            # Build static site into site/ without starting server
./test.sh -s            # Live Zensical dev server (English config)
./test.sh -l            # Check Markdown list blank spacing (MD032)
./test.sh --fix-lists   # Auto-fix Markdown list blank spacing
pytest -v               # Run automated build and language-routing verification tests
```
