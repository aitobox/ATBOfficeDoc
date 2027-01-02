import type { LandingCopy } from './types';

export const zh: LandingCopy = {
  meta: {
    title: 'ATBOffice — 支持 macOS、Linux 与 Windows 的干净独立办公套件',
    description:
      'ATBOffice 是一款免费开源、纯本地离线运行的跨平台桌面办公套件，支持 macOS、Linux 与 Windows。无广告、无订阅、不强制登录，打开就能处理文档、表格与幻灯片。',
  },
  header: {
    platformPill: 'macOS · Linux · Windows',
    nav: {
      apps: '三大应用',
      themes: '界面风格',
      features: '贴心亮点',
      download: '免费下载',
      guide: '使用手册',
    },
    downloadCta: '免费下载',
    selectLanguageAria: '选择语言',
    themeToggleAria: '切换浅色与深色模式',
    switchToDarkLabel: '切换到深色模式',
    switchToLightLabel: '切换到浅色模式',
    menuAria: '切换导航菜单',
  },
  hero: {
    badge: 'macOS · Linux · Windows  ·  免费开源',
    headline: '干净、独立的办公套件，让你专注把事做好。',
    subheadline:
      '在自己的电脑上直接新建、编辑并保存 Word、Excel 与 PPT 文件 —— 完全离线可用，没有广告弹窗、没有会员订阅，也不用登录任何账号。',
    ctaLabels: {
      default: '免费下载，立即试用',
      macos: '免费下载 macOS 版（.dmg）',
      windows: '免费下载 Windows 版（.exe）',
      linux: '免费下载 Linux 版（.AppImage）',
    },
    osSubtext: {
      default: '免费支持 macOS、Windows 与 Linux 三大系统。',
      detectedPrefix: '已为你匹配当前系统。',
      switchPlatformsLink: '查看全部平台与 DMG / EXE / ZIP / Linux 软件源',
    },
    githubCta: '查看 GitHub 源码',
    guideCta: '5 分钟快速上手',
    appTabs: {
      quire: {
        name: 'Quire',
        role: '文字处理',
        caption: '写信函、简历、会议纪要与工作报告 —— 原生读写 .docx、Markdown 与导出 PDF。',
        windowTitle: 'Quire — 文字处理',
        alt: 'ATBOffice Quire 文字处理界面，正在编辑会议议程文档',
      },
      ledger: {
        name: 'Ledger',
        role: '电子表格',
        caption: '记预算、算数据、做图表 —— 内置 520+ 公式函数，兼容 .xlsx 与经典 .xls。',
        windowTitle: 'Ledger — 电子表格',
        alt: 'ATBOffice Ledger 电子表格界面，展示带公式计算的贷款摊销计划表',
      },
      lectern: {
        name: 'Lectern',
        role: '演示文稿',
        caption: '做简洁幻灯片并全屏上台放映 —— 原生读写 .pptx 并支持导出 PDF。',
        windowTitle: 'Lectern — 演示文稿',
        alt: 'ATBOffice Lectern 演示文稿界面，展示幻灯片与备注视图',
      },
    },
  },
  promiseBar: {
    ariaLabel: 'ATBOffice 干净独立承诺',
    items: [
      {
        id: 'noAds',
        title: '无广告弹窗',
        detail: '没有横幅推销，也没有打扰写作的弹出提示',
      },
      {
        id: 'noSub',
        title: '无订阅套路',
        detail: 'macOS、Linux、Windows 三平台全部免费',
      },
      {
        id: 'noLogin',
        title: '不强制登录',
        detail: '100% 本地离线运行，文件只留在自己电脑里',
      },
      {
        id: 'openSource',
        title: '代码开源',
        detail: '源代码公开在 GitHub，安全透明随时可查',
      },
    ],
  },
  why: {
    title: '为只想安心办公的人而打造',
    subtitle:
      '告别动辄几百兆的臃肿安装包、催办会员的弹窗和强制云账号。ATBOffice 从打开第一刻起就清爽利落、稳妥可靠。',
    cards: [
      {
        icon: 'clean',
        title: '清爽克制，绝不打扰',
        description:
          '没有登录门槛，没有后台数据上传，也没有“开通会员解锁功能”的横幅来回闪。',
      },
      {
        icon: 'cross',
        title: '三平台同一套顺手体验',
        description:
          '不管你平时用 Mac、Windows 电脑还是 Linux 桌面，打开后的界面、快捷键和文档体验都一致。',
      },
      {
        icon: 'compat',
        title: '日常 Office 文件直接打开',
        description:
          '顺畅读写 Word（.docx）、Excel（.xlsx / .xls）与 PPT（.pptx），保存后不会轻易弄乱别人原有的排版。',
      },
      {
        icon: 'easy',
        title: '小白打开就能立刻上手',
        description:
          '挑套模板直接改字就行，找不到按钮按一下 Alt+Q 搜名字即可直达，不用花时间从头学。',
      },
    ],
  },
  sections: {
    apps: {
      eyebrow: '打开就能写',
      title: '内置实用模板，告别面对空白页发呆',
      subtitle:
        '在统一的启动中心里，最近打开过的文件和 22 套常用模板一目了然 —— 简历、信函、预算表、发票与演示文稿，点一下就能开始。',
      highlights: [
        '内置 22 套精编模板，开箱即用',
        '启动中心自动整理最近编辑的文档',
        '一键导出 PDF，发给同事或打印都方便',
      ],
      tabs: {
        gallery: {
          label: '22 套内置模板',
          alt: 'ATBOffice 启动中心模板库界面，展示文字、表格与幻灯片模板',
        },
        recent: {
          label: '最近文档',
          alt: 'ATBOffice 启动中心最近文档列表，方便快速接着编辑',
        },
      },
    },
    themes: {
      eyebrow: '界面随心挑',
      title: '现代极简，或经典 Office 2003，一点秒切',
      subtitle:
        '喜欢干净利落的 Apple 现代风、标签页式的 Ribbon 功能区，还是怀念熟悉的 Office 2003 经典蓝？6 套配色与 3 种布局自由混搭，无需重启。',
      highlights: [
        '6 套配色：Apple 现代、暖纸青绿、Luna 2003 等',
        '3 种布局：Paper 现代扁平、Ribbon 功能区、经典 Office 2003',
        '所有已打开的窗口实时同步变脸',
      ],
      tabs: {
        modern: {
          label: 'Apple 现代',
          alt: 'ATBOffice Quire 默认的 Apple 现代清爽界面风格',
        },
        ribbon: {
          label: '暖纸 Ribbon',
          alt: 'ATBOffice Quire 使用暖纸青绿配色搭配 Ribbon 功能区布局',
        },
        luna: {
          label: '经典 Office 2003',
          alt: 'ATBOffice Quire 切换为经典的 Luna 2003 蓝界面风格',
        },
        chooser: {
          label: '主题选择器',
          alt: 'ATBOffice 外观主题选择器，可自由组合 6 种配色与 3 种布局',
        },
      },
    },
    features: {
      eyebrow: '贴心小细节',
      title: '把方便留给你，把隐私留在本地',
      subtitle:
        '9 种界面语言不用重启随时切，Office 剪贴板能记下最近复制的 24 项内容，还有自动恢复兜底，断电也不怕白干。',
      highlights: [
        '9 种界面语言实时切换（简体中文、English、日本語等）',
        'Alt+Q 搜任何命令，F1 随时查本地离线帮助',
        '自动恢复草稿保护与 24 项 Office 剪贴板',
        '内置本地 AI 助手（MCP），支持 Claude、Cursor 等实时协作编辑',
      ],
      tabs: {
        languages: {
          label: '9 种语言与选项',
          alt: 'ATBOffice 选项对话框，展示实时语言切换与本地保存设置',
        },
        craft: {
          label: '双时代界面对比',
          alt: 'Apple 现代 Ribbon 功能区与经典 Luna 2003 界面同文档并排对比',
        },
      },
    },
  },
  download: {
    eyebrow: 'macOS · Windows · Linux 全平台免费',
    title: '选好系统，一分钟就能用上',
    subtitle:
      '三个平台均免费分发，完整包含 Quire 文字、Ledger 表格与 Lectern 演示三大应用。挑一个适合你电脑的安装包下载试试看吧。',
    mirrorLink: {
      label: '高速镜像站点下载（无法访问 GitHub 时推荐）',
      tooltip:
        '这是官方镜像下载站点，如果您的网络无法访问 GitHub，可以直接前往这里下载各平台安装包。',
    },
    detectedBadge: '当前系统',
    platforms: {
      macos: {
        name: 'macOS',
        requirement: 'Apple 芯片 (M1 / M2 / M3 / M4) · macOS 12+',
        description:
          '下载经过 Apple 签名与公证的独立 DMG 安装包，支持应用内更新并内置本地 AI 助手（MCP）。',
        primaryCta: '下载 .dmg（Apple 芯片）',
        recommendedBadge: '推荐',
        secondaryCta: 'Mac App Store（即将上线 — 审核中）',
        hint: '将 ATBOffice.app 拖入应用程序即可使用。商店版受沙盒限制，不含本地 MCP 服务。',
      },
      windows: {
        name: 'Windows',
        requirement: 'Windows 10 / 11（64 位）',
        description:
          '提供一键安装程序与免安装绿色便携版，无广告、无后台驻留、不捆绑全家桶，内置本地 AI 助手（MCP）。',
        primaryCta: '下载 Windows 安装包（.exe）',
        recommendedBadge: '推荐',
        secondaryCta: '下载 .zip 便携版',
        secondaryGuideCta: '安装与便携版说明',
        hint: '安装版双击一路下一步即可完成安装；便携版解压后运行 atboffice.exe 即可使用，两版均支持应用内更新。',
      },
      linux: {
        name: 'Linux',
        requirement: 'x86_64 & ARM64 · APT / DNF / Zypper / AUR',
        description:
          '可通过官方签名软件源自动更新，也可手动下载便携版 .AppImage、.tar.gz、.deb 与 .rpm 安装包。',
        primaryCta: '下载 Linux 便携版（.AppImage）',
        secondaryCta: '查看 APT / DNF / Zypper / AUR 安装命令',
        hint: '原生支持 Wayland 与 X11，适配 Ubuntu、Debian、Fedora、openSUSE、Arch 等主流发行版。',
      },
    },
    openSourceBar: {
      badge: '100% 免费且代码开源',
      text: '想查看开源代码、查阅完整安装命令，或了解如何连接 AI 助手（MCP）？',
      githubLink: '前往 GitHub 仓库',
      installGuideLink: '完整安装指南',
      mcpGuideLink: 'AI 助手（MCP）指南',
      guideLink: '5 分钟新手指南',
    },
  },
  conversion: {
    title: '准备好换回清爽、专注的办公体验了吗？',
    subtitle:
      'macOS、Linux、Windows 全部免费下载试用 —— 不用注册账号，不绑信用卡，打开就写。',
    primaryCta: '免费下载 ATBOffice',
    secondaryCta: '看 5 分钟上手教程',
  },
  footer: {
    copyright: 'Copyright © 2026 AIToBox.com. 保留所有权利。',
    downloadGuide: '下载与安装',
    userGuide: '使用手册',
    quickStart: '5 分钟上手',
    mcpGuide: 'AI 助手（MCP）',
    github: 'GitHub',
    communityForum: '社区论坛',
    contact: '联系我们',
    privacyPolicy: '隐私政策',
  },
  lightbox: {
    zoomHint: '点击截图可放大查看',
    dialogAria: '放大预览截图',
    closeAria: '关闭截图预览',
  },
};
