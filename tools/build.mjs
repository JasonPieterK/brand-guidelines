// tokens.json -> tokens.css + theme.ts, contrast check, PDF export. No dependencies.
// Usage: node tools/build.mjs [--check | --report <brand> | --pdf [brand]] [--root <folder that contains brands/>]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { findChrome } from './chrome.mjs';

const args = process.argv.slice(2);
const skill = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rootAt = args.indexOf('--root');
const root = rootAt < 0 ? skill : path.resolve(args.splice(rootAt, 2)[1] ?? '');
const brandsDir = path.join(root, 'brands');
const BRANDS = !fs.existsSync(brandsDir) ? [] : fs.readdirSync(brandsDir)
  .filter((d) => fs.existsSync(path.join(brandsDir, d, 'tokens.json')));
// Every brand, in every project, has the same keys as this one.
const KEY_MODEL = path.join(skill, 'brands', 'tonic', 'tokens.json');
const MODES = ['light', 'dark'];
const STATUS = ['success', 'warning', 'danger', 'info'];
const SURFACES = ['bg', 'surface', 'surfaceRaised', 'surfaceSunken'];
const SEMANTIC = [...SURFACES, 'text', 'textMuted', 'textOnAccent', 'accent', 'accentPressed',
  'accentText', 'border', 'borderStrong', 'focus',
  ...STATUS.flatMap((s) => [s, `${s}Surface`, `${s}Text`]),
  'overlay', ...[1, 2, 3, 4, 5, 6].map((n) => `chart${n}`)];

const read = (slug) => JSON.parse(fs.readFileSync(path.join(brandsDir, slug, 'tokens.json'), 'utf8'));

// "{moss.600}" -> HEX, "{moss.600/0.6}" -> rgba()
function colour(value, primitive) {
  const m = /^\{([\w-]+)\.([\w-]+)(?:\/([\d.]+))?\}$/.exec(value);
  const hex = m && primitive[m[1]]?.[m[2]];
  if (!hex) throw new Error(`reference does not resolve: ${value}`);
  if (m[3] === undefined) return hex;
  return `rgba(${rgb(hex).join(', ')}, ${Number(m[3])})`;
}

function rgb(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`need an opaque #RRGGBB colour, got: ${hex}`);
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

function resolve(t) {
  const c = (v) => colour(v, t.primitive);
  const map = (o, f) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, f(v)]));
  return {
    ...t,
    semantic: map(t.semantic, (mode) => map(mode, c)),
    gradient: map(t.gradient, (g) => ({
      ...g, textColor: c(g.textColor), stops: g.stops.map((s) => ({ ...s, color: c(s.color) })),
    })),
  };
}

// ---- contrast ----
function luminance([r, g, b]) {
  const [x, y, z] = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * x + 0.7152 * y + 0.0722 * z;
}
function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
function sample(stops, at) {
  const j = stops.findIndex((s) => s.at >= at);
  if (j === 0) return rgb(stops[0].color);
  if (j < 0) return rgb(stops[stops.length - 1].color);
  const a = stops[j - 1], b = stops[j], f = (at - a.at) / (b.at - a.at), end = rgb(b.color);
  return rgb(a.color).map((v, i) => v + (end[i] - v) * f);
}

function contrast(r) {
  const rows = [];
  const add = (mode, fg, bg, fgRgb, bgRgb, min) => {
    const value = ratio(fgRgb, bgRgb);
    rows.push({ mode, pair: `${fg} on ${bg}`, ratio: Math.floor(value * 100) / 100, min, pass: value >= min });
  };
  for (const mode of MODES) {
    const s = r.semantic[mode];
    const test = (fg, bg, min) => add(mode, fg, bg, rgb(s[fg]), rgb(s[bg]), min);
    for (const fg of ['text', 'textMuted']) for (const bg of SURFACES) test(fg, bg, 4.5);
    for (const bg of ['accent', 'accentPressed']) test('textOnAccent', bg, 4.5);
    for (const bg of ['bg', 'surface']) test('accentText', bg, 4.5);
    for (const st of STATUS) test(`${st}Text`, `${st}Surface`, 4.5);
    test('focus', 'bg', 3);
    test('borderStrong', 'bg', 3);
    if (!r.meta.accentNeedsEdge) test('accent', 'bg', 3);
    for (let n = 1; n <= 6; n++) test(`chart${n}`, 'surface', 3);
  }
  for (const [name, g] of Object.entries(r.gradient)) {
    const [from, to] = g.textZone;
    // Every 1% of the zone plus the stops in it (hard stops have two colours at one point).
    const points = g.stops.filter((s) => s.at >= from && s.at <= to).map((s) => rgb(s.color));
    for (let at = from; at < to; at++) points.push(sample(g.stops, at));
    points.push(sample(g.stops, to));
    const worst = points.reduce((a, b) => (ratio(rgb(g.textColor), a) <= ratio(rgb(g.textColor), b) ? a : b));
    add('both', 'textColor', `gradient ${name} [${from}-${to}%]`, rgb(g.textColor), worst, 4.5);
  }
  return rows;
}

