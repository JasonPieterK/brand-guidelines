// Takes screenshots of a brand document and reports layout faults. Exit code 1 if it finds one.
// Usage: node tools/shot.mjs <brand> <width> <light|dark> <output folder> [--root <folder that contains brands/>] [--page onepage.html]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { findChrome } from './chrome.mjs';

const CHAPTERS = ['brand', 'voice', 'logo', 'colour', 'type', 'layout', 'shape', 'icons', 'image', 'data',
  'components', 'patterns', 'motion', 'accessibility', 'applications', 'use'];
const args = process.argv.slice(2);
const option = (name, fallback) => {
  const i = args.indexOf(name);
  return i < 0 ? fallback : args.splice(i, 2)[1];
};
const root = path.resolve(option('--root', path.join(path.dirname(fileURLToPath(import.meta.url)), '..')));
const page = option('--page', 'guidelines.html');
const [brand, w, theme, outBase] = args;
const width = Number(w);
const html = path.join(root, 'brands', brand ?? '', page);
if (!outBase || !width || !['light', 'dark'].includes(theme)) {
  console.error('Usage: node tools/shot.mjs <brand> <width> <light|dark> <output folder> [--root <folder>] [--page <file>]');
  process.exit(1);
}
if (!fs.existsSync(html)) {
  console.error(`File not found: ${html}`);
  process.exit(1);
}
const out = path.join(path.resolve(outBase), `${brand}-${path.parse(page).name}-${width}-${theme}`);
fs.mkdirSync(out, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'brand-shot-'));
const chrome = spawn(findChrome(), ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
const errors = [];
try {
  const portFile = path.join(profile, 'DevToolsActivePort');
  let tab;
  for (let i = 0; i < 80 && !tab; i++) {
    await sleep(250);
    try {
      const port = fs.readFileSync(portFile, 'utf8').split('\n')[0];
      tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
    } catch { /* Chrome is not ready */ }
  }
  if (!tab) throw new Error('Chrome did not start in 20 seconds.');
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((r, no) => { ws.onopen = r; ws.onerror = no; });
  let id = 0;
  const waiting = {};
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id) waiting[m.id]?.(m);
    if (m.method === 'Runtime.exceptionThrown') errors.push(`script error: ${m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text}`);
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push(`console: ${m.params.entry.text} ${m.params.entry.url ?? ''}`);
    if (m.method === 'Network.requestWillBeSent' && /^http/.test(m.params.request.url)) errors.push(`external request: ${m.params.request.url}`);
  };
  const send = (method, params = {}) => new Promise((r, no) => {
    waiting[++id] = (m) => (m.error ? no(new Error(`${method}: ${m.error.message}`)) : r(m.result));
    ws.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;

  for (const d of ['Page', 'Runtime', 'Log', 'Network']) await send(`${d}.enable`);
  await send('Emulation.setDeviceMetricsOverride', { width, height: 1000, deviceScaleFactor: 1, mobile: width < 700 });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }, { name: 'prefers-reduced-motion', value: 'reduce' }] });
  await send('Page.navigate', { url: pathToFileURL(html).href });
  await sleep(2500);
  if (page === 'guidelines.html') await evaluate(`document.documentElement.dataset.theme = '${theme}'`);
  await sleep(600);

  const chapters = page === 'guidelines.html' ? CHAPTERS : [];
  const box = await evaluate(`(() => {
    const d = document.documentElement;
    const found = ${JSON.stringify(chapters)}.map((id) => {
      const e = document.getElementById(id);
      const r = e && (e.closest('section') ?? e).getBoundingClientRect();
      return { id, top: r ? r.top + scrollY : -1, height: r ? r.height : 0 };
    });
    return { found, height: d.scrollHeight, overflow: d.scrollWidth - d.clientWidth };
  })()`);
  if (box.overflow > 0) errors.push(`page is ${box.overflow} px wider than the window`);
  for (const c of box.found) if (c.top < 0) errors.push(`missing chapter: #${c.id}`);

  const save = async (name, y, height) => {
    const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 85, captureBeyondViewport: true, clip: { x: 0, y, width, height, scale: 1 } });
    fs.writeFileSync(path.join(out, `${name}.jpg`), Buffer.from(data, 'base64'));
  };
  await save('00-top', 0, Math.min(chapters.length ? 1000 : 2600, box.height));
  const step = width < 700 ? 3200 : 2600;
  for (const [n, c] of box.found.entries()) {
    if (c.top < 0) continue;
    for (let y = 0, part = 0; y < c.height; y += step, part++) {
      await save(`${String(n + 1).padStart(2, '0')}-${c.id}-${part}`, c.top + y, Math.min(step, c.height - y));
    }
  }
  ws.close();
} catch (e) {
  errors.push(e.message);
} finally {
  chrome.kill();
  await sleep(500);
  try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* the system cleans its temporary folder */ }
}
console.log(`${out}: ${errors.length} faults`);
for (const e of new Set(errors)) console.log(`  ${e}`);
process.exitCode = errors.length ? 1 : 0;
