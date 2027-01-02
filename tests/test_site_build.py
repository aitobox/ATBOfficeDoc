"""Automated build verification tests for the ATBOffice 11-language site."""

import json
import os
import re
import shutil
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path

import pytest

ROOT_DIR = Path(__file__).resolve().parent.parent
SITE_DIR = ROOT_DIR / "site"
LOCALES_FILE = ROOT_DIR / "data" / "locales.json"
LOCALES = json.loads(LOCALES_FILE.read_text(encoding="utf-8"))
LOCALE_CODES = [loc["code"] for loc in LOCALES]

CHAPTER_SLUGS = [
    "index.md",
    "download.md",
    "01-first-5-minutes.md",
    "02-quire-writer.md",
    "03-ledger-spreadsheet.md",
    "04-lectern-presentations.md",
    "05-highlights-and-tips.md",
    "mcp.md",
    "privacy_policy.md",
    "releases.md",
]

EXPECTED_IMAGES = [
    "classic-luna-2003.png",
    "lectern-overview.png",
    "ledger-overview.png",
    "mcp-case-ppt-theme-swap.jpg",
    "mcp-console-client-claude.png",
    "mcp-console-client-http.png",
    "options-and-language.png",
    "quire-overview.png",
    "quire-ribbon.png",
    "showcase-brand-hero.jpg",
    "showcase-dual-era-ui.jpg",
    "showcase-editors-engine.jpg",
    "showcase-engine-locales.jpg",
    "showcase-lectern-parity.jpg",
    "showcase-ledger-formulas.jpg",
    "showcase-quire-command-bar.jpg",
    "showcase-quire-deep-editing.jpg",
    "showcase-suite-overview.jpg",
    "start-center-ledger-templates.jpg",
    "start-center-recent.png",
    "start-center-templates.png",
    "theme-chooser.png",
]

FORBIDDEN_LEFTOVERS = [
    "ATBCmder",
    "cmder.aitobox.com",
    "ATBPlayer",
    "player.aitobox.com",
    "/guide/zh-tw/",
    "Epic #1064",
]


class AssetExtractor(HTMLParser):
    """Collect image sources, script sources, stylesheet links, and anchor hrefs from HTML."""

    def __init__(self) -> None:
        super().__init__()
        self.img_srcs: list[str] = []
        self.script_srcs: list[str] = []
        self.stylesheet_hrefs: list[str] = []
        self.hrefs: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = dict(attrs)
        if tag == "img" and attr_map.get("src"):
            self.img_srcs.append(attr_map["src"])
        elif tag == "script" and attr_map.get("src"):
            self.script_srcs.append(attr_map["src"])
        elif tag == "link" and attr_map.get("rel") == "stylesheet" and attr_map.get("href"):
            self.stylesheet_hrefs.append(attr_map["href"])
        elif tag == "a" and attr_map.get("href"):
            self.hrefs.append(attr_map["href"])


def slug_to_html_path(lang_dir: Path, md_filename: str) -> Path:
    if md_filename == "index.md":
        return lang_dir / "index.html"
    stem = md_filename[:-3]
    return lang_dir / stem / "index.html"


def _resolve_local_asset(html_file: Path, src: str) -> Path:
    clean = src.split("#", 1)[0].split("?", 1)[0]
    if clean.startswith("/"):
        return (SITE_DIR / clean.lstrip("/")).resolve()
    return (html_file.parent / clean).resolve()