// ---- structure ----
// Ramp names, recipe names and font axes are brand-specific; everything else must match.
function keyPaths(t) {
  const out = [];
  const walk = (o, at) => {
    for (const [k, v] of Object.entries(o)) {
      const p = at ? `${at}.${k}` : k;
      out.push(p);
      if (v && typeof v === 'object' && !Array.isArray(v) && !['primitive', 'gradient'].includes(p) && k !== 'variation') walk(v, p);
    }
  };
  walk(t, '');
  return out;
}

function structureErrors(slug, t) {
  const errors = [];
  for (const mode of MODES) {
    for (const key of SEMANTIC) if (!(key in t.semantic[mode])) errors.push(`missing semantic.${mode}.${key}`);
  }
  if (t.meta.slug !== slug) errors.push(`meta.slug is not "${slug}"`);
  for (const [role, f] of Object.entries(t.font)) {
    if (!fs.existsSync(path.join(brandsDir, slug, f.file))) errors.push(`font.${role}.file not found: ${f.file}`);
  }
  for (const [name, s] of Object.entries(t.type)) {
    if (!t.font[s.font]?.weights.includes(s.weight)) errors.push(`type.${name}: weight ${s.weight} is not in font.${s.font}.weights`);
  }
  if (t.type.body.size < 16) errors.push('type.body is smaller than 16');
  if (t.type.caption.size < 13) errors.push('type.caption is smaller than 13');
  if (t.layout.touchTarget < 44) errors.push('layout.touchTarget is smaller than 44');
  for (const [name, g] of Object.entries(t.gradient)) {
    for (const key of ['stops', 'textColor', 'textZone', 'meaning']) if (!(key in g)) errors.push(`missing gradient.${name}.${key}`);
    if (!('angle' in g) && !('centre' in g)) errors.push(`gradient.${name} needs angle or centre`);
  }
  return errors;
}

// ---- output ----
const kebab = (s) => s.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
const NOTE = 'Generated by tools/build.mjs from tokens.json. Do not edit.';

function css(r) {
  const decl = (name, value) => `  --${name}: ${value};`;
  const each = (o, f) => Object.entries(o).flatMap(([k, v]) => f(kebab(k), v));
  const block = (selector, lines) => `${selector} {\n${lines.join('\n')}\n}`;
  const mode = (m) => [`  color-scheme: ${m};`, ...each(r.semantic[m], (k, v) => [decl(`color-${k}`, v)])];

  const faces = new Map();
  for (const f of Object.values(r.font)) {
    const face = faces.get(f.file) ?? { family: f.family, weights: [] };
    face.weights.push(...f.weights);
    faces.set(f.file, face);
  }
  const fontFaces = [...faces].map(([file, f]) => block('@font-face', [
    `  font-family: "${f.family}";`,
    `  src: url("${file}") format("woff2");`,
    `  font-weight: ${Math.min(...f.weights)} ${Math.max(...f.weights)};`,
    '  font-display: swap;',
  ]));

  const base = [
    ...each(r.primitive, (ramp, steps) => each(steps, (step, v) => [decl(`${ramp}-${step}`, v)])),
    ...each(r.font, (role, f) => [
      decl(`font-${role}`, `"${f.family}", ${f.fallback}`),
      decl(`font-${role}-variation`, Object.entries(f.variation).map(([a, v]) => `"${a}" ${v}`).join(', ') || 'normal'),
    ]),
    ...each(r.type, (step, s) => [
      decl(`type-${step}-size`, `${s.size / 16}rem`),
      decl(`type-${step}-line`, `${s.line / 16}rem`),
      decl(`type-${step}-weight`, s.weight),
      decl(`type-${step}-tracking`, `${s.tracking}px`),
      decl(`type-${step}-font`, `var(--font-${s.font})`),
    ]),
    ...each(r.space, (k, v) => [decl(`space-${k}`, `${v}px`)]),
    ...each(r.radius, (k, v) => [decl(`radius-${k}`, `${v}px`)]),
    ...each(r.border, (k, v) => [decl(`border-${k}`, `${v}px`)]),
    ...each(r.elevation, (k, v) => [decl(`elevation-${k}`, v.web)]),
    ...each(r.blur, (k, v) => [decl(`blur-${k}`, `${v}px`)]),
    ...each(r.motion.duration, (k, v) => [decl(`duration-${k}`, `${v}ms`)]),
    ...each(r.motion.curve, (k, v) => [decl(`ease-${k}`, `cubic-bezier(${v.join(', ')})`)]),
    ...each(r.layout.breakpoint, (k, v) => [decl(`breakpoint-${k}`, `${v}px`)]),
    ...each(r.layout.margin, (k, v) => [decl(`margin-${k}`, `${v}px`)]),
    ...each(r.layout.gutter, (k, v) => [decl(`gutter-${k}`, `${v}px`)]),
    decl('content-max', `${r.layout.maxContent}px`),
    decl('tab-bar-height', `${r.layout.tabBarHeight}px`),
    decl('touch-target', `${r.layout.touchTarget}px`),
    ...each(r.gradient, (name, g) => {
      const stops = g.stops.map((s) => `${s.color} ${s.at}%`).join(', ');
      const image = 'angle' in g
        ? `linear-gradient(${g.angle}deg, ${stops})`
        : `radial-gradient(circle farthest-corner at ${g.centre[0]}% ${g.centre[1]}%, ${stops})`;
      return [decl(`gradient-${name}`, image), decl(`gradient-${name}-text`, g.textColor)];
    }),
  ];

  const first = r.meta.defaultMode;
  const other = first === 'light' ? 'dark' : 'light';
  const system = block(`@media (prefers-color-scheme: ${other})`, [
    block('  :root:not([data-theme])', mode(other).map((l) => `  ${l}`)).replace(/\n}$/, '\n  }'),
  ]);
  return [
    `/* ${NOTE} */`, ...fontFaces, block(':root', [...base, ...mode(first)]), system,
    ...MODES.map((m) => block(`[data-theme="${m}"]`, mode(m))),
  ].join('\n\n') + '\n';
}

