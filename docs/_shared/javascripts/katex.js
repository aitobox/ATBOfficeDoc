/**
 * katex.js - KaTeX Math Auto-Render Adapter for Zensical & Material theme
 *
 * Supports:
 * - Instant navigation (document$.subscribe)
 * - Custom delimiters ($$, \\[, $, \\()
 * - Useful mathematical macros (\\R, \\N, \\Z, \\Q, \\C)
 * - Safe error handling & race condition guard
 */

(function () {
  const katexConfig = {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "\\[", right: "\\]", display: true },
      { left: "$", right: "$", display: false },
      { left: "\\(", right: "\\)", display: false }
    ],
    ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "option"],
    ignoredClasses: ["no-katex"],
    macros: Object.assign(
      {
        "\\R": "\\mathbb{R}",
        "\\N": "\\mathbb{N}",
        "\\Z": "\\mathbb{Z}",
        "\\Q": "\\mathbb{Q}",
        "\\C": "\\mathbb{C}"
      },
      typeof window !== "undefined" && window.katexMacros ? window.katexMacros : {}
    ),
    throwOnError: false,
    errorColor: "#f43f5e"
  };

  function render(root) {
    const target = root || document.body;
    if (typeof renderMathInElement === "function") {
      renderMathInElement(target, katexConfig);
    } else {
      // Retry in case scripts are still evaluating
      let retries = 0;
      const interval = setInterval(function () {
        retries++;
        if (typeof renderMathInElement === "function") {
          clearInterval(interval);
          renderMathInElement(target, katexConfig);
        } else if (retries >= 15) {
          clearInterval(interval);
        }
      }, 50);
    }
  }

  // Hook into Material instant navigation if available
  if (typeof document$ !== "undefined") {
    document$.subscribe(function () {
      render();
    });
  }

  // DOM ready hook
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      render();
    });
  } else {
    render();
  }
})();
