/**
 * ATBOffice Documentation - Automatic Browser Language Detection & Redirection (11 locales)
 * Supports client-side routing, URL override, and UI language switcher hydration.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'preferred_language';

  var SUPPORTED_LANGS = {
    'en': 'English',
    'zh': '简体中文',
    'zh-hant': '繁體中文',
    'de': 'Deutsch',
    'es': 'Español',
    'fr': 'Français',
    'it': 'Italiano',
    'ja': '日本語',
    'ko': '한국어',
    'pt': 'Português',
    'ru': 'Русский'
  };

  var NON_ZH_PREFIXES = ['en', 'de', 'es', 'fr', 'it', 'ja', 'ko', 'pt', 'ru'];

  function normalizeCode(code) {
    if (!code || typeof code !== 'string') return null;
    var norm = code.toLowerCase().trim().replace(/_/g, '-');
    if (
      norm === 'zh-hant' || norm.indexOf('zh-hant-') === 0 ||
      norm === 'zh-tw' || norm.indexOf('zh-tw-') === 0 ||
      norm === 'zh-hk' || norm.indexOf('zh-hk-') === 0 ||
      norm === 'zh-mo' || norm.indexOf('zh-mo-') === 0
    ) {
      return 'zh-hant';
    }
    if (norm === 'zh' || norm.indexOf('zh-') === 0) return 'zh';
    for (var i = 0; i < NON_ZH_PREFIXES.length; i++) {
      var prefix = NON_ZH_PREFIXES[i];
      if (norm === prefix || norm.indexOf(prefix + '-') === 0) {
        return prefix;
      }
    }
    return null;
  }

  // Helper to extract query parameter (e.g. ?lang=zh or ?lang=en)
  function getQueryParam(name, searchStr) {
    try {
      var search = searchStr !== undefined ? searchStr : (typeof window !== 'undefined' ? window.location.search : '');
      var match = RegExp('[?&]' + name + '=([^&]*)').exec(search);
      return match ? decodeURIComponent(match[1].replace(/\+/g, ' ')) : null;
    } catch (e) {
      return null;
    }
  }

  // Matches browser locale string against active 11 languages
  function matchBrowserLocale(localeStr) {
    return normalizeCode(localeStr);
  }

  // Detect preferred language from navigator.languages or navigator.language
  function detectBrowserLanguage(customNavigator) {
    var nav = customNavigator || (typeof navigator !== 'undefined' ? navigator : null);
    if (!nav) return 'en';

    var langs = [];
    if (nav.languages && nav.languages.length) {
      langs = nav.languages;
    } else if (nav.language) {
      langs = [nav.language];
    } else if (nav.userLanguage) {
      langs = [nav.userLanguage];
    }

    for (var i = 0; i < langs.length; i++) {
      var match = matchBrowserLocale(langs[i]);
      if (match) {
        return match;
      }
    }
    return 'en';
  }

  // Extracts language code from pathname (e.g. /guide/zh-hant/02-quire-writer/ -> zh-hant)
  // Order zh-hant before zh so hyphenated codes never partially match.
  var LANG_PATH_GROUP = '(zh-hant|en|zh|de|es|fr|it|ja|ko|pt|ru)';

  function getCurrentPageLang(pathname) {
    if (!pathname || typeof pathname !== 'string') return null;
    var guideMatch = pathname.match(new RegExp('(?:^|\\/)guide\\/' + LANG_PATH_GROUP + '(?:$|\\/)', 'i'));
    if (guideMatch) return guideMatch[1].toLowerCase();
    var fallbackMatch = pathname.match(new RegExp('(?:^|\\/)?' + LANG_PATH_GROUP + '(?:$|\\/)', 'i'));
    if (!fallbackMatch) return null;
    var strict = pathname.match(new RegExp('(?:^|\\/)(' + LANG_PATH_GROUP.slice(1, -1) + ')(?:$|\\/)', 'i'));
    return strict ? strict[1].toLowerCase() : null;
  }

  // Replaces the language prefix in pathname preserving the rest of the path
  function replaceLangInPath(pathname, fromLang, toLang) {
    if (!pathname || typeof pathname !== 'string') {
      return '/guide/' + toLang + '/';
    }
    var guidePattern = new RegExp('/guide/' + fromLang + '(/|$)', 'i');
    if (guidePattern.test(pathname)) {
      return pathname.replace(guidePattern, '/guide/' + toLang + '$1');
    }
    return pathname.replace(new RegExp('/' + fromLang + '(/|$)', 'i'), '/' + toLang + '$1');
  }

  function runDetector() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    if (window.__atboffice_lang_detector_initialized) return;
    window.__atboffice_lang_detector_initialized = true;

    var pathname = window.location.pathname;
    var currentLang = getCurrentPageLang(pathname);

    // Only apply language redirection if we are inside a supported language tree
    if (!currentLang) {
      return;
    }

    // 1. Query parameter ?lang=<code> (explicit user override)
    var explicitLang = normalizeCode(getQueryParam('lang'));
    var targetLang = null;
    if (explicitLang && SUPPORTED_LANGS.hasOwnProperty(explicitLang)) {
      targetLang = explicitLang;
      try {
        localStorage.setItem(STORAGE_KEY, targetLang);
      } catch (e) {}
    }

    // Check internal navigation protection:
    // If the user arrived by clicking an internal link on the same domain,
    // preserve current language without redirecting and save current language.
    var isInternalNav = false;
    try {
      if (document.referrer && window.location.host) {
        var refUrl = new URL(document.referrer);
        if (refUrl.host === window.location.host) {
          isInternalNav = true;
        }
      }
    } catch (e) {}

    // 2. Internal navigation protection
    if (!targetLang && isInternalNav) {
      targetLang = currentLang;
      try {
        localStorage.setItem(STORAGE_KEY, currentLang);
      } catch (e) {}
    }

    // 3. Saved preference
    if (!targetLang) {
      var savedPreference = null;
      try {
        savedPreference = normalizeCode(localStorage.getItem(STORAGE_KEY));
      } catch (e) {}
      if (savedPreference && SUPPORTED_LANGS.hasOwnProperty(savedPreference)) {
        targetLang = savedPreference;
      }
    }

    // 4. Browser language detection
    if (!targetLang) {
      targetLang = detectBrowserLanguage();
    }

    // 5. Redirection if target language != current page language
    if (targetLang && targetLang !== currentLang) {
      var targetUrl = replaceLangInPath(pathname, currentLang, targetLang) + window.location.search + window.location.hash;
      window.location.replace(targetUrl);
      return;
    }

    // UI Hydration & Interaction
    function hydrateUI() {
      var pageLang = getCurrentPageLang(window.location.pathname) || currentLang || 'en';
      var nativeName = SUPPORTED_LANGS[pageLang] || 'English';

      // 1. Update current language label
      var labels = document.querySelectorAll('#atb-lang-current-label, .atb-lang-current');
      for (var i = 0; i < labels.length; i++) {
        labels[i].textContent = nativeName;
      }

      // 2. Update active class on dropdown items and bind click events
      var items = document.querySelectorAll('.atb-lang-item');
      for (var j = 0; j < items.length; j++) {
        var item = items[j];
        var itemLang = item.getAttribute('data-lang');
        if (itemLang === pageLang) {
          item.classList.add('is-active');
        } else {
          item.classList.remove('is-active');
        }

        item.addEventListener('click', function () {
          var clickedLang = this.getAttribute('data-lang');
          if (clickedLang && SUPPORTED_LANGS.hasOwnProperty(clickedLang)) {
            try {
              localStorage.setItem(STORAGE_KEY, clickedLang);
            } catch (e) {}
          }
        });
      }

      // 3. Close dropdown when clicking outside or pressing Escape
      var switchers = document.querySelectorAll('details#atb-lang-switcher, details.atb-lang-dropdown');
      if (switchers.length > 0) {
        document.addEventListener('click', function (event) {
          for (var k = 0; k < switchers.length; k++) {
            var sw = switchers[k];
            if (sw.hasAttribute('open') && !sw.contains(event.target)) {
              sw.removeAttribute('open');
            }
          }
        });

        document.addEventListener('keydown', function (event) {
          if (event.key === 'Escape' || event.keyCode === 27) {
            for (var k = 0; k < switchers.length; k++) {
              var sw = switchers[k];
              if (sw.hasAttribute('open')) {
                sw.removeAttribute('open');
                var summary = sw.querySelector('summary');
                if (summary) {
                  summary.focus();
                }
              }
            }
          }
        });
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', hydrateUI);
    } else {
      hydrateUI();
    }
  }

  runDetector();

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      STORAGE_KEY: STORAGE_KEY,
      SUPPORTED_LANGS: SUPPORTED_LANGS,
      normalizeCode: normalizeCode,
      getQueryParam: getQueryParam,
      matchBrowserLocale: matchBrowserLocale,
      detectBrowserLanguage: detectBrowserLanguage,
      getCurrentPageLang: getCurrentPageLang,
      replaceLangInPath: replaceLangInPath
    };
  }
})();
