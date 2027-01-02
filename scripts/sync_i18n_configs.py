#!/usr/bin/env python3
"""Generate and validate Zensical configs and root redirect HTMLs from data/locales.json.

Uses only the Python 3.12 standard library.

Usage:
  python3 scripts/sync_i18n_configs.py --write
  python3 scripts/sync_i18n_configs.py --check
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
LOCALES_FILE = ROOT_DIR / "data" / "locales.json"

SHARED_EXTRA_JAVASCRIPT = [
    "/guide/assets/javascripts/ascii-diagram.js",
    "/guide/assets/vendor/katex/katex.min.js",
    "/guide/assets/vendor/katex/contrib/auto-render.min.js",
    "/guide/assets/vendor/katex/contrib/copy-tex.min.js",
    "/guide/assets/vendor/katex/contrib/mhchem.min.js",
    "/guide/assets/javascripts/katex.js",
    "/guide/assets/javascripts/releases-live.js",
]

SHARED_EXTRA_CSS = [
    "/guide/assets/vendor/katex/katex.min.css",
    "/guide/assets/stylesheets/extra.css",
]


def load_locales(path: Path = LOCALES_FILE) -> list[dict[str, Any]]:
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, list) or not data:
        raise ValueError(f"Expected non-empty JSON list in {path}")
    return data


def _toml_str(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def render_zensical_toml(locale: dict[str, Any], all_locales: list[dict[str, Any]]) -> str:
    code = locale["code"]
    site_desc = locale["site_description"]
    zensical_lang = locale["zensical_lang"]
    privacy_text = locale["footer_privacy_text"]

    js_lines = "\n".join(f"  {_toml_str(item)}," for item in SHARED_EXTRA_JAVASCRIPT[:-1])
    js_lines += f"\n  {_toml_str(SHARED_EXTRA_JAVASCRIPT[-1])}"

    css_lines = "\n".join(f"  {_toml_str(item)}," for item in SHARED_EXTRA_CSS[:-1])
    css_lines += f"\n  {_toml_str(SHARED_EXTRA_CSS[-1])}"

    nav_entries = locale["nav"]
    nav_lines = []
    for idx, item in enumerate(nav_entries):
        comma = "," if idx < len(nav_entries) - 1 else ""
        nav_lines.append(f"  {{ {_toml_str(item['label'])} = {_toml_str(item['file'])} }}{comma}")
    nav_block = "\n".join(nav_lines)

    alt_lines = []
    for idx, loc in enumerate(all_locales):
        comma = "," if idx < len(all_locales) - 1 else ""
        alt_lines.append(
            f"  {{ name = {_toml_str(loc['native_name'])}, link = {_toml_str('/guide/' + loc['code'] + '/')}, lang = {_toml_str(loc['code'])} }}{comma}"
        )
    alt_block = "\n".join(alt_lines)

    return f"""[project]
site_name        = "ATBOffice"
site_url         = {_toml_str(f'https://office.aitobox.com/guide/{code}/')}
site_description = {_toml_str(site_desc)}
copyright        = "Copyright © 2026 ATBOffice"
repo_url         = "https://github.com/aitobox/ATBOffice"
repo_name        = "ATBOffice"
docs_dir         = {_toml_str(f'docs/{code}')}
site_dir         = {_toml_str(f'site/guide/{code}')}

extra_javascript = [
{js_lines}
]
extra_css = [
{css_lines}
]

nav = [
{nav_block}
]

[project.theme]
name        = "material"
custom_dir  = "overrides"
language    = {_toml_str(zensical_lang)}
palette     = [
  {{ scheme = "default", primary = "light-blue", accent = "cyan", media = "(prefers-color-scheme: light)" }},
  {{ scheme = "slate", primary = "light-blue", accent = "cyan", media = "(prefers-color-scheme: dark)" }}
]
font        = {{ text = "Inter", code = "JetBrains Mono" }}
features    = [
  "navigation.top",
  "navigation.footer",
  "search.highlight",
  "content.code.copy",
  "content.tabs.link"
]