def test_canonical_11_locales_and_astro_parity() -> None:
    assert len(LOCALES) == 11, f"Expected 11 locales in data/locales.json, got {len(LOCALES)}"
    assert LOCALE_CODES == ["en", "zh", "zh-hant", "de", "es", "fr", "it", "ja", "ko", "pt", "ru"]

    site_ts = (ROOT_DIR / "landing" / "src" / "data" / "site.ts").read_text(encoding="utf-8")
    pattern = re.compile(
        r"\{\s*code:\s*'([^']+)',\s*htmlLang:\s*'([^']+)',\s*hreflang:\s*'([^']+)',\s*nativeName:\s*'([^']+)'\s*\}"
    )
    ts_locales = [
        {"code": c, "html_lang": hl, "hreflang": hr, "native_name": nn}
        for c, hl, hr, nn in pattern.findall(site_ts)
    ]
    json_locales = [
        {
            "code": loc["code"],
            "html_lang": loc["html_lang"],
            "hreflang": loc["hreflang"],
            "native_name": loc["native_name"],
        }
        for loc in LOCALES
    ]
    assert ts_locales == json_locales, "landing/src/data/site.ts LOCALES must match data/locales.json"


def test_i18n_configs_and_releases_sync_checks_pass() -> None:
    cfg_res = subprocess.run(
        [sys.executable, str(ROOT_DIR / "scripts" / "sync_i18n_configs.py"), "--check"],
        capture_output=True,
        text=True,
        check=False,
    )
    assert cfg_res.returncode == 0, f"sync_i18n_configs.py --check failed:\n{cfg_res.stdout}\n{cfg_res.stderr}"

    rel_res = subprocess.run(
        [sys.executable, str(ROOT_DIR / "scripts" / "sync_releases.py"), "check"],
        capture_output=True,
        text=True,
        check=False,
    )
    assert rel_res.returncode == 0, f"sync_releases.py check failed:\n{rel_res.stdout}\n{rel_res.stderr}"


def test_shared_assets_deduplicated_and_no_legacy_dirs() -> None:
    assert not (ROOT_DIR / "docs" / "guide").exists(), (
        "Legacy docs/guide directory must be removed"
    )

    shared_dir = ROOT_DIR / "docs" / "_shared"
    for sub in ("images", "stylesheets", "javascripts", "vendor"):
        assert (shared_dir / sub).is_dir(), f"Missing shared asset directory: {shared_dir / sub}"
        for lang in LOCALE_CODES:
            dup = ROOT_DIR / "docs" / lang / sub
            assert not dup.exists(), f"Duplicate asset directory must not exist in docs/{lang}/: {dup}"

    built_assets = SITE_DIR / "guide" / "assets"
    assert built_assets.is_dir(), f"Missing built shared assets directory: {built_assets}"
    for img_name in EXPECTED_IMAGES:
        assert (built_assets / "images" / img_name).is_file(), f"Missing shared image: {img_name}"
    assert (built_assets / "stylesheets" / "extra.css").is_file()
    assert (built_assets / "vendor" / "katex" / "katex.min.css").is_file()
    for js_name in ("ascii-diagram.js", "katex.js", "language-detector.js", "releases-live.js"):
        assert (built_assets / "javascripts" / js_name).is_file(), f"Missing shared JS: {js_name}"


def test_site_root_artifacts_exist() -> None:
    assert SITE_DIR.is_dir(), "site/ directory must exist (run ./test.sh -b first)"
    assert (SITE_DIR / "index.html").is_file()
    assert (SITE_DIR / "guide" / "index.html").is_file()
    assert (SITE_DIR / ".nojekyll").is_file()

    cname = SITE_DIR / "CNAME"
    assert cname.is_file()
    assert cname.read_text(encoding="utf-8").strip() == "office.aitobox.com"


def test_all_chapters_built_for_all_11_locales() -> None:
    for lang in LOCALE_CODES:
        lang_site = SITE_DIR / "guide" / lang
        assert lang_site.is_dir(), f"Missing built language directory: {lang_site}"

        for md_name in CHAPTER_SLUGS:
            html_file = slug_to_html_path(lang_site, md_name)
            assert html_file.is_file(), f"Missing built HTML page: {html_file}"


