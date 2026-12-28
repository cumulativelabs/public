import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist', import.meta.url));
const requiredFiles = [
  'index.html',
  'robots.txt',
  'visuals/glass-c.webp',
  'sitemap.xml',
  'site.webmanifest',
  'brand/cumulative-labs-horizontal.svg',
  'brand/cumulative-labs-symbol.svg',
  'favicons/favicon.svg',
  'favicons/apple-touch-icon.png',
  'og/cumulative-labs-og.jpg',
];

const failures = [];
const html = await readFile(join(dist, 'index.html'), 'utf8');

for (const text of [
  '<meta name="color-scheme" content="only light"',
  '<meta name="theme-color" content="#ffffff"',
  'id="glass-paper"',
  '<h1',
  'Building Cumulative OS',
  'Complex underneath.',
  'Simple in the hand.',
  'We’re building an AI operating system that brings together human judgment, machine intelligence, and real-world execution. Designed to grow more capable as your business does.',
  '/brand/cumulative-labs-symbol.svg',
  'Intelligence that compounds.',
  '/visuals/glass-c.webp',
  '<footer',
]) {
  if (!html.includes(text)) failures.push(`Prerendered HTML is missing: ${text}`);
}

const description = 'Cumulative Labs is building Cumulative OS, an AI operating system that brings together human judgment, machine intelligence, and real-world execution.';
for (const field of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
  const tag = html.match(/<meta\b[^>]*>/g)?.find((meta) => meta.includes(field));
  if (!tag?.includes(`content="${description}"`)) failures.push(`Unexpected description for ${field}`);
}

for (const text of [
  'team’s notes, decisions and job history',
  'Building quietly',
  'See What We’re Building',
  'Private Research System',
  'League Vector',
  'Contact Cumulative Labs',
]) {
  if (html.includes(text)) failures.push(`Glass homepage still contains retired live copy: ${text}`);
}

for (const file of requiredFiles) {
  try {
    const info = await stat(join(dist, file));
    if (!info.isFile() || info.size === 0) failures.push(`${file} is missing or empty`);
  } catch {
    failures.push(`${file} is missing`);
  }
}

const textFiles = [];
async function walk(directory) {
  for (const entry of await readdir(directory)) {
    const path = join(directory, entry);
    const info = await stat(path);
    if (info.isDirectory()) await walk(path);
    else if (/\.(?:html|js|css|svg|xml|txt|webmanifest)$/.test(path)) textFiles.push(path);
  }
}

await walk(dist);
const output = (await Promise.all(textFiles.map((file) => readFile(file, 'utf8')))).join('\n');

for (const text of [
  'Cumulative Labs',
  'Building Cumulative OS',
  'Complex underneath.',
  'Simple in the hand.',
]) {
  if (!output.includes(text)) failures.push(`Production output is missing required text: ${text}`);
}

for (const text of [
  ['href=', '"#"'].join(''),
  ['lorem', 'ipsum'].join(' '),
]) {
  if (output.toLowerCase().includes(text.toLowerCase())) {
    failures.push(`Production output contains prohibited text: ${text}`);
  }
}

if (failures.length > 0) {
  console.error('Build validation failed:\n' + failures.map((failure) => `- ${failure}`).join('\n'));
  process.exit(1);
}

console.log(`Glass homepage build validation passed across ${textFiles.length} text assets.`);