[project.extra]
multilingual = true
homepage = {_toml_str(f'/{code}/')}
alternate = [
{alt_block}
]
app_store_url = "https://apps.apple.com/app/atboffice/id6845010074"
contact_email = "aitobox@outlook.com"
forum_url = "https://www.reddit.com/r/AIToBox/"
footer_links = [
  {{ text = {_toml_str(privacy_text)}, url = {_toml_str(f'/guide/{code}/privacy_policy/')} }}
]

[project.markdown_extensions]
admonition = {{}}
gfm_admonition = {{}}
abbr = {{}}
attr_list = {{}}
def_list = {{}}
footnotes = {{}}
md_in_html = {{}}
toc = {{ permalink = true }}
"pymdownx.arithmatex" = {{ generic = true }}
"pymdownx.betterem" = {{}}
"pymdownx.caret" = {{}}
"pymdownx.details" = {{}}
"pymdownx.emoji" = {{ emoji_generator = "zensical.extensions.emoji.to_svg", emoji_index = "zensical.extensions.emoji.twemoji" }}
"pymdownx.highlight" = {{ anchor_linenums = true, line_spans = "__span", pygments_lang_class = true }}
"pymdownx.inlinehilite" = {{}}
"pymdownx.keys" = {{}}
"pymdownx.magiclink" = {{}}
"pymdownx.mark" = {{}}
"pymdownx.smartsymbols" = {{}}
"pymdownx.superfences" = {{ custom_fences = [{{ name = "mermaid", class = "mermaid" }}] }}
"pymdownx.tabbed" = {{ alternate_style = true, combine_header_slug = true }}
"pymdownx.tasklist" = {{ custom_checkbox = true }}
"pymdownx.tilde" = {{}}
"""


def render_redirect_html(
    all_locales: list[dict[str, Any]],
    *,
    title: str,
    prefix: str,
    canonical_url: str,
) -> str:
    codes = [loc["code"] for loc in all_locales]
    supported_js = "[" + ", ".join(f"'{c}'" for c in codes) + "]"
    non_zh = [c for c in codes if c not in ("zh", "zh-hant")]
    non_zh_js = "[" + ", ".join(f"'{c}'" for c in non_zh) + "]"
    li_block = "\n".join(
        f'    <li><a href="{prefix}{loc["code"]}/">{loc["native_name"]}</a></li>'
        for loc in all_locales
    )

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>{title}</title>
  <script>
    (function () {{
      var STORAGE_KEY = 'preferred_language';
      var SUPPORTED = {supported_js};
      var NON_ZH_PREFIXES = {non_zh_js};

      function normalizeCode(code) {{
        if (!code || typeof code !== 'string') return null;
        var norm = code.toLowerCase().trim().replace(/_/g, '-');
        if (
          norm === 'zh-hant' || norm.indexOf('zh-hant-') === 0 ||
          norm === 'zh-tw' || norm.indexOf('zh-tw-') === 0 ||
          norm === 'zh-hk' || norm.indexOf('zh-hk-') === 0 ||
          norm === 'zh-mo' || norm.indexOf('zh-mo-') === 0
        ) {{
          return 'zh-hant';
        }}
        if (norm === 'zh' || norm.indexOf('zh-') === 0) return 'zh';
        for (var i = 0; i < NON_ZH_PREFIXES.length; i++) {{
          var p = NON_ZH_PREFIXES[i];
          if (norm === p || norm.indexOf(p + '-') === 0) return p;
        }}
        return null;
      }}

      function getQueryParam(name) {{
        try {{
          var match = RegExp('[?&]' + name + '=([^&]*)').exec(window.location.search);
          return match ? decodeURIComponent(match[1].replace(/\\+/g, ' ')) : null;
        }} catch (e) {{
          return null;
        }}
      }}

      // Check query parameter ?lang=<code>
      var explicitLang = normalizeCode(getQueryParam('lang'));
      if (explicitLang && SUPPORTED.indexOf(explicitLang) !== -1) {{
        try {{
          localStorage.setItem(STORAGE_KEY, explicitLang);
        }} catch (e) {{}}
        window.location.replace('{prefix}' + explicitLang + '/' + window.location.search + window.location.hash);
        return;
      }}

      // Check stored preference
      var savedPreference = null;
      try {{
        savedPreference = normalizeCode(localStorage.getItem(STORAGE_KEY));
      }} catch (e) {{}}

      if (savedPreference && SUPPORTED.indexOf(savedPreference) !== -1) {{
        window.location.replace('{prefix}' + savedPreference + '/' + window.location.search + window.location.hash);
        return;
      }}

      // Browser detection
      var langs = [];
      if (navigator.languages && navigator.languages.length) {{
        langs = navigator.languages;
      }} else if (navigator.language) {{
        langs = [navigator.language];
      }} else if (navigator.userLanguage) {{
        langs = [navigator.userLanguage];
      }}

      var targetLang = 'en';
      for (var i = 0; i < langs.length; i++) {{
        var match = normalizeCode(langs[i]);
        if (match) {{
          targetLang = match;
          break;
        }}
      }}

      window.location.replace('{prefix}' + targetLang + '/' + window.location.search + window.location.hash);
    }})();
  </script>
  <noscript>
    <meta http-equiv="refresh" content="0; url={prefix}en/">
  </noscript>
  <link rel="canonical" href="{canonical_url}">
</head>
<body>
  <p>{title}</p>
  <ul>
{li_block}
  </ul>
</body>
</html>
"""