def test_all_built_images_scripts_and_css_resolve_on_disk() -> None:
    for lang in LOCALE_CODES:
        lang_site = SITE_DIR / "guide" / lang
        for md_name in CHAPTER_SLUGS:
            html_file = slug_to_html_path(lang_site, md_name)
            content = html_file.read_text(encoding="utf-8")
            parser = AssetExtractor()
            parser.feed(content)

            for src in parser.img_srcs:
                if src.startswith(("http://", "https://", "data:")):
                    continue
                resolved = _resolve_local_asset(html_file, src)
                assert resolved.is_file(), (
                    f"Broken image src '{src}' in {html_file} (resolved to {resolved})"
                )

            for src in parser.script_srcs:
                if src.startswith(("http://", "https://", "data:")):
                    continue
                resolved = _resolve_local_asset(html_file, src)
                assert resolved.is_file(), (
                    f"Broken script src '{src}' in {html_file} (resolved to {resolved})"
                )

            for href in parser.stylesheet_hrefs:
                if href.startswith(("http://", "https://", "data:")):
                    continue
                resolved = _resolve_local_asset(html_file, href)
                assert resolved.is_file(), (
                    f"Broken stylesheet href '{href}' in {html_file} (resolved to {resolved})"
                )


def test_header_footer_and_language_switcher_links() -> None:
    expected_common_links = [
        "https://apps.apple.com/app/atboffice/id6845010074",
        "https://github.com/aitobox/ATBOffice",
        "mailto:aitobox@outlook.com",
        "https://www.reddit.com/r/AIToBox/",
    ]

    for lang in LOCALE_CODES:
        privacy_url = f"/guide/{lang}/privacy_policy/"
        html_file = SITE_DIR / "guide" / lang / "index.html"
        content = html_file.read_text(encoding="utf-8")
        parser = AssetExtractor()
        parser.feed(content)

        for url in expected_common_links:
            assert url in parser.hrefs, f"Missing '{url}' link in {html_file}"

        assert privacy_url in parser.hrefs, (
            f"Missing footer privacy link '{privacy_url}' in {html_file}"
        )
        assert f"/{lang}/" in parser.hrefs, (
            f"Missing landing homepage logo link '/{lang}/' in {html_file}"
        )
        assert f"/guide/{lang}/" in parser.hrefs, (
            f"Missing language switcher link '/guide/{lang}/' in {html_file}"
        )

        detector_scripts = [
            s for s in parser.script_srcs if "language-detector.js" in s
        ]
        assert detector_scripts == ["/guide/assets/javascripts/language-detector.js"], (
            f"Expected shared language-detector.js once in {html_file}, found {detector_scripts}"
        )


def test_language_switcher_preserves_chapter_slug_across_all_11_locales() -> None:
    for lang in LOCALE_CODES:
        for slug in ("02-quire-writer", "download", "mcp", "releases"):
            html_file = SITE_DIR / "guide" / lang / slug / "index.html"
            content = html_file.read_text(encoding="utf-8")
            parser = AssetExtractor()
            parser.feed(content)

            for target_lang in LOCALE_CODES:
                assert any(
                    href.endswith(f"/guide/{target_lang}/{slug}/") for href in parser.hrefs
                ), f"Missing {target_lang} chapter switcher href for '{slug}' in {html_file}"


def test_no_template_leftovers_in_built_site() -> None:
    for root, _, files in os.walk(SITE_DIR):
        for fname in files:
            if not fname.endswith((".html", ".js")):
                continue
            fpath = Path(root) / fname
            text = fpath.read_text(encoding="utf-8", errors="ignore")
            for token in FORBIDDEN_LEFTOVERS:
                assert token not in text, f"Forbidden leftover '{token}' found in {fpath}"
            assert not re.search(r"Back to Handbook Home", text), (
                f"Legacy bottom navigation text found in {fpath}"
            )


