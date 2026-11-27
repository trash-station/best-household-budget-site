// Take JarLedger's screenshots: real renders of the site's own code in Chromium.
// Serves app/ on 127.0.0.1, opens each route at its viewport, waits for the page
// to settle, and saves a JPEG. Run from the entry directory:
//   node shots.mjs
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';

const require = createRequire('/home/hatch/workspace/pr-social-worker/browser/package.json');
const { chromium } = require('playwright-core');

const SHOTS = JSON.parse(readFileSync(new URL('./shots.json', import.meta.url), 'utf8'));
const PORT = 8123;

const server = spawn(process.execPath, ['serve.ts', '--port', String(PORT)], {
  cwd: new URL('.', import.meta.url).pathname,
  stdio: 'pipe',
});
await new Promise((r) => setTimeout(r, 1500));

const browser = await chromium.launch({
  executablePath: '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome',
  args: ['--no-sandbox', '--force-device-scale-factor=1'],
});
const errors = [];
try {
  for (const shot of SHOTS) {
    const ctx = await browser.newContext({ viewport: shot.viewport, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    page.on('console', (m) => { if (m.type() === 'error') errors.push(shot.file + ': ' + m.text()); });
    page.on('pageerror', (e) => errors.push(shot.file + ': ' + String(e)));
    await page.goto(`http://127.0.0.1:${PORT}/index.html${shot.path}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    await page.screenshot({ path: `screenshots/${shot.file}`, type: 'jpeg', quality: 82 });
    await ctx.close();
    console.log('shot', shot.file, shot.viewport.width + 'x' + shot.viewport.height);
  }
} finally {
  await browser.close();
  server.kill();
}
console.log(errors.length ? 'CONSOLE/PAGE ERRORS:\n' + errors.join('\n') : 'no console or page errors');
