import type { LandingCopy } from './types';

export const fr: LandingCopy = {
  meta: {
    title: 'ATBOffice — Suite bureautique épurée et autonome pour macOS, Linux et Windows',
    description:
      "ATBOffice est une suite bureautique gratuite, open source et conçue pour fonctionner hors ligne sur macOS, Linux et Windows. Rédigez des documents, créez des feuilles de calcul et présentez vos diapositives sans publicité, sans abonnement et sans connexion obligatoire.",
  },
  header: {
    platformPill: 'macOS · Linux · Windows',
    nav: {
      apps: 'Trois applications',
      themes: 'Apparence',
      features: 'Points forts',
      download: 'Télécharger',
      guide: "Guide d'utilisation",
    },
    downloadCta: 'Téléchargement gratuit',
    selectLanguageAria: 'Choisir la langue',
    themeToggleAria: 'Basculer entre le thème clair et sombre',
    switchToDarkLabel: 'Passer en mode sombre',
    switchToLightLabel: 'Passer en mode clair',
    menuAria: 'Afficher ou masquer le menu de navigation',
  },
  hero: {
    badge: 'macOS · Linux · Windows  ·  Gratuit & Open Source',
    headline: 'Une suite bureautique épurée et autonome qui vous laisse simplement travailler.',
    subheadline:
      'Ouvrez, modifiez et enregistrez vos fichiers Word, Excel et PowerPoint directement sur votre ordinateur — 100 % hors ligne, sans publicité, sans abonnement et sans compte requis.',
    ctaLabels: {
      default: 'Télécharger gratuitement pour votre ordinateur',
      macos: 'Télécharger gratuitement pour macOS (.dmg)',
      windows: 'Télécharger gratuitement pour Windows (.exe)',
      linux: 'Télécharger gratuitement pour Linux (.AppImage)',
    },
    osSubtext: {
      default: 'Disponible gratuitement pour macOS, Windows et Linux.',
      detectedPrefix: 'Détecté pour votre ordinateur.',
      switchPlatformsLink: 'Voir toutes les plateformes, DMG / EXE / ZIP et dépôts Linux',
    },
    githubCta: 'Voir le code source sur GitHub',
    guideCta: 'Démarrage rapide en 5 minutes',
    appTabs: {
      quire: {
        name: 'Quire',
        role: 'Documents',
        caption: 'Rédigez lettres, CV et rapports — ouvre et enregistre les formats .docx, Markdown et PDF.',
        windowTitle: 'Quire — Traitement de texte',
        alt: "Traitement de texte ATBOffice Quire affichant l'édition d'un ordre du jour de réunion",
      },
      ledger: {
        name: 'Ledger',
        role: 'Feuilles de calcul',
        caption: 'Suivez vos budgets et analysez vos chiffres — plus de 520 formules, graphiques et prise en charge .xlsx / .xls.',
        windowTitle: 'Ledger — Tableur',
        alt: "Tableur ATBOffice Ledger affichant un tableau d'amortissement de prêt avec formules",
      },
      lectern: {
        name: 'Lectern',
        role: 'Présentations',
        caption: 'Créez des diapositives soignées et présentez en plein écran — format .pptx natif et export PDF.',
        windowTitle: 'Lectern — Présentations',
        alt: "Éditeur de présentations ATBOffice Lectern affichant les diapositives et les notes du présentateur",
      },
    },
  },
  promiseBar: {
    ariaLabel: "Engagements essentiels d'ATBOffice",
    items: [
      {
        id: 'noAds',
        title: 'Sans publicité ni fenêtre intrusive',
        detail: 'Aucune bannière, offre commerciale ou notification gênante',
      },
      {
        id: 'noSub',
        title: 'Sans abonnement',
        detail: 'Gratuit sur macOS, Linux et Windows',
      },
      {
        id: 'noLogin',
        title: 'Sans connexion obligatoire',
        detail: '100 % hors ligne — vos fichiers restent sur votre ordinateur',
      },
      {
        id: 'openSource',
        title: 'Open source',
        detail: 'Code transparent consultable à tout moment sur GitHub',
      },
    ],
  },
  why: {
    title: 'Conçue pour aller droit au but',
    subtitle:
      "Oubliez les installateurs lourds, les rappels cloud incessants et les renouvellements imprévus. ATBOffice vous offre un espace de travail serein et fiable dès le premier jour.",
    cards: [
      {
        icon: 'clean',
        title: 'Sereine et sans distraction',
        description:
          'Aucun écran de connexion, aucun suivi en arrière-plan et aucune bannière « Passer à la version Pro » pour interrompre votre travail.',
      },
      {
        icon: 'cross',
        title: 'Une même suite sur chaque ordinateur',
        description:
          'Retrouvez exactement les mêmes applications, raccourcis et repères de fichiers sur Mac, PC Windows ou ordinateur Linux.',
      },
      {
        icon: 'compat',
        title: 'Compatible avec vos fichiers Office du quotidien',
        description:
          "Ouvre et enregistre proprement les fichiers Word (.docx), Excel (.xlsx / .xls) et PowerPoint (.pptx) sans altérer les éléments non modifiés.",
      },
      {
        icon: 'easy',
        title: 'Familière dès le premier clic',
        description:
          "Choisissez un modèle, commencez à écrire ou appuyez sur Alt+Q pour trouver n'importe quel bouton instantanément — sans courbe d'apprentissage.",
      },
    ],
  },
  sections: {
    apps: {
      eyebrow: 'Démarrez en quelques secondes',
      title: 'Ouvrez un modèle, oubliez la page blanche',
      subtitle:
        "Le Centre de démarrage unifié regroupe vos fichiers récents et 22 modèles prêts à l'emploi — CV, lettres, budgets, factures et diaporamas sont accessibles en un clic.",
      highlights: [
        "22 modèles intégrés prêts à l'emploi",
        'Fichiers récents organisés proprement dès le lancement',
        'Exportation PDF en un clic pour le partage',
      ],
      tabs: {
        gallery: {
          label: '22 modèles intégrés',
          alt: "Galerie de modèles du Centre de démarrage ATBOffice présentant des documents, tableurs et diaporamas prêts à l'emploi",
        },
        recent: {
          label: 'Documents récents',
          alt: 'Centre de démarrage ATBOffice affichant les documents récents pour une réouverture rapide',
        },
      },
    },
    themes: {
      eyebrow: 'Votre interface, vos règles',
      title: 'Look moderne épuré ou Office 2003 classique — changez à la volée',
      subtitle:
        "Vous aimez le style épuré Apple Modern, le Ribbon à onglets ou la barre d'outils bleue familière d'Office 2003 ? Combinez librement 6 palettes de couleurs et 3 dispositions à tout moment, sans redémarrage.",
      highlights: [
        '6 palettes de couleurs incluant Apple Modern, Warm Paper et Luna Classic',
        '3 dispositions : Moderne plat, Ribbon à onglets et Office 2003 classique',
        "Les changements s'appliquent instantanément à toutes les fenêtres ouvertes",
      ],
      tabs: {
        modern: {
          label: 'Apple Modern',
          alt: "ATBOffice Quire avec l'interface Apple Modern épurée par défaut",
        },
        ribbon: {
          label: 'Warm Paper Ribbon',
          alt: 'ATBOffice Quire utilisant la palette Warm Paper avec une disposition Ribbon à onglets',
        },
        luna: {
          label: 'Office 2003 classique',
          alt: 'ATBOffice Quire affiché dans le thème classique Luna 2003 Blue',
        },
        chooser: {
          label: 'Sélecteur de thème',
          alt: "Boîte de dialogue Sélecteur de thème d'ATBOffice affichant 6 palettes de couleurs et 3 dispositions d'interface",
        },
      },
    },
    features: {
      eyebrow: 'Des détails bien pensés',
      title: 'Respectueux de votre vie privée, utile quand vous en avez besoin',
      subtitle:
        "Basculez entre 9 langues d'interface à la volée, conservez jusqu'à 24 éléments copiés dans le Presse-papiers Office et comptez sur la récupération automatique des brouillons en cas de coupure.",
      highlights: [
        '9 langues en direct (English, 中文, 日本語, 한국어, FR, DE, ES, RU)',
        "Recherche rapide de commandes Alt+Q et aide hors ligne F1 intégrée",
        'Filet de sécurité Récupération automatique et Presse-papiers Office de 24 éléments',
        'Assistant IA local intégré (MCP) pour Claude, Cursor et plus encore',
      ],
      tabs: {
        languages: {
          label: '9 langues en direct et options',
          alt: "Boîte de dialogue Options d'ATBOffice affichant le changement de langue en direct et les préférences d'enregistrement",
        },
        craft: {
          label: 'Comparaison côte à côte',
          alt: 'Comparaison côte à côte des thèmes Apple Modern Ribbon et Classic Luna 2003',
        },
      },
    },
  },
  download: {
    eyebrow: 'Gratuit sur les trois plateformes',
    title: 'Téléchargez ATBOffice en un clic',
    subtitle:
      'Chaque version est gratuite, autonome et inclut Quire, Ledger et Lectern. Choisissez votre système ci-dessous et essayez-la en moins d’une minute.',
    mirrorLink: {
      label: 'Miroir de téléchargement alternatif (sans GitHub)',
      tooltip:
        'Ceci est notre miroir de téléchargement officiel. Si vous ne pouvez pas accéder à GitHub, vous pouvez télécharger tous les installeurs directement ici.',
    },
    detectedBadge: 'Votre système',
    platforms: {
      macos: {
        name: 'macOS',
        requirement: 'Apple Silicon (M1 / M2 / M3 / M4) · macOS 12+',
        description:
          "Téléchargez l'image DMG autonome signée et notariée, avec mises à jour intégrées et prise en charge locale de l'assistant IA (MCP).",
        primaryCta: 'Télécharger .dmg (Apple Silicon)',
        recommendedBadge: 'Recommandé',
        secondaryCta: 'Mac App Store (Bientôt disponible — en cours de révision)',
        hint: "Glissez ATBOffice.app dans Applications. L'édition Mac App Store est isolée en bac à sable et n'inclut pas MCP.",
      },
      windows: {
        name: 'Windows',
        requirement: 'Windows 10 / 11 (64 bits)',
        description:
          "Choisissez l'installateur .exe en un clic ou l'archive portable .zip épurée — sans publicité, sans processus superflus en arrière-plan, avec assistant IA local (MCP) intégré.",
        primaryCta: "Télécharger l'installateur Windows (.exe)",
        recommendedBadge: 'Recommandé',
        secondaryCta: 'Télécharger .zip portable',
        secondaryGuideCta: 'Guide installateur et portable',
        hint: "Lancez l'installateur .exe pour une configuration guidée rapide, ou extrayez l'archive portable et ouvrez atboffice.exe. Les deux prennent en charge les mises à jour intégrées.",
      },
      linux: {
        name: 'Linux',
        requirement: 'x86_64 & ARM64 · APT / DNF / Zypper / AUR',
        description:
          'Installez depuis les dépôts officiels signés ou téléchargez les paquets portables .AppImage, .tar.gz, .deb et .rpm.',
        primaryCta: 'Télécharger Linux (.AppImage)',
        secondaryCta: 'Voir les commandes APT / DNF / Zypper / AUR',
        hint: 'Prise en charge native Wayland et X11 sur Ubuntu, Debian, Fedora, openSUSE, Arch et bien plus.',
      },
    },
    openSourceBar: {
      badge: '100 % gratuit et open source',
      text: "Envie d'inspecter le code source, de suivre le guide d'installation complet ou de connecter des assistants IA (MCP) ?",
      githubLink: 'Explorer sur GitHub',
      installGuideLink: "Guide d'installation complet",
      mcpGuideLink: 'Guide IA & MCP',
      guideLink: 'Guide en 5 minutes',
    },
  },
  conversion: {
    title: 'Prêt à essayer une suite bureautique plus calme et plus épurée ?',
    subtitle:
      'Téléchargez ATBOffice gratuitement sur macOS, Linux ou Windows — sans inscription, sans carte bancaire et sans engagement.',
    primaryCta: 'Télécharger ATBOffice gratuitement',
    secondaryCta: 'Lire le démarrage rapide en 5 minutes',
  },
  footer: {
    copyright: 'Copyright © 2026 AIToBox.com. Tous droits réservés.',
    downloadGuide: 'Téléchargement et installation',
    userGuide: "Guide d'utilisation",
    quickStart: 'Démarrage en 5 min',
    mcpGuide: 'IA & MCP',
    github: 'GitHub',
    communityForum: 'Forum communautaire',
    contact: 'Contact',
    privacyPolicy: 'Politique de confidentialité',
  },
  lightbox: {
    zoomHint: "Cliquez sur la capture d'écran pour agrandir",
    dialogAria: "Aperçu agrandi de la capture d'écran",
    closeAria: "Fermer l'aperçu de la capture d'écran",
  },
};