def test_footer_single_line_css_and_vivid_zh_titles() -> None:
    css = (SITE_DIR / "guide" / "assets" / "stylesheets" / "extra.css").read_text(
        encoding="utf-8"
    )
    assert re.search(
        r"\.atb-footer-bar\s*\{[^}]*flex-wrap:\s*nowrap\s*!important;", css, re.S
    ), "Expected .atb-footer-bar flex-wrap: nowrap !important in shared extra.css"
    assert re.search(
        r"\.md-copyright\s*\{[^}]*display:\s*inline-flex;[^}]*width:\s*auto\s*!important;",
        css,
        re.S,
    ), "Expected .md-copyright display: inline-flex and width: auto !important in shared extra.css"
    assert re.search(
        r"\.atb-footer-custom-links\s*\{[^}]*margin-top:\s*0;", css, re.S
    ), "Expected .atb-footer-custom-links margin-top: 0 in shared extra.css"

    zh_index = (SITE_DIR / "guide" / "zh" / "index.html").read_text(encoding="utf-8")
    assert "5 分钟快速上手" in zh_index
    assert "最初 5 分钟" not in zh_index

    for lang in LOCALE_CODES:
        page_html = (SITE_DIR / "guide" / lang / "index.html").read_text(
            encoding="utf-8"
        )
        assert "atb-footer-bar" in page_html
        assert "atb-footer-nav" in page_html
        assert '<nav class="md-footer__inner' not in page_html


def test_mobile_drawer_stacking_context_not_trapped() -> None:
    css = (SITE_DIR / "guide" / "assets" / "stylesheets" / "extra.css").read_text(
        encoding="utf-8"
    )
    assert not re.search(r"\.md-main\s*\{[^}]*z-index:", css, re.S), (
        ".md-main must not set z-index in shared extra.css (traps mobile drawer)"
    )
    assert re.search(r"\.md-header\s*\{[^}]*z-index:\s*4;", css, re.S)
    assert re.search(r"\.md-sidebar--primary\s*\{[^}]*z-index:\s*6;", css, re.S)
    assert re.search(r"\.md-overlay\s*\{[^}]*background-color:\s*rgba\(", css, re.S)


def test_landing_pages_assets_links_and_seo_for_all_11_locales() -> None:
    for static_asset in (
        "favicon.svg",
        "images/app-icon.svg",
        "robots.txt",
        "sitemap-index.xml",
    ):
        assert (SITE_DIR / static_asset).is_file(), f"Missing landing asset: {static_asset}"

    expected_links = [
        "https://apps.apple.com/app/atboffice/id6845010074",
        "https://github.com/aitobox/ATBOffice",
        "https://github.com/aitobox/ATBOffice/releases/latest",
        "https://storage.aitobox.com/@s/atbcenter/ATBOffice",
        "mailto:aitobox@outlook.com",
        "https://www.reddit.com/r/AIToBox/",
    ]

    for loc in LOCALES:
        lang = loc["code"]
        page_path = SITE_DIR / lang / "index.html"
        assert page_path.is_file(), f"Missing built landing page: {page_path}"

        privacy_redirect = SITE_DIR / lang / "privacy_policy" / "index.html"
        assert privacy_redirect.is_file(), f"Missing privacy redirect: {privacy_redirect}"
        assert f"/guide/{lang}/privacy_policy/" in privacy_redirect.read_text(encoding="utf-8")

        html = page_path.read_text(encoding="utf-8")
        assert f'<html lang="{loc["html_lang"]}"' in html, f"Wrong html lang in {page_path}"

        parser = AssetExtractor()
        parser.feed(html)

        assert parser.img_srcs, f"Expected images in {page_path}"
        for src in parser.img_srcs:
            if src.startswith(("http://", "https://", "data:")):
                continue
            resolved = _resolve_local_asset(page_path, src)
            assert resolved.is_file(), (
                f"Broken landing image src '{src}' in {page_path} (resolved to {resolved})"
            )

        for url in expected_links:
            assert url in parser.hrefs, f"Missing '{url}' link in {page_path}"

        for target in (
            f"/guide/{lang}/",
            f"/guide/{lang}/download/",
            f"/guide/{lang}/download/#2-windows",
            f"/guide/{lang}/01-first-5-minutes/",
            f"/guide/{lang}/mcp/",
            f"/guide/{lang}/privacy_policy/",
        ):
            assert target in parser.hrefs, f"Missing '{target}' in {page_path}"

        for token in (
            'data-release-asset="-macos-arm64.dmg"',
            'data-macos-asset="-macos-arm64.dmg"',
            'data-release-asset="-windows-x64-setup.exe"',
            'data-release-asset="-windows-x64.zip"',
            'data-windows-asset="-windows-x64-setup.exe"',
            'data-release-asset="-linux-x86_64.AppImage"',
            'data-linux-asset="-linux-x86_64.AppImage"',
            'interestfor="download-mirror-tooltip"',
            'id="download-mirror-tooltip"',
            'popover="hint"',
            'role="tooltip"',
            "https://api.github.com/repos/aitobox/ATBOffice/releases/latest",
            'hreflang="x-default" href="https://office.aitobox.com/en/"',
            "localStorage.getItem('theme')",
        ):
            assert token in html, f"Missing '{token}' in {page_path}"

        for alt in LOCALES:
            assert (
                f'hreflang="{alt["hreflang"]}" href="https://office.aitobox.com/{alt["code"]}/"'
                in html
            ), f"Missing hreflang for {alt['code']} in {page_path}"


