"""Tests for ATBOffice 11-language detection and root routing."""

import json
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT_DIR = Path(__file__).resolve().parent.parent
LOCALES_FILE = ROOT_DIR / "data" / "locales.json"
DETECTOR = ROOT_DIR / "docs" / "_shared" / "javascripts" / "language-detector.js"
ROOT_INDEX = ROOT_DIR / "root_index.html"
GUIDE_INDEX = ROOT_DIR / "guide_index.html"
SITE_DIR = ROOT_DIR / "site"

LOCALES = json.loads(LOCALES_FILE.read_text(encoding="utf-8"))
LOCALE_CODES = [loc["code"] for loc in LOCALES]


def test_language_detector_is_shared_and_supports_11_locales() -> None:
    assert DETECTOR.is_file(), f"Missing shared detector: {DETECTOR}"
    code = DETECTOR.read_text(encoding="utf-8")

    assert "__atboffice_lang_detector_initialized" in code
    for loc in LOCALES:
        assert f"'{loc['code']}': '{loc['native_name']}'" in code, (
            f"Missing '{loc['code']}: {loc['native_name']}' in language-detector.js"
        )

    # No duplicate per-locale detector files may remain
    for loc in LOCALES:
        dup = ROOT_DIR / "docs" / loc["code"] / "javascripts" / "language-detector.js"
        assert not dup.exists(), f"Duplicate detector must not exist: {dup}"

    # Ensure no template remnants remain
    for forbidden in ("ATBCmder", "ATBPlayer", "cmder.aitobox.com", "player.aitobox.com"):
        assert forbidden not in code, f"Unexpected '{forbidden}' in language-detector.js"


def test_root_index_html_targets_all_11_landing_locales() -> None:
    html = ROOT_INDEX.read_text(encoding="utf-8")
    assert "Redirecting to ATBOffice..." in html
    assert 'href="https://office.aitobox.com/en/"' in html
    assert 'content="0; url=/en/"' in html
    assert "'/' + targetLang + '/'" in html
    assert "'/' + explicitLang + '/'" in html

    for loc in LOCALES:
        assert f'href="/{loc["code"]}/"' in html, f"Missing '/{loc['code']}/' link in root_index.html"

    for forbidden in ("ATBCmder", "cmder.aitobox.com", "ATBPlayer", "player.aitobox.com"):
        assert forbidden not in html, f"Unexpected '{forbidden}' in root_index.html"

    assert (SITE_DIR / "index.html").read_text(encoding="utf-8") == html


def test_guide_index_html_targets_all_11_guide_locales() -> None:
    html = GUIDE_INDEX.read_text(encoding="utf-8")
    assert "ATBOffice Documentation" in html
    assert 'href="https://office.aitobox.com/guide/en/"' in html
    assert 'content="0; url=/guide/en/"' in html
    assert "'/guide/' + targetLang + '/'" in html
    assert "'/guide/' + explicitLang + '/'" in html

    for loc in LOCALES:
        assert f'href="/guide/{loc["code"]}/"' in html, (
            f"Missing '/guide/{loc['code']}/' link in guide_index.html"
        )

    for forbidden in ("ATBCmder", "cmder.aitobox.com", "ATBPlayer", "player.aitobox.com"):
        assert forbidden not in html, f"Unexpected '{forbidden}' in guide_index.html"

    assert (SITE_DIR / "guide" / "index.html").read_text(encoding="utf-8") == html


