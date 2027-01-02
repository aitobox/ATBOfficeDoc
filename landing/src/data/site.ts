export type LocaleCode =
  | 'en'
  | 'zh'
  | 'zh-hant'
  | 'de'
  | 'es'
  | 'fr'
  | 'it'
  | 'ja'
  | 'ko'
  | 'pt'
  | 'ru';

export interface LocaleMeta {
  code: LocaleCode;
  htmlLang: string;
  hreflang: string;
  nativeName: string;
}

export const LOCALES: readonly LocaleMeta[] = [
  { code: 'en', htmlLang: 'en', hreflang: 'en', nativeName: 'English' },
  { code: 'zh', htmlLang: 'zh-CN', hreflang: 'zh-Hans', nativeName: '简体中文' },
  { code: 'zh-hant', htmlLang: 'zh-Hant', hreflang: 'zh-Hant', nativeName: '繁體中文' },
  { code: 'de', htmlLang: 'de', hreflang: 'de', nativeName: 'Deutsch' },
  { code: 'es', htmlLang: 'es', hreflang: 'es', nativeName: 'Español' },
  { code: 'fr', htmlLang: 'fr', hreflang: 'fr', nativeName: 'Français' },
  { code: 'it', htmlLang: 'it', hreflang: 'it', nativeName: 'Italiano' },
  { code: 'ja', htmlLang: 'ja', hreflang: 'ja', nativeName: '日本語' },
  { code: 'ko', htmlLang: 'ko', hreflang: 'ko', nativeName: '한국어' },
  { code: 'pt', htmlLang: 'pt', hreflang: 'pt', nativeName: 'Português' },
  { code: 'ru', htmlLang: 'ru', hreflang: 'ru', nativeName: 'Русский' },
] as const;

export const LOCALE_CODES: readonly LocaleCode[] = LOCALES.map((l) => l.code);

export function getLocaleMeta(code: LocaleCode): LocaleMeta {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}

export const SITE = {
  brandName: 'ATBOffice',
  domain: 'https://office.aitobox.com',
  appStoreUrl: 'https://apps.apple.com/app/atboffice/id6845010074',
  githubUrl: 'https://github.com/aitobox/ATBOffice',
  releasesUrl: 'https://github.com/aitobox/ATBOffice/releases/latest',
  releasesApiUrl: 'https://api.github.com/repos/aitobox/ATBOffice/releases/latest',
  releasesDownloadPrefix: 'https://github.com/aitobox/ATBOffice/releases/download/',
  mirrorUrl: 'https://storage.aitobox.com/@s/atbcenter/ATBOffice',
  contactEmail: 'aitobox@outlook.com',
  forumUrl: 'https://www.reddit.com/r/AIToBox/',
  copyrightYear: 2026,
  copyrightHolder: 'AIToBox.com',
  copyrightUrl: 'https://aitobox.com/',
  heroImage: 'quire-overview.png',
} as const;

export const SCREENSHOT_DIMENSIONS: Record<string, { width: number; height: number }> = {
  'quire-overview.png': { width: 1280, height: 800 },
  'ledger-overview.png': { width: 1280, height: 800 },
  'lectern-overview.png': { width: 1280, height: 800 },
  'start-center-templates.png': { width: 1380, height: 860 },
  'start-center-recent.png': { width: 1280, height: 800 },
  'quire-ribbon.png': { width: 1280, height: 800 },
  'classic-luna-2003.png': { width: 1280, height: 800 },
  'theme-chooser.png': { width: 1080, height: 800 },
  'options-and-language.png': { width: 560, height: 360 },
  'showcase-dual-era-ui.jpg': { width: 1024, height: 640 },
};

export type HeroAppId = 'quire' | 'ledger' | 'lectern';

export interface HeroAppTabConfig {
  id: HeroAppId;
  image: string;
  accentColor: 'blue' | 'green' | 'orange';
}

export const HERO_APP_TABS: readonly HeroAppTabConfig[] = [
  { id: 'quire', image: 'quire-overview.png', accentColor: 'blue' },
  { id: 'ledger', image: 'ledger-overview.png', accentColor: 'green' },
  { id: 'lectern', image: 'lectern-overview.png', accentColor: 'orange' },
] as const;

export type ShowcaseSectionId = 'apps' | 'themes' | 'features';

export interface ShowcaseTabConfig {
  id: string;
  image: string;
}

export interface ShowcaseSectionConfig {
  id: ShowcaseSectionId;
  targetImgId: string;
  tabs: readonly ShowcaseTabConfig[];
}

export const SHOWCASE_SECTIONS: readonly ShowcaseSectionConfig[] = [
  {
    id: 'apps',
    targetImgId: 'img-showcase-apps',
    tabs: [
      { id: 'gallery', image: 'start-center-templates.png' },
      { id: 'recent', image: 'start-center-recent.png' },
    ],
  },
  {
    id: 'themes',
    targetImgId: 'img-showcase-themes',
    tabs: [
      { id: 'modern', image: 'quire-overview.png' },
      { id: 'ribbon', image: 'quire-ribbon.png' },
      { id: 'luna', image: 'classic-luna-2003.png' },
      { id: 'chooser', image: 'theme-chooser.png' },
    ],
  },
  {
    id: 'features',
    targetImgId: 'img-showcase-features',
    tabs: [
      { id: 'languages', image: 'options-and-language.png' },
      { id: 'craft', image: 'showcase-dual-era-ui.jpg' },
    ],
  },
] as const;

export const ALL_SCREENSHOTS: readonly string[] = [
  'quire-overview.png',
  'ledger-overview.png',
  'lectern-overview.png',
  'start-center-templates.png',
  'start-center-recent.png',
  'quire-ribbon.png',
  'classic-luna-2003.png',
  'theme-chooser.png',
  'options-and-language.png',
  'showcase-dual-era-ui.jpg',
] as const;