def test_mcp_multiplatform_tabs_rendered_all_11_locales() -> None:
    for lang in LOCALE_CODES:
        mcp_html = (SITE_DIR / "guide" / lang / "mcp" / "index.html").read_text(
            encoding="utf-8"
        )
        assert "tabbed-set" in mcp_html, f"Expected rendered tabbed-set in {lang} mcp.md"
        assert '=== "macOS"' not in mcp_html, f"Raw tab syntax leaked in {lang} mcp.md"
        assert '=== "Windows"' not in mcp_html, f"Raw tab syntax leaked in {lang} mcp.md"
        assert "content.tabs.link" in mcp_html
        for token in (
            "macOS",
            "Windows",
            "Linux",
            "atboffice_launcher",
            "atboffice.exe",
            "/usr/bin/atboffice",
            "claude_desktop_config.json",
        ):
            assert token in mcp_html, f"Missing '{token}' in {lang} mcp/index.html"


def test_download_guide_anchors_and_windows_exe_all_11_locales() -> None:
    for lang in LOCALE_CODES:
        download_html = (SITE_DIR / "guide" / lang / "download" / "index.html").read_text(
            encoding="utf-8"
        )
        for token in (
            'id="2-windows"',
            'id="install-from-source"',
            "windows-x64-setup.exe",
            "windows-x64.zip",
        ):
            assert token in download_html, f"Missing '{token}' in {lang} download/index.html"


def test_releases_data_11_language_parity() -> None:
    data_file = ROOT_DIR / "data" / "releases.json"
    assert data_file.is_file(), "Missing data/releases.json"
    releases = json.loads(data_file.read_text(encoding="utf-8"))
    assert len(releases) >= 18, f"Expected >= 18 releases, got {len(releases)}"

    tags = [r["tag"] for r in releases]
    assert "v1.9.0" in tags and "v0.2.0" in tags
    assert tags.index("v1.9.0") < tags.index("v0.2.0"), "Releases must be sorted newest-first"

    for rel in releases:
        for field in ("tag", "published_at", "html_url", "bodies"):
            assert rel.get(field), f"Missing '{field}' in {rel.get('tag')}"
        assert rel["html_url"].startswith("https://github.com/aitobox/ATBOffice/releases/")
        bodies = rel["bodies"]
        for lang in LOCALE_CODES:
            text = str(bodies.get(lang) or "").strip()
            assert text, f"Missing bodies[{lang}] in {rel['tag']}"
            assert not re.search(r"Epic\s*#\d+", text, re.IGNORECASE), (
                f"Leftover Epic reference in {rel['tag']} bodies[{lang}]"
            )


