import type { LandingCopy } from './types';

export const it: LandingCopy = {
  meta: {
    title: 'ATBOffice — Suite d\'ufficio essenziale e autonoma per macOS, Linux e Windows',
    description:
      'ATBOffice è una suite d\'ufficio gratuita, open source e offline-first per macOS, Linux e Windows. Scrivi documenti, crea fogli di calcolo e presenta slide senza pubblicità, senza abbonamenti e senza accesso obbligatorio.',
  },
  header: {
    platformPill: 'macOS · Linux · Windows',
    nav: {
      apps: 'Le tre app',
      themes: 'Aspetto',
      features: 'Caratteristiche',
      download: 'Download',
      guide: 'Guida utente',
    },
    downloadCta: 'Scarica gratis',
    selectLanguageAria: 'Seleziona la lingua',
    themeToggleAria: 'Passa tra tema chiaro e scuro',
    switchToDarkLabel: 'Passa alla modalità scura',
    switchToLightLabel: 'Passa alla modalità chiara',
    menuAria: 'Apri o chiudi il menu di navigazione',
  },
  hero: {
    badge: 'macOS · Linux · Windows  ·  Gratuita e Open Source',
    headline: 'Una suite d\'ufficio pulita e autonoma che ti lascia lavorare in pace.',
    subheadline:
      'Apri, modifica e salva file Word, Excel e PowerPoint direttamente sul tuo computer — completamente offline, senza pubblicità, senza abbonamenti e senza account obbligatorio.',
    ctaLabels: {
      default: 'Scarica gratis per il tuo computer',
      macos: 'Scarica gratis per macOS (.dmg)',
      windows: 'Scarica gratis per Windows (.exe)',
      linux: 'Scarica gratis per Linux (.AppImage)',
    },
    osSubtext: {
      default: 'Disponibile gratuitamente per macOS, Windows e Linux.',
      detectedPrefix: 'Rilevato per il tuo computer.',
      switchPlatformsLink: 'Vedi tutte le piattaforme, DMG / EXE / ZIP e repository Linux',
    },
    githubCta: 'Vedi il codice su GitHub',
    guideCta: 'Guida rapida in 5 minuti',
    appTabs: {
      quire: {
        name: 'Quire',
        role: 'Documenti',
        caption: 'Scrivi lettere, curriculum e report — apre e salva .docx, Markdown e PDF.',
        windowTitle: 'Quire — Elaboratore di testi',
        alt: 'Elaboratore di testi ATBOffice Quire aperto su un ordine del giorno',
      },
      ledger: {
        name: 'Ledger',
        role: 'Fogli di calcolo',
        caption: 'Gestisci bilanci ed elabora dati — oltre 520 formule, grafici e supporto .xlsx / .xls.',
        windowTitle: 'Ledger — Foglio di calcolo',
        alt: 'Foglio di calcolo ATBOffice Ledger con un piano di ammortamento prestito e formule attive',
      },
      lectern: {
        name: 'Lectern',
        role: 'Presentazioni',
        caption: 'Crea slide curate e presenta a schermo intero — .pptx nativo ed esportazione PDF.',
        windowTitle: 'Lectern — Presentazioni',
        alt: 'Editor di presentazioni ATBOffice Lectern con diapositive e note del relatore',
      },
    },
  },
  promiseBar: {
    ariaLabel: 'Impegni fondamentali di ATBOffice',
    items: [
      {
        id: 'noAds',
        title: 'Zero pubblicità o popup',
        detail: 'Nessun banner, nessuna proposta commerciale o notifica invasiva',
      },
      {
        id: 'noSub',
        title: 'Nessun abbonamento',
        detail: 'Gratuita su macOS, Linux e Windows',
      },
      {
        id: 'noLogin',
        title: 'Nessun login obbligatorio',
        detail: '100% offline — i tuoi file restano sul tuo computer',
      },
      {
        id: 'openSource',
        title: 'Open Source',
        detail: 'Codice trasparente consultabile in qualsiasi momento su GitHub',
      },
    ],
  },
  why: {
    title: 'Pensata per chi vuole semplicemente portare a termine il lavoro',
    subtitle:
      'Basta con programmi di installazione pesanti, continui inviti al cloud e rinnovi a sorpresa. ATBOffice ti offre uno spazio di lavoro sereno e affidabile fin dal primo giorno.',
    cards: [
      {
        icon: 'clean',
        title: 'Essenziale e senza distrazioni',
        description:
          'Nessuna schermata di accesso, nessun tracciamento in background e nessun banner che ti invita a passare alla versione pro mentre scrivi.',
      },
      {
        icon: 'cross',
        title: 'Un\'unica suite su ogni computer',
        description:
          'Usa le stesse identiche app, scorciatoie e file che tu sia su Mac, su PC Windows o su un portatile Linux.',
      },
      {
        icon: 'compat',
        title: 'Compatibile con i file di ogni giorno',
        description:
          'Apre e salva Word (.docx), Excel (.xlsx / .xls) e PowerPoint (.pptx) in modo pulito, senza alterare le parti non modificate.',
      },
      {
        icon: 'easy',
        title: 'Familiare fin dal primo clic',
        description:
          'Scegli un modello, inizia a scrivere oppure premi Alt+Q per trovare subito qualsiasi comando — nessuna curva di apprendimento ripida.',
      },
    ],
  },
  sections: {
    apps: {
      eyebrow: 'Inizia in pochi secondi',
      title: 'Apri un modello, salta la pagina bianca',
      subtitle:
        'Il Centro di avvio unificato riunisce i tuoi file recenti e 22 modelli pronti all\'uso: curriculum, lettere, budget, fatture e presentazioni sono tutti a un clic di distanza.',
      highlights: [
        '22 modelli integrati pronti fin da subito',
        'File recenti organizzati con ordine all\'avvio',
        'Esportazione in PDF con un clic per condividere',
      ],
      tabs: {
        gallery: {
          label: '22 modelli integrati',
          alt: 'Galleria modelli del Centro di avvio di ATBOffice con documenti, fogli di calcolo e presentazioni pronti all\'uso',
        },
        recent: {
          label: 'Documenti recenti',
          alt: 'Centro di avvio di ATBOffice con l\'elenco dei documenti recenti per riaprirli rapidamente',
        },
      },
    },
    themes: {
      eyebrow: 'La tua interfaccia, le tue regole',
      title: 'Aspetto moderno essenziale o classico Office 2003 — cambia dal vivo',
      subtitle:
        'Preferisci lo stile limpido Apple Modern, una barra Ribbon a schede o la familiare barra blu di Office 2003? Combina liberamente 6 palette di colori e 3 layout in qualsiasi momento senza riavviare.',
      highlights: [
        '6 palette di colori tra cui Apple Modern, Warm Paper e Luna Classic',
        '3 layout: Modern Flat, Ribbon a schede e Office 2003 classico',
        'Le modifiche si applicano all\'istante a ogni finestra aperta',
      ],
      tabs: {
        modern: {
          label: 'Apple Modern',
          alt: 'ATBOffice Quire nell\'interfaccia predefinita pulita Apple Modern',
        },
        ribbon: {
          label: 'Warm Paper Ribbon',
          alt: 'ATBOffice Quire con la palette Warm Paper e il layout Ribbon a schede',
        },
        luna: {
          label: 'Office 2003 classico',
          alt: 'ATBOffice Quire con il classico stile blu Luna 2003',
        },
        chooser: {
          label: 'Selettore temi',
          alt: 'Finestra di scelta temi di ATBOffice con 6 palette di colori e 3 layout interfaccia',
        },
      },
    },
    features: {
      eyebrow: 'Dettagli pensati con cura',
      title: 'Privata sul tuo dispositivo, pronta quando ti serve',
      subtitle:
        'Passa al volo tra 9 lingue integrate per l\'interfaccia, conserva fino a 24 elementi copiati negli Appunti di Office e conta sul recupero automatico delle bozze in caso di blackout.',
      highlights: [
        '9 lingue istantanee (English, 中文, 日本語, 한국어, FR, DE, ES, RU)',
        'Ricerca rapida dei comandi con Alt+Q e guida offline con F1',
        'Salvataggio automatico AutoRecover e Appunti di Office da 24 elementi',
        'Assistente IA locale integrato (MCP) per Claude, Cursor e altri',
      ],
      tabs: {
        languages: {
          label: '9 lingue dal vivo e opzioni',
          alt: 'Finestra Opzioni di ATBOffice con cambio istantaneo della lingua dell\'interfaccia e preferenze di salvataggio',
        },
        craft: {
          label: 'Confronto affiancato',
          alt: 'Confronto affiancato tra i temi Apple Modern Ribbon e Luna 2003 classico',
        },
      },
    },
  },
  download: {
    eyebrow: 'Gratuita su tutte e tre le piattaforme',
    title: 'Scarica ATBOffice con un clic',
    subtitle:
      'Ogni versione è gratuita, autonoma e include Quire, Ledger e Lectern. Scegli il tuo sistema qui sotto e provala in meno di un minuto.',
    mirrorLink: {
      label: 'Mirror di download alternativo (senza GitHub)',
      tooltip:
        'Questo è il nostro mirror di download ufficiale. Se non riesci ad accedere a GitHub, puoi scaricare tutti i pacchetti direttamente da qui.',
    },
    detectedBadge: 'Il tuo sistema',
    platforms: {
      macos: {
        name: 'macOS',
        requirement: 'Apple Silicon (M1 / M2 / M3 / M4) · macOS 12+',
        description:
          'Scarica il DMG autonomo firmato e notarizzato con aggiornamenti integrati e supporto all\'assistente IA locale (MCP).',
        primaryCta: 'Scarica .dmg (Apple Silicon)',
        recommendedBadge: 'Consigliato',
        secondaryCta: 'Mac App Store (in arrivo — in revisione)',
        hint: 'Trascina ATBOffice.app in Applicazioni. L\'edizione Mac App Store è in sandbox e non include MCP.',
      },
      windows: {
        name: 'Windows',
        requirement: 'Windows 10 / 11 (64 bit)',
        description:
          'Scegli il programma di installazione .exe con un clic o il pacchetto portatile .zip — niente pubblicità, niente processi superflui e assistente IA locale (MCP) integrato.',
        primaryCta: 'Scarica installer Windows (.exe)',
        recommendedBadge: 'Consigliato',
        secondaryCta: 'Scarica .zip portatile',
        secondaryGuideCta: 'Guida installer e portatile',
        hint: 'Esegui l\'installer .exe per una configurazione guidata rapida oppure estrai l\'archivio portatile e avvia atboffice.exe. Entrambi supportano gli aggiornamenti in-app.',
      },
      linux: {
        name: 'Linux',
        requirement: 'x86_64 e ARM64 · APT / DNF / Zypper / AUR',
        description:
          'Installa dai repository di pacchetti ufficiali firmati oppure scarica i pacchetti portatili .AppImage, .tar.gz, .deb e .rpm.',
        primaryCta: 'Scarica Linux (.AppImage)',
        secondaryCta: 'Vedi comandi APT / DNF / Zypper / AUR',
        hint: 'Supporto nativo Wayland e X11 su Ubuntu, Debian, Fedora, openSUSE, Arch e altre distribuzioni.',
      },
    },
    openSourceBar: {
      badge: '100% gratuita e Open Source',
      text: 'Vuoi esaminare il codice sorgente, seguire la guida completa di installazione o collegare assistenti IA (MCP)?',
      githubLink: 'Esplora su GitHub',
      installGuideLink: 'Guida completa',
      mcpGuideLink: 'Guida IA e MCP',
      guideLink: 'Guida in 5 minuti',
    },
  },
  conversion: {
    title: 'Pronto a provare una suite d\'ufficio più serena e pulita?',
    subtitle:
      'Scarica ATBOffice gratuitamente su macOS, Linux o Windows — nessuna registrazione, nessuna carta di credito e nessun vincolo.',
    primaryCta: 'Scarica ATBOffice gratis',
    secondaryCta: 'Leggi la guida rapida in 5 minuti',
  },
  footer: {
    copyright: 'Copyright © 2026 AIToBox.com. Tutti i diritti riservati.',
    downloadGuide: 'Download e installazione',
    userGuide: 'Guida utente',
    quickStart: 'Avvio in 5 minuti',
    mcpGuide: 'IA e MCP',
    github: 'GitHub',
    communityForum: 'Forum della community',
    contact: 'Contatti',
    privacyPolicy: 'Informativa sulla privacy',
  },
  lightbox: {
    zoomHint: 'Fai clic sullo screenshot per ingrandire',
    dialogAria: 'Anteprima ingrandita dello screenshot',
    closeAria: 'Chiudi anteprima screenshot',
  },
};
