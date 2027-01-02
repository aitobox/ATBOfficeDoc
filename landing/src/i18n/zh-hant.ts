import type { LandingCopy } from './types';

export const zhHant: LandingCopy = {
  meta: {
    title: 'ATBOffice — 支援 macOS、Linux 與 Windows 的純淨獨立辦公套件',
    description:
      'ATBOffice 是一款免費開源、純本機離線執行的跨平台桌面辦公套件，支援 macOS、Linux 與 Windows。無廣告、無訂閱、不強制登入，打開就能處理文件、試算表與簡報。',
  },
  header: {
    platformPill: 'macOS · Linux · Windows',
    nav: {
      apps: '三大應用',
      themes: '介面風格',
      features: '貼心亮點',
      download: '免費下載',
      guide: '使用手冊',
    },
    downloadCta: '免費下載',
    selectLanguageAria: '選擇語言',
    themeToggleAria: '切換淺色與深色模式',
    switchToDarkLabel: '切換至深色模式',
    switchToLightLabel: '切換至淺色模式',
    menuAria: '切換導覽選單',
  },
  hero: {
    badge: 'macOS · Linux · Windows  ·  免費開源',
    headline: '純淨、獨立的辦公套件，讓你專注把事情做好。',
    subheadline:
      '在自己的電腦上直接新增、編輯並儲存 Word、Excel 與 PowerPoint 檔案 —— 完全離線可用，沒有廣告彈窗、沒有會員訂閱，也不用登入任何帳號。',
    ctaLabels: {
      default: '免費下載，立即試用',
      macos: '免費下載 macOS 版（.dmg）',
      windows: '免費下載 Windows 版（.exe）',
      linux: '免費下載 Linux 版（.AppImage）',
    },
    osSubtext: {
      default: '免費支援 macOS、Windows 與 Linux 三大系統。',
      detectedPrefix: '已為你自動匹配目前系統。',
      switchPlatformsLink: '檢視全部平台與 DMG / EXE / ZIP / Linux 套件庫',
    },
    githubCta: '檢視 GitHub 原始碼',
    guideCta: '5 分鐘快速上手',
    appTabs: {
      quire: {
        name: 'Quire',
        role: '文書處理',
        caption: '撰寫信函、履歷、會議議程與報告 —— 原生讀寫 .docx、Markdown 並匯出 PDF。',
        windowTitle: 'Quire — 文書處理',
        alt: 'ATBOffice Quire 文書處理介面，正在編輯會議議程文件',
      },
      ledger: {
        name: 'Ledger',
        role: '試算表',
        caption: '追蹤預算、計算數據、製作圖表 —— 內建 520+ 公式函數，相容 .xlsx 與傳統 .xls。',
        windowTitle: 'Ledger — 試算表',
        alt: 'ATBOffice Ledger 試算表介面，顯示含公式計算的貸款攤還表',
      },
      lectern: {
        name: 'Lectern',
        role: '簡報',
        caption: '製作俐落投影片並全螢幕放映 —— 原生讀寫 .pptx 並支援匯出 PDF。',
        windowTitle: 'Lectern — 簡報',
        alt: 'ATBOffice Lectern 簡報介面，顯示投影片與演講者備忘稿',
      },
    },
  },
  promiseBar: {
    ariaLabel: 'ATBOffice 核心承諾',
    items: [
      {
        id: 'noAds',
        title: '無廣告彈窗',
        detail: '沒有橫幅推銷，也沒有打擾寫作的彈出通知',
      },
      {
        id: 'noSub',
        title: '無訂閱套路',
        detail: 'macOS、Linux、Windows 全平台免費',
      },
      {
        id: 'noLogin',
        title: '不強制登入',
        detail: '100% 本機離線執行，檔案只留在你的電腦裡',
      },
      {
        id: 'openSource',
        title: '開放原始碼',
        detail: '原始碼公開於 GitHub，安全透明隨時可檢視',
      },
    ],
  },
  why: {
    title: '為只想安心工作的人而打造',
    subtitle:
      '告別動輒數百 MB 的臃腫安裝檔、不斷彈出的雲端提示與意外續費。ATBOffice 從打開的第一刻起就清爽俐落、穩妥可靠。',
    cards: [
      {
        icon: 'clean',
        title: '清爽專注，絕不打擾',
        description:
          '沒有登入高牆，沒有背景追蹤，也沒有「升級專業版」的橫幅阻礙你的思緒。',
      },
      {
        icon: 'cross',
        title: '跨平台一致的順手體驗',
        description:
          '無論使用 Mac、Windows 電腦還是 Linux 筆電，介面、快捷鍵與檔案操作體驗完全一致。',
      },
      {
        icon: 'compat',
        title: '日常 Office 檔案直接開啟',
        description:
          '順暢讀寫 Word（.docx）、Excel（.xlsx / .xls）與 PowerPoint（.pptx），儲存後不會破壞你未編輯的原有排版。',
      },
      {
        icon: 'easy',
        title: '第一次點擊就上手',
        description:
          '挑一套範本直接輸入內容，找不到按鈕就按 Alt+Q 搜尋名稱立刻直達，幾乎零學習門檻。',
      },
    ],
  },
  sections: {
    apps: {
      eyebrow: '數秒即可開工',
      title: '開啟範本，告別對著空白頁發呆',
      subtitle:
        '統一的啟動中心將最近開啟的檔案與 22 套實用範本集中呈現 —— 履歷、信函、預算表、發票與簡報，點一下就能開始。',
      highlights: [
        '內建 22 套精選範本，開箱即用',
        '啟動中心自動整理最近編輯的文件',
        '一鍵匯出 PDF，分享或列印都方便',
      ],
      tabs: {
        gallery: {
          label: '22 套內建範本',
          alt: 'ATBOffice 啟動中心範本庫介面，展示現成的文書、試算表與簡報範本',
        },
        recent: {
          label: '最近文件',
          alt: 'ATBOffice 啟動中心最近文件清單，方便快速接續編輯',
        },
      },
    },
    themes: {
      eyebrow: '介面由你作主',
      title: '現代簡約，或經典 Office 2003 — 即時切換',
      subtitle:
        '偏好俐落的 Apple Modern 風格、分頁式的 Ribbon 功能區，還是懷念熟悉的 Office 2003 Luna 經典藍？6 套配色與 3 種版面隨時自由混搭，無需重新啟動。',
      highlights: [
        '6 套配色：Apple Modern、Warm Paper、Luna Classic 等',
        '3 種版面：現代扁平、分頁式 Ribbon 與經典 Office 2003',
        '所有已開啟的視窗即時同步套用',
      ],
      tabs: {
        modern: {
          label: 'Apple Modern',
          alt: 'ATBOffice Quire 預設的 Apple Modern 清爽介面風格',
        },
        ribbon: {
          label: 'Warm Paper Ribbon',
          alt: 'ATBOffice Quire 套用 Warm Paper 配色與分頁式 Ribbon 版面',
        },
        luna: {
          label: '經典 Office 2003',
          alt: 'ATBOffice Quire 切換為經典的 Luna 2003 藍色介面風格',
        },
        chooser: {
          label: '主題選擇器',
          alt: 'ATBOffice 外觀主題選擇器對話方塊，展示 6 種配色與 3 種介面版面',
        },
      },
    },
    features: {
      eyebrow: '貼心小細節',
      title: '隱私留在本機，輔助隨手可得',
      subtitle:
        '9 種內建介面語言免重啟即時切換，Office 剪貼簿可保留最近複製的 24 項內容，更有自動回復機制保障斷電時的草稿安全。',
      highlights: [
        '9 種介面語言即時切換（English、中文、日本語、한국어、FR、DE、ES、RU）',
        'Alt+Q 快速搜尋命令，F1 隨時開啟本機離線說明',
        '自動回復草稿保護與 24 項 Office 剪貼簿',
        '內建本機 AI 助理（MCP），支援 Claude、Cursor 等協同編輯',
      ],
      tabs: {
        languages: {
          label: '9 種語言與選項',
          alt: 'ATBOffice 選項對話方塊，展示即時介面語言切換與本機儲存設定',
        },
        craft: {
          label: '雙時代介面比較',
          alt: 'Apple Modern Ribbon 功能區與經典 Luna 2003 主題並排比較',
        },
      },
    },
  },
  download: {
    eyebrow: '三大平台全部免費',
    title: '一鍵下載 ATBOffice',
    subtitle:
      '每個版本均免費、獨立，完整內含 Quire、Ledger 與 Lectern。在下方選擇你的系統，一分鐘內即可開始體驗。',
    mirrorLink: {
      label: '備用鏡像站點下載（無法連線 GitHub 時推薦）',
      tooltip:
        '這是官方鏡像下載站點，若您的網路無法存取 GitHub，可直接前往這裡下載各平台安裝檔。',
    },
    detectedBadge: '你的系統',
    platforms: {
      macos: {
        name: 'macOS',
        requirement: 'Apple Silicon (M1 / M2 / M3 / M4) · macOS 12+',
        description:
          '下載經 Apple 簽章與公證的獨立 DMG 安裝檔，支援應用程式內更新並內建本機 AI 助理（MCP）。',
        primaryCta: '下載 .dmg（Apple Silicon）',
        recommendedBadge: '推薦',
        secondaryCta: 'Mac App Store（即將推出 — 審核中）',
        hint: '將 ATBOffice.app 拖曳至「應用程式」資料夾即可使用。Mac App Store 版本受沙盒限制，不包含 MCP。',
      },
      windows: {
        name: 'Windows',
        requirement: 'Windows 10 / 11（64 位元）',
        description:
          '提供一鍵式 .exe 安裝程式或免安裝 .zip 可攜版 —— 無廣告、無背景常駐程序，並內建本機 AI 助理（MCP）。',
        primaryCta: '下載 Windows 安裝程式（.exe）',
        recommendedBadge: '推薦',
        secondaryCta: '下載 .zip 可攜版',
        secondaryGuideCta: '安裝版與可攜版說明',
        hint: '執行 .exe 安裝程式即可依導引快速完成安裝；或解壓縮可攜版後直接執行 atboffice.exe。兩個版本皆支援應用程式內更新。',
      },
      linux: {
        name: 'Linux',
        requirement: 'x86_64 & ARM64 · APT / DNF / Zypper / AUR',
        description:
          '透過官方已簽章套件庫安裝並自動更新，或下載可攜式 .AppImage、.tar.gz、.deb 與 .rpm 套件。',
        primaryCta: '下載 Linux（.AppImage）',
        secondaryCta: '檢視 APT / DNF / Zypper / AUR 指令',
        hint: '原生支援 Wayland 與 X11，相容 Ubuntu、Debian、Fedora、openSUSE、Arch 等主流發行版。',
      },
    },
    openSourceBar: {
      badge: '100% 免費且開放原始碼',
      text: '想檢視原始碼、閱讀完整安裝指南，或了解如何連接 AI 助理（MCP）？',
      githubLink: '前往 GitHub 探索',
      installGuideLink: '完整安裝指南',
      mcpGuideLink: 'AI 與 MCP 指南',
      guideLink: '5 分鐘上手指南',
    },
  },
  conversion: {
    title: '準備好體驗更專注、純淨的辦公套件了嗎？',
    subtitle:
      'macOS、Linux 與 Windows 全平台免費下載 —— 免註冊、免信用卡、無任何附加條件。',
    primaryCta: '免費下載 ATBOffice',
    secondaryCta: '閱讀 5 分鐘快速上手',
  },
  footer: {
    copyright: 'Copyright © 2026 AIToBox.com. 保留所有權利。',
    downloadGuide: '下載與安裝',
    userGuide: '使用手冊',
    quickStart: '5 分鐘上手',
    mcpGuide: 'AI 與 MCP',
    github: 'GitHub',
    communityForum: '社群論壇',
    contact: '聯絡我們',
    privacyPolicy: '隱私權政策',
  },
  lightbox: {
    zoomHint: '點擊螢幕截圖可放大檢視',
    dialogAria: '放大預覽螢幕截圖',
    closeAria: '關閉螢幕截圖預覽',
  },
};