def test_releases_pages_rendered_and_collapsible_all_11_locales() -> None:
    releases = json.loads((ROOT_DIR / "data" / "releases.json").read_text(encoding="utf-8"))
    expected_tags = [r["tag"] for r in releases]
    latest_tag = expected_tags[0]

    for lang in LOCALE_CODES:
        page_path = SITE_DIR / "guide" / lang / "releases" / "index.html"
        assert page_path.is_file(), f"Missing built releases page: {page_path}"
        html = page_path.read_text(encoding="utf-8")

        for token in (
            'id="atb-releases-summary"',
            'id="atb-releases-live-slot"',
            'data-releases-api="https://api.github.com/repos/aitobox/ATBOffice/releases?per_page=10"',
            f'data-latest-static-tag="{latest_tag}"',
            f'data-lang="{lang}"',
            "/guide/assets/javascripts/releases-live.js",
        ):
            assert token in html, f"Missing '{token}' in {page_path}"

        for tag in expected_tags:
            assert tag in html, f"Missing tag '{tag}' in {page_path}"

        assert "???+" not in html and "??? note" not in html, (
            f"Raw pymdownx.details syntax leaked into {page_path}"
        )

        details_tags = [
            d for d in re.findall(r"<details\b[^>]*>", html)
            if 'id="atb-lang-switcher"' not in d
        ]
        assert len(details_tags) == len(expected_tags), (
            f"Expected {len(expected_tags)} release <details> blocks in {page_path}, found {len(details_tags)}"
        )
        assert 'open="open"' in details_tags[0] or " open" in details_tags[0]
        collapsed_count = sum(
            1 for d in details_tags[1:] if 'open="open"' not in d and " open" not in d
        )
        assert collapsed_count == len(details_tags) - 1

        index_html = (SITE_DIR / "guide" / lang / "index.html").read_text(encoding="utf-8")
        assert "releases/" in index_html, f"Missing releases/ link in {lang} index.html"


def test_sync_releases_clean_body_helper() -> None:
    scripts_dir = str(ROOT_DIR / "scripts")
    if scripts_dir not in sys.path:
        sys.path.insert(0, scripts_dir)
    import sync_releases

    sample_raw = (
        "# Changelog\r\n\r\n## [1.9.0] - 2027-01-01\r\n\r\n"
        "### Added\r\n"
        "* [Agent] **Embedding**: Embed docs via `atboffice.embed` (Epic #1345).\r\n"
        "- **Packaging**: Added EXE installer (`095ae697`, `7e732f1c`).\r\n"
        "- **Parity**: Fixed layout (Epic #1064, #1065; `deadbeef`).\r\n"
        "- **Rounds**: Parity round 5 (fixes #926–#928) by @aitoboxinc in https://github.com/aitobox/ATBOffice/pull/999\r\n\r\n"
        "## New Contributors\r\n* @someone made their first contribution\r\n\r\n"
        "**Full Changelog**: https://github.com/aitobox/ATBOffice/compare/v1.8.0...v1.9.0\r\n"
    )
    cleaned = sync_releases.clean_release_body(
        sample_raw, "v1.9.0", "https://github.com/aitobox/ATBOffice/releases/tag/v1.9.0"
    )
    for forbidden in ("Epic #", "095ae697", "deadbeef", "#926", "@aitoboxinc", "New Contributors", "# Changelog"):
        assert forbidden not in cleaned, f"Unexpected '{forbidden}' left in cleaned body: {cleaned}"
    assert "### Added" in cleaned
    assert "`atboffice.embed`" in cleaned

    compare_only = "**Full Changelog**: https://github.com/aitobox/ATBOffice/compare/v0.5.0...v0.6.0"
    cleaned_compare = sync_releases.clean_release_body(
        compare_only, "v0.6.0", "https://github.com/aitobox/ATBOffice/releases/tag/v0.6.0"
    )
    assert "Maintenance and incremental improvements." in cleaned_compare
    assert "https://github.com/aitobox/ATBOffice/compare/v0.5.0...v0.6.0" in cleaned_compare