def test_language_detector_runtime_with_node() -> None:
    node = shutil.which("node")
    if not node:
        pytest.skip("Node.js not installed; runtime JS check skipped")

    expected_codes = json.dumps(LOCALE_CODES)
    script = f"""
    const assert = require('assert');
    const mod = require({json.dumps(str(DETECTOR))});

    assert.deepStrictEqual(Object.keys(mod.SUPPORTED_LANGS), {expected_codes});

    // Simplified vs Traditional Chinese disambiguation
    assert.strictEqual(mod.matchBrowserLocale('zh'), 'zh');
    assert.strictEqual(mod.matchBrowserLocale('zh-CN'), 'zh');
    assert.strictEqual(mod.matchBrowserLocale('zh-SG'), 'zh');
    assert.strictEqual(mod.matchBrowserLocale('zh-Hans'), 'zh');
    assert.strictEqual(mod.matchBrowserLocale('zh-Hans-CN'), 'zh');
    assert.strictEqual(mod.matchBrowserLocale('zh-TW'), 'zh-hant');
    assert.strictEqual(mod.matchBrowserLocale('zh_TW'), 'zh-hant');
    assert.strictEqual(mod.matchBrowserLocale('zh-HK'), 'zh-hant');
    assert.strictEqual(mod.matchBrowserLocale('zh-MO'), 'zh-hant');
    assert.strictEqual(mod.matchBrowserLocale('zh-Hant'), 'zh-hant');
    assert.strictEqual(mod.matchBrowserLocale('zh-Hant-TW'), 'zh-hant');

    // Other 9 languages
    assert.strictEqual(mod.matchBrowserLocale('en-US'), 'en');
    assert.strictEqual(mod.matchBrowserLocale('de-DE'), 'de');
    assert.strictEqual(mod.matchBrowserLocale('es-MX'), 'es');
    assert.strictEqual(mod.matchBrowserLocale('fr-CA'), 'fr');
    assert.strictEqual(mod.matchBrowserLocale('it-IT'), 'it');
    assert.strictEqual(mod.matchBrowserLocale('ja-JP'), 'ja');
    assert.strictEqual(mod.matchBrowserLocale('ko-KR'), 'ko');
    assert.strictEqual(mod.matchBrowserLocale('pt-BR'), 'pt');
    assert.strictEqual(mod.matchBrowserLocale('pt-PT'), 'pt');
    assert.strictEqual(mod.matchBrowserLocale('ru-RU'), 'ru');
    assert.strictEqual(mod.matchBrowserLocale('sv-SE'), null);

    // Priority and fallback
    assert.strictEqual(mod.detectBrowserLanguage({{ languages: ['sv-SE', 'ja-JP', 'zh-CN'] }}), 'ja');
    assert.strictEqual(mod.detectBrowserLanguage({{ languages: ['sv-SE', 'nl-NL'] }}), 'en');
    assert.strictEqual(mod.detectBrowserLanguage({{ language: 'zh-HK' }}), 'zh-hant');
    assert.strictEqual(mod.detectBrowserLanguage({{ language: 'zh-CN' }}), 'zh');

    // Path extraction (zh-hant must not match as zh)
    assert.strictEqual(mod.getCurrentPageLang('/guide/en/'), 'en');
    assert.strictEqual(mod.getCurrentPageLang('/guide/zh/02-quire-writer/'), 'zh');
    assert.strictEqual(mod.getCurrentPageLang('/guide/zh-hant/02-quire-writer/'), 'zh-hant');
    assert.strictEqual(mod.getCurrentPageLang('/guide/ja/download/'), 'ja');
    assert.strictEqual(mod.getCurrentPageLang('/zh-hant/'), 'zh-hant');
    assert.strictEqual(mod.getCurrentPageLang('/'), null);

    // Path replacement preserving slug
    assert.strictEqual(
      mod.replaceLangInPath('/guide/zh-hant/02-quire-writer/', 'zh-hant', 'en'),
      '/guide/en/02-quire-writer/'
    );
    assert.strictEqual(
      mod.replaceLangInPath('/guide/en/02-quire-writer/', 'en', 'zh-hant'),
      '/guide/zh-hant/02-quire-writer/'
    );
    assert.strictEqual(
      mod.replaceLangInPath('/guide/zh/', 'zh', 'ja'),
      '/guide/ja/'
    );
    """

    result = subprocess.run(
        [node, "-e", script],
        capture_output=True,
        text=True,
        check=False,
    )
    assert result.returncode == 0, f"Node.js assertion failed:\n{result.stderr}"
