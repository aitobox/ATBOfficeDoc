#!/usr/bin/env python3
"""Sync ATBOffice GitHub Releases into data/releases.json and render 11-language docs.

Uses only the Python 3.12 standard library.

Usage:
  python3 scripts/sync_releases.py fetch
  python3 scripts/sync_releases.py render
  python3 scripts/sync_releases.py check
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
LOCALES_FILE = ROOT_DIR / "data" / "locales.json"
DATA_FILE = ROOT_DIR / "data" / "releases.json"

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

_ISSUE_TOKEN = r"(?:(?:epics?|fixes|fix|closes|close|refs?|pr)\s+)?[–—-]?#\d+(?:\s*[–—-]\s*#\d+)?"
_HASH_TOKEN = r"`[0-9a-f]{7,40}`"
_NOISE_ATOM = rf"(?:{_ISSUE_TOKEN}|{_HASH_TOKEN})"
_NOISE_PAREN_RE = re.compile(
    rf"\s*\(\s*{_NOISE_ATOM}(?:\s*[,;/]\s*{_NOISE_ATOM})*\s*\)",
    re.IGNORECASE,
)
_INLINE_PAREN_HASH_RE = re.compile(r"\s*;\s*`[0-9a-f]{7,40}`(?:\s*,\s*`[0-9a-f]{7,40}`)*", re.IGNORECASE)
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


def load_locales(path: Path = LOCALES_FILE) -> list[dict[str, Any]]:
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, list) or not data:
        raise ValueError(f"Expected non-empty locale list in {path}")
    return data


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

    text = _LEADING_AGENT_RE.sub("", text)
    text = _TRAILING_PR_BY_RE.sub("", text)
    text = _LEADING_EPIC_COLON_RE.sub("", text)
    mod_match = re.match(r"^\[(Quire|Ledger|Lectern|Shell|UI|Core)\]\s+(.*)$", text)
    if mod_match:
        mod_name, rest = mod_match.groups()
        text = f"**{mod_name}**: {rest}"

    prev = None
    while prev != text:
        prev = text
        text = _NOISE_PAREN_RE.sub("", text)
        text = _INLINE_FIXES_RE.sub("", text)
        text = _INLINE_ISSUE_NUM_RE.sub("", text)
        text = _INLINE_PAREN_HASH_RE.sub("", text)

    text = _INLINE_EPIC_RE.sub("", text)
    text = re.sub(r"\s*\(\s*[,;/\s]*\)", "", text)
    text = re.sub(r"\s{2,}", " ", text)
    text = re.sub(r"\s+([,.;:!?])", r"\1", text)
    text = re.sub(r";\s*\)", ")", text)
    text = re.sub(r",\s*\)", ")", text)
    text = re.sub(r"\(\s*[;,/]\s*", "(", text)
    text = re.sub(r"\s*[-–—:,;]\s*$", "", text).strip()
    return text


def clean_release_body(raw_body: str, tag: str, html_url: str) -> str:
    """Clean a raw GitHub release Markdown body for end-user handbook display."""
    text = (raw_body or "").replace("\r\n", "\n").replace("\r", "\n").strip()

    compare_url = ""
    for line in text.splitlines():
        if _FULL_CHANGELOG_LINE_RE.match(line.strip()):
            cm = _COMPARE_URL_RE.search(line)
            if cm:
                compare_url = cm.group(0)
                break

    lines = text.splitlines()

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

    normalized: list[str] = []
    for line in cleaned_lines:
        if line == "" and (not normalized or normalized[-1] == ""):
            continue
        normalized.append(line)
    while normalized and normalized[-1] == "":
        normalized.pop()

    result = "\n".join(normalized).strip()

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


def format_stats_summary(stats: dict[str, Any], ui: dict[str, Any]) -> str:
    """Format a concise summary string for details block headers."""
    kind = stats.get("kind", "standard")
    if kind == "maintenance":
        return str(ui["maintenance_summary"])
    if kind == "initial":
        return str(ui["initial_summary"])

    counts = stats.get("counts") or {}
    templates = ui["stat_labels"]
    parts: list[str] = []
    for key in CATEGORY_ORDER:
        n = int(counts.get(key, 0))
        if n > 0:
            parts.append(str(templates[key]).format(n=n))
    return " · ".join(parts)


def _get_existing_body(entry: dict[str, Any], lang: str) -> str:
    bodies = entry.get("bodies")
    if isinstance(bodies, dict):
        return str(bodies.get(lang) or "").strip()
    if lang == "en":
        return str(entry.get("body_en") or "").strip()
    if lang == "zh":
        return str(entry.get("body_zh") or "").strip()
    return ""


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
    locales = load_locales()
    locale_codes = [loc["code"] for loc in locales]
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
            manual_en = False
            kind = ""
            bodies = {code: "" for code in locale_codes}
            bodies["en"] = clean_release_body(raw_body, tag, html_url)
        else:
            manual_en = bool(prev.get("manual_en", False))
            kind = str(prev.get("kind") or "")
            bodies = {}
            for code in locale_codes:
                if code == "en":
                    prev_en = _get_existing_body(prev, "en")
                    bodies["en"] = prev_en if (manual_en and prev_en) else clean_release_body(raw_body, tag, html_url)
                else:
                    bodies[code] = _get_existing_body(prev, code)

        stats = compute_release_stats(bodies["en"], kind=kind)
        record: dict[str, Any] = {
            "tag": tag,
            "name": name,
            "published_at": published_date,
            "html_url": html_url,
            "bodies": bodies,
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

    print(f"Synced {len(merged)} releases to {DATA_FILE.relative_to(ROOT_DIR)}.")
    print(f"Newly added ({len(added_tags)}): {', '.join(added_tags) if added_tags else 'none'}")
    for code in locale_codes:
        if code == "en":
            continue
        missing = [r["tag"] for r in merged if not str(r["bodies"].get(code) or "").strip()]
        print(f"Missing {code} ({len(missing)}): {', '.join(missing) if missing else 'none'}")
    return 0


def _body_to_details_markdown(body: str) -> str:
    """Format a release body inside a pymdownx.details block (4-space indent)."""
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


def _render_locale(releases: list[dict[str, Any]], locale_cfg: dict[str, Any]) -> str:
    lang = locale_cfg["code"]
    ui = locale_cfg["releases_ui"]
    total = len(releases)
    latest = releases[0] if releases else {}
    latest_tag = latest.get("tag", "")
    latest_date = latest.get("published_at", "")
    recent_30d = _count_recent_30d(releases)

    title = f"# {ui['title']}"
    intro = str(ui["intro"])
    m_total_label = str(ui["metric_total"])
    m_latest_label = str(ui["metric_latest"])
    m_recent_label = str(ui["metric_recent"])
    m_recent_value = str(ui["recent_value_template"]).format(n=recent_30d)
    cta_label = str(ui["cta_label"])
    h_latest = f"## {ui['heading_latest']}"
    h_history = f"## {ui['heading_history']}"
    latest_badge = str(ui["latest_badge"])
    github_link_text = str(ui["github_link_text"])
    fallback_note = str(ui.get("fallback_note") or "")
    footer_note = "---\n\n" + str(ui["footer_note"]).format(releases_url=RELEASES_HTML_URL)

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
        body_en = _get_existing_body(rel, "en")
        body_loc = _get_existing_body(rel, lang)
        stats = rel.get("stats") or compute_release_stats(body_en, kind=kind)
        stats_summary = format_stats_summary(stats, ui)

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

        if lang == "en":
            rendered_body = _body_to_details_markdown(body_en)
        elif body_loc:
            rendered_body = _body_to_details_markdown(body_loc)
        else:
            if fallback_note:
                parts.append("")
                parts.append(f"    {fallback_note}")
            rendered_body = _body_to_details_markdown(body_en)

        if rendered_body:
            parts.append("")
            parts.append(rendered_body)

        parts.append("")

    parts.append(footer_note)
    parts.append("")
    return "\n".join(parts)


def cmd_render(target_langs: list[str] | None = None) -> int:
    if not DATA_FILE.is_file():
        print(f"[ERROR] Missing {DATA_FILE}. Run 'fetch' first.", file=sys.stderr)
        return 1

    locales = load_locales()
    if target_langs:
        requested = set(target_langs)
        locales = [loc for loc in locales if loc["code"] in requested]
        if not locales:
            print(f"[ERROR] No matching locales found for: {target_langs}", file=sys.stderr)
            return 1

    releases = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    releases.sort(key=lambda r: parse_semver_key(r["tag"], r.get("published_at", "")), reverse=True)

    written: list[str] = []
    for loc in locales:
        code = loc["code"]
        out_path = ROOT_DIR / "docs" / code / "releases.md"
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(_render_locale(releases, loc), encoding="utf-8")
        written.append(code)

    print(f"Rendered releases.md for {len(written)} locales ({', '.join(written)}) — {len(releases)} releases each.")
    return 0


def cmd_check() -> int:
    if not DATA_FILE.is_file():
        print(f"[ERROR] Missing {DATA_FILE}.", file=sys.stderr)
        return 1

    locales = load_locales()
    locale_codes = [loc["code"] for loc in locales]
    releases = json.loads(DATA_FILE.read_text(encoding="utf-8"))

    missing_pairs: list[tuple[str, str]] = []
    forbidden_hits: list[tuple[str, str, str]] = []
    forbidden_patterns = [
        ("Epic #", re.compile(r"Epic\s*#\d+", re.IGNORECASE)),
        ("ATBCmder", re.compile(r"ATBCmder")),
        ("ATBPlayer", re.compile(r"ATBPlayer")),
    ]

    for rel in releases:
        tag = str(rel.get("tag") or "?")
        bodies = rel.get("bodies")
        if not isinstance(bodies, dict):
            missing_pairs.append((tag, "<missing bodies dict>"))
            continue
        for code in locale_codes:
            text = str(bodies.get(code) or "").strip()
            if not text:
                missing_pairs.append((tag, code))
                continue
            for label, pat in forbidden_patterns:
                if pat.search(text):
                    forbidden_hits.append((tag, code, label))

    if missing_pairs or forbidden_hits:
        print("[FAIL] releases.json check failed:", file=sys.stderr)
        if missing_pairs:
            print(f"  Missing translations ({len(missing_pairs)}):", file=sys.stderr)
            for tag, code in missing_pairs[:40]:
                print(f"    - {tag} [{code}]", file=sys.stderr)
            if len(missing_pairs) > 40:
                print(f"    ... and {len(missing_pairs) - 40} more", file=sys.stderr)
        if forbidden_hits:
            print(f"  Forbidden tokens ({len(forbidden_hits)}):", file=sys.stderr)
            for tag, code, label in forbidden_hits:
                print(f"    - {tag} [{code}]: {label}", file=sys.stderr)
        return 1

    print(
        f"[PASS] All {len(releases)} releases × {len(locale_codes)} locales "
        f"({len(releases) * len(locale_codes)} bodies) are complete and clean."
    )
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Sync and render ATBOffice 11-language release notes.")
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("fetch", help="Fetch GitHub Releases into data/releases.json")
    render_p = sub.add_parser("render", help="Render docs/<lang>/releases.md for all locales")
    render_p.add_argument("--langs", nargs="*", help="Optional subset of locale codes to render")
    sub.add_parser("check", help="Verify all releases have complete, clean bodies for all locales")
    args = parser.parse_args(argv)

    if args.command == "fetch":
        return cmd_fetch()
    if args.command == "render":
        return cmd_render(args.langs)
    if args.command == "check":
        return cmd_check()
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
