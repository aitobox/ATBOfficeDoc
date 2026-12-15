import type { LocaleCode } from '../data/site';
import { en } from './en';
import { zh } from './zh';
import type { LandingCopy } from './types';

export const DICTIONARIES: Record<LocaleCode, LandingCopy> = {
  en,
  zh,
};

export function getCopy(lang: LocaleCode): LandingCopy {
  return DICTIONARIES[lang] ?? DICTIONARIES.en;
}
