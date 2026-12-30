import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const OUT_DIR = join(process.cwd(), 'out');

const EXPECTED_ROUTES = [
  '/',
  '/v1/',
  '/v2/',
  '/v3/',
  '/about-us/',
  '/approach/',
  '/therapy/',
  '/therapy/anxiety/',
  '/therapy/depression/',
  '/therapy/trauma-ptsd/',
  '/therapy/phobias/',
  '/therapy/panic-attacks/',
  '/release-stress-detox-emotions-online-in-person-therapy/',
  '/relationship-marriage-counselling-online-in-person/',
  '/unlock-potential-with-life-coaching-online-in-person/',
  '/fertility-hypnotherapy-parenthood-melbourne/',
  '/chronic-pain-relief-hypnotherapy-melbourne/',
  '/lose-weight-be-healthy-hypnotherapy-melbourne/',
  '/boost-self-esteem-confidence-hypnotherapy-melbourne/',
  '/overcome-your-anxiety-depression/',
  '/overcome-your-phobia-and-panic-attacks/',
  '/fees/',
  '/book/',
  '/contact-us/',
  '/location/',
  '/faq/',
  '/privacy/',
  '/terms/',
  '/accessibility/',
];

const FORBIDDEN_STRINGS = [
  'decades of clinical',
  'guaranteed cure',
  '"@type":"Physician"',
  '"@type": "Physician"',
  'googletagmanager',
  'gtag(',
  'G-3XVVKXPYH7',
  'GT-T5N3PLXQ',
  '00_MASTER_PLAN',
  '13_CODEX_PROMPTS',
];

function walkFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

const errors = [];
const assert = (cond, msg) => {
  if (!cond) errors.push(msg);
};

assert(existsSync(OUT_DIR), 'out/ directory does not exist.');

// 1. Expected routes + 404.html
for (const route of EXPECTED_ROUTES) {
  const filePath = join(OUT_DIR, route === '/' ? 'index.html' : `${route.slice(1)}index.html`);
  assert(existsSync(filePath), `Missing exported route HTML: ${route} (${relative(process.cwd(), filePath)})`);
}
assert(existsSync(join(OUT_DIR, '404.html')), 'Missing out/404.html');

// 2. Media & robots.txt
assert(existsSync(join(OUT_DIR, 'media/dr-bandara-portrait.jpg')), 'Missing out/media/dr-bandara-portrait.jpg');
assert(existsSync(join(OUT_DIR, 'icon.png')), 'Missing out/icon.png');
const robotsPath = join(OUT_DIR, 'robots.txt');
assert(existsSync(robotsPath), 'Missing out/robots.txt');
if (existsSync(robotsPath)) {
  const robots = readFileSync(robotsPath, 'utf8');
  assert(robots.includes('Disallow: /'), 'out/robots.txt must contain Disallow: / for preview.');
}

// 3. No leaked docs files
const allFiles = walkFiles(OUT_DIR);
for (const file of allFiles) {
  const rel = relative(OUT_DIR, file);
  assert(!rel.includes('evolving-mindz') && !rel.includes('HOSTINGER_STATIC_DEPLOY'), `Private doc leaked into out/: ${rel}`);
}

// 4. HTML checks (forbidden strings, JSON-LD parsing, internal links)
const htmlFiles = allFiles.filter((f) => f.endsWith('.html'));
const textFiles = allFiles.filter((f) => f.endsWith('.html') || f.endsWith('.js'));

for (const file of textFiles) {
  const content = readFileSync(file, 'utf8');
  const lower = content.toLowerCase();
  const rel = relative(OUT_DIR, file);
  for (const forbidden of FORBIDDEN_STRINGS) {
    assert(!lower.includes(forbidden.toLowerCase()), `Forbidden string "${forbidden}" found in out/${rel}`);
  }
  assert(!lower.includes('testimonial'), `Forbidden word "testimonial" found in out/${rel}`);
}

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const rel = relative(OUT_DIR, file);

  // JSON-LD validation
  const ldMatches = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      errors.push(`Invalid JSON-LD in out/${rel}: ${e.message}`);
    }
  }

  // Internal href validation
  const hrefMatches = [...html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/g)];
  for (const m of hrefMatches) {
    const target = m[1];
    if (target.startsWith('/_next/') || target === '/icon.png' || target.startsWith('/media/')) {
      const assetPath = join(OUT_DIR, target.slice(1));
      assert(existsSync(assetPath), `Broken internal asset link "${target}" in out/${rel}`);
    } else if (target === '/') {
      assert(existsSync(join(OUT_DIR, 'index.html')), `Broken root link in out/${rel}`);
    } else {
      const normalized = target.endsWith('/') ? `${target.slice(1)}index.html` : `${target.slice(1)}/index.html`;
      const directFile = target.slice(1);
      assert(
        existsSync(join(OUT_DIR, normalized)) || existsSync(join(OUT_DIR, directFile)),
        `Broken internal link "${target}" in out/${rel}`
      );
    }
  }
}

// 5. Key factual checks
const homeHtml = readFileSync(join(OUT_DIR, 'index.html'), 'utf8');
assert(homeHtml.toLowerCase().includes('noindex'), 'out/index.html missing noindex robots meta.');
for (const v of ['/v1/', '/v2/', '/v3/']) {
  assert(homeHtml.includes(`href="${v}"`), `out/index.html missing style chooser link to ${v}`);
}

for (const v of ['v1', 'v2', 'v3']) {
  const vHtml = readFileSync(join(OUT_DIR, `${v}/index.html`), 'utf8');
  assert(/fetchpriority="high"/i.test(vHtml), `out/${v}/index.html missing fetchpriority="high" on hero portrait.`);
  assert(vHtml.includes('width="480"') && vHtml.includes('height="640"'), `out/${v}/index.html missing explicit portrait dimensions.`);
  for (const required of ['$180', '0423 390 134', 'Wheelers Hill', 'Sinhala']) {
    assert(vHtml.includes(required), `out/${v}/index.html missing required content "${required}".`);
  }
}

const aboutHtml = readFileSync(join(OUT_DIR, 'about-us/index.html'), 'utf8');
assert(aboutHtml.includes('MPhil in Sociology'), 'out/about-us/index.html missing corrected "MPhil in Sociology".');
assert(aboutHtml.includes('PhD in Education'), 'out/about-us/index.html missing "PhD in Education".');
assert(aboutHtml.includes('2018'), 'out/about-us/index.html missing clinical practice start year 2018.');

const feesHtml = readFileSync(join(OUT_DIR, 'fees/index.html'), 'utf8');
for (const price of ['$180', '$200', '$300', '$90', '$100', '$150']) {
  assert(feesHtml.includes(price), `out/fees/index.html missing expected fee amount ${price}.`);
}

if (errors.length > 0) {
  console.error(`FAIL (${errors.length} issue(s)):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(`PASS: Verified ${EXPECTED_ROUTES.length} routes + 404.html, ${htmlFiles.length} HTML files, JSON-LD, links, media, robots.txt, and clinical/privacy guardrails.`);
