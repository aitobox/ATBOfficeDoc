import type { LandingCopy } from './types';

export const ko: LandingCopy = {
  meta: {
    title: 'ATBOffice — macOS, Linux, Windows용 깔끔한 독립형 오피스 스위트',
    description:
      'ATBOffice는 macOS, Linux, Windows에서 사용할 수 있는 무료 오픈 소스 오프라인 우선 오피스 스위트입니다. 광고, 구독, 강제 로그인 없이 문서를 작성하고 스프레드시트와 프레젠테이션을 만들어 보세요.',
  },
  header: {
    platformPill: 'macOS · Linux · Windows',
    nav: {
      apps: '3가지 앱',
      themes: '테마 및 레이아웃',
      features: '주요 기능',
      download: '다운로드',
      guide: '사용자 가이드',
    },
    downloadCta: '무료 다운로드',
    selectLanguageAria: '언어 선택',
    themeToggleAria: '라이트/다크 테마 전환',
    switchToDarkLabel: '다크 모드로 전환',
    switchToLightLabel: '라이트 모드로 전환',
    menuAria: '탐색 메뉴 열기/닫기',
  },
  hero: {
    badge: 'macOS · Linux · Windows  ·  무료 및 오픈 소스',
    headline: '온전히 작업에만 집중할 수 있는 깔끔한 독립형 오피스 스위트.',
    subheadline:
      'Word, Excel, PowerPoint 파일을 컴퓨터에서 바로 열고 편집하고 저장하세요. 100% 오프라인으로 동작하며 광고, 구독, 계정 로그인이 필요하지 않습니다.',
    ctaLabels: {
      default: '내 컴퓨터에 무료 다운로드',
      macos: 'macOS용 무료 다운로드 (.dmg)',
      windows: 'Windows용 무료 다운로드 (.exe)',
      linux: 'Linux용 무료 다운로드 (.AppImage)',
    },
    osSubtext: {
      default: 'macOS, Windows, Linux에서 무료로 이용할 수 있습니다.',
      detectedPrefix: '현재 사용 중인 시스템이 감지되었습니다.',
      switchPlatformsLink: '전체 플랫폼, DMG / EXE / ZIP 및 Linux 저장소 보기',
    },
    githubCta: 'GitHub에서 소스 보기',
    guideCta: '5분 빠른 시작',
    appTabs: {
      quire: {
        name: 'Quire',
        role: '문서',
        caption: '편지, 이력서, 보고서를 작성하세요 — .docx, Markdown, PDF 열기 및 저장을 지원합니다.',
        windowTitle: 'Quire — 워드 프로세서',
        alt: '회의 안건 문서를 편집 중인 ATBOffice Quire 워드 프로세서',
      },
      ledger: {
        name: 'Ledger',
        role: '스프레드시트',
        caption: '예산을 관리하고 데이터를 계산하세요 — 520개 이상의 수식, 차트, .xlsx / .xls를 지원합니다.',
        windowTitle: 'Ledger — 스프레드시트',
        alt: '수식이 포함된 대출 상환 일정표를 표시하는 ATBOffice Ledger 스프레드시트',
      },
      lectern: {
        name: 'Lectern',
        role: '프레젠테이션',
        caption: '깔끔한 슬라이드를 만들고 전체 화면으로 발표하세요 — 네이티브 .pptx 및 PDF 내보내기를 지원합니다.',
        windowTitle: 'Lectern — 프레젠테이션',
        alt: '슬라이드와 발표자 노트를 표시하는 ATBOffice Lectern 프레젠테이션 편집기',
      },
    },
  },
  promiseBar: {
    ariaLabel: 'ATBOffice 핵심 약속',
    items: [
      {
        id: 'noAds',
        title: '광고 및 팝업 없음',
        detail: '배너, 유료 전환 유도, 방해되는 알림이 전혀 없습니다',
      },
      {
        id: 'noSub',
        title: '구독료 없음',
        detail: 'macOS, Linux, Windows에서 모두 무료로 사용할 수 있습니다',
      },
      {
        id: 'noLogin',
        title: '강제 로그인 없음',
        detail: '100% 오프라인 — 모든 파일이 내 컴퓨터에만 안전하게 남습니다',
      },
      {
        id: 'openSource',
        title: '오픈 소스',
        detail: 'GitHub에서 언제든 확인할 수 있는 투명한 코드',
      },
    ],
  },
  why: {
    title: '군더더기 없이 일만 끝내고 싶은 분들을 위해 만들었습니다',
    subtitle:
      '무거운 설치 프로그램, 끊임없는 클라우드 전환 안내, 예상치 못한 갱신 요금은 이제 잊으세요. ATBOffice는 첫날부터 차분하고 믿을 수 있는 작업 공간을 제공합니다.',
    cards: [
      {
        icon: 'clean',
        title: '차분하고 방해 없는 환경',
        description:
          '로그인 장벽도, 백그라운드 추적도, 글쓰기를 방해하는 "프로 버전 업그레이드" 배너도 없습니다.',
      },
      {
        icon: 'cross',
        title: '모든 컴퓨터에서 동일한 경험',
        description:
          'Mac, Windows PC, Linux 노트북 어디서나 똑같은 앱, 단축키, 파일 경험을 그대로 누리세요.',
      },
      {
        icon: 'compat',
        title: '익숙한 오피스 파일과 완벽 호환',
        description:
          'Word(.docx), Excel(.xlsx / .xls), PowerPoint(.pptx) 파일을 수정하지 않은 영역 손상 없이 깔끔하게 열고 저장합니다.',
      },
      {
        icon: 'easy',
        title: '첫 클릭부터 친숙한 사용감',
        description:
          '템플릿을 선택해 바로 입력하거나 Alt+Q로 원하는 버튼을 즉시 찾으세요. 별도로 배울 필요가 없습니다.',
      },
    ],
  },
  sections: {
    apps: {
      eyebrow: '몇 초 만에 시작하기',
      title: '빈 화면 대신 템플릿으로 바로 시작하세요',
      subtitle:
        '통합 시작 센터에서 최근 파일과 22개의 기본 템플릿을 한눈에 볼 수 있습니다. 이력서, 편지, 예산표, 청구서, 슬라이드 덱을 한 번의 클릭으로 열어 보세요.',
      highlights: [
        '바로 사용할 수 있는 22개의 기본 제공 템플릿',
        '실행 즉시 깔끔하게 정리된 최근 문서 목록',
        '공유할 때 한 번의 클릭으로 PDF 내보내기',
      ],
      tabs: {
        gallery: {
          label: '22개 기본 템플릿',
          alt: '바로 사용할 수 있는 문서, 스프레드시트, 슬라이드를 표시하는 ATBOffice 시작 센터 템플릿 갤러리',
        },
        recent: {
          label: '최근 문서',
          alt: '빠르게 다시 열 수 있는 최근 문서를 표시하는 ATBOffice 시작 센터',
        },
      },
    },
    themes: {
      eyebrow: '내 방식대로 꾸미는 인터페이스',
      title: '깔끔한 최신 스타일도, 클래식 Office 2003도 실시간 전환',
      subtitle:
        '산뜻한 Apple Modern 스타일, 탭형 Ribbon, 익숙한 Office 2003 Luna 파란색 도구 모음 중 무엇을 좋아하시나요? 재시작 없이 6가지 색상 팔레트와 3가지 레이아웃을 언제든 조합해 보세요.',
      highlights: [
        'Apple Modern, Warm Paper, Luna Classic 등 6가지 색상 팔레트',
        '3가지 레이아웃: Modern Flat, 탭형 Ribbon, 클래식 Office 2003',
        '열려 있는 모든 창에 변경 사항 즉시 적용',
      ],
      tabs: {
        modern: {
          label: 'Apple Modern',
          alt: '깔끔한 기본 Apple Modern 인터페이스의 ATBOffice Quire',
        },
        ribbon: {
          label: 'Warm Paper Ribbon',
          alt: 'Warm Paper 팔레트와 탭형 Ribbon 레이아웃을 적용한 ATBOffice Quire',
        },
        luna: {
          label: '클래식 Office 2003',
          alt: '클래식 Luna 2003 Blue 레이아웃으로 꾸민 ATBOffice Quire',
        },
        chooser: {
          label: '테마 선택기',
          alt: '6가지 색상 팔레트와 3가지 UI 레이아웃을 표시하는 ATBOffice 테마 선택기 대화 상자',
        },
      },
    },
    features: {
      eyebrow: '세심한 디테일',
      title: '내 기기에서 안전하게, 필요할 때 든든하게',
      subtitle:
        '9개 기본 인터페이스 언어를 실시간으로 전환하고, Office 클립보드에 최대 24개 항목을 보관하며, 갑작스러운 정전 시에는 자동 복구 기능에 맡기세요.',
      highlights: [
        '9개 실시간 언어 (English, 中文, 日本語, 한국어, FR, DE, ES, RU)',
        'Alt+Q 빠른 명령 검색 및 F1 오프라인 도움말 내장',
        'AutoRecover 안전망 및 24개 항목 Office 클립보드',
        'Claude, Cursor 등을 위한 로컬 AI 도우미 (MCP) 내장',
      ],
      tabs: {
        languages: {
          label: '9개 실시간 언어 및 옵션',
          alt: '실시간 인터페이스 언어 전환과 저장 설정을 표시하는 ATBOffice 옵션 대화 상자',
        },
        craft: {
          label: '테마 나란히 비교',
          alt: 'Apple Modern Ribbon과 클래식 Luna 2003 테마의 나란히 비교',
        },
      },
    },
  },
  download: {
    eyebrow: '3개 플랫폼 모두 무료',
    title: '한 번의 클릭으로 ATBOffice 다운로드',
    subtitle:
      '모든 버전은 무료 독립형이며 Quire, Ledger, Lectern이 모두 포함되어 있습니다. 아래에서 운영체제를 선택하고 1분 안에 바로 사용해 보세요.',
    mirrorLink: {
      label: '대체 미러 사이트에서 다운로드 (GitHub 접속 불가 시)',
      tooltip:
        '공식 미러 다운로드 사이트입니다. GitHub에 접속할 수 없는 경우 여기에서 모든 설치 파일을 직접 다운로드할 수 있습니다.',
    },
    detectedBadge: '내 시스템',
    platforms: {
      macos: {
        name: 'macOS',
        requirement: 'Apple Silicon (M1 / M2 / M3 / M4) · macOS 12+',
        description:
          '앱 내 업데이트와 로컬 AI 도우미 (MCP)를 기본 지원하는 서명 및 공증 완료 독립형 DMG를 다운로드하세요.',
        primaryCta: '.dmg 다운로드 (Apple Silicon)',
        recommendedBadge: '권장',
        secondaryCta: 'Mac App Store (출시 예정 — 심사 중)',
        hint: 'ATBOffice.app을 응용 프로그램 폴더로 드래그하세요. Mac App Store 버전은 샌드박스 환경으로 MCP가 포함되지 않습니다.',
      },
      windows: {
        name: 'Windows',
        requirement: 'Windows 10 / 11 (64비트)',
        description:
          '원클릭 .exe 설치 파일 또는 깔끔한 포터블 .zip 번들 중 선택하세요. 광고나 불필요한 백그라운드 프로그램 없이 로컬 AI 도우미 (MCP)가 내장되어 있습니다.',
        primaryCta: 'Windows 설치 파일 다운로드 (.exe)',
        recommendedBadge: '권장',
        secondaryCta: '포터블 .zip 다운로드',
        secondaryGuideCta: '설치 및 포터블 가이드',
        hint: '간편한 마법사 설치는 .exe를 실행하고, 포터블 사용은 압축을 푼 뒤 atboffice.exe를 실행하세요. 두 버전 모두 앱 내 업데이트를 지원합니다.',
      },
      linux: {
        name: 'Linux',
        requirement: 'x86_64 & ARM64 · APT / DNF / Zypper / AUR',
        description:
          '공식 서명된 패키지 저장소에서 설치하거나 포터블 .AppImage, .tar.gz, .deb, .rpm 패키지를 다운로드하세요.',
        primaryCta: 'Linux 다운로드 (.AppImage)',
        secondaryCta: 'APT / DNF / Zypper / AUR 명령어 보기',
        hint: 'Ubuntu, Debian, Fedora, openSUSE, Arch 등에서 네이티브 Wayland 및 X11을 지원합니다.',
      },
    },
    openSourceBar: {
      badge: '100% 무료 및 오픈 소스',
      text: '소스 코드를 직접 살펴보거나, 전체 설치 가이드 또는 AI 도우미 (MCP) 연결 방법을 확인하고 싶으신가요?',
      githubLink: 'GitHub에서 둘러보기',
      installGuideLink: '전체 설치 가이드',
      mcpGuideLink: 'AI 및 MCP 가이드',
      guideLink: '5분 가이드',
    },
  },
  conversion: {
    title: '더 차분하고 깔끔한 오피스 스위트를 써 보실래요?',
    subtitle:
      'macOS, Linux, Windows에서 ATBOffice를 무료로 다운로드하세요. 회원가입도, 신용카드도, 조건도 전혀 없습니다.',
    primaryCta: 'ATBOffice 무료 다운로드',
    secondaryCta: '5분 빠른 시작 읽기',
  },
  footer: {
    copyright: 'Copyright © 2026 AIToBox.com. All rights reserved.',
    downloadGuide: '다운로드 및 설치',
    userGuide: '사용자 가이드',
    quickStart: '5분 시작',
    mcpGuide: 'AI 및 MCP',
    github: 'GitHub',
    communityForum: '커뮤니티 포럼',
    contact: '문의',
    privacyPolicy: '개인정보처리방침',
  },
  lightbox: {
    zoomHint: '스크린샷을 클릭해 확대',
    dialogAria: '확대된 스크린샷 미리보기',
    closeAria: '스크린샷 미리보기 닫기',
  },
};
