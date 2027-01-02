import type { LandingCopy } from './types';

export const pt: LandingCopy = {
  meta: {
    title: 'ATBOffice — Suíte de Escritório Limpa e Independente para macOS, Linux e Windows',
    description:
      'ATBOffice é uma suíte de escritório gratuita, de código aberto e offline para macOS, Linux e Windows. Escreva documentos, crie planilhas e apresente slides sem anúncios, sem assinaturas e sem login obrigatório.',
  },
  header: {
    platformPill: 'macOS · Linux · Windows',
    nav: {
      apps: 'Três Aplicativos',
      themes: 'Visual e Estilo',
      features: 'Destaques',
      download: 'Download',
      guide: 'Guia do Usuário',
    },
    downloadCta: 'Baixar Grátis',
    selectLanguageAria: 'Selecionar idioma',
    themeToggleAria: 'Alternar entre tema claro e escuro',
    switchToDarkLabel: 'Mudar para o modo escuro',
    switchToLightLabel: 'Mudar para o modo claro',
    menuAria: 'Alternar menu de navegação',
  },
  hero: {
    badge: 'macOS · Linux · Windows  ·  Gratuito e de Código Aberto',
    headline: 'Uma suíte de escritório limpa e independente para você apenas trabalhar.',
    subheadline:
      'Abra, edite e salve arquivos do Word, Excel e PowerPoint diretamente no seu computador — totalmente offline, sem anúncios, sem assinaturas e sem precisar de conta.',
    ctaLabels: {
      default: 'Baixar Grátis para Seu Computador',
      macos: 'Baixar Grátis para macOS (.dmg)',
      windows: 'Baixar Grátis para Windows (.exe)',
      linux: 'Baixar Grátis para Linux (.AppImage)',
    },
    osSubtext: {
      default: 'Disponível gratuitamente para macOS, Windows e Linux.',
      detectedPrefix: 'Detectado para o seu computador.',
      switchPlatformsLink: 'Ver todas as plataformas, DMG / EXE / ZIP e repositórios Linux',
    },
    githubCta: 'Ver Código no GitHub',
    guideCta: 'Guia Rápido de 5 Minutos',
    appTabs: {
      quire: {
        name: 'Quire',
        role: 'Documentos',
        caption: 'Escreva cartas, currículos e relatórios — abre e salva .docx, Markdown e PDF.',
        windowTitle: 'Quire — Processador de Texto',
        alt: 'Processador de texto ATBOffice Quire editando um documento de pauta de reunião',
      },
      ledger: {
        name: 'Ledger',
        role: 'Planilhas',
        caption: 'Controle orçamentos e analise números — mais de 520 fórmulas, gráficos e suporte a .xlsx / .xls.',
        windowTitle: 'Ledger — Planilhas',
        alt: 'Planilha ATBOffice Ledger exibindo uma tabela de amortização de empréstimo com fórmulas',
      },
      lectern: {
        name: 'Lectern',
        role: 'Apresentações',
        caption: 'Crie slides limpos e apresente em tela cheia — .pptx nativo e exportação para PDF.',
        windowTitle: 'Lectern — Apresentações',
        alt: 'Editor de apresentações ATBOffice Lectern exibindo slides e anotações do apresentador',
      },
    },
  },
  promiseBar: {
    ariaLabel: 'Compromissos centrais do ATBOffice',
    items: [
      {
        id: 'noAds',
        title: 'Sem Anúncios nem Pop-ups',
        detail: 'Zero banners, ofertas invasivas ou notificações que distraem',
      },
      {
        id: 'noSub',
        title: 'Sem Assinaturas',
        detail: 'Gratuito no macOS, Linux e Windows',
      },
      {
        id: 'noLogin',
        title: 'Sem Login Obrigatório',
        detail: '100% offline — seus arquivos ficam no seu computador',
      },
      {
        id: 'openSource',
        title: 'Código Aberto',
        detail: 'Código transparente que você pode inspecionar quando quiser no GitHub',
      },
    ],
  },
  why: {
    title: 'Feito para quem só quer concluir seu trabalho',
    subtitle:
      'Esqueça instaladores pesados, avisos constantes de nuvem e renovações surpresa. O ATBOffice oferece um ambiente calmo e confiável desde o primeiro dia.',
    cards: [
      {
        icon: 'clean',
        title: 'Calmo e Sem Distrações',
        description:
          'Sem telas de login, sem rastreamento em segundo plano e sem banners de "faça upgrade para o Pro" atrapalhando sua escrita.',
      },
      {
        icon: 'cross',
        title: 'Uma Suíte em Todo Computador',
        description:
          'Use exatamente os mesmos aplicativos, atalhos e experiência com arquivos no Mac, no PC com Windows ou no notebook com Linux.',
      },
      {
        icon: 'compat',
        title: 'Compatível com Arquivos do Dia a Dia',
        description:
          'Abre e salva arquivos do Word (.docx), Excel (.xlsx / .xls) e PowerPoint (.pptx) de forma limpa, sem quebrar as partes que você não editou.',
      },
      {
        icon: 'easy',
        title: 'Familiar Desde o Primeiro Clique',
        description:
          'Escolha um modelo, comece a digitar ou pressione Alt+Q para encontrar qualquer botão na hora — sem curva de aprendizado difícil.',
      },
    ],
  },
  sections: {
    apps: {
      eyebrow: 'Comece em Segundos',
      title: 'Abra um modelo e pule a página em branco',
      subtitle:
        'A Central de Início unificada reúne seus arquivos recentes e 22 modelos prontos para uso — currículos, cartas, orçamentos, faturas e apresentações ficam a um clique de distância.',
      highlights: [
        '22 modelos integrados prontos para uso imediato',
        'Arquivos recentes organizados com clareza ao abrir o aplicativo',
        'Exportação para PDF em um clique na hora de compartilhar',
      ],
      tabs: {
        gallery: {
          label: '22 Modelos Integrados',
          alt: 'Galeria de Modelos da Central de Início do ATBOffice exibindo documentos, planilhas e slides prontos',
        },
        recent: {
          label: 'Documentos Recentes',
          alt: 'Central de Início do ATBOffice exibindo Documentos Recentes para reabertura rápida',
        },
      },
    },
    themes: {
      eyebrow: 'Sua Interface, Suas Regras',
      title: 'Visual moderno e limpo, ou Office 2003 clássico — troque ao vivo',
      subtitle:
        'Prefere o visual nítido do Apple Modern, uma barra Ribbon com abas ou a clássica barra azul Luna do Office 2003? Combine 6 paletas de cores e 3 layouts quando quiser, sem reiniciar.',
      highlights: [
        '6 paletas de cores incluindo Apple Modern, Warm Paper e Luna Classic',
        '3 layouts: Modern Flat, Ribbon com abas e Office 2003 clássico',
        'As mudanças são aplicadas instantaneamente em todas as janelas abertas',
      ],
      tabs: {
        modern: {
          label: 'Apple Modern',
          alt: 'ATBOffice Quire na interface padrão limpa Apple Modern',
        },
        ribbon: {
          label: 'Warm Paper Ribbon',
          alt: 'ATBOffice Quire usando a paleta Warm Paper com layout Ribbon em abas',
        },
        luna: {
          label: 'Office 2003 Clássico',
          alt: 'ATBOffice Quire no visual clássico azul Luna 2003',
        },
        chooser: {
          label: 'Seletor de Temas',
          alt: 'Janela do Seletor de Temas do ATBOffice exibindo 6 paletas de cores e 3 layouts de interface',
        },
      },
    },
    features: {
      eyebrow: 'Detalhes Pensados para Você',
      title: 'Privado no seu dispositivo e útil quando você precisa',
      subtitle:
        'Alterne entre 9 idiomas de interface em tempo real, mantenha até 24 itens copiados na Área de Transferência do Office e conte com a recuperação automática de rascunhos se acabar a energia.',
      highlights: [
        '9 idiomas ao vivo (English, 中文, 日本語, 한국어, FR, DE, ES, RU)',
        'Busca rápida de comandos com Alt+Q e ajuda offline integrada com F1',
        'Recuperação automática (AutoRecover) e Área de Transferência de 24 itens',
        'Assistente de IA local integrado (MCP) para Claude, Cursor e outros',
      ],
      tabs: {
        languages: {
          label: '9 Idiomas ao Vivo e Opções',
          alt: 'Caixa de diálogo Opções do ATBOffice exibindo troca de idioma da interface ao vivo e preferências de salvamento',
        },
        craft: {
          label: 'Comparação Lado a Lado',
          alt: 'Comparação lado a lado dos temas Apple Modern Ribbon e Luna 2003 clássico',
        },
      },
    },
  },
  download: {
    eyebrow: 'Gratuito nas Três Plataformas',
    title: 'Baixe o ATBOffice em um clique',
    subtitle:
      'Todas as versões são gratuitas, independentes e já vêm com Quire, Ledger e Lectern. Escolha seu sistema abaixo e comece a usar em menos de um minuto.',
    mirrorLink: {
      label: 'Espelho de download alternativo (sem GitHub)',
      tooltip:
        'Este é o nosso espelho oficial de download. Se não conseguir acessar o GitHub, baixe todos os instaladores diretamente por aqui.',
    },
    detectedBadge: 'Seu Sistema',
    platforms: {
      macos: {
        name: 'macOS',
        requirement: 'Apple Silicon (M1 / M2 / M3 / M4) · macOS 12+',
        description:
          'Baixe o DMG independente, assinado e notarizado, com atualizações integradas e suporte ao Assistente de IA local (MCP).',
        primaryCta: 'Baixar .dmg (Apple Silicon)',
        recommendedBadge: 'Recomendado',
        secondaryCta: 'Mac App Store (Em breve — Em análise)',
        hint: 'Arraste ATBOffice.app para Aplicativos. A edição da Mac App Store roda em sandbox e não inclui MCP.',
      },
      windows: {
        name: 'Windows',
        requirement: 'Windows 10 / 11 (64 bits)',
        description:
          'Escolha o instalador .exe em um clique ou o pacote portátil .zip — sem anúncios, sem processos desnecessários e com Assistente de IA local (MCP) integrado.',
        primaryCta: 'Baixar Instalador do Windows (.exe)',
        recommendedBadge: 'Recomendado',
        secondaryCta: 'Baixar .zip Portátil',
        secondaryGuideCta: 'Guia de Instalador e Portátil',
        hint: 'Execute o instalador .exe para uma configuração guiada rápida, ou extraia o arquivo portátil e abra atboffice.exe. Ambos aceitam atualizações integradas.',
      },
      linux: {
        name: 'Linux',
        requirement: 'x86_64 e ARM64 · APT / DNF / Zypper / AUR',
        description:
          'Instale pelos repositórios oficiais assinados ou baixe os pacotes portáteis .AppImage, .tar.gz, .deb e .rpm.',
        primaryCta: 'Baixar Linux (.AppImage)',
        secondaryCta: 'Ver comandos APT / DNF / Zypper / AUR',
        hint: 'Suporte nativo a Wayland e X11 no Ubuntu, Debian, Fedora, openSUSE, Arch e outras distribuições.',
      },
    },
    openSourceBar: {
      badge: '100% Gratuito e de Código Aberto',
      text: 'Quer inspecionar o código-fonte, seguir o guia completo de instalação ou conectar assistentes de IA (MCP)?',
      githubLink: 'Explorar no GitHub',
      installGuideLink: 'Guia Completo de Instalação',
      mcpGuideLink: 'Guia de IA e MCP',
      guideLink: 'Guia de 5 Minutos',
    },
  },
  conversion: {
    title: 'Pronto para experimentar uma suíte de escritório mais calma e limpa?',
    subtitle:
      'Baixe o ATBOffice gratuitamente no macOS, Linux ou Windows — sem cadastro, sem cartão de crédito e sem letras miúdas.',
    primaryCta: 'Baixar ATBOffice Grátis',
    secondaryCta: 'Ler o Guia Rápido de 5 Minutos',
  },
  footer: {
    copyright: 'Copyright © 2026 AIToBox.com. Todos os direitos reservados.',
    downloadGuide: 'Download e Instalação',
    userGuide: 'Guia do Usuário',
    quickStart: 'Início em 5 Minutos',
    mcpGuide: 'IA e MCP',
    github: 'GitHub',
    communityForum: 'Fórum da Comunidade',
    contact: 'Contato',
    privacyPolicy: 'Política de Privacidade',
  },
  lightbox: {
    zoomHint: 'Clique na imagem para ampliar',
    dialogAria: 'Visualização ampliada da captura de tela',
    closeAria: 'Fechar visualização da captura de tela',
  },
};
