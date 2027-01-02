"""Automated build verification tests for the ATBOffice bilingual site."""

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
    "/guide/ja/",
    "/guide/zh-tw/",
    "/guide/zh-hant/",
    "/ja/",
    "Epic #1064",
]


class AssetExtractor(HTMLParser):
    """Collect image sources, script sources, and anchor hrefs from HTML."""

    def __init__(self) -> None:
        super().__init__()
        self.img_srcs: list[str] = []
        self.script_srcs: list[str] = []
        self.hrefs: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = dict(attrs)
        if tag == "img" and attr_map.get("src"):
            self.img_srcs.append(attr_map["src"])
        elif tag == "script" and attr_map.get("src"):
            self.script_srcs.append(attr_map["src"])
        elif tag == "a" and attr_map.get("href"):
            self.hrefs.append(attr_map["href"])


def slug_to_html_path(lang_dir: Path, md_filename: str) -> Path:
    if md_filename == "index.md":
        return lang_dir / "index.html"
    stem = md_filename[:-3]
    return lang_dir / stem / "index.html"


def test_legacy_docs_guide_removed() -> None:
    assert not (ROOT_DIR / "docs" / "guide").exists(), (
        "Legacy docs/guide directory must be removed after migration to docs/en/"
    )


def test_site_root_artifacts_exist() -> None:
    assert SITE_DIR.is_dir(), "site/ directory must exist (run ./test.sh -b first)"
    assert (SITE_DIR / "index.html").is_file()
    assert (SITE_DIR / "guide" / "index.html").is_file()
    assert (SITE_DIR / ".nojekyll").is_file()

    cname = SITE_DIR / "CNAME"
    assert cname.is_file()
    assert cname.read_text(encoding="utf-8").strip() == "office.aitobox.com"


def test_all_chapters_and_images_built_for_en_and_zh() -> None:
    for lang in ("en", "zh"):
        lang_site = SITE_DIR / "guide" / lang
        assert lang_site.is_dir(), f"Missing built language directory: {lang_site}"

        for md_name in CHAPTER_SLUGS:
            html_file = slug_to_html_path(lang_site, md_name)
            assert html_file.is_file(), f"Missing built HTML page: {html_file}"

        images_dir = lang_site / "images"
        assert images_dir.is_dir(), f"Missing built images directory: {images_dir}"
        for img_name in EXPECTED_IMAGES:
            img_path = images_dir / img_name
            assert img_path.is_file(), f"Missing image in {lang}: {img_path}"


def test_all_built_images_resolve_on_disk() -> None:
    for lang in ("en", "zh"):
        lang_site = SITE_DIR / "guide" / lang
        for md_name in CHAPTER_SLUGS:
            html_file = slug_to_html_path(lang_site, md_name)
            content = html_file.read_text(encoding="utf-8")
            parser = AssetExtractor()
            parser.feed(content)

            for src in parser.img_srcs:
                if src.startswith(("http://", "https://", "data:")):
                    continue
                resolved = (html_file.parent / src).resolve()
                assert resolved.is_file(), (
                    f"Broken image src '{src}' in {html_file} (resolved to {resolved})"
                )


def test_header_footer_and_language_switcher_links() -> None:
    expected_common_links = [
        "https://apps.apple.com/app/atboffice/id6845010074",
        "https://github.com/aitobox/ATBOffice",
        "mailto:aitobox@outlook.com",
        "https://www.reddit.com/r/AIToBox/",
    ]

    for lang, privacy_url in (
        ("en", "/guide/en/privacy_policy/"),
        ("zh", "/guide/zh/privacy_policy/"),
    ):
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

        # Ensure language-detector.js is loaded exactly once per page
        detector_scripts = [
            s for s in parser.script_srcs if "language-detector.js" in s
        ]
        assert len(detector_scripts) == 1, (
            f"Expected language-detector.js once in {html_file}, found {detector_scripts}"
        )


