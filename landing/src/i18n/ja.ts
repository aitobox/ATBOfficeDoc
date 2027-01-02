import type { LandingCopy } from './types';

export const ja: LandingCopy = {
  meta: {
    title: 'ATBOffice — macOS・Linux・Windows 対応のクリーンで独立したオフィススイート',
    description:
      'ATBOffice は、macOS・Linux・Windows 対応の無料・オープンソース・オフラインファーストなオフィススイートです。広告なし、サブスクリプションなし、ログイン不要で、文書作成・表計算・プレゼンテーションを快適に行えます。',
  },
  header: {
    platformPill: 'macOS · Linux · Windows',
    nav: {
      apps: '3 つのアプリ',
      themes: '外観とテーマ',
      features: '主な特長',
      download: 'ダウンロード',
      guide: 'ユーザーガイド',
    },
    downloadCta: '無料ダウンロード',
    selectLanguageAria: '言語を選択',
    themeToggleAria: 'ライトテーマとダークテーマを切り替え',
    switchToDarkLabel: 'ダークモードに切り替え',
    switchToLightLabel: 'ライトモードに切り替え',
    menuAria: 'ナビゲーションメニューを切り替え',
  },
  hero: {
    badge: 'macOS · Linux · Windows  ·  無料・オープンソース',
    headline: '仕事に集中できる、クリーンで独立したオフィススイート。',
    subheadline:
      'Word・Excel・PowerPoint ファイルをパソコン上で直接開いて編集・保存できます。完全オフラインで動作し、広告なし、サブスクリプションなし、アカウント登録も不要です。',
    ctaLabels: {
      default: 'お使いのパソコン用に無料ダウンロード',
      macos: 'macOS 版を無料ダウンロード（.dmg）',
      windows: 'Windows 版を無料ダウンロード（.exe）',
      linux: 'Linux 版を無料ダウンロード（.AppImage）',
    },
    osSubtext: {
      default: 'macOS・Windows・Linux で無料でお使いいただけます。',
      detectedPrefix: 'お使いの環境に一致しました。',
      switchPlatformsLink: '全プラットフォームと DMG / EXE / ZIP / Linux リポジトリを見る',
    },
    githubCta: 'GitHub でソースを見る',
    guideCta: '5 分クイックスタート',
    appTabs: {
      quire: {
        name: 'Quire',
        role: '文書作成',
        caption: '手紙・履歴書・レポートを作成。.docx、Markdown、PDF 出力に対応しています。',
        windowTitle: 'Quire — ワードプロセッサ',
        alt: 'ATBOffice Quire ワードプロセッサで会議アジェンダを編集している画面',
      },
      ledger: {
        name: 'Ledger',
        role: '表計算',
        caption: '予算管理や数値分析に。520 以上の関数、グラフ、.xlsx / .xls 形式に対応しています。',
        windowTitle: 'Ledger — スプレッドシート',
        alt: 'ATBOffice Ledger スプレッドシートで数式付きローン返済予定表を表示している画面',
      },
      lectern: {
        name: 'Lectern',
        role: 'プレゼンテーション',
        caption: '見やすいスライドを作成し全画面で発表。ネイティブ .pptx と PDF 出力に対応しています。',
        windowTitle: 'Lectern — プレゼンテーション',
        alt: 'ATBOffice Lectern プレゼンテーションエディタでスライドと発表者ノートを表示している画面',
      },
    },
  },
  promiseBar: {
    ariaLabel: 'ATBOffice の基本方針',
    items: [
      {
        id: 'noAds',
        title: '広告・ポップアップなし',
        detail: 'バナー広告やアップセル、作業を妨げる通知は一切ありません',
      },
      {
        id: 'noSub',
        title: 'サブスクリプションなし',
        detail: 'macOS・Linux・Windows のすべてで無料です',
      },
      {
        id: 'noLogin',
        title: '強制ログインなし',
        detail: '100% オフライン。ファイルはすべてお使いの端末に保存されます',
      },
      {
        id: 'openSource',
        title: 'オープンソース',
        detail: 'GitHub 上でいつでも確認できる透明性の高いコードです',
      },
    ],
  },
  why: {
    title: 'ただ仕事を進めたい人のために作られました',
    subtitle:
      '肥大化したインストーラー、頻繁なクラウドへの誘導、思わぬ更新費用とはもうお別れです。ATBOffice は初日から落ち着いた信頼できる作業環境を提供します。',
    cards: [
      {
        icon: 'clean',
        title: '静かで集中しやすい環境',
        description:
          'ログイン画面やバックグラウンド追跡、「Pro 版にアップグレード」といったバナーに執筆を邪魔されることはありません。',
      },
      {
        icon: 'cross',
        title: 'どのパソコンでも同じ使い心地',
        description:
          'Mac でも Windows PC でも Linux ノートパソコンでも、まったく同じアプリ、ショートカット、ファイル操作感でお使いいただけます。',
      },
      {
        icon: 'compat',
        title: 'いつもの Office ファイルに対応',
        description:
          'Word（.docx）、Excel（.xlsx / .xls）、PowerPoint（.pptx）をきれいに開閉でき、編集していない部分を壊さずに保存します。',
      },
      {
        icon: 'easy',
        title: '最初のクリックから馴染みやすい操作感',
        description:
          'テンプレートを選んで入力を始めるだけ。Alt+Q を押せば目的のコマンドをすぐに見つけられ、学習コストはほとんどありません。',
      },
    ],
  },
  sections: {
    apps: {
      eyebrow: '数秒で作業開始',
      title: 'テンプレートを開いて、白紙の悩みから解放',
      subtitle:
        '統合されたスタートセンターでは、最近使ったファイルと 22 種類のすぐに使えるテンプレートをひと目で確認できます。履歴書、手紙、予算表、請求書、スライド資料までワンクリックです。',
      highlights: [
        'すぐに使える 22 種類の内蔵テンプレート',
        '起動時に最近のファイルをすっきり整理して表示',
        '共有に便利なワンクリック PDF 出力',
      ],
      tabs: {
        gallery: {
          label: '22 の内蔵テンプレート',
          alt: '文書・表計算・スライド用のテンプレートが並ぶ ATBOffice スタートセンターのテンプレートギャラリー',
        },
        recent: {
          label: '最近のドキュメント',
          alt: 'ファイルを素早く開き直せる ATBOffice スタートセンターの最近使ったドキュメント一覧',
        },
      },
    },
    themes: {
      eyebrow: '自分好みのインターフェース',
      title: '洗練されたモダン外観も、懐かしい Office 2003 風も瞬時に切り替え',
      subtitle:
        'すっきりした Apple Modern、タブ式の Ribbon、親しみやすい Office 2003 Luna ブルーのツールバー。6 種類のカラーパレットと 3 種類のレイアウトを再起動なしで自由に組み合わせられます。',
      highlights: [
        'Apple Modern、Warm Paper、Luna Classic など 6 種類のカラーパレット',
        '3 種類のレイアウト：モダンフラット、タブ式 Ribbon、クラシック Office 2003',
        '開いているすべてのウィンドウに即時反映',
      ],
      tabs: {
        modern: {
          label: 'Apple Modern',
          alt: 'デフォルトのクリーンな Apple Modern インターフェースで動作する ATBOffice Quire',
        },
        ribbon: {
          label: 'Warm Paper Ribbon',
          alt: 'Warm Paper パレットとタブ式 Ribbon レイアウトを使用した ATBOffice Quire',
        },
        luna: {
          label: 'クラシック Office 2003',
          alt: 'クラシックな Luna 2003 Blue レイアウトを適用した ATBOffice Quire',
        },
        chooser: {
          label: 'テーマ選択',
          alt: '6 種類のカラーパレットと 3 種類の UI レイアウトを表示する ATBOffice テーマ選択ダイアログ',
        },
      },
    },
    features: {
      eyebrow: '細やかな配慮',
      title: '端末内でプライバシーを守りながら、必要なときに頼れる機能',
      subtitle:
        '9 種類のインターフェース言語をその場で切り替えられ、Office クリップボードには最大 24 件のコピー履歴を保持。停電時に備えた自動回復機能も搭載しています。',
      highlights: [
        '9 言語の即時切り替え（English、中文、日本語、한국어、FR、DE、ES、RU）',
        'Alt+Q の高速コマンド検索とオフライン対応の F1 ヘルプ',
        '自動回復セーフティネットと 24 件保持の Office クリップボード',
        'Claude・Cursor などと連携できる内蔵ローカル AI アシスタント（MCP）',
      ],
      tabs: {
        languages: {
          label: '9 言語とオプション',
          alt: 'インターフェース言語の即時切り替えと保存設定を表示する ATBOffice オプションダイアログ',
        },
        craft: {
          label: '外観の比較',
          alt: 'Apple Modern Ribbon テーマとクラシック Luna 2003 テーマを並べて比較した画面',
        },
      },
    },
  },
  download: {
    eyebrow: '全 3 プラットフォームで無料',
    title: 'ワンクリックで ATBOffice をダウンロード',
    subtitle:
      'すべてのバージョンが無料で独立動作し、Quire・Ledger・Lectern のすべてを同梱しています。お使いの環境を選んで 1 分以内にお試しください。',
    mirrorLink: {
      label: '代替ミラーサイトからダウンロード（GitHub に接続できない方向け）',
      tooltip:
        '公式ミラーサイトです。GitHub にアクセスできない環境の方は、こちらから各プラットフォーム用のインストーラーをダウンロードできます。',
    },
    detectedBadge: 'お使いの環境',
    platforms: {
      macos: {
        name: 'macOS',
        requirement: 'Apple Silicon (M1 / M2 / M3 / M4) · macOS 12+',
        description:
          'アプリ内アップデートと内蔵ローカル AI アシスタント（MCP）に対応した、署名・公証済みの独立版 DMG をダウンロードできます。',
        primaryCta: '.dmg をダウンロード（Apple Silicon）',
        recommendedBadge: 'おすすめ',
        secondaryCta: 'Mac App Store（近日公開 — 審査中）',
        hint: 'ATBOffice.app を「アプリケーション」フォルダにドラッグしてください。Mac App Store 版はサンドボックス制限のため MCP を含みません。',
      },
      windows: {
        name: 'Windows',
        requirement: 'Windows 10 / 11（64 ビット）',
        description:
          'ワンクリックの .exe インストーラーまたはクリーンなポータブル .zip 版を選べます。広告なし、不要な常駐なし、内蔵ローカル AI アシスタント（MCP）対応です。',
        primaryCta: 'Windows インストーラーをダウンロード（.exe）',
        recommendedBadge: 'おすすめ',
        secondaryCta: '.zip ポータブル版をダウンロード',
        secondaryGuideCta: 'インストーラーとポータブル版のガイド',
        hint: '.exe インストーラーで簡単にセットアップするか、ポータブル版を展開して atboffice.exe を起動してください。どちらもアプリ内アップデートに対応しています。',
      },
      linux: {
        name: 'Linux',
        requirement: 'x86_64 & ARM64 · APT / DNF / Zypper / AUR',
        description:
          '公式署名付きパッケージリポジトリからインストールするか、ポータブル版 .AppImage・.tar.gz・.deb・.rpm パッケージをダウンロードできます。',
        primaryCta: 'Linux 版をダウンロード（.AppImage）',
        secondaryCta: 'APT / DNF / Zypper / AUR のコマンドを見る',
        hint: 'Ubuntu、Debian、Fedora、openSUSE、Arch などで Wayland と X11 をネイティブサポートしています。',
      },
    },
    openSourceBar: {
      badge: '100% 無料・オープンソース',
      text: 'ソースコードの確認、詳しいインストール手順、AI アシスタント（MCP）連携方法はこちらをご覧ください。',
      githubLink: 'GitHub で見る',
      installGuideLink: '詳細インストールガイド',
      mcpGuideLink: 'AI & MCP ガイド',
      guideLink: '5 分ガイド',
    },
  },
  conversion: {
    title: 'もっと静かでクリーンなオフィススイートを試しませんか？',
    subtitle:
      'macOS・Linux・Windows 向けに無料ダウンロードできます。登録不要、クレジットカード不要、縛りも一切ありません。',
    primaryCta: 'ATBOffice を無料ダウンロード',
    secondaryCta: '5 分クイックスタートを読む',
  },
  footer: {
    copyright: 'Copyright © 2026 AIToBox.com. All rights reserved.',
    downloadGuide: 'ダウンロードとインストール',
    userGuide: 'ユーザーガイド',
    quickStart: '5 分スタート',
    mcpGuide: 'AI & MCP',
    github: 'GitHub',
    communityForum: 'コミュニティフォーラム',
    contact: 'お問い合わせ',
    privacyPolicy: 'プライバシーポリシー',
  },
  lightbox: {
    zoomHint: 'スクリーンショットをクリックして拡大',
    dialogAria: 'スクリーンショットの拡大プレビュー',
    closeAria: 'スクリーンショットのプレビューを閉じる',
  },
};