def test_releases_live_js_runtime_with_node() -> None:
    node = shutil.which("node")
    if not node:
        pytest.skip("Node.js not installed; runtime JS check skipped")

    js_path = ROOT_DIR / "docs" / "_shared" / "javascripts" / "releases-live.js"
    expected_codes = json.dumps(LOCALE_CODES)
    script = f"""
    const assert = require('assert');
    const mod = require({json.dumps(str(js_path))});

    assert.deepStrictEqual(Object.keys(mod.LIVE_I18N), {expected_codes});
    for (const code of {expected_codes}) {{
      assert.ok(mod.LIVE_I18N[code].justReleased, 'Missing justReleased for ' + code);
      assert.ok(mod.LIVE_I18N[code].viewOnGithub, 'Missing viewOnGithub for ' + code);
      if (code !== 'en') {{
        assert.ok(mod.LIVE_I18N[code].fallbackNote, 'Missing fallbackNote for ' + code);
      }}
    }}

    assert.strictEqual(mod.compareSemver('v1.10.0', 'v1.9.0'), 1);
    assert.strictEqual(mod.compareSemver('v1.9.0', 'v1.9.0'), 0);
    assert.strictEqual(mod.compareSemver('v1.8.0', 'v1.9.0'), -1);

    assert.strictEqual(mod.isValidReleaseUrl('https://github.com/aitobox/ATBOffice/releases/tag/v2.0.0'), true);
    assert.strictEqual(mod.isValidReleaseUrl('https://evil.example/releases/tag/v2.0.0'), false);

    const newer = mod.filterNewerReleases([
      {{ tag_name: 'v1.9.0', draft: false, html_url: 'https://github.com/aitobox/ATBOffice/releases/tag/v1.9.0' }},
      {{ tag_name: 'v1.10.0', draft: false, html_url: 'https://github.com/aitobox/ATBOffice/releases/tag/v1.10.0', published_at: '2027-01-05T00:00:00Z' }},
      {{ tag_name: 'v1.11.0', draft: true, html_url: 'https://github.com/aitobox/ATBOffice/releases/tag/v1.11.0' }},
      {{ tag_name: 'v2.0.0', draft: false, html_url: 'https://evil.example/v2.0.0' }},
    ], 'v1.9.0');
    assert.deepStrictEqual(newer.map(r => r.tag_name), ['v1.10.0']);

    const cleaned = mod.cleanLiveMarkdownBody('### Added\\n* [Agent] Feature X (Epic #1064; `abcdef1`)\\n**Full Changelog**: https://example.com');
    assert.ok(cleaned.includes('### Added'));
    assert.ok(cleaned.includes('- Feature X'));
    assert.ok(!cleaned.includes('Epic #1064'));
    assert.ok(!cleaned.includes('abcdef1'));
    assert.ok(!cleaned.includes('Full Changelog'));
    """
    result = subprocess.run([node, "-e", script], capture_output=True, text=True, check=False)
    assert result.returncode == 0, f"Node.js assertion failed:\n{result.stderr}"


def test_multilingual_rule_and_version_skill_exist() -> None:
    rule_md = ROOT_DIR / ".agents" / "rules" / "multilingual-sync.md"
    assert rule_md.is_file(), f"Missing workspace rule: {rule_md}"
    rule_content = rule_md.read_text(encoding="utf-8")
    for code in LOCALE_CODES:
        assert f"`{code}`" in rule_content, f"Locale '{code}' missing from multilingual-sync.md"
    assert "scripts/sync_i18n_configs.py --check" in rule_content
    assert "scripts/sync_releases.py check" in rule_content

    skill_md = ROOT_DIR / ".agents" / "skills" / "atboffice-version-management" / "SKILL.md"
    assert skill_md.is_file(), f"Missing skill file: {skill_md}"
    content = skill_md.read_text(encoding="utf-8")
    assert "name: atboffice-version-management" in content
    assert "description:" in content
    assert "scripts/sync_releases.py fetch" in content
    assert "scripts/sync_releases.py render" in content
    assert "scripts/sync_releases.py check" in content
    for code in LOCALE_CODES:
        assert f"`{code}`" in content, f"Locale '{code}' missing from version-management SKILL.md"
