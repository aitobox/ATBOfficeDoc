#!/usr/bin/env python3
"""Sync ATBOffice GitHub Releases into data/releases.json and render bilingual docs.

Uses only the Python 3.12 standard library.

Usage:
  python3 scripts/sync_releases.py fetch
  python3 scripts/sync_releases.py render
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.error
import urllib.request
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_FILE = ROOT_DIR / "data" / "releases.json"
EN_OUTPUT = ROOT_DIR / "docs" / "en" / "releases.md"
ZH_OUTPUT = ROOT_DIR / "docs" / "zh" / "releases.md"

REPO_SLUG = "aitobox/ATBOffice"
RELEASES_API_URL = f"https://api.github.com/repos/{REPO_SLUG}/releases?per_page=100"
RELEASES_LIVE_API_URL = f"https://api.github.com/repos/{REPO_SLUG}/releases?per_page=10"
RELEASES_HTML_URL = f"https://github.com/{REPO_SLUG}/releases"
RELEASES_PREFIX = f"https://github.com/{REPO_SLUG}/releases/"

CATEGORY_ORDER = ("added", "changed", "performance", "fixed", "documentation", "maintenance", "other")

CATEGORY_KEY_MAP = {
    "added": "added",
    "new": "added",
    "features": "added",
    "changed": "changed",
    "changes": "changed",
    "what's changed": "changed",
    "performance": "performance",
    "fixed": "fixed",
    "fixes": "fixed",
    "bug fixes": "fixed",
    "documentation": "documentation",
    "docs": "documentation",
    "maintenance": "maintenance",
    "documentation & maintenance": "maintenance",
    "文档与维护": "maintenance",
    "新增": "added",
    "变更": "changed",
    "性能优化": "performance",
    "性能": "performance",
    "修复": "fixed",
    "文档": "documentation",
    "维护": "maintenance",
    "其他": "other",
}

EN_STAT_LABELS = {
    "added": lambda n: f"{n} added",
    "changed": lambda n: f"{n} changed",
    "performance": lambda n: f"{n} performance",
    "fixed": lambda n: f"{n} fixed",
    "documentation": lambda n: f"{n} docs",
    "maintenance": lambda n: f"{n} maintenance",
    "other": lambda n: f"{n} updates",
}

ZH_STAT_LABELS = {
    "added": lambda n: f"新增 {n} 项",
    "changed": lambda n: f"变更 {n} 项",
    "performance": lambda n: f"性能 {n} 项",
    "fixed": lambda n: f"修复 {n} 项",
    "documentation": lambda n: f"文档 {n} 项",
    "maintenance": lambda n: f"维护 {n} 项",
    "other": lambda n: f"更新 {n} 项",
}

# Pattern matching parenthetical internal issue / epic / commit noise, e.g.:
#   (Epic #1345)
#   (Epic #1064, #1065)
#   (#1350)
#   (fixes #471, #472, #473, #474)
#   (Epic #554 / #627; `16e9db2`)
#   (`095ae697`, `7e732f1c`)
#   (#1344; `de219d5a`)
#   (#493 / #494; `c125b77`)
_ISSUE_TOKEN = r"(?:(?:epics?|fixes|fix|closes|close|refs?|pr)\s+)?[–—-]?#\d+(?:\s*[–—-]\s*#\d+)?"
_HASH_TOKEN = r"`[0-9a-f]{7,40}`"
_NOISE_ATOM = rf"(?:{_ISSUE_TOKEN}|{_HASH_TOKEN})"
_NOISE_PAREN_RE = re.compile(
    rf"\s*\(\s*{_NOISE_ATOM}(?:\s*[,;/]\s*{_NOISE_ATOM})*\s*\)",
    re.IGNORECASE,
)
_INLINE_PAREN_HASH_RE = re.compile(r"\s*;\s*`[0-9a-f]{7,40}`(?:\s*,\s*`[0-9a-f]{7,40}`)*", re.IGNORECASE)

# Inline trailing commit hashes like `095ae697`, `7e732f1c` or bare `(#1234)` already covered above.
_TRAILING_PR_BY_RE = re.compile(
    r"\s+by\s+@[\w-]+\s+in\s+https://github\.com/[\w.-]+/[\w.-]+/pull/\d+\s*$",
    re.IGNORECASE,
)

_LEADING_AGENT_RE = re.compile(r"^\[Agent\]\s*", re.IGNORECASE)
_LEADING_EPIC_COLON_RE = re.compile(r"^(?:feat\s*\(\s*epics?\s*#\d+\s*\)|epics?\s*#\d+)\s*:\s*", re.IGNORECASE)
_INLINE_EPIC_RE = re.compile(r"\bEpics?\s*#\d+(?:\s*[,;/–—-]\s*#?\d+)*\b", re.IGNORECASE)
_INLINE_FIXES_RE = re.compile(r"\(\s*(?:fixes|closes|fix|close)\s+#\d+(?:\s*[,–—-]\s*#?\d+)*\s*\)", re.IGNORECASE)
_INLINE_ISSUE_NUM_RE = re.compile(r"\s*\(\s*[–—-]?#\d+(?:\s*[,;/–—-]\s*#?\d+)*\s*\)")
_COMPARE_URL_RE = re.compile(r"https://github\.com/aitobox/ATBOffice/(?:compare|commits)/[^\s)>\]]+")
_FULL_CHANGELOG_LINE_RE = re.compile(r"^\*\*Full Changelog\*\*\s*:.*$", re.IGNORECASE)
_CHANGELOG_VERSION_HEADING_RE = re.compile(r"^##\s+\[?v?\d+\.\d+\.\d+[^]]*\]?\s*(?:[-–—]\s*\d{4}-\d{2}-\d{2})?\s*$")


def parse_semver_key(tag: str, published_at: str = "") -> tuple[int, int, int, str]:
    """Return a sortable key putting newest semantic versions first."""
    m = re.search(r"(\d+)\.(\d+)\.(\d+)", tag or "")
    if m:
        return (int(m.group(1)), int(m.group(2)), int(m.group(3)), published_at or "")
    return (0, 0, 0, published_at or "")


def tag_to_anchor(tag: str) -> str:
    """Convert a release tag such as v1.9.0 into a stable HTML anchor id."""
    safe = re.sub(r"[^a-zA-Z0-9]+", "-", tag.strip().lower()).strip("-")
    return f"release-{safe}"


def _clean_bullet_line(line: str) -> str:
    """Strip internal PR/issue/commit/agent noise from a single Markdown line."""
    m = re.match(r"^(\s*)([-*])\s+(.*)$", line)
    if m:
        indent, _, content = m.groups()
        # Normalize tab/deep indentation to multiples of 2 spaces
        norm_indent = "  " if len(indent) >= 2 else ""
        content = _clean_inline_noise(content)
        if not content:
            return ""
        return f"{norm_indent}- {content}"

    return _clean_inline_noise(line)


def _clean_inline_noise(text: str) -> str:
    text = text.strip()
    if not text:
        return ""

    # Strip leading [Agent]
    text = _LEADING_AGENT_RE.sub("", text)
    # Strip trailing "by @user in https://.../pull/NNN"
    text = _TRAILING_PR_BY_RE.sub("", text)
    # Strip leading "Epic #1234:" or "feat(epic #542):"
    text = _LEADING_EPIC_COLON_RE.sub("", text)
    # Strip leading redundant "[Module] " tag only if followed by another bracket or text with colon
    # e.g. "[Quire] Something" -> "**Quire**: Something"
    mod_match = re.match(r"^\[(Quire|Ledger|Lectern|Shell|UI|Core)\]\s+(.*)$", text)
    if mod_match:
        mod_name, rest = mod_match.groups()
        text = f"**{mod_name}**: {rest}"

    # Remove parenthetical issue / epic / commit noise repeatedly for nested/adjacent groups
    prev = None
    while prev != text:
        prev = text
        text = _NOISE_PAREN_RE.sub("", text)
        text = _INLINE_FIXES_RE.sub("", text)
        text = _INLINE_ISSUE_NUM_RE.sub("", text)
        text = _INLINE_PAREN_HASH_RE.sub("", text)

    # Remove any leftover bare "Epic #1234" references
    text = _INLINE_EPIC_RE.sub("", text)
    # Clean leftover empty or punctuation-only parentheses like "()" or "(; )" or "(, )"
    text = re.sub(r"\s*\(\s*[,;/\s]*\)", "", text)
    # Clean leftover double spaces and stray space before punctuation
    text = re.sub(r"\s{2,}", " ", text)
    text = re.sub(r"\s+([,.;:!?])", r"\1", text)
    # Clean trailing semicolons or empty punctuation inside parens "(text; )"
    text = re.sub(r";\s*\)", ")", text)
    text = re.sub(r",\s*\)", ")", text)
    text = re.sub(r"\(\s*[;,/]\s*", "(", text)
    # Clean dangling trailing separators left after removing refs
    text = re.sub(r"\s*[-–—:,;]\s*$", "", text).strip()
    return text


def clean_release_body(raw_body: str, tag: str, html_url: str) -> str:
    """Clean a raw GitHub release Markdown body for end-user handbook display."""
    text = (raw_body or "").replace("\r\n", "\n").replace("\r", "\n").strip()

    # Extract compare URL before stripping Full Changelog lines
    compare_url = ""
    for line in text.splitlines():
        if _FULL_CHANGELOG_LINE_RE.match(line.strip()):
            cm = _COMPARE_URL_RE.search(line)
            if cm:
                compare_url = cm.group(0)
                break

    lines = text.splitlines()

    # Drop Keep-a-Changelog boilerplate header up to and including "## [x.y.z] - YYYY-MM-DD"
    if lines and lines[0].strip().lower() == "# changelog":
        cut_idx = 0
        for idx, line in enumerate(lines):
            if _CHANGELOG_VERSION_HEADING_RE.match(line.strip()):
                cut_idx = idx + 1
                break
        if cut_idx > 0:
            lines = lines[cut_idx:]

    cleaned_lines: list[str] = []
    skip_section = False

    for raw_line in lines:
        stripped = raw_line.strip()

        if re.match(r"^#{1,3}\s+New Contributors\s*$", stripped, re.IGNORECASE):
            skip_section = True
            continue

        if skip_section:
            if re.match(r"^#{1,3}\s+", stripped):
                skip_section = False
            else:
                continue

        if _FULL_CHANGELOG_LINE_RE.match(stripped):
            continue

        if re.match(r"^##\s+What'?s Changed\s*$", stripped, re.IGNORECASE):
            cleaned_lines.append("### Changed")
            continue

        if re.match(r"^#{1,3}\s+", stripped):
            heading_text = re.sub(r"^#{1,3}\s+", "", stripped).strip()
            cleaned_lines.append(f"### {heading_text}")
            continue

        if not stripped:
            cleaned_lines.append("")
            continue

        cleaned = _clean_bullet_line(raw_line)
        if cleaned:
            cleaned_lines.append(cleaned)

    # Collapse excessive blank lines
    normalized: list[str] = []
    for line in cleaned_lines:
        if line == "" and (not normalized or normalized[-1] == ""):
            continue
        normalized.append(line)
    while normalized and normalized[-1] == "":
        normalized.pop()

    result = "\n".join(normalized).strip()

    # Handle compare-only releases (e.g. v0.3.0 - v0.6.0)
    if not result:
        link_url = compare_url or html_url or RELEASES_HTML_URL
        if compare_url:
            return f"Maintenance and incremental improvements. [View full commit diff on GitHub]({link_url})."
        return f"Maintenance and incremental improvements. [View release details on GitHub]({link_url})."

    return result


def compute_release_stats(body_en: str, kind: str = "") -> dict[str, Any]:
    """Compute top-level bullet counts by normalized category."""
    if kind == "maintenance":
        return {"kind": "maintenance", "counts": {}, "total": 0}
    if kind == "initial":
        return {"kind": "initial", "counts": {}, "total": 0}

    stripped_body = (body_en or "").strip()
    if stripped_body.startswith("Maintenance and incremental improvements."):
        return {"kind": "maintenance", "counts": {}, "total": 0}

    current_cat = "other"
    counts: dict[str, int] = {}

    for line in stripped_body.splitlines():
        hm = re.match(r"^###\s+(.+)$", line.strip())
        if hm:
            raw_cat = hm.group(1).strip().lower()
            current_cat = CATEGORY_KEY_MAP.get(raw_cat, "other")
            continue

        if re.match(r"^-\s+\S", line):
            counts[current_cat] = counts.get(current_cat, 0) + 1

    ordered_counts = {k: counts[k] for k in CATEGORY_ORDER if counts.get(k, 0) > 0}
    total = sum(ordered_counts.values())
    return {"kind": "standard", "counts": ordered_counts, "total": total}


def format_stats_summary(stats: dict[str, Any], lang: str) -> str:
    """Format a concise summary string for details block headers."""
    kind = stats.get("kind", "standard")
    if kind == "maintenance":
        return "维护与渐进改进" if lang == "zh" else "Maintenance & incremental improvements"
    if kind == "initial":
        return "首个公开发布版本" if lang == "zh" else "Initial public release"

    counts = stats.get("counts") or {}
    labels = ZH_STAT_LABELS if lang == "zh" else EN_STAT_LABELS
    parts: list[str] = []
    for key in CATEGORY_ORDER:
        n = int(counts.get(key, 0))
        if n > 0:
            parts.append(labels[key](n))
    return " · ".join(parts)


def fetch_github_releases() -> list[dict[str, Any]]:
    """Fetch releases from GitHub via gh CLI first, falling back to urllib."""
    raw_text = ""

    if shutil.which("gh"):
        try:
            proc = subprocess.run(
                ["gh", "api", "--paginate", f"repos/{REPO_SLUG}/releases?per_page=100"],
                capture_output=True,
                text=True,
                check=True,
                timeout=30,
            )
            raw_text = proc.stdout
        except (subprocess.SubprocessError, OSError) as exc:
            print(f"[WARN] gh api failed ({exc}); falling back to GitHub REST API.", file=sys.stderr)

    if not raw_text:
        headers = {
            "Accept": "application/vnd.github+json",
            "User-Agent": "ATBOfficeDoc-sync-releases",
        }
        token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
        if token:
            headers["Authorization"] = f"Bearer {token}"

        req = urllib.request.Request(RELEASES_API_URL, headers=headers)
        with urllib.request.urlopen(req, timeout=30) as resp:
            raw_text = resp.read().decode("utf-8")

    # gh --paginate can concatenate multiple JSON arrays if >1 page exists
    decoder = json.JSONDecoder()
    idx = 0
    releases: list[dict[str, Any]] = []
    length = len(raw_text)
    while idx < length:
        while idx < length and raw_text[idx].isspace():
            idx += 1
        if idx >= length:
            break
        chunk, idx = decoder.raw_decode(raw_text, idx)
        if isinstance(chunk, list):
            releases.extend(chunk)
        elif isinstance(chunk, dict):
            releases.append(chunk)

    return releases


def load_existing_data(path: Path = DATA_FILE) -> dict[str, dict[str, Any]]:
    if not path.is_file():
        return {}
    data = json.loads(path.read_text(encoding="utf-8"))
    return {entry["tag"]: entry for entry in data if isinstance(entry, dict) and entry.get("tag")}


def cmd_fetch() -> int:
    existing = load_existing_data(DATA_FILE)
    raw_releases = fetch_github_releases()

    merged: list[dict[str, Any]] = []
    added_tags: list[str] = []

    for rel in raw_releases:
        if rel.get("draft"):
            continue
        tag = str(rel.get("tag_name") or "").strip()
        if not tag:
            continue

        published_raw = str(rel.get("published_at") or rel.get("created_at") or "").strip()
        published_date = published_raw[:10] if len(published_raw) >= 10 else published_raw
        html_url = str(rel.get("html_url") or f"{RELEASES_PREFIX}tag/{tag}").strip()
        name = str(rel.get("name") or tag).strip()
        raw_body = str(rel.get("body") or "")

        prev = existing.get(tag)
        if prev is None:
            added_tags.append(tag)
            body_en = clean_release_body(raw_body, tag, html_url)
            body_zh = ""
            manual_en = False
            kind = ""
        else:
            manual_en = bool(prev.get("manual_en", False))
            kind = str(prev.get("kind") or "")
            if manual_en and prev.get("body_en"):
                body_en = str(prev["body_en"]).strip()
            else:
                body_en = clean_release_body(raw_body, tag, html_url)
            body_zh = str(prev.get("body_zh") or "").strip()

        stats = compute_release_stats(body_en, kind=kind)
        record: dict[str, Any] = {
            "tag": tag,
            "name": name,
            "published_at": published_date,
            "html_url": html_url,
            "body_en": body_en,
            "body_zh": body_zh,
            "stats": stats,
        }
        if manual_en:
            record["manual_en"] = True
        if kind:
            record["kind"] = kind

        merged.append(record)

    merged.sort(key=lambda r: parse_semver_key(r["tag"], r["published_at"]), reverse=True)

    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    DATA_FILE.write_text(json.dumps(merged, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    untranslated = [r["tag"] for r in merged if not str(r.get("body_zh") or "").strip()]
    print(f"Synced {len(merged)} releases to {DATA_FILE.relative_to(ROOT_DIR)}.")
    print(f"Newly added ({len(added_tags)}): {', '.join(added_tags) if added_tags else 'none'}")
    print(
        f"Missing body_zh ({len(untranslated)}): "
        f"{', '.join(untranslated) if untranslated else 'none'}"
    )
    return 0


def _body_to_details_markdown(body: str) -> str:
    """Format a release body inside a pymdownx.details block (4-space indent).

    Converts `### Category` headings into bold category paragraphs so they do not
    clutter the right-hand TOC, and guarantees a blank line before every list
    block to satisfy scripts/format_markdown_lists.py (MD032).
    """
    lines = (body or "").replace("\r\n", "\n").splitlines()
    out: list[str] = []
    prev_was_list = False

    for line in lines:
        stripped = line.strip()
        if not stripped:
            if out and out[-1] != "":
                out.append("")
            prev_was_list = False
            continue

        hm = re.match(r"^###\s+(.+)$", stripped)
        if hm:
            cat_title = hm.group(1).strip()
            if out and out[-1] != "":
                out.append("")
            out.append(f"    **{cat_title}**")
            out.append("")
            prev_was_list = False
            continue

        is_list_item = bool(re.match(r"^(\s*)([-*+]|\d+[.)])\s+", line))
        if is_list_item:
            if not prev_was_list and out and out[-1] != "":
                out.append("")
            out.append(f"    {line}")
            prev_was_list = True
        else:
            if prev_was_list and out and out[-1] != "":
                out.append("")
            out.append(f"    {stripped}")
            prev_was_list = False

    while out and out[-1] == "":
        out.pop()
    return "\n".join(out)


def _count_recent_30d(releases: list[dict[str, Any]]) -> int:
    if not releases:
        return 0
    latest_str = releases[0].get("published_at", "")
    try:
        latest_dt = datetime.strptime(latest_str, "%Y-%m-%d").date()
    except ValueError:
        return len(releases)
    cutoff = latest_dt - timedelta(days=30)
    count = 0
    for r in releases:
        try:
            d = datetime.strptime(r.get("published_at", ""), "%Y-%m-%d").date()
        except ValueError:
            continue
        if d >= cutoff:
            count += 1
    return count


def _render_locale(releases: list[dict[str, Any]], lang: str) -> str:
    is_zh = lang == "zh"
    total = len(releases)
    latest = releases[0] if releases else {}
    latest_tag = latest.get("tag", "")
    latest_date = latest.get("published_at", "")
    recent_30d = _count_recent_30d(releases)

    if is_zh:
        title = "# 版本更新记录"
        intro = (
            "ATBOffice 保持高频、透明的持续迭代节奏——持续打磨 **Quire**、**Ledger** 与 **Lectern** "
            "的文档兼容性、界面细节与跨平台稳定性。以下按发布时间倒序收录全部正式版本，点击任意历史版本即可展开查看详情。"
        )
        m_total_label = "已发布版本"
        m_latest_label = "最新版本"
        m_recent_label = "近 30 天发版"
        m_recent_value = f"{recent_30d} 次"
        cta_label = "GitHub Releases ↗"
        h_latest = "## 最新版本"
        h_history = "## 历史版本"
        latest_badge = "最新"
        github_link_text = "在 GitHub 查看此版本 ↗"
        fallback_note = "*本版本中文翻译即将补充，以下暂展示 GitHub 英文原文。*"
        footer_note = (
            "---\n\n"
            f"想要第一时间获取安装包或查看完整提交记录？请前往 [GitHub Releases]({RELEASES_HTML_URL})，"
            "或在手册的[下载与安装](download.md)章节了解各平台更新方式。"
        )
    else:
        title = "# Release Notes"
        intro = (
            "ATBOffice evolves continuously through frequent, focused releases across **Quire**, "
            "**Ledger**, and **Lectern** — refining Office file fidelity, editor polish, and "
            "cross-platform stability. Every published version is listed newest-first below; click "
            "any historical release to expand its notes."
        )
        m_total_label = "Published Releases"
        m_latest_label = "Latest Version"
        m_recent_label = "Past 30 Days"
        m_recent_value = f"{recent_30d} releases"
        cta_label = "GitHub Releases ↗"
        h_latest = "## Latest Release"
        h_history = "## Release History"
        latest_badge = "Latest"
        github_link_text = "View this release on GitHub ↗"
        fallback_note = ""
        footer_note = (
            "---\n\n"
            f"Looking for installers or full commit history? Visit [GitHub Releases]({RELEASES_HTML_URL}), "
            "or see [Download & Install](download.md) for platform-specific update instructions."
        )

    summary_html = f"""<div id="atb-releases-summary" class="atb-releases-summary" data-releases-api="{RELEASES_LIVE_API_URL}" data-releases-prefix="{RELEASES_PREFIX}" data-latest-static-tag="{latest_tag}" data-static-count="{total}" data-lang="{lang}">
  <div class="atb-releases-metrics">
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="total">{total}</span>
      <span class="atb-releases-metric-label">{m_total_label}</span>
    </div>
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="latest">{latest_tag}</span>
      <span class="atb-releases-metric-label">{m_latest_label} · <span data-metric="latest-date">{latest_date}</span></span>
    </div>
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="recent">{m_recent_value}</span>
      <span class="atb-releases-metric-label">{m_recent_label}</span>
    </div>
  </div>
  <a class="atb-releases-cta" href="{RELEASES_HTML_URL}" target="_blank" rel="noopener noreferrer">{cta_label}</a>