def test_language_switcher_preserves_chapter_slug() -> None:
    for lang in ("en", "zh"):
        for slug in ("02-quire-writer", "download", "mcp", "releases"):
            html_file = SITE_DIR / "guide" / lang / slug / "index.html"
            content = html_file.read_text(encoding="utf-8")
            parser = AssetExtractor()
            parser.feed(content)

            assert any(
                href.endswith(f"/guide/en/{slug}/") for href in parser.hrefs
            ), f"Missing EN chapter switcher href for '{slug}' in {html_file}"
            assert any(
                href.endswith(f"/guide/zh/{slug}/") for href in parser.hrefs
            ), f"Missing ZH chapter switcher href for '{slug}' in {html_file}"


def test_no_template_leftovers_in_built_site() -> None:
    for root, _, files in os.walk(SITE_DIR):
        for fname in files:
            if not fname.endswith((".html", ".js")):
                continue
            fpath = Path(root) / fname
            text = fpath.read_text(encoding="utf-8", errors="ignore")
            for token in FORBIDDEN_LEFTOVERS:
                assert token not in text, f"Forbidden leftover '{token}' found in {fpath}"
            # Ensure no raw leftover breadcrumb lines from legacy GitHub markdown
            assert not re.search(r"Back to Handbook Home", text), (
                f"Legacy bottom navigation text found in {fpath}"
            )


def test_footer_single_line_css_and_vivid_zh_titles() -> None:
    for lang in ("en", "zh"):
        css = (SITE_DIR / "guide" / lang / "stylesheets" / "extra.css").read_text(
            encoding="utf-8"
        )
        assert re.search(
            r"\.atb-footer-bar\s*\{[^}]*flex-wrap:\s*nowrap\s*!important;", css, re.S
        ), f"Expected .atb-footer-bar flex-wrap: nowrap !important in {lang} extra.css"
        assert re.search(
            r"\.md-copyright\s*\{[^}]*display:\s*inline-flex;[^}]*width:\s*auto\s*!important;",
            css,
            re.S,
        ), f"Expected .md-copyright display: inline-flex and width: auto !important in {lang} extra.css"
        assert re.search(
            r"\.atb-footer-custom-links\s*\{[^}]*margin-top:\s*0;", css, re.S
        ), f"Expected .atb-footer-custom-links margin-top: 0 in {lang} extra.css"

    zh_index = (SITE_DIR / "guide" / "zh" / "index.html").read_text(encoding="utf-8")
    assert "5 分钟快速上手" in zh_index
    assert "最初 5 分钟" not in zh_index

    for lang in ("en", "zh"):
        page_html = (SITE_DIR / "guide" / lang / "index.html").read_text(
            encoding="utf-8"
        )
        assert "atb-footer-bar" in page_html
        assert "atb-footer-nav" in page_html
        assert '<nav class="md-footer__inner' not in page_html


def test_mobile_drawer_stacking_context_not_trapped() -> None:
    for lang in ("en", "zh"):
        css = (SITE_DIR / "guide" / lang / "stylesheets" / "extra.css").read_text(
            encoding="utf-8"
        )
        assert not re.search(r"\.md-main\s*\{[^}]*z-index:", css, re.S), (
            f".md-main must not set z-index in {lang} extra.css (traps mobile drawer)"
        )
        assert re.search(r"\.md-header\s*\{[^}]*z-index:\s*4;", css, re.S), (
            f"Expected .md-header z-index: 4 in {lang} extra.css"
        )
        assert re.search(
            r"\.md-sidebar--primary\s*\{[^}]*z-index:\s*6;", css, re.S
        ), f"Expected mobile .md-sidebar--primary z-index: 6 in {lang} extra.css"
        assert re.search(
            r"\.md-overlay\s*\{[^}]*background-color:\s*rgba\(", css, re.S
        ), f"Expected translucent rgba() .md-overlay backdrop in {lang} extra.css"


