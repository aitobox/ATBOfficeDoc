"""Tests for ATBOffice EN/ZH language detection and root routing."""

import json
import re
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT_DIR = Path(__file__).resolve().parent.parent
EN_DETECTOR = ROOT_DIR / "docs" / "en" / "javascripts" / "language-detector.js"
ZH_DETECTOR = ROOT_DIR / "docs" / "zh" / "javascripts" / "language-detector.js"
ROOT_INDEX = ROOT_DIR / "root_index.html"
GUIDE_INDEX = ROOT_DIR / "guide_index.html"
SITE_DIR = ROOT_DIR / "site"


def test_language_detector_files_match_and_target_en_zh_only() -> None:
    assert EN_DETECTOR.is_file()
    assert ZH_DETECTOR.is_file()

    en_code = EN_DETECTOR.read_text(encoding="utf-8")
    zh_code = ZH_DETECTOR.read_text(encoding="utf-8")
    assert en_code == zh_code, "EN and ZH language-detector.js must stay identical"

    assert "__atboffice_lang_detector_initialized" in en_code
    assert "'en': 'English'" in en_code
    assert "'zh': '简体中文'" in en_code

    # Ensure no 11-language or ATBCmder remnants remain
    for forbidden in ("ATBCmder", "ATBPlayer", "zh-hant", "zh-tw", "'ja'", "'de'", "'fr'"):
        assert forbidden not in en_code, f"Unexpected '{forbidden}' in language-detector.js"


def test_root_index_html_targets_landing_en_and_zh() -> None:
    html = ROOT_INDEX.read_text(encoding="utf-8")
    assert "Redirecting to ATBOffice..." in html
    assert 'href="https://office.aitobox.com/en/"' in html
    assert 'content="0; url=/en/"' in html
    assert "'/' + targetLang + '/'" in html
    assert "'/' + explicitLang + '/'" in html
    assert 'href="/en/"' in html
    assert 'href="/zh/"' in html

    for forbidden in ("ATBCmder", "cmder.aitobox.com", "ATBPlayer", "player.aitobox.com", "zh-hant", "zh-tw"):
        assert forbidden not in html, f"Unexpected '{forbidden}' in root_index.html"

    # Built root copy must match root_index.html
    assert (SITE_DIR / "index.html").read_text(encoding="utf-8") == html


def test_guide_index_html_targets_guide_en_and_zh() -> None:
    html = GUIDE_INDEX.read_text(encoding="utf-8")
    assert "ATBOffice Documentation" in html
    assert 'href="https://office.aitobox.com/guide/en/"' in html
    assert 'content="0; url=/guide/en/"' in html
    assert "'/guide/' + targetLang + '/'" in html
    assert "'/guide/' + explicitLang + '/'" in html
    assert 'href="/guide/en/"' in html
    assert 'href="/guide/zh/"' in html

    for forbidden in ("ATBCmder", "cmder.aitobox.com", "ATBPlayer", "player.aitobox.com", "zh-hant", "zh-tw"):
        assert forbidden not in html, f"Unexpected '{forbidden}' in guide_index.html"

    # Built guide root copy must match guide_index.html
    assert (SITE_DIR / "guide" / "index.html").read_text(encoding="utf-8") == html


def test_language_detector_runtime_with_node_if_available() -> None:
    node = shutil.which("node")
    if not node:
        pytest.skip("Node.js not installed; runtime JS check skipped")

    script = f"""
    const assert = require('assert');
    const mod = require({json.dumps(str(EN_DETECTOR))});

    assert.deepStrictEqual(Object.keys(mod.SUPPORTED_LANGS), ['en', 'zh']);

    assert.strictEqual(mod.matchBrowserLocale('zh-CN'), 'zh');
    assert.strictEqual(mod.matchBrowserLocale('zh_TW'), 'zh');
    assert.strictEqual(mod.matchBrowserLocale('zh-Hant'), 'zh');
    assert.strictEqual(mod.matchBrowserLocale('en-US'), 'en');
    assert.strictEqual(mod.matchBrowserLocale('ja-JP'), null);

    assert.strictEqual(mod.detectBrowserLanguage({{ languages: ['ja-JP', 'zh-CN'] }}), 'zh');
    assert.strictEqual(mod.detectBrowserLanguage({{ languages: ['fr-FR', 'de-DE'] }}), 'en');
    assert.strictEqual(mod.detectBrowserLanguage({{ language: 'zh-HK' }}), 'zh');

    assert.strictEqual(mod.getCurrentPageLang('/guide/en/'), 'en');
    assert.strictEqual(mod.getCurrentPageLang('/guide/zh/02-quire-writer/'), 'zh');
    assert.strictEqual(mod.getCurrentPageLang('/'), null);

    assert.strictEqual(
      mod.replaceLangInPath('/guide/en/02-quire-writer/', 'en', 'zh'),
      '/guide/zh/02-quire-writer/'
    );
    assert.strictEqual(
      mod.replaceLangInPath('/guide/zh/', 'zh', 'en'),
      '/guide/en/'
    );
    """

    result = subprocess.run(
        [node, "-e", script],
        capture_output=True,
        text=True,
        check=False,
    )
    assert result.returncode == 0, f"Node.js assertion failed:\n{result.stderr}"