function theme(r) {
  const { semantic, ...rest } = r;
  return `// ${NOTE}\nexport const theme = ${JSON.stringify({ ...rest, color: semantic }, null, 2)} as const;\n\nexport type Theme = typeof theme;\n`;
}

const outputs = (r) => ({ 'tokens.css': css(r), 'theme.ts': theme(r) });

// ---- commands ----
function build(check) {
  const errors = [];
  const expected = keyPaths(JSON.parse(fs.readFileSync(KEY_MODEL, 'utf8')));
  for (const slug of BRANDS) {
    try {
      const t = read(slug);
      const keys = keyPaths(t);
      for (const k of expected) if (!keys.includes(k)) errors.push(`${slug}: missing key ${k}`);
      for (const k of keys) if (!expected.includes(k)) errors.push(`${slug}: extra key ${k} (not in tonic)`);
      errors.push(...structureErrors(slug, t).map((e) => `${slug}: ${e}`));
      const r = resolve(t);
      for (const row of contrast(r)) {
        if (!row.pass) errors.push(`${slug}: contrast ${row.mode} ${row.pair} is ${row.ratio}, minimum ${row.min}`);
      }
      for (const [name, text] of Object.entries(outputs(r))) {
        const file = path.join(brandsDir, slug, name);
        if (!check) fs.writeFileSync(file, text);
        else if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n') !== text) {
          errors.push(`${slug}: ${name} is not current. Run: node tools/build.mjs`);
        }
      }
    } catch (e) {
      errors.push(`${slug}: ${e.message}`);
    }
  }
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exit(1);
  }
  console.log(check ? `Check passed: ${BRANDS.length} brands.` : `Built: ${BRANDS.length} brands.`);
}

// guidelines.html -> guidelines.pdf, onepage.html -> <brand>-one-page.pdf
async function pdf(only) {
  const chrome = findChrome();
  const jobs = (only ? [only] : BRANDS).flatMap((slug) => [['guidelines.html', 'guidelines.pdf'], ['onepage.html', `${slug}-one-page.pdf`]]
    .map(([from, to]) => [path.join(brandsDir, slug, from), path.join(brandsDir, slug, to)])
    .filter(([from]) => fs.existsSync(from)));
  if (!jobs.length) fail('No guidelines.html or onepage.html found.');
  const print = async ([html, out]) => {
    // A private profile stops an open Chrome window from taking over the headless run.
    const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'brand-pdf-'));
    const before = fs.existsSync(out) ? fs.statSync(out).mtimeMs : 0;
    try {
      await promisify(execFile)(chrome, ['--headless=new', '--disable-gpu', `--user-data-dir=${profile}`, '--virtual-time-budget=10000',
        '--no-pdf-header-footer', `--print-to-pdf=${out}`, pathToFileURL(html).href], { timeout: 120000 });
    } finally {
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    }
    if (!fs.existsSync(out) || fs.statSync(out).mtimeMs === before) fail(`Chrome did not write ${out}`);
    const pages = fs.readFileSync(out, 'latin1').match(/\/Type\s*\/Page\b(?!s)/g)?.length ?? 0;
    console.log(`${out} (${pages} pages)`);
    if (out.endsWith('-one-page.pdf') && pages !== 1) fail(`${out} has ${pages} pages, it must have 1`);
  };
  // Three at a time: each job starts its own Chrome.
  while (jobs.length) {
    const failed = (await Promise.allSettled(jobs.splice(0, 3).map(print))).find((x) => x.status === 'rejected');
    if (failed) throw failed.reason;
  }
}

function fail(message) {
  throw new Error(message);
}

const [flag, arg] = args;
try {
  if (!BRANDS.length) fail(`No brands/<brand>/tokens.json found in ${root}`);
  if (arg && !BRANDS.includes(arg)) fail(`Unknown brand "${arg}". Use one of: ${BRANDS.join(', ')}`);
  if (!flag) build(false);
  else if (flag === '--check') build(true);
  else if (flag === '--pdf') await pdf(arg);
  else if (flag === '--report' && arg) console.log(JSON.stringify(contrast(resolve(read(arg))), null, 2));
  else fail('Usage: node tools/build.mjs [--check | --report <brand> | --pdf [brand]] [--root <folder>]');
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
