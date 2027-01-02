import type { LandingCopy } from './types';

export const es: LandingCopy = {
  meta: {
    title: 'ATBOffice — Suite ofimática limpia e independiente para macOS, Linux y Windows',
    description:
      'ATBOffice es una suite ofimática gratuita, de código abierto y diseñada para funcionar sin conexión en macOS, Linux y Windows. Redacta documentos, crea hojas de cálculo y presenta diapositivas sin anuncios, sin suscripciones y sin inicio de sesión obligatorio.',
  },
  header: {
    platformPill: 'macOS · Linux · Windows',
    nav: {
      apps: 'Tres apps',
      themes: 'Apariencia',
      features: 'Destacados',
      download: 'Descargar',
      guide: 'Guía del usuario',
    },
    downloadCta: 'Descarga gratuita',
    selectLanguageAria: 'Seleccionar idioma',
    themeToggleAria: 'Alternar tema claro y oscuro',
    switchToDarkLabel: 'Cambiar a modo oscuro',
    switchToLightLabel: 'Cambiar a modo claro',
    menuAria: 'Alternar menú de navegación',
  },
  hero: {
    badge: 'macOS · Linux · Windows  ·  Gratuita y de código abierto',
    headline: 'Una suite ofimática limpia e independiente que simplemente te deja trabajar.',
    subheadline:
      'Abre, edita y guarda archivos de Word, Excel y PowerPoint directamente en tu computadora: completamente sin conexión, sin anuncios, sin suscripciones y sin necesidad de crear una cuenta.',
    ctaLabels: {
      default: 'Descargar gratis para tu computadora',
      macos: 'Descargar gratis para macOS (.dmg)',
      windows: 'Descargar gratis para Windows (.exe)',
      linux: 'Descargar gratis para Linux (.AppImage)',
    },
    osSubtext: {
      default: 'Disponible gratis para macOS, Windows y Linux.',
      detectedPrefix: 'Detectado para tu computadora.',
      switchPlatformsLink: 'Ver todas las plataformas, DMG / EXE / ZIP y repositorios de Linux',
    },
    githubCta: 'Ver código en GitHub',
    guideCta: 'Inicio rápido en 5 minutos',
    appTabs: {
      quire: {
        name: 'Quire',
        role: 'Documentos',
        caption: 'Redacta cartas, currículums e informes — abre y guarda .docx, Markdown y PDF.',
        windowTitle: 'Quire — Procesador de texto',
        alt: 'Procesador de texto Quire de ATBOffice editando un documento de agenda de reunión',
      },
      ledger: {
        name: 'Ledger',
        role: 'Hojas de cálculo',
        caption: 'Controla presupuestos y analiza cifras — más de 520 fórmulas, gráficos y compatibilidad con .xlsx / .xls.',
        windowTitle: 'Ledger — Hoja de cálculo',
        alt: 'Hoja de cálculo Ledger de ATBOffice mostrando un calendario de amortización de préstamos con fórmulas',
      },
      lectern: {
        name: 'Lectern',
        role: 'Presentaciones',
        caption: 'Diseña diapositivas claras y preséntalas a pantalla completa — .pptx nativo y exportación a PDF.',
        windowTitle: 'Lectern — Presentaciones',
        alt: 'Editor de presentaciones Lectern de ATBOffice mostrando diapositivas y notas del presentador',
      },
    },
  },
  promiseBar: {
    ariaLabel: 'Compromisos principales de ATBOffice',
    items: [
      {
        id: 'noAds',
        title: 'Sin anuncios ni ventanas emergentes',
        detail: 'Cero banners, ofertas comerciales ni notificaciones molestas',
      },
      {
        id: 'noSub',
        title: 'Sin suscripciones',
        detail: 'Gratuita en macOS, Linux y Windows',
      },
      {
        id: 'noLogin',
        title: 'Sin inicio de sesión obligatorio',
        detail: '100% sin conexión — tus archivos se quedan en tu computadora',
      },
      {
        id: 'openSource',
        title: 'Código abierto',
        detail: 'Código transparente que puedes revisar cuando quieras en GitHub',
      },
    ],
  },
  why: {
    title: 'Hecha para quienes solo quieren avanzar con su trabajo',
    subtitle:
      'Olvídate de instaladores pesados, avisos constantes en la nube y cobros de renovación inesperados. ATBOffice te ofrece un espacio de trabajo tranquilo y confiable desde el primer día.',
    cards: [
      {
        icon: 'clean',
        title: 'Tranquila y sin distracciones',
        description:
          'Sin muros de inicio de sesión, sin rastreo en segundo plano y sin banners de "actualiza a Pro" interrumpiendo tu escritura.',
      },
      {
        icon: 'cross',
        title: 'Una suite para cada computadora',
        description:
          'Usa exactamente las mismas apps, atajos y experiencia con tus archivos ya sea en Mac, Windows o Linux.',
      },
      {
        icon: 'compat',
        title: 'Compatible con archivos de Office cotidianos',
        description:
          'Abre y guarda Word (.docx), Excel (.xlsx / .xls) y PowerPoint (.pptx) con limpieza, sin dañar las partes que no editaste.',
      },
      {
        icon: 'easy',
        title: 'Familiar desde el primer clic',
        description:
          'Elige una plantilla, escribe lo que necesites o pulsa Alt+Q para encontrar cualquier botón al instante, sin una curva de aprendizaje pronunciada.',
      },
    ],
  },
  sections: {
    apps: {
      eyebrow: 'Empieza en segundos',
      title: 'Abre una plantilla, salta la página en blanco',
      subtitle:
        'El Centro de inicio unificado reúne tus archivos recientes y 22 plantillas listas para usar: currículums, cartas, presupuestos, facturas y presentaciones a un solo clic.',
      highlights: [
        '22 plantillas integradas listas para usar',
        'Archivos recientes ordenados al abrir la suite',
        'Exportación a PDF con un clic para compartir',
      ],
      tabs: {
        gallery: {
          label: '22 plantillas integradas',
          alt: 'Galería de plantillas del Centro de inicio de ATBOffice con documentos, hojas de cálculo y presentaciones listas para usar',
        },
        recent: {
          label: 'Documentos recientes',
          alt: 'Centro de inicio de ATBOffice mostrando los Documentos recientes para reabrirlos rápidamente',
        },
      },
    },
    themes: {
      eyebrow: 'Tu interfaz, tus reglas',
      title: 'Estilo moderno limpio o Office 2003 clásico — cambia en vivo',
      subtitle:
        '¿Prefieres el aspecto nítido Apple Modern, una cinta Ribbon con pestañas o la clásica barra azul de Office 2003 Luna? Combina 6 paletas de colores y 3 diseños cuando quieras, sin reiniciar.',
      highlights: [
        '6 paletas de colores, incluidas Apple Modern, Warm Paper y Luna Classic',
        '3 diseños: moderno plano, Ribbon con pestañas y Office 2003 clásico',
        'Los cambios se aplican al instante en todas las ventanas abiertas',
      ],
      tabs: {
        modern: {
          label: 'Apple Modern',
          alt: 'Quire de ATBOffice con la interfaz limpia predeterminada Apple Modern',
        },
        ribbon: {
          label: 'Warm Paper con Ribbon',
          alt: 'Quire de ATBOffice usando la paleta Warm Paper con diseño Ribbon por pestañas',
        },
        luna: {
          label: 'Office 2003 clásico',
          alt: 'Quire de ATBOffice con el diseño clásico azul Luna 2003',
        },
        chooser: {
          label: 'Selector de temas',
          alt: 'Cuadro de diálogo Selector de temas de ATBOffice mostrando 6 paletas de colores y 3 diseños de interfaz',
        },
      },
    },
    features: {
      eyebrow: 'Detalles pensados para ti',
      title: 'Privada en tu dispositivo, útil cuando la necesitas',
      subtitle:
        'Cambia al vuelo entre 9 idiomas de interfaz integrados, conserva hasta 24 elementos copiados en el Portapapeles de Office y confía en la recuperación automática si se corta la energía.',
      highlights: [
        '9 idiomas en vivo (English, 中文, 日本語, 한국어, FR, DE, ES, RU)',
        'Búsqueda rápida de comandos Alt+Q y ayuda F1 sin conexión',
        'Recuperación automática (AutoRecover) y Portapapeles de 24 elementos',
        'Asistente de IA local (MCP) integrado para Claude, Cursor y más',
      ],
      tabs: {
        languages: {
          label: '9 idiomas en vivo y opciones',
          alt: 'Cuadro de diálogo Opciones de ATBOffice mostrando el cambio de idioma en vivo y las preferencias de guardado',
        },
        craft: {
          label: 'Comparativa lado a lado',
          alt: 'Comparativa lado a lado de los temas Apple Modern Ribbon y Luna Classic 2003',
        },
      },
    },
  },
  download: {
    eyebrow: 'Gratuita en las tres plataformas',
    title: 'Descarga ATBOffice con un clic',
    subtitle:
      'Cada versión es gratuita, independiente e incluye Quire, Ledger y Lectern. Elige tu sistema abajo y pruébala en menos de un minuto.',
    mirrorLink: {
      label: 'Servidor espejo de descarga (sin acceso a GitHub)',
      tooltip:
        'Este es nuestro servidor espejo oficial. Si no puede acceder a GitHub, puede descargar aquí todos los instaladores directamente.',
    },
    detectedBadge: 'Tu sistema',
    platforms: {
      macos: {
        name: 'macOS',
        requirement: 'Apple Silicon (M1 / M2 / M3 / M4) · macOS 12+',
        description:
          'Descarga el DMG independiente firmado y notarizado, con actualizaciones integradas y soporte local para el Asistente de IA (MCP).',
        primaryCta: 'Descargar .dmg (Apple Silicon)',
        recommendedBadge: 'Recomendado',
        secondaryCta: 'Mac App Store (Próximamente — en revisión)',
        hint: 'Arrastra ATBOffice.app a Aplicaciones. La edición de Mac App Store funciona en sandbox y no incluye MCP.',
      },
      windows: {
        name: 'Windows',
        requirement: 'Windows 10 / 11 (64 bits)',
        description:
          'Elige el instalador .exe de un clic o el paquete portátil .zip limpio: sin anuncios, sin procesos innecesarios y con Asistente de IA local (MCP) integrado.',
        primaryCta: 'Descargar instalador de Windows (.exe)',
        recommendedBadge: 'Recomendado',
        secondaryCta: 'Descargar .zip portátil',
        secondaryGuideCta: 'Guía del instalador y versión portátil',
        hint: 'Ejecuta el instalador .exe para una configuración guiada rápida, o descomprime el archivo portátil y abre atboffice.exe. Ambos admiten actualizaciones dentro de la app.',
      },
      linux: {
        name: 'Linux',
        requirement: 'x86_64 y ARM64 · APT / DNF / Zypper / AUR',
        description:
          'Instala desde repositorios oficiales firmados o descarga paquetes portátiles .AppImage, .tar.gz, .deb y .rpm.',
        primaryCta: 'Descargar Linux (.AppImage)',
        secondaryCta: 'Ver comandos APT / DNF / Zypper / AUR',
        hint: 'Compatibilidad nativa con Wayland y X11 en Ubuntu, Debian, Fedora, openSUSE, Arch y más.',
      },
    },
    openSourceBar: {
      badge: '100% gratuita y de código abierto',
      text: '¿Quieres revisar el código fuente, seguir la guía completa de instalación o conectar asistentes de IA (MCP)?',
      githubLink: 'Explorar en GitHub',
      installGuideLink: 'Guía completa de instalación',
      mcpGuideLink: 'Guía de IA y MCP',
      guideLink: 'Guía de 5 minutos',
    },
  },
  conversion: {
    title: '¿Listo para probar una suite ofimática más tranquila y limpia?',
    subtitle:
      'Descarga ATBOffice gratis en macOS, Linux o Windows — sin registro, sin tarjeta de crédito y sin compromisos.',
    primaryCta: 'Descargar ATBOffice gratis',
    secondaryCta: 'Leer inicio rápido en 5 minutos',
  },
  footer: {
    copyright: 'Copyright © 2026 AIToBox.com. Todos los derechos reservados.',
    downloadGuide: 'Descarga e instalación',
    userGuide: 'Guía del usuario',
    quickStart: 'Inicio en 5 minutos',
    mcpGuide: 'IA y MCP',
    github: 'GitHub',
    communityForum: 'Foro de la comunidad',
    contact: 'Contacto',
    privacyPolicy: 'Política de privacidad',
  },
  lightbox: {
    zoomHint: 'Haz clic en la captura para ampliar',
    dialogAria: 'Vista ampliada de la captura de pantalla',
    closeAria: 'Cerrar vista ampliada de la captura',
  },
};
