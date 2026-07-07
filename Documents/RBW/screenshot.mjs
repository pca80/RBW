/**
 * Usage: node screenshot.mjs <url> [label]
 * Saves to ./temporary screenshots/screenshot-N[-label].png
 */
import { existsSync, mkdirSync, readdirSync } from 'fs';
import { join, resolve } from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const OUT_DIR   = join(__dirname, 'temporary screenshots');

if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });

// Find next auto-increment index
let maxN = 0;
try {
  readdirSync(OUT_DIR).forEach(f => {
    const m = f.match(/^screenshot-(\d+)/);
    if (m) maxN = Math.max(maxN, parseInt(m[1], 10));
  });
} catch { /* dir empty */ }

const url   = process.argv[2] ?? 'http://localhost:3000';
const label = process.argv[3] ?? '';
const n     = maxN + 1;
const fname = label ? `screenshot-${n}-${label}.png` : `screenshot-${n}.png`;
const outPath = join(OUT_DIR, fname);

// Locate puppeteer — try several common install paths
const candidates = [
  join(__dirname, 'node_modules', 'puppeteer'),
  'C:/Users/nateh/AppData/Local/Temp/puppeteer-test/node_modules/puppeteer',
  join(process.env.APPDATA ?? '', '../Local/Temp/puppeteer-test/node_modules/puppeteer'),
  join(process.env.USERPROFILE ?? '', 'AppData/Local/Temp/puppeteer-test/node_modules/puppeteer'),
];

let puppeteer;
const req = createRequire(import.meta.url);
for (const c of candidates) {
  const abs = resolve(c);
  if (existsSync(abs)) {
    try { puppeteer = req(abs); break; } catch { /* try next */ }
  }
}

if (!puppeteer) {
  // Try global require as last resort
  try { puppeteer = req('puppeteer'); } catch { /* not global */ }
}

if (!puppeteer) {
  console.error('Puppeteer not found. Install with:\n  npm install puppeteer');
  process.exit(1);
}

const browser = await puppeteer.launch({
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
await new Promise(r => setTimeout(r, 800)); // let fonts render
await page.screenshot({ path: outPath });
await browser.close();

console.log(`Saved: ${outPath}`);
