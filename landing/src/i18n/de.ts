import type { LandingCopy } from './types';

export const de: LandingCopy = {
  meta: {
    title: 'ATBOffice — Aufgeräumte, eigenständige Office-Suite für macOS, Linux & Windows',
    description:
      'ATBOffice ist eine kostenlose, quelloffene Offline-Office-Suite für macOS, Linux und Windows. Dokumente schreiben, Tabellenkalkulationen erstellen und Folien präsentieren – ohne Werbung, ohne Abo und ohne Anmeldezwang.',
  },
  header: {
    platformPill: 'macOS · Linux · Windows',
    nav: {
      apps: 'Drei Apps',
      themes: 'Erscheinungsbild',
      features: 'Highlights',
      download: 'Download',
      guide: 'Benutzerhandbuch',
    },
    downloadCta: 'Kostenlos laden',
    selectLanguageAria: 'Sprache auswählen',
    themeToggleAria: 'Helles und dunkles Design umschalten',
    switchToDarkLabel: 'Zum dunklen Modus wechseln',
    switchToLightLabel: 'Zum hellen Modus wechseln',
    menuAria: 'Navigationsmenü umschalten',
  },
  hero: {
    badge: 'macOS · Linux · Windows  ·  Kostenlos & Open Source',
    headline: 'Eine aufgeräumte, eigenständige Office-Suite, die Sie einfach arbeiten lässt.',
    subheadline:
      'Öffnen, bearbeiten und speichern Sie Word-, Excel- und PowerPoint-Dateien direkt auf Ihrem Computer – vollständig offline, ohne Werbung, ohne Abo und ohne Benutzerkonto.',
    ctaLabels: {
      default: 'Kostenlos für Ihren Computer laden',
      macos: 'Kostenlos für macOS laden (.dmg)',
      windows: 'Kostenlos für Windows laden (.exe)',
      linux: 'Kostenlos für Linux laden (.AppImage)',
    },
    osSubtext: {
      default: 'Kostenlos verfügbar für macOS, Windows und Linux.',
      detectedPrefix: 'Für Ihren Computer erkannt.',
      switchPlatformsLink: 'Alle Plattformen, DMG / EXE / ZIP & Linux-Repositories ansehen',
    },
    githubCta: 'Quellcode auf GitHub',
    guideCta: '5-Minuten-Schnellstart',
    appTabs: {
      quire: {
        name: 'Quire',
        role: 'Dokumente',
        caption: 'Schreiben Sie Briefe, Lebensläufe und Berichte – öffnet und speichert .docx, Markdown und PDF.',
        windowTitle: 'Quire — Textverarbeitung',
        alt: 'ATBOffice Quire Textverarbeitung beim Bearbeiten einer Besprechungsagenda',
      },
      ledger: {
        name: 'Ledger',
        role: 'Tabellenkalkulation',
        caption: 'Budgets verwalten und Zahlen berechnen – 520+ Formeln, Diagramme sowie .xlsx- / .xls-Unterstützung.',
        windowTitle: 'Ledger — Tabellenkalkulation',
        alt: 'ATBOffice Ledger Tabellenkalkulation mit einem Tilgungsplan und Formeln',
      },
      lectern: {
        name: 'Lectern',
        role: 'Präsentationen',
        caption: 'Klare Folien gestalten und im Vollbild präsentieren – natives .pptx und PDF-Export.',
        windowTitle: 'Lectern — Präsentationen',
        alt: 'ATBOffice Lectern Präsentationseditor mit Folien und Referentennotizen',
      },
    },
  },
  promiseBar: {
    ariaLabel: 'Kernversprechen von ATBOffice',
    items: [
      {
        id: 'noAds',
        title: 'Keine Werbung oder Popups',
        detail: 'Keine Banner, Upsells oder störenden Benachrichtigungen',
      },
      {
        id: 'noSub',
        title: 'Keine Abonnements',
        detail: 'Kostenlos für macOS, Linux und Windows',
      },
      {
        id: 'noLogin',
        title: 'Kein Anmeldezwang',
        detail: '100 % offline – Ihre Dateien bleiben auf Ihrem Computer',
      },
      {
        id: 'openSource',
        title: 'Open Source',
        detail: 'Transparenter Quellcode, jederzeit auf GitHub einsehbar',
      },
    ],
  },
  why: {
    title: 'Gemacht für Menschen, die einfach ihre Arbeit erledigen wollen',
    subtitle:
      'Schluss mit überladenen Installationsprogrammen, ständigen Cloud-Hinweisen und überraschenden Abo-Verlängerungen. ATBOffice bietet Ihnen vom ersten Tag an einen ruhigen, zuverlässigen Arbeitsbereich.',
    cards: [
      {
        icon: 'clean',
        title: 'Ruhig & ablenkungsfrei',
        description:
          'Keine Login-Schranken, kein Hintergrund-Tracking und keine „Upgrade auf Pro“-Banner, die beim Schreiben stören.',
      },
      {
        icon: 'cross',
        title: 'Eine Suite auf jedem Computer',
        description:
          'Nutzen Sie genau dieselben Apps, Tastenkürzel und Dateifunktionen – egal ob auf einem Mac, einem Windows-PC oder einem Linux-Laptop.',
      },
      {
        icon: 'compat',
        title: 'Kompatibel mit alltäglichen Office-Dateien',
        description:
          'Öffnet und speichert Word (.docx), Excel (.xlsx / .xls) und PowerPoint (.pptx) sauber, ohne unbearbeitete Bestandteile zu beschädigen.',
      },
      {
        icon: 'easy',
        title: 'Vertraut vom ersten Klick an',
        description:
          'Wählen Sie eine Vorlage, tippen Sie los oder drücken Sie Alt+Q, um jeden Befehl sofort zu finden – ganz ohne steile Lernkurve.',
      },
    ],
  },
  sections: {
    apps: {
      eyebrow: 'In Sekunden startklar',
      title: 'Vorlage öffnen, leeres Blatt überspringen',
      subtitle:
        'Das einheitliche Startcenter vereint Ihre zuletzt verwendeten Dateien und 22 sofort nutzbare Vorlagen – Lebensläufe, Briefe, Budgets, Rechnungen und Präsentationen sind nur einen Klick entfernt.',
      highlights: [
        '22 integrierte Vorlagen direkt einsatzbereit',
        'Zuletzt geöffnete Dateien übersichtlich beim Start',
        'PDF-Export per Klick für einfaches Teilen',
      ],
      tabs: {
        gallery: {
          label: '22 integrierte Vorlagen',
          alt: 'ATBOffice Startcenter Vorlagengalerie mit fertigen Dokumenten, Tabellen und Folien',
        },
        recent: {
          label: 'Zuletzt verwendete Dokumente',
          alt: 'ATBOffice Startcenter mit der Liste zuletzt verwendeter Dokumente zum schnellen Wiederöffnen',
        },
      },
    },
    themes: {
      eyebrow: 'Ihre Oberfläche, Ihre Regeln',
      title: 'Klare moderne Optik oder klassisches Office 2003 – live wechseln',
      subtitle:
        'Mögen Sie das klare Apple Modern Design, ein Ribbon mit Registerkarten oder die vertraute blaue Office 2003 Luna-Symbolleiste? Kombinieren Sie 6 Farbpaletten und 3 Layouts jederzeit ohne Neustart.',
      highlights: [
        '6 Farbpaletten inkl. Apple Modern, Warm Paper & Luna Classic',
        '3 Layouts: Modern Flat, Ribbon mit Registerkarten & Office 2003 Klassisch',
        'Änderungen wirken sofort in jedem geöffneten Fenster',
      ],
      tabs: {
        modern: {
          label: 'Apple Modern',
          alt: 'ATBOffice Quire in der aufgeräumten Standardoberfläche Apple Modern',
        },
        ribbon: {
          label: 'Warm Paper Ribbon',
          alt: 'ATBOffice Quire in der Farbpalette Warm Paper mit Registerkarten-Ribbon',
        },
        luna: {
          label: 'Klassisches Office 2003',
          alt: 'ATBOffice Quire im klassischen blauen Luna-2003-Layout',
        },
        chooser: {
          label: 'Design-Auswahl',
          alt: 'ATBOffice Dialog zur Design-Auswahl mit 6 Farbpaletten und 3 Oberflächen-Layouts',
        },
      },
    },
    features: {
      eyebrow: 'Durchdachte Details',
      title: 'Privat auf Ihrem Gerät, hilfreich wenn Sie es brauchen',
      subtitle:
        'Wechseln Sie im laufenden Betrieb zwischen 9 integrierten Oberflächensprachen, behalten Sie bis zu 24 kopierte Einträge in der Office-Zwischenablage und verlassen Sie sich bei Stromausfällen auf die automatische Wiederherstellung.',
      highlights: [
        '9 Live-Sprachen (English, 中文, 日本語, 한국어, FR, DE, ES, RU)',
        'Alt+Q Befehlssuche & integrierte F1-Offline-Hilfe',
        'AutoRecover-Sicherheitsnetz & Office-Zwischenablage mit 24 Einträgen',
        'Integrierter lokaler KI-Assistent (MCP) für Claude, Cursor & mehr',
      ],
      tabs: {
        languages: {
          label: '9 Live-Sprachen & Optionen',
          alt: 'ATBOffice Optionsdialog mit direkter Sprachumschaltung und Speichereinstellungen',
        },
        craft: {
          label: 'Direkter Vergleich',
          alt: 'Direkter Vergleich zwischen Apple Modern Ribbon und klassischem Luna-2003-Design',
        },
      },
    },
  },
  download: {
    eyebrow: 'Kostenlos auf allen drei Plattformen',
    title: 'ATBOffice mit einem Klick laden',
    subtitle:
      'Jede Version ist kostenlos, eigenständig und enthält Quire, Ledger und Lectern. Wählen Sie unten Ihr System und probieren Sie es in weniger als einer Minute aus.',
    mirrorLink: {
      label: 'Alternativer Download-Mirror (ohne GitHub)',
      tooltip:
        'Dies ist unser offizieller Download-Mirror. Wenn Sie keinen Zugriff auf GitHub haben, können Sie alle Installationspakete direkt hier herunterladen.',
    },
    detectedBadge: 'Ihr System',
    platforms: {
      macos: {
        name: 'macOS',
        requirement: 'Apple Silicon (M1 / M2 / M3 / M4) · macOS 12+',
        description:
          'Laden Sie das signierte und notarisierte eigenständige DMG mit In-App-Updates und integriertem lokalem KI-Assistenten (MCP) herunter.',
        primaryCta: '.dmg laden (Apple Silicon)',
        recommendedBadge: 'Empfohlen',
        secondaryCta: 'Mac App Store (Bald verfügbar — In Prüfung)',
        hint: 'Ziehen Sie ATBOffice.app in den Ordner „Programme“. Die Mac App Store-Version läuft in einer Sandbox und enthält kein MCP.',
      },
      windows: {
        name: 'Windows',
        requirement: 'Windows 10 / 11 (64-Bit)',
        description:
          'Wählen Sie das Ein-Klick-Installationsprogramm (.exe) oder das schlanke portable .zip-Paket – ohne Werbung, ohne Hintergrund-Ballast und mit lokalem KI-Assistenten (MCP).',
        primaryCta: 'Windows-Installer laden (.exe)',
        recommendedBadge: 'Empfohlen',
        secondaryCta: 'Portable .zip laden',
        secondaryGuideCta: 'Anleitung für Installer & Portable',
        hint: 'Führen Sie die .exe für eine geführte Installation aus oder entpacken Sie das portable Archiv und starten Sie atboffice.exe. Beide unterstützen In-App-Updates.',
      },
      linux: {
        name: 'Linux',
        requirement: 'x86_64 & ARM64 · APT / DNF / Zypper / AUR',
        description:
          'Installieren Sie aus offiziell signierten Paket-Repositories oder laden Sie portable .AppImage-, .tar.gz-, .deb- und .rpm-Pakete herunter.',
        primaryCta: 'Linux laden (.AppImage)',
        secondaryCta: 'APT / DNF / Zypper / AUR-Befehle ansehen',
        hint: 'Native Wayland- und X11-Unterstützung für Ubuntu, Debian, Fedora, openSUSE, Arch und weitere Distributionen.',
      },
    },
    openSourceBar: {
      badge: '100 % kostenlos & Open Source',
      text: 'Möchten Sie den Quellcode einsehen, der vollständigen Installationsanleitung folgen oder KI-Assistenten (MCP) verbinden?',
      githubLink: 'Auf GitHub ansehen',
      installGuideLink: 'Installationsanleitung',
      mcpGuideLink: 'KI & MCP-Anleitung',
      guideLink: '5-Minuten-Anleitung',
    },
  },
  conversion: {
    title: 'Bereit für eine ruhigere, aufgeräumtere Office-Suite?',
    subtitle:
      'Laden Sie ATBOffice kostenlos für macOS, Linux oder Windows herunter – ohne Registrierung, ohne Kreditkarte und ohne Verpflichtungen.',
    primaryCta: 'ATBOffice kostenlos laden',
    secondaryCta: '5-Minuten-Schnellstart lesen',
  },
  footer: {
    copyright: 'Copyright © 2026 AIToBox.com. Alle Rechte vorbehalten.',
    downloadGuide: 'Download & Installation',
    userGuide: 'Benutzerhandbuch',
    quickStart: '5-Minuten-Start',
    mcpGuide: 'KI & MCP',
    github: 'GitHub',
    communityForum: 'Community-Forum',
    contact: 'Kontakt',
    privacyPolicy: 'Datenschutzrichtlinie',
  },
  lightbox: {
    zoomHint: 'Screenshot zum Vergrößern anklicken',
    dialogAria: 'Vergrößerte Screenshot-Vorschau',
    closeAria: 'Screenshot-Vorschau schließen',
  },
};
