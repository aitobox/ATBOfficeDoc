import type { LocaleCode } from '../data/site';
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { ja } from './ja';
import { ko } from './ko';
import { pt } from './pt';
import { ru } from './ru';
import type { LandingCopy } from './types';
import { zh } from './zh';
import { zhHant } from './zh-hant';

export const DICTIONARIES: Record<LocaleCode, LandingCopy> = {
  en,
  zh,
  'zh-hant': zhHant,
  de,
  es,
  fr,
  it,
  ja,
  ko,
  pt,
  ru,
};

export function getCopy(lang: LocaleCode): LandingCopy {
  return DICTIONARIES[lang] ?? DICTIONARIES.en;
}