</div>

<div id="atb-releases-live-slot" class="atb-releases-live-slot" aria-live="polite"></div>"""

    parts: list[str] = [title, "", intro, "", summary_html, ""]

    for idx, rel in enumerate(releases):
        tag = str(rel["tag"])
        date = str(rel.get("published_at") or "")
        url = str(rel.get("html_url") or f"{RELEASES_PREFIX}tag/{tag}")
        kind = str(rel.get("kind") or "")
        body_en = str(rel.get("body_en") or "").strip()
        body_zh = str(rel.get("body_zh") or "").strip()
        stats = rel.get("stats") or compute_release_stats(body_en, kind=kind)
        stats_summary = format_stats_summary(stats, lang)

        header_bits = [tag]
        if date:
            header_bits.append(date)
        if idx == 0:
            header_bits.append(latest_badge)
        if stats_summary:
            header_bits.append(stats_summary)
        summary_title = " · ".join(header_bits).replace('"', '\\"')

        anchor = tag_to_anchor(tag)
        if idx == 0:
            parts.extend([h_latest, ""])
            admonition_open = f'???+ info "{summary_title}"'
        else:
            if idx == 1:
                parts.extend([h_history, ""])
            admonition_open = f'??? note "{summary_title}"'

        parts.append(f'<a id="{anchor}"></a>')
        parts.append("")
        parts.append(admonition_open)
        parts.append("")
        parts.append(f"    [{github_link_text}]({url})")

        if is_zh:
            if body_zh:
                rendered_body = _body_to_details_markdown(body_zh)
            else:
                parts.append("")
                parts.append(f"    {fallback_note}")
                rendered_body = _body_to_details_markdown(body_en)
        else:
            rendered_body = _body_to_details_markdown(body_en)

        if rendered_body:
            parts.append("")
            parts.append(rendered_body)

        parts.append("")

    parts.append(footer_note)
    parts.append("")
    return "\n".join(parts)


def cmd_render() -> int:
    if not DATA_FILE.is_file():
        print(f"[ERROR] Missing {DATA_FILE}. Run 'fetch' first.", file=sys.stderr)
        return 1

    releases = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    releases.sort(key=lambda r: parse_semver_key(r["tag"], r.get("published_at", "")), reverse=True)

    EN_OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    ZH_OUTPUT.parent.mkdir(parents=True, exist_ok=True)

    en_md = _render_locale(releases, "en")
    zh_md = _render_locale(releases, "zh")

    EN_OUTPUT.write_text(en_md, encoding="utf-8")
    ZH_OUTPUT.write_text(zh_md, encoding="utf-8")

    print(f"Rendered {EN_OUTPUT.relative_to(ROOT_DIR)} and {ZH_OUTPUT.relative_to(ROOT_DIR)} ({len(releases)} releases).")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Sync and render ATBOffice bilingual release notes.")
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("fetch", help="Fetch GitHub Releases into data/releases.json")
    sub.add_parser("render", help="Render docs/en/releases.md and docs/zh/releases.md")
    args = parser.parse_args(argv)

    if args.command == "fetch":
        return cmd_fetch()
    if args.command == "render":
        return cmd_render()
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
