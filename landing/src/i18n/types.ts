import type { HeroAppId, ShowcaseSectionId } from '../data/site';

export interface ShowcaseTabCopy {
  label: string;
  alt: string;
}

export interface ShowcaseSectionCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  highlights: string[];
  tabs: Record<string, ShowcaseTabCopy>;
}

export interface HeroAppTabCopy {
  name: string;
  role: string;
  caption: string;
  windowTitle: string;
  alt: string;
}

export interface PromiseItemCopy {
  id: 'noAds' | 'noSub' | 'noLogin' | 'openSource';
  title: string;
  detail: string;
}

export interface WhyCardCopy {
  icon: 'clean' | 'cross' | 'compat' | 'easy';
  title: string;
  description: string;
}

export interface PlatformDownloadCopy {
  name: string;
  requirement: string;
  description: string;
  primaryCta: string;
  recommendedBadge?: string;
  secondaryCta?: string;
  secondaryGuideCta?: string;
  hint: string;
}

export interface LandingCopy {
  meta: {
    title: string;
    description: string;
  };
  header: {
    platformPill: string;
    nav: {
      apps: string;
      themes: string;
      features: string;
      download: string;
      guide: string;
    };
    downloadCta: string;
    selectLanguageAria: string;
    themeToggleAria: string;
    switchToDarkLabel: string;
    switchToLightLabel: string;
    menuAria: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    ctaLabels: {
      default: string;
      macos: string;
      windows: string;
      linux: string;
    };
    osSubtext: {
      default: string;
      detectedPrefix: string;
      switchPlatformsLink: string;
    };
    githubCta: string;
    guideCta: string;
    appTabs: Record<HeroAppId, HeroAppTabCopy>;
  };
  promiseBar: {
    ariaLabel: string;
    items: readonly [PromiseItemCopy, PromiseItemCopy, PromiseItemCopy, PromiseItemCopy];
  };
  why: {
    title: string;
    subtitle: string;
    cards: readonly [WhyCardCopy, WhyCardCopy, WhyCardCopy, WhyCardCopy];
  };
  sections: Record<ShowcaseSectionId, ShowcaseSectionCopy>;
  download: {
    eyebrow: string;
    title: string;
    subtitle: string;
    mirrorLink: {
      label: string;
      tooltip: string;
    };
    detectedBadge: string;
    platforms: {
      macos: PlatformDownloadCopy;
      windows: PlatformDownloadCopy;
      linux: PlatformDownloadCopy;
    };
    openSourceBar: {
      badge: string;
      text: string;
      githubLink: string;
      guideLink: string;
      installGuideLink: string;
      mcpGuideLink: string;
    };
  };
  conversion: {
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  footer: {
    copyright: string;
    downloadGuide: string;
    userGuide: string;
    quickStart: string;
    mcpGuide: string;
    github: string;
    communityForum: string;
    contact: string;
    privacyPolicy: string;
  };
  lightbox: {
    zoomHint: string;
    dialogAria: string;
    closeAria: string;
  };
}