def build_expected_files(all_locales: list[dict[str, Any]]) -> dict[Path, str]:
    outputs: dict[Path, str] = {}
    for loc in all_locales:
        outputs[ROOT_DIR / f"zensical.{loc['code']}.toml"] = render_zensical_toml(loc, all_locales)

    outputs[ROOT_DIR / "root_index.html"] = render_redirect_html(
        all_locales,
        title="Redirecting to ATBOffice...",
        prefix="/",
        canonical_url="https://office.aitobox.com/en/",
    )
    outputs[ROOT_DIR / "guide_index.html"] = render_redirect_html(
        all_locales,
        title="Redirecting to ATBOffice Documentation...",
        prefix="/guide/",
        canonical_url="https://office.aitobox.com/guide/en/",
    )
    return outputs


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Generate/check Zensical configs and redirect HTMLs.")
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--write", action="store_true", help="Write all generated files.")
    group.add_argument("--check", action="store_true", help="Verify generated files match disk.")
    args = parser.parse_args(argv)

    all_locales = load_locales()
    expected = build_expected_files(all_locales)
    expected_tomls = {p.name for p in expected if p.suffix == ".toml"}

    if args.write:
        for path, content in expected.items():
            path.write_text(content, encoding="utf-8")
            print(f"[WROTE] {path.relative_to(ROOT_DIR)}")
        return 0

    errors: list[str] = []
    for path, content in expected.items():
        rel = path.relative_to(ROOT_DIR)
        if not path.is_file():
            errors.append(f"Missing generated file: {rel}")
            continue
        actual = path.read_text(encoding="utf-8")
        if actual != content:
            errors.append(f"Out-of-sync generated file: {rel}")

    for existing_toml in sorted(ROOT_DIR.glob("zensical.*.toml")):
        if existing_toml.name not in expected_tomls:
            errors.append(f"Unexpected zensical config not in data/locales.json: {existing_toml.name}")

    if errors:
        print("[FAIL] i18n config sync check failed:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        print("\nRun `python3 scripts/sync_i18n_configs.py --write` to regenerate.", file=sys.stderr)
        return 1

    print(f"[PASS] All {len(all_locales)} Zensical configs and redirect HTMLs match data/locales.json.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