def test_landing_pages_assets_links_and_seo() -> None:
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
        "mailto:aitobox@outlook.com",
        "https://www.reddit.com/r/AIToBox/",
    ]

    for lang in ("en", "zh"):
        page_path = SITE_DIR / lang / "index.html"
        assert page_path.is_file(), f"Missing built landing page: {page_path}"

        privacy_redirect = SITE_DIR / lang / "privacy_policy" / "index.html"
        assert privacy_redirect.is_file(), f"Missing privacy redirect: {privacy_redirect}"
        assert f"/guide/{lang}/privacy_policy/" in privacy_redirect.read_text(encoding="utf-8")

        html = page_path.read_text(encoding="utf-8")
        parser = AssetExtractor()
        parser.feed(html)

        # All landing images resolve on disk
        assert parser.img_srcs, f"Expected images in {page_path}"
        for src in parser.img_srcs:
            if src.startswith(("http://", "https://", "data:")):
                continue
            resolved = (
                (SITE_DIR / src.lstrip("/")).resolve()
                if src.startswith("/")
                else (page_path.parent / src).resolve()
            )
            assert resolved.is_file(), (
                f"Broken landing image src '{src}' in {page_path} (resolved to {resolved})"
            )

        for url in expected_links:
            assert url in parser.hrefs, f"Missing '{url}' link in {page_path}"

        assert f"/guide/{lang}/" in parser.hrefs, f"Missing guide link '/guide/{lang}/' in {page_path}"
        assert f"/guide/{lang}/download/" in parser.hrefs, (
            f"Missing download guide link '/guide/{lang}/download/' in {page_path}"
        )
        assert f"/guide/{lang}/download/#2-windows" in parser.hrefs, (
            f"Missing Windows download guide link '/guide/{lang}/download/#2-windows' in {page_path}"
        )
        assert f"/guide/{lang}/01-first-5-minutes/" in parser.hrefs, (
            f"Missing quick start link in {page_path}"
        )
        assert f"/guide/{lang}/mcp/" in parser.hrefs, (
            f"Missing MCP guide link '/guide/{lang}/mcp/' in {page_path}"
        )
        assert f"/guide/{lang}/privacy_policy/" in parser.hrefs, (
            f"Missing privacy policy link in {page_path}"
        )

        # Dynamic release asset hooks (macOS / Windows / Linux) & GitHub Releases API endpoint
        for token in (
            'data-release-asset="-macos-arm64.dmg"',
            'data-macos-asset="-macos-arm64.dmg"',
            'data-release-asset="-windows-x64-setup.exe"',
            'data-release-asset="-windows-x64.zip"',
            'data-windows-asset="-windows-x64-setup.exe"',
            'data-release-asset="-linux-x86_64.AppImage"',
            'data-linux-asset="-linux-x86_64.AppImage"',
            "https://api.github.com/repos/aitobox/ATBOffice/releases/latest",
        ):
            assert token in html, f"Missing '{token}' in {page_path}"

        # SEO hreflang & anti-FOUC theme check
        assert 'hreflang="en" href="https://office.aitobox.com/en/"' in html
        assert 'hreflang="zh-Hans" href="https://office.aitobox.com/zh/"' in html
        assert 'hreflang="x-default" href="https://office.aitobox.com/en/"' in html
        assert "localStorage.getItem('theme')" in html


def test_mcp_multiplatform_tabs_rendered() -> None:
    for lang in ("en", "zh"):
        mcp_html = (SITE_DIR / "guide" / lang / "mcp" / "index.html").read_text(
            encoding="utf-8"
        )
        assert "tabbed-set" in mcp_html, f"Expected rendered tabbed-set in {lang} mcp.md"
        assert '=== "macOS"' not in mcp_html, f"Raw tab syntax leaked in {lang} mcp.md"
        assert '=== "Windows"' not in mcp_html, f"Raw tab syntax leaked in {lang} mcp.md"
        assert "content.tabs.link" in mcp_html, (
            f"Expected content.tabs.link enabled in {lang} mcp/index.html"
        )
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


def test_windows_exe_installer_documented_in_download_guide() -> None:
    for lang in ("en", "zh"):
        download_html = (SITE_DIR / "guide" / lang / "download" / "index.html").read_text(
            encoding="utf-8"
        )
        for token in (
            'id="2-windows"',
            "windows-x64-setup.exe",
            "windows-x64.zip",
        ):
            assert token in download_html, f"Missing '{token}' in {lang} download/index.html"


