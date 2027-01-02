import type { LandingCopy } from './types';

export const en: LandingCopy = {
  meta: {
    title: 'ATBOffice — Clean, Standalone Office Suite for macOS, Linux & Windows',
    description:
      'ATBOffice is a free, open-source, offline-first office suite for macOS, Linux, and Windows. Write documents, build spreadsheets, and present slides with no ads, no subscriptions, and no forced login.',
  },
  header: {
    platformPill: 'macOS · Linux · Windows',
    nav: {
      apps: 'Three Apps',
      themes: 'Look & Feel',
      features: 'Highlights',
      download: 'Download',
      guide: 'User Guide',
    },
    downloadCta: 'Free Download',
    selectLanguageAria: 'Select language',
    themeToggleAria: 'Toggle light and dark theme',
    switchToDarkLabel: 'Switch to dark mode',
    switchToLightLabel: 'Switch to light mode',
    menuAria: 'Toggle navigation menu',
  },
  hero: {
    badge: 'macOS · Linux · Windows  ·  Free & Open Source',
    headline: 'A clean, standalone office suite that just lets you work.',
    subheadline:
      'Open, edit, and save Word, Excel, and PowerPoint files right on your computer — completely offline, with no ads, no subscriptions, and no account required.',
    ctaLabels: {
      default: 'Download Free for Your Computer',
      macos: 'Download Free for macOS (.dmg)',
      windows: 'Download Free for Windows (.exe)',
      linux: 'Download Free for Linux (.AppImage)',
    },
    osSubtext: {
      default: 'Available free for macOS, Windows, and Linux.',
      detectedPrefix: 'Detected for your computer.',
      switchPlatformsLink: 'See all platforms, DMG / EXE / ZIP & Linux repos',
    },
    githubCta: 'View Source on GitHub',
    guideCta: '5-Minute Quick Start',
    appTabs: {
      quire: {
        name: 'Quire',
        role: 'Documents',
        caption: 'Write letters, resumes, and reports — opens and saves .docx, Markdown, and PDF.',
        windowTitle: 'Quire — Word Processor',
        alt: 'ATBOffice Quire word processor editing a meeting agenda document',
      },
      ledger: {
        name: 'Ledger',
        role: 'Spreadsheets',
        caption: 'Track budgets and crunch numbers — 520+ formulas, charts, and .xlsx / .xls support.',
        windowTitle: 'Ledger — Spreadsheet',
        alt: 'ATBOffice Ledger spreadsheet showing a loan amortization schedule with formulas',
      },
      lectern: {
        name: 'Lectern',
        role: 'Presentations',
        caption: 'Design clean slides and present full-screen — native .pptx and PDF export.',
        windowTitle: 'Lectern — Presentations',
        alt: 'ATBOffice Lectern presentation editor showing slides and speaker notes',
      },
    },
  },
  promiseBar: {
    ariaLabel: 'ATBOffice core commitments',
    items: [
      {
        id: 'noAds',
        title: 'No Ads or Popups',
        detail: 'Zero banners, upsells, or distracting notifications',
      },
      {
        id: 'noSub',
        title: 'No Subscriptions',
        detail: 'Free across macOS, Linux, and Windows',
      },
      {
        id: 'noLogin',
        title: 'No Forced Login',
        detail: '100% offline — your files stay on your computer',
      },
      {
        id: 'openSource',
        title: 'Open Source',
        detail: 'Transparent code you can inspect anytime on GitHub',
      },
    ],
  },
  why: {
    title: 'Made for people who just want to get things done',
    subtitle:
      'Skip bloated installers, constant cloud prompts, and surprise renewal fees. ATBOffice gives you a calm, dependable workspace from day one.',
    cards: [
      {
        icon: 'clean',
        title: 'Calm & Distraction-Free',
        description:
          'No login walls, no background tracking, and no "upgrade to pro" banners getting in the way of your writing.',
      },
      {
        icon: 'cross',
        title: 'One Suite Across Every Computer',
        description:
          'Use the exact same apps, shortcuts, and file experience whether you are on a Mac, a Windows PC, or a Linux laptop.',
      },
      {
        icon: 'compat',
        title: 'Works with Everyday Office Files',
        description:
          'Opens and saves Word (.docx), Excel (.xlsx / .xls), and PowerPoint (.pptx) cleanly without breaking parts you did not edit.',
      },
      {
        icon: 'easy',
        title: 'Familiar From the First Click',
        description:
          'Pick a template, type what you need, or press Alt+Q to find any button instantly — zero steep learning curve.',
      },
    ],
  },
  sections: {
    apps: {
      eyebrow: 'Start in Seconds',
      title: 'Open a template, skip the blank page',
      subtitle:
        'The unified Start Center brings your recent files and 22 ready-to-use templates together — resumes, letters, budgets, invoices, and slide decks are all one click away.',
      highlights: [
        '22 built-in templates ready out of the box',
        'Recent files neatly organized on launch',
        'One-click export to PDF when sharing',
      ],
      tabs: {
        gallery: {
          label: '22 Built-in Templates',
          alt: 'ATBOffice Start Center Template Gallery showing ready-made documents, spreadsheets, and slides',
        },
        recent: {
          label: 'Recent Documents',
          alt: 'ATBOffice Start Center showing Recent Documents for quick reopening',
        },
      },
    },
    themes: {
      eyebrow: 'Your Interface, Your Rules',
      title: 'Clean modern look, or classic Office 2003 — switch live',
      subtitle:
        'Love a crisp Apple Modern look, a tabbed Ribbon, or the familiar Office 2003 Luna blue toolbar? Mix and match 6 color palettes and 3 layouts anytime with zero restart.',
      highlights: [
        '6 color palettes including Apple Modern, Warm Paper & Classic Luna',
        '3 layouts: Modern Flat, Tabbed Ribbon & Classic Office 2003',
        'Changes apply instantly across every open window',
      ],
      tabs: {
        modern: {
          label: 'Apple Modern',
          alt: 'ATBOffice Quire in the clean default Apple Modern interface',
        },
        ribbon: {
          label: 'Warm Paper Ribbon',
          alt: 'ATBOffice Quire using the Warm Paper palette with a tabbed Ribbon layout',
        },
        luna: {
          label: 'Classic Office 2003',
          alt: 'ATBOffice Quire styled in the classic Luna 2003 Blue layout',
        },
        chooser: {
          label: 'Theme Chooser',
          alt: 'ATBOffice Theme Chooser dialog showing 6 color palettes and 3 UI layouts',
        },
      },
    },
    features: {
      eyebrow: 'Thoughtful Details',
      title: 'Private on your device, helpful when you need it',
      subtitle:
        'Switch between 9 built-in interface languages on the fly, keep up to 24 copied items in the Office Clipboard, and rely on automatic draft recovery if power goes out.',
      highlights: [
        '9 live languages (English, 中文, 日本語, 한국어, FR, DE, ES, RU)',
        'Alt+Q quick command search & built-in F1 offline help',
        'AutoRecover safety net & 24-item Office Clipboard',
        'Built-in local AI Assistant (MCP) for Claude, Cursor & more',
      ],
      tabs: {
        languages: {
          label: '9 Live Languages & Options',
          alt: 'ATBOffice Options dialog showing live interface language switching and save preferences',
        },
        craft: {
          label: 'Side-by-Side Comparison',
          alt: 'Side-by-side comparison of Apple Modern Ribbon and Classic Luna 2003 themes',
        },
      },
    },
  },
  download: {
    eyebrow: 'Free Across All Three Platforms',
    title: 'Download ATBOffice in one click',
    subtitle:
      'Every version is free, standalone, and comes with Quire, Ledger, and Lectern included. Pick your system below and try it in under a minute.',
    mirrorLink: {
      label: 'Alternative Download Mirror (No GitHub Required)',
      tooltip:
        'This is our official download mirror. If you cannot access GitHub, download all installers directly from here.',
    },
    detectedBadge: 'Your System',
    platforms: {
      macos: {
        name: 'macOS',
        requirement: 'Apple Silicon (M1 / M2 / M3 / M4) · macOS 12+',
        description:
          'Download the signed and notarized standalone DMG with in-app updates and built-in local AI Assistant (MCP) support.',
        primaryCta: 'Download .dmg (Apple Silicon)',
        recommendedBadge: 'Recommended',
        secondaryCta: 'Mac App Store (Coming Soon — In Review)',
        hint: 'Drag ATBOffice.app into Applications. Mac App Store edition is sandboxed and does not include MCP.',
      },
      windows: {
        name: 'Windows',
        requirement: 'Windows 10 / 11 (64-bit)',
        description:
          'Choose the one-click .exe installer or the clean portable .zip bundle — no ads, no background bloat, and built-in local AI Assistant (MCP).',
        primaryCta: 'Download Windows Installer (.exe)',
        recommendedBadge: 'Recommended',
        secondaryCta: 'Download .zip Portable',
        secondaryGuideCta: 'Installer & Portable Guide',
        hint: 'Run the .exe installer for quick guided setup, or unzip the portable archive and launch atboffice.exe. Both support in-app updates.',
      },
      linux: {
        name: 'Linux',
        requirement: 'x86_64 & ARM64 · APT / DNF / Zypper / AUR',
        description:
          'Install from official signed package repositories or download portable .AppImage, .tar.gz, .deb, and .rpm packages.',
        primaryCta: 'Download Linux (.AppImage)',
        secondaryCta: 'View APT / DNF / Zypper / AUR commands',
        hint: 'Native Wayland & X11 support across Ubuntu, Debian, Fedora, openSUSE, Arch, and more.',
      },
    },
    openSourceBar: {
      badge: '100% Free & Open Source',
      text: 'Want to inspect the source code, follow the full install guide, or connect AI assistants (MCP)?',
      githubLink: 'Explore on GitHub',
      installGuideLink: 'Full Install Guide',
      mcpGuideLink: 'AI & MCP Guide',
      guideLink: '5-Minute Guide',
    },
  },
  conversion: {
    title: 'Ready to try a calmer, cleaner office suite?',
    subtitle:
      'Download ATBOffice for free on macOS, Linux, or Windows — no sign-up, no credit card, and no strings attached.',
    primaryCta: 'Download ATBOffice Free',
    secondaryCta: 'Read 5-Minute Quick Start',
  },
  footer: {
    copyright: 'Copyright © 2026 AIToBox.com. All rights reserved.',
    downloadGuide: 'Download & Install',
    userGuide: 'User Guide',
    quickStart: '5-Minute Start',
    mcpGuide: 'AI & MCP',
    github: 'GitHub',
    communityForum: 'Community Forum',
    contact: 'Contact',
    privacyPolicy: 'Privacy Policy',
  },
  lightbox: {
    zoomHint: 'Click screenshot to zoom',
    dialogAria: 'Enlarged screenshot preview',
    closeAria: 'Close screenshot preview',
  },
};
