import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ALL_SCREENSHOTS,
  HERO_APP_TABS,
  LOCALES,
  LOCALE_CODES,
  SHOWCASE_SECTIONS,
  SITE,
} from '../src/data/site.ts';
import { DICTIONARIES } from '../src/i18n/index.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const landingRoot = path.resolve(__dirname, '..');
const screenshotDir = path.join(landingRoot, 'public', 'images', 'screenshots');

const FORBIDDEN_TERMS = [
  'ATBCmder',
  'cmder.aitobox.com',
  'cmder@aitobox.com',
  'ATBPlayer',
  'player.aitobox.com',
  'PySide6',
  'Nuitka',
  'lxml',
];

function collectKeyShape(value, prefix = '') {
  if (Array.isArray(value)) {
    const keys = [`${prefix}[len=${value.length}]`];
    value.forEach((item, index) => {
      keys.push(...collectKeyShape(item, `${prefix}[${index}]`));
    });
    return keys;
  }
  if (value && typeof value === 'object') {
    return Object.keys(value)
      .sort()
      .flatMap((key) => collectKeyShape(value[key], prefix ? `${prefix}.${key}` : key));
  }
  return [prefix];
}

function collectLeafStrings(value, prefix = '') {
  if (typeof value === 'string') {
    return [{ path: prefix, value }];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => collectLeafStrings(item, `${prefix}[${index}]`));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      collectLeafStrings(child, prefix ? `${prefix}.${key}` : key)
    );
  }
  return [];
}

console.log('Validating ATBOffice landing page data and bilingual parity...');

// 1. Validate locale list completeness
assert.equal(LOCALES.length, 2, 'Expected exactly 2 locales (en, zh)');
assert.deepEqual(
  Object.keys(DICTIONARIES).sort(),
  [...LOCALE_CODES].sort(),
  'Dictionary keys must match LOCALE_CODES'
);

// 2. Validate site metadata
assert.equal(SITE.domain, 'https://office.aitobox.com');
assert.equal(SITE.appStoreUrl, 'https://apps.apple.com/app/atboffice/id6845010074');
assert.equal(SITE.githubUrl, 'https://github.com/aitobox/ATBOffice');
assert.equal(SITE.releasesUrl, 'https://github.com/aitobox/ATBOffice/releases/latest');
assert.equal(SITE.contactEmail, 'aitobox@outlook.com');
assert.equal(SITE.forumUrl, 'https://www.reddit.com/r/AIToBox/');
assert.equal(SITE.copyrightHolder, 'AIToBox.com');
assert.equal(SITE.copyrightUrl, 'https://aitobox.com/');

// 3. Validate all 10 screenshots exist on disk
assert.equal(ALL_SCREENSHOTS.length, 10, 'Expected 10 ATBOffice screenshots');
for (const filename of ALL_SCREENSHOTS) {
  const fullPath = path.join(screenshotDir, filename);
  assert.ok(fs.existsSync(fullPath), `Missing synced screenshot on disk: ${fullPath}`);
}

// 4. Validate deep structural key parity, tab coverage, non-empty strings, and forbidden terms
const canonicalShape = collectKeyShape(DICTIONARIES.en);

for (const lang of LOCALE_CODES) {
  const dict = DICTIONARIES[lang];
  const shape = collectKeyShape(dict);
  assert.deepEqual(shape, canonicalShape, `Schema key mismatch for locale '${lang}'`);

  // Verify hero app tabs
  for (const appTab of HERO_APP_TABS) {
    assert.ok(dict.hero.appTabs[appTab.id], `Missing hero appTab '${appTab.id}' in '${lang}'`);
  }

  // Verify every showcase section and tab ID exists in dictionary
  for (const section of SHOWCASE_SECTIONS) {
    const copySection = dict.sections[section.id];
    assert.ok(copySection, `Missing section '${section.id}' in '${lang}'`);
    for (const tab of section.tabs) {
      assert.ok(copySection.tabs[tab.id], `Missing tab '${tab.id}' in section '${section.id}' for '${lang}'`);
    }
  }

  // Verify copyright references AIToBox.com
  assert.ok(
    dict.footer.copyright.includes(SITE.copyrightHolder),
    `Footer copyright missing '${SITE.copyrightHolder}' in '${lang}': "${dict.footer.copyright}"`
  );

  // Verify all strings are non-empty and clean of forbidden terms
  const leaves = collectLeafStrings(dict);
  for (const { path: leafPath, value } of leaves) {
    assert.ok(value.trim().length > 0, `Empty string at ${lang}.${leafPath}`);
    for (const term of FORBIDDEN_TERMS) {
      assert.ok(
        !value.includes(term),
        `Forbidden term '${term}' found in ${lang}.${leafPath}: "${value}"`
      );
    }
  }
}

console.log(
  `Validation passed: ${LOCALE_CODES.length} locales, ${canonicalShape.length} schema paths, ${ALL_SCREENSHOTS.length} screenshots verified.`
);
