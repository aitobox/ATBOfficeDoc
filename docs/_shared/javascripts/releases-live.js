/**
 * Progressive enhancement for ATBOffice Release Notes page.
 *
 * Checks the public GitHub Releases endpoint (cached in sessionStorage for 10 min)
 * and injects any releases newer than data-latest-static-tag above the static list.
 * Runs ONLY on the Release Notes page where #atb-releases-summary is present.
 * Silently ignores network failures, timeouts, or rate limits.
 */
(function (root) {
  'use strict';

  var CACHE_KEY = 'atboffice_guide_releases_live_v1';
  var CACHE_TTL_MS = 10 * 60 * 1000;
  var DEFAULT_RELEASES_PREFIX = 'https://github.com/aitobox/ATBOffice/releases/';

  var NOISE_ISSUE_TOKEN = '(?:(?:epics?|fixes|fix|closes|close|refs?|pr)\\s+)?[\\u2013\\u2014-]?#\\d+(?:\\s*[\\u2013\\u2014-]\\s*#\\d+)?';
  var NOISE_HASH_TOKEN = '`[0-9a-f]{7,40}`';
  var NOISE_ATOM = '(?:' + NOISE_ISSUE_TOKEN + '|' + NOISE_HASH_TOKEN + ')';
  var NOISE_PAREN_RE = new RegExp('\\s*\\(\\s*' + NOISE_ATOM + '(?:\\s*[,;/]\\s*' + NOISE_ATOM + ')*\\s*\\)', 'gi');
  var INLINE_PAREN_HASH_RE = /\s*;\s*`[0-9a-f]{7,40}`(?:\s*,\s*`[0-9a-f]{7,40}`)*/gi;
  var TRAILING_PR_BY_RE = /\s+by\s+@[\w-]+\s+in\s+https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/pull\/\d+\s*$/i;
  var LEADING_AGENT_RE = /^\[Agent\]\s*/i;
  var INLINE_EPIC_RE = /\bEpics?\s*#\d+(?:\s*[,;/\u2013\u2014-]\s*#?\d+)*\b/gi;
  var FULL_CHANGELOG_RE = /^\*\*Full Changelog\*\*\s*:.*$/i;

  function parseSemver(tag) {
    var m = String(tag || '').match(/(\d+)\.(\d+)\.(\d+)/);
    if (!m) {
      return [0, 0, 0];
    }
    return [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)];
  }

  function compareSemver(a, b) {
    var va = parseSemver(a);
    var vb = parseSemver(b);
    for (var i = 0; i < 3; i++) {
      if (va[i] !== vb[i]) {
        return va[i] > vb[i] ? 1 : -1;
      }
    }
    return 0;
  }

  function isValidReleaseUrl(url, prefix) {
    var safePrefix = prefix || DEFAULT_RELEASES_PREFIX;
    return typeof url === 'string' && url.indexOf(safePrefix) === 0;
  }

  function filterNewerReleases(releases, latestStaticTag, prefix) {
    if (!Array.isArray(releases)) {
      return [];
    }
    var newer = [];
    for (var i = 0; i < releases.length; i++) {
      var rel = releases[i];
      if (!rel || rel.draft || !rel.tag_name) {
        continue;
      }
      if (!isValidReleaseUrl(rel.html_url, prefix)) {
        continue;
      }
      if (compareSemver(rel.tag_name, latestStaticTag) > 0) {
        newer.push(rel);
      }
    }
    newer.sort(function (a, b) {
      var cmp = compareSemver(b.tag_name, a.tag_name);
      if (cmp !== 0) {
        return cmp;
      }
      return String(b.published_at || '').localeCompare(String(a.published_at || ''));
    });
    return newer;
  }

  function cleanInlineNoise(text) {
    var s = String(text || '').trim();
    if (!s) {
      return '';
    }
    s = s.replace(LEADING_AGENT_RE, '');
    s = s.replace(TRAILING_PR_BY_RE, '');
    var prev = null;
    while (prev !== s) {
      prev = s;
      s = s.replace(NOISE_PAREN_RE, '');
      s = s.replace(INLINE_PAREN_HASH_RE, '');
    }
    s = s.replace(INLINE_EPIC_RE, '');
    s = s.replace(/\s*\(\s*[,;/\s]*\)/g, '');
    s = s.replace(/\s{2,}/g, ' ');
    s = s.replace(/\s+([,.;:!?])/g, '$1');
    s = s.replace(/\s*[-–—:,;]\s*$/, '').trim();
    return s;
  }

  function cleanLiveMarkdownBody(rawBody) {
    var text = String(rawBody || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
    if (!text) {
      return '';
    }
    var lines = text.split('\n');
    var out = [];
    var skip = false;
    for (var i = 0; i < lines.length; i++) {
      var raw = lines[i];
      var trimmed = raw.trim();
      if (/^#{1,3}\s+New Contributors\s*$/i.test(trimmed)) {
        skip = true;
        continue;
      }
      if (skip) {
        if (/^#{1,3}\s+/.test(trimmed)) {
          skip = false;
        } else {
          continue;
        }
      }
      if (FULL_CHANGELOG_RE.test(trimmed)) {
        continue;
      }
      if (!trimmed) {
        if (out.length > 0 && out[out.length - 1] !== '') {
          out.push('');
        }
        continue;
      }
      if (/^#{1,3}\s+/.test(trimmed)) {
        out.push('### ' + trimmed.replace(/^#{1,3}\s+/, '').trim());
        continue;
      }
      var bm = raw.match(/^(\s*)[-*]\s+(.*)$/);
      if (bm) {
        var cleaned = cleanInlineNoise(bm[2]);
        if (cleaned) {
          out.push('- ' + cleaned);
        }
        continue;
      }
      var p = cleanInlineNoise(trimmed);
      if (p) {
        out.push(p);
      }
    }
    while (out.length > 0 && out[out.length - 1] === '') {
      out.pop();
    }
    return out.join('\n');
  }

  function appendInlineFormattedText(parent, text) {
    // Render **bold** and `code` segments safely via DOM nodes only.
    var pattern = /(\*\*[^*]+\*\*|`[^`]+`)/g;
    var lastIdx = 0;
    var m;
    while ((m = pattern.exec(text)) !== null) {
      if (m.index > lastIdx) {
        parent.appendChild(document.createTextNode(text.slice(lastIdx, m.index)));
      }
      var token = m[0];
      if (token.indexOf('**') === 0) {
        var strong = document.createElement('strong');
        strong.textContent = token.slice(2, -2);
        parent.appendChild(strong);
      } else {
        var code = document.createElement('code');
        code.textContent = token.slice(1, -1);
        parent.appendChild(code);
      }
      lastIdx = pattern.lastIndex;
    }
    if (lastIdx < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIdx)));
    }
  }

  var LIVE_I18N = {
    'en': {
      justReleased: 'Just Released',
      viewOnGithub: 'View this release on GitHub ↗',
      fallbackNote: ''
    },
    'zh': {
      justReleased: '最新发布',
      viewOnGithub: '在 GitHub 查看此版本 ↗',
      fallbackNote: '该版本刚刚发布，中文翻译将在下次同步时补充，以下暂展示 GitHub 英文原文。'
    },
    'zh-hant': {
      justReleased: '最新發佈',
      viewOnGithub: '在 GitHub 檢視此版本 ↗',
      fallbackNote: '此版本剛剛發佈，繁體中文翻譯將於下次同步時補充，以下暫顯示 GitHub 英文原文。'
    },
    'de': {
      justReleased: 'Gerade veröffentlicht',
      viewOnGithub: 'Diese Version auf GitHub ansehen ↗',
      fallbackNote: 'Diese Version wurde gerade veröffentlicht; die deutsche Übersetzung folgt bei der nächsten Synchronisierung. Unten wird vorübergehend der englische Originaltext von GitHub angezeigt.'
    },
    'es': {
      justReleased: 'Recién publicado',
      viewOnGithub: 'Ver esta versión en GitHub ↗',
      fallbackNote: 'Esta versión se acaba de publicar; la traducción al español se añadirá en la próxima sincronización. A continuación se muestra temporalmente el texto original en inglés de GitHub.'
    },
    'fr': {
      justReleased: 'Tout juste publié',
      viewOnGithub: 'Voir cette version sur GitHub ↗',
      fallbackNote: 'Cette version vient d’être publiée ; la traduction française sera ajoutée lors de la prochaine synchronisation. Le texte original anglais de GitHub est affiché temporairement ci-dessous.'
    },
    'it': {
      justReleased: 'Appena rilasciato',
      viewOnGithub: 'Visualizza questa versione su GitHub ↗',
      fallbackNote: 'Questa versione è appena stata pubblicata; la traduzione italiana sarà aggiunta alla prossima sincronizzazione. Di seguito è mostrato temporaneamente il testo originale inglese da GitHub.'
    },
    'ja': {
      justReleased: 'リリース直後',
      viewOnGithub: 'GitHub でこのリリースを見る ↗',
      fallbackNote: 'このバージョンはリリースされたばかりです。日本語訳は次回の同期で追加されます。以下は GitHub の英語原文を一時的に表示しています。'
    },
    'ko': {
      justReleased: '방금 출시됨',
      viewOnGithub: 'GitHub에서 이 릴리스 보기 ↗',
      fallbackNote: '이 버전은 방금 출시되었으며, 한국어 번역은 다음 동기화 때 추가될 예정입니다. 아래에는 GitHub의 영어 원문이 임시로 표시됩니다.'
    },
    'pt': {
      justReleased: 'Recém-lançado',
      viewOnGithub: 'Ver esta versão no GitHub ↗',
      fallbackNote: 'Esta versão acabou de ser lançada; a tradução para português será adicionada na próxima sincronização. Abaixo é exibido temporariamente o texto original em inglês do GitHub.'
    },
    'ru': {
      justReleased: 'Только что выпущено',
      viewOnGithub: 'Посмотреть этот выпуск на GitHub ↗',
      fallbackNote: 'Эта версия только что вышла; русский перевод будет добавлен при следующей синхронизации. Ниже временно показан оригинальный английский текст с GitHub.'
    }
  };

  function buildReleaseCard(rel, lang) {
    var i18n = LIVE_I18N[lang] || LIVE_I18N.en;
    var date = String(rel.published_at || '').slice(0, 10);
    var details = document.createElement('details');
    details.className = 'info atb-live-release-card';
    details.open = true;

    var summary = document.createElement('summary');
    var labelParts = [rel.tag_name];
    if (date) {
      labelParts.push(date);
    }
    labelParts.push(i18n.justReleased);
    summary.textContent = labelParts.join(' · ') + ' ';

    var badge = document.createElement('span');
    badge.className = 'atb-live-badge';
    badge.textContent = 'LIVE';
    summary.appendChild(badge);
    details.appendChild(summary);

    var linkP = document.createElement('p');
    var link = document.createElement('a');
    link.href = rel.html_url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = i18n.viewOnGithub;
    linkP.appendChild(link);
    details.appendChild(linkP);

    if (i18n.fallbackNote) {
      var noteP = document.createElement('p');
      var em = document.createElement('em');
      em.textContent = i18n.fallbackNote;
      noteP.appendChild(em);
      details.appendChild(noteP);
    }

    var cleaned = cleanLiveMarkdownBody(rel.body);
    if (cleaned) {
      var lines = cleaned.split('\n');
      var currentList = null;
      for (var i = 0; i < lines.length; i++) {
        var line = lines[i];
        if (!line) {
          currentList = null;
          continue;
        }
        if (line.indexOf('### ') === 0) {
          currentList = null;
          var cat = document.createElement('p');
          cat.className = 'atb-release-cat';
          cat.textContent = line.slice(4).trim();
          details.appendChild(cat);
        } else if (line.indexOf('- ') === 0) {
          if (!currentList) {
            currentList = document.createElement('ul');
            details.appendChild(currentList);
          }
          var li = document.createElement('li');
          appendInlineFormattedText(li, line.slice(2).trim());
          currentList.appendChild(li);
        } else {
          currentList = null;
          var p = document.createElement('p');
          appendInlineFormattedText(p, line);
          details.appendChild(p);
        }
      }
    }

    return details;
  }

  function renderLiveUpdates(summaryEl, slotEl, newer) {
    if (!newer.length) {
      return;
    }
    var lang = summaryEl.getAttribute('data-lang') || 'en';
    var staticCount = parseInt(summaryEl.getAttribute('data-static-count') || '0', 10);
    var totalEl = summaryEl.querySelector('[data-metric="total"]');
    var latestEl = summaryEl.querySelector('[data-metric="latest"]');
    var latestDateEl = summaryEl.querySelector('[data-metric="latest-date"]');

    if (totalEl && staticCount > 0) {
      totalEl.textContent = String(staticCount + newer.length);
    }
    if (latestEl) {
      latestEl.textContent = newer[0].tag_name;
    }
    if (latestDateEl && newer[0].published_at) {
      latestDateEl.textContent = String(newer[0].published_at).slice(0, 10);
    }

    var fragment = document.createDocumentFragment();
    for (var i = 0; i < newer.length; i++) {
      fragment.appendChild(buildReleaseCard(newer[i], lang));
    }
    slotEl.textContent = '';
    slotEl.appendChild(fragment);
  }

  function loadCachedReleases() {
    try {
      var raw = window.sessionStorage.getItem(CACHE_KEY);
      if (!raw) {
        return null;
      }
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.ts !== 'number' || !Array.isArray(parsed.data)) {
        return null;
      }
      if (Date.now() - parsed.ts > CACHE_TTL_MS) {
        return null;
      }
      return parsed.data;
    } catch (_err) {
      return null;
    }
  }

  function saveCachedReleases(data) {
    try {
      window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: data }));
    } catch (_err) {
      // Ignore storage quota or privacy-mode errors.
    }
  }

  function init() {
    if (typeof document === 'undefined' || typeof window === 'undefined') {
      return;
    }
    var summaryEl = document.getElementById('atb-releases-summary');
    var slotEl = document.getElementById('atb-releases-live-slot');
    if (!summaryEl || !slotEl) {
      return;
    }

    var apiUrl = summaryEl.getAttribute('data-releases-api');
    var prefix = summaryEl.getAttribute('data-releases-prefix') || DEFAULT_RELEASES_PREFIX;
    var latestStaticTag = summaryEl.getAttribute('data-latest-static-tag') || 'v0.0.0';
    if (!apiUrl) {
      return;
    }

    var apply = function (items) {
      var newer = filterNewerReleases(items, latestStaticTag, prefix);
      renderLiveUpdates(summaryEl, slotEl, newer);
    };

    var cached = loadCachedReleases();
    if (cached) {
      apply(cached);
      return;
    }

    if (typeof window.fetch !== 'function') {
      return;
    }

    window.fetch(apiUrl, { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (resp) {
        if (!resp.ok) {
          return null;
        }
        return resp.json();
      })
      .then(function (data) {
        if (!Array.isArray(data)) {
          return;
        }
        saveCachedReleases(data);
        apply(data);
      })
      .catch(function () {
        // Silent fallback: static release timeline remains intact.
      });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  var api = {
    LIVE_I18N: LIVE_I18N,
    parseSemver: parseSemver,
    compareSemver: compareSemver,
    isValidReleaseUrl: isValidReleaseUrl,
    filterNewerReleases: filterNewerReleases,
    cleanLiveMarkdownBody: cleanLiveMarkdownBody
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.ATBReleasesLive = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
