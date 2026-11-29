import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { cp, lstat, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { basename, dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';
import { chromium } from 'playwright';

const root = resolve(fileURLToPath(new URL('../', import.meta.url)));
const output = resolve(root, process.argv[2] || '_site');
const placeholder = '__CV_PDF_VERSION__';
const digest = (value) => createHash('sha256').update(value).digest('hex');
const profileSource = await readFile(resolve(root, 'profile.js'), 'utf8');
const rendererSource = await readFile(resolve(root, 'profile-render.js'), 'utf8');

// Fail before publishing anything if the editable data or renderer is invalid.
new Script(profileSource, { filename: 'profile.js' });
new Script(rendererSource, { filename: 'profile-render.js' });
new Script(await readFile(resolve(root, 'script.js'), 'utf8'), { filename: 'script.js' });

// Build into a fresh, dedicated child directory; never delete user files.
assert.equal(dirname(output), root, 'Output must be a direct child of the website directory.');
assert.ok(basename(output).startsWith('_site'), 'Output name must start with _site.');
await mkdir(output, { recursive: true });
assert.equal((await readdir(output)).length, 0, 'Output is not empty. Use a fresh _site-prefixed directory.');

const excluded = new Set(['node_modules', 'scripts', 'tests', 'package.json', 'package-lock.json', 'README.md']);
for (const entry of await readdir(root, { withFileTypes: true })) {
  if ((entry.name.startsWith('.') && entry.name !== '.nojekyll') || entry.name.startsWith('_site') || excluded.has(entry.name)) continue;
  await cp(resolve(root, entry.name), resolve(output, entry.name), {
    recursive: true,
    filter: async (source) => {
      const name = basename(source);
      if (name === '.git' || name === 'node_modules') return false;
      assert.equal((await lstat(source)).isSymbolicLink(), false, 'Publishing symbolic links is not supported: ' + source);
      return true;
    },
  });
}

const commit = /^[a-f\d]{40,64}$/i.test(process.env.GITHUB_SHA || '') ? process.env.GITHUB_SHA : null;
const cvCSS = await readFile(resolve(root, 'cv.css'), 'utf8');
const cvHTML = await readFile(resolve(root, 'cv.html'), 'utf8');
const version = (commit || digest(profileSource + rendererSource + cvCSS + cvHTML)).slice(0, 12);
for (const file of ['index.html', 'cv.html', 'profile-render.js']) {
  const source = await readFile(resolve(output, file), 'utf8');
  assert.ok(source.includes(placeholder), 'Missing PDF cache-version placeholder in ' + file);
  await writeFile(resolve(output, file), source.replaceAll(placeholder, version));
}

const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.otf': 'font/otf', '.woff2': 'font/woff2', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.pdf': 'application/pdf',
};
const server = createServer(async (request, response) => {
  try {
    let pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (pathname.endsWith('/')) pathname += 'index.html';
    const file = resolve(output, '.' + pathname);
    if (!file.startsWith(output + sep)) { response.writeHead(403).end(); return; }
    const bytes = await readFile(file);
    response.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    response.end(bytes);
  } catch {
    response.writeHead(404).end('Not found');
  }
});
await new Promise((resolveReady, reject) => {
  server.once('error', reject);
  server.listen(0, '127.0.0.1', resolveReady);
});
const origin = 'http://127.0.0.1:' + server.address().port;
let browser;
try {
  const launch = { headless: true };
  if (process.env.CV_BROWSER_CHANNEL) launch.channel = process.env.CV_BROWSER_CHANNEL;
  browser = await chromium.launch(launch);
  const page = await browser.newPage({ viewport: { width: 1265, height: 1000 } });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400 && /\.(?:js|css|otf)(?:\?|$)/.test(response.url())) errors.push('Required asset failed: ' + response.url());
  });
  // Rendering needs only repository-local files, not external accounts/services.
  await page.route('**/*', (route) => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await page.goto(origin + '/cv.html', { waitUntil: 'networkidle' });
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(async () => {
    await Promise.all(['400', '700', 'italic'].map((style) => document.fonts.load(style + ' 12px "CV Termes"')));
    await document.fonts.ready;
  });
  const state = await page.evaluate(() => ({
    name: window.ACADEMIC_PROFILE?.name,
    heading: document.querySelector('.cv-header h1')?.textContent,
    errorVisible: document.querySelector('[data-load-error]')?.hidden === false,
    fontsReady: [...document.fonts].filter((face) => face.family.includes('CV Termes')).every((face) => face.status === 'loaded'),
  }));
  assert.ok(state.name && state.heading === state.name && !state.errorVisible, 'CV did not render the current profile.');
  assert.ok(state.fontsReady, 'The reference CV fonts did not load.');
  assert.deepEqual(errors, [], 'CV rendering failed.');
  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, displayHeaderFooter: false, tagged: true });
  assert.ok(pdf.length > 1024 && pdf.subarray(0, 5).toString() === '%PDF-', 'PDF generation failed.');
  await writeFile(resolve(output, 'cv.pdf'), pdf);
  await writeFile(resolve(output, 'cv-build.json'), JSON.stringify({
    sourceCommit: commit, version, profileSha256: digest(profileSource),
    pdfSha256: digest(pdf), generatedAt: new Date().toISOString(), file: 'cv.pdf',
  }, null, 2) + '\n');
  console.log(JSON.stringify({ output, pdf: 'cv.pdf', version, name: state.name }));
} finally {
  if (browser) await browser.close();
  await new Promise((resolveClosed) => server.close(resolveClosed));
}
