#!/usr/bin/env node
/**
 * Sync canonical ATBOffice screenshots from ../docs/_shared/images/
 * into landing/public/images/screenshots/ as a single source of truth.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const landingRoot = path.resolve(__dirname, '..');
const srcDir = path.resolve(landingRoot, '..', 'docs', '_shared', 'images');
const destDir = path.resolve(landingRoot, 'public', 'images', 'screenshots');

const EXPECTED_FILES = [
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
];

if (!fs.existsSync(srcDir)) {
  console.error(`Error: Screenshot source directory not found: ${srcDir}`);
  process.exit(1);
}

fs.mkdirSync(destDir, { recursive: true });

let copied = 0;
for (const filename of EXPECTED_FILES) {
  const srcPath = path.join(srcDir, filename);
  const destPath = path.join(destDir, filename);
  if (!fs.existsSync(srcPath)) {
    console.error(`Error: Missing canonical screenshot: ${srcPath}`);
    process.exit(1);
  }
  fs.copyFileSync(srcPath, destPath);
  copied += 1;
}

console.log(`Synced ${copied} screenshots into ${path.relative(landingRoot, destDir)}`);
