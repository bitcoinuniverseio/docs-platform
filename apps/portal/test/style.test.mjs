// House style, drift prevention, and asset hygiene, enforced in CI.
//
// Enforces:
//  1. No em dash character, anywhere.
//  2. Never the word "canonical" in prose (HTML rel="canonical" is allowed).
//  3. No placeholder strings (coming soon, TODO, TBD, lorem ipsum).
//  4. Zero active retired-domain or retired-invite URLs (zrunes.io,
//     forked-felines.art, bitcoinuniverse.github.io, retired Discord invites).
//  5. Every local /images/... reference exists in public/ and every <img> has
//     non-empty alt text.
//  6. Permanent Zordinals redirect rules remain present in public/.htaccess and
//     fallback page src/pages/products/zerdinals-and-zrunes.astro.
//  7. Every protocol in the registry has a plain sentence and a mark on disk.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const portalRoot = path.join(here, '..');
const roots = [path.join(portalRoot, 'src')];

const EM_DASH = '—';

const RETIRED_URL_PATTERNS = [
  { label: 'retired zrunes.io link', regex: /https?:\/\/(?:www\.)?zrunes\.io\b/i },
  { label: 'non-Universe Forked Felines reference', regex: /(?:forked[-_ ]?felines|forkedfelines)/i },
  { label: 'misspelled InScribe brand casing', regex: /\b[Ii]nScribe\b/ },
  { label: 'removed ANIMA/PATINA/TANDEM protocol reference', regex: /\b(?:anima|patina|tandem)\b/i },
  { label: 'old org bitcoinuniverse.github.io link', regex: /https?:\/\/bitcoinuniverse\.github\.io\b/i },
  { label: 'retired Discord invite', regex: /(?:discord\.gg\/(?:zxdPJq68qn|Auq977wfM8)|t\.co\/kO4JjSAesO)/i },
];

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(astro|md|mdx|ts|js|css)$/.test(entry)) out.push(full);
  }
  return out;
}

const files = roots.flatMap((root) => walk(root));
const problems = [];

for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const rel = path.relative(portalRoot, file);

  text.split('\n').forEach((line, index) => {
    const where = `${rel}:${index + 1}`;

    if (line.includes(EM_DASH)) {
      problems.push(`${where} uses an em dash: ${line.trim().slice(0, 90)}`);
    }

    const withoutAttribute = line.replace(/rel=["']canonical["']/g, '');
    if (/canonical/i.test(withoutAttribute)) {
      problems.push(`${where} uses the word "canonical": ${line.trim().slice(0, 90)}`);
    }

    if (/\b(coming soon|TODO|TBD|lorem ipsum)\b/i.test(line)) {
      problems.push(`${where} contains placeholder text: ${line.trim().slice(0, 90)}`);
    }

    for (const rule of RETIRED_URL_PATTERNS) {
      if (rule.regex.test(line)) {
        problems.push(`${where} contains ${rule.label}: ${line.trim().slice(0, 90)}`);
      }
    }
  });

  // Verify local /images/... assets exist on disk in public/.
  for (const match of text.matchAll(/["'`](\/images\/[A-Za-z0-9._/-]+)["'`]/g)) {
    const assetPath = path.join(portalRoot, 'public', match[1].replace(/^\//, ''));
    if (!existsSync(assetPath)) {
      problems.push(`${rel} references missing image asset ${match[1]}`);
    }
  }

  // Verify every <img> tag carries non-empty alt text.
  for (const match of text.matchAll(/<img\b[^>]*>/gi)) {
    const tag = match[0];
    const altMatch = tag.match(/\balt=["']([^"']*)["']/i);
    if (!altMatch || altMatch[1].trim().length < 5) {
      problems.push(`${rel} has an <img> without descriptive alt text: ${tag.slice(0, 90)}`);
    }
  }
}

// Verify Zordinals permanent redirect coverage.
const htaccessPath = path.join(portalRoot, 'public', '.htaccess');
if (!existsSync(htaccessPath)) {
  problems.push('public/.htaccess is missing');
} else {
  const htaccess = readFileSync(htaccessPath, 'utf8');
  if (!htaccess.includes('products/zerdinals-and-zrunes') || !htaccess.includes('/products/zordinals/')) {
    problems.push('public/.htaccess is missing the permanent /products/zerdinals-and-zrunes/ -> /products/zordinals/ redirect');
  }
}

const fallbackRedirect = path.join(portalRoot, 'src', 'pages', 'products', 'zerdinals-and-zrunes.astro');
if (!existsSync(fallbackRedirect)) {
  problems.push('src/pages/products/zerdinals-and-zrunes.astro fallback redirect page is missing');
}

// Verify every protocol can be drawn and described.
const registry = JSON.parse(
  readFileSync(path.join(portalRoot, '..', '..', 'packages', 'ecosystem-registry', 'data', 'protocols.json'), 'utf8')
).protocols;
const looks = readFileSync(path.join(portalRoot, 'src', 'lib', 'protocol-looks.ts'), 'utf8');
for (const { id, chain } of registry) {
  const look = looks.match(new RegExp(`^  '?${id}'?: \\{(.*)\\},$`, 'm'))?.[1];
  if (!look || !/says: (['"]).{8,}\1/.test(look)) {
    problems.push(`src/lib/protocol-looks.ts has no sentence for ${id}`);
    continue;
  }
  const mark = look.match(/mark: '([^']+)'/)?.[1] ?? `chain-${chain}.svg`;
  if (!existsSync(path.join(portalRoot, 'public', 'images', 'protocols', mark))) {
    problems.push(`${id} has no mark: public/images/protocols/${mark} is missing`);
  }
}

if (problems.length > 0) {
  console.error(`style: ${problems.length} violation(s)\n`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

console.log(`style: ${files.length} files clean (style, drift, assets, and redirects verified)`);