def test_releases_data_and_asset_parity() -> None:
    data_file = ROOT_DIR / "data" / "releases.json"
    assert data_file.is_file(), "Missing data/releases.json"
    releases = json.loads(data_file.read_text(encoding="utf-8"))
    assert len(releases) >= 18, f"Expected >= 18 releases, got {len(releases)}"

    tags = [r["tag"] for r in releases]
    assert "v1.9.0" in tags and "v0.2.0" in tags
    assert tags.index("v1.9.0") < tags.index("v0.2.0"), "Releases must be sorted newest-first"

    for rel in releases:
        for field in ("tag", "published_at", "html_url", "body_en", "body_zh"):
            assert str(rel.get(field) or "").strip(), f"Missing '{field}' in {rel.get('tag')}"
        assert rel["html_url"].startswith("https://github.com/aitobox/ATBOffice/releases/")
        assert not re.search(r"Epic\s*#\d+", rel["body_en"], re.IGNORECASE), (
            f"Leftover Epic reference in {rel['tag']} body_en"
        )
        assert not re.search(r"Epic\s*#\d+", rel["body_zh"], re.IGNORECASE), (
            f"Leftover Epic reference in {rel['tag']} body_zh"
        )

    en_js = ROOT_DIR / "docs" / "en" / "javascripts" / "releases-live.js"
    zh_js = ROOT_DIR / "docs" / "zh" / "javascripts" / "releases-live.js"
    assert en_js.is_file() and zh_js.is_file()
    assert en_js.read_text(encoding="utf-8") == zh_js.read_text(encoding="utf-8"), (
        "EN and ZH releases-live.js must stay byte-for-byte identical"
    )

    en_css = ROOT_DIR / "docs" / "en" / "stylesheets" / "extra.css"
    zh_css = ROOT_DIR / "docs" / "zh" / "stylesheets" / "extra.css"
    assert en_css.read_text(encoding="utf-8") == zh_css.read_text(encoding="utf-8"), (
        "EN and ZH extra.css must stay byte-for-byte identical"
    )


def test_releases_pages_rendered_and_collapsible() -> None:
    releases = json.loads((ROOT_DIR / "data" / "releases.json").read_text(encoding="utf-8"))
    expected_tags = [r["tag"] for r in releases]
    latest_tag = expected_tags[0]

    for lang in ("en", "zh"):
        page_path = SITE_DIR / "guide" / lang / "releases" / "index.html"
        assert page_path.is_file(), f"Missing built releases page: {page_path}"
        html = page_path.read_text(encoding="utf-8")

        for token in (
            'id="atb-releases-summary"',
            'id="atb-releases-live-slot"',
            'data-releases-api="https://api.github.com/repos/aitobox/ATBOffice/releases?per_page=10"',
            f'data-latest-static-tag="{latest_tag}"',
            "releases-live.js",
        ):
            assert token in html, f"Missing '{token}' in {page_path}"

        for tag in expected_tags:
            assert tag in html, f"Missing tag '{tag}' in {page_path}"

        assert "???+" not in html and "??? note" not in html, (
            f"Raw pymdownx.details syntax leaked into {page_path}"
        )

        # Latest release details block is open; history details blocks are collapsed
        details_tags = [
            d for d in re.findall(r"<details\b[^>]*>", html)
            if 'id="atb-lang-switcher"' not in d
        ]
        assert len(details_tags) == len(expected_tags), (
            f"Expected {len(expected_tags)} release <details> blocks in {page_path}, found {len(details_tags)}"
        )
        assert 'open="open"' in details_tags[0] or " open" in details_tags[0], (
            f"Expected latest release <details> block to be open by default in {page_path}"
        )
        collapsed_count = sum(
            1 for d in details_tags[1:] if 'open="open"' not in d and " open" not in d
        )
        assert collapsed_count == len(details_tags) - 1, (
            f"Expected all historical release <details> blocks collapsed in {page_path}"
        )

        # Nav link on index points to releases/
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

    js_path = ROOT_DIR / "docs" / "en" / "javascripts" / "releases-live.js"
    script = f"""
    const assert = require('assert');
    const mod = require({json.dumps(str(js_path))});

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


def test_version_management_skill_exists() -> None:
    skill_md = ROOT_DIR / ".agents" / "skills" / "atboffice-version-management" / "SKILL.md"
    assert skill_md.is_file(), f"Missing skill file: {skill_md}"
    content = skill_md.read_text(encoding="utf-8")
    assert "name: atboffice-version-management" in content
    assert "description:" in content
    assert "scripts/sync_releases.py fetch" in content
    assert "scripts/sync_releases.py render" in content



