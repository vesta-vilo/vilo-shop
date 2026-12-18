#!/usr/bin/env node
/**
 * Blog publisher. Run from anywhere: `node tools/blog-sync.mjs [YYYY-MM-DD]`.
 *
 * Every approved article is uploaded ahead of time and released by date in the browser:
 *
 * 1. Builds the page of every PUBLISHED or SCHEDULED guide article from its draft
 *    (`src/blog/_drafts/<slug>/article.html`) with its date filled in. A page whose date
 *    is still ahead gets a small inline script that sends visitors back to /blog/ until
 *    that date (US Pacific time).
 * 2. Rebuilds the card block of `src/blog/index.html`, newest first. Each card carries
 *    `data-release`; cards that are not due are `hidden` and `blog-filter.js` shows them
 *    once their date arrives.
 * 3. Marks SCHEDULED articles whose date has passed as PUBLISHED in the registry.
 *
 * It is idempotent. Re-run it after editing a draft or the registry. See src/blog/AGENT.md.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const blog = path.join(root, 'src', 'blog');
const registryPath = path.join(blog, 'registry.json');
const indexPath = path.join(blog, 'index.html');

const today =
  process.argv[2] ||
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date());
if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) throw new Error(`Bad date: ${today}`);

const human = (date) =>
  new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${date}T12:00:00Z`),
  );
const iso = (date) => `${date}T12:00:00Z`;

function fillDates(html, published, updated) {
  let out = html;
  // No separate "Updated" line when the article has not changed since publication.
  if (published === updated) {
    out = out.replace(/\n[ \t]*<span>Updated <time datetime="{{UPDATED_DATE}}">{{UPDATED_HUMAN}}<\/time><\/span>/, '');
  }
  return out
    .replaceAll('{{PUBLISHED_ISO}}', iso(published))
    .replaceAll('{{UPDATED_ISO}}', iso(updated))
    .replaceAll('{{PUBLISHED_DATE}}', published)
    .replaceAll('{{UPDATED_DATE}}', updated)
    .replaceAll('{{PUBLISHED_HUMAN}}', human(published))
    .replaceAll('{{UPDATED_HUMAN}}', human(updated));
}

function writeIfChanged(file, content) {
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === content) return false;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  return true;
}

const registry = JSON.parse(fs.readFileSync(registryPath, 'utf8'));
const guides = registry.articles.filter((a) => a.pillar);
const draftDir = (a) => path.join(blog, '_drafts', a.slug);
const dateOf = (a) => a.published_at || a.scheduled_for;
const log = [];

// Articles that go on the site: published ones, and scheduled ones whose draft is complete.
const bySlug = new Map(registry.articles.map((a) => [a.slug, a]));
const candidates = guides.filter(
  (a) => ['PUBLISHED', 'SCHEDULED'].includes(a.publication_status) && dateOf(a),
);
const uploaded = [];
for (const article of candidates) {
  const dir = draftDir(article);
  const problems = [];
  for (const file of ['article.html', 'card.html', 'meta.json']) {
    if (!fs.existsSync(path.join(dir, file))) problems.push(`missing ${file}`);
  }
  if (!fs.existsSync(path.join(root, 'public', 'images', 'blog', `${article.slug}.jpg`))) {
    problems.push('missing cover image');
  }
  if (!problems.length) {
    const html = fs.readFileSync(path.join(dir, 'article.html'), 'utf8');
    for (const [, slug] of html.matchAll(/href="\/blog\/([^"/#]+)\/?"/g)) {
      const target = bySlug.get(slug);
      // A link must point at a page that is out whenever this one is: released already,
      // or released no later than this article.
      if (!target) problems.push(`links to unknown /blog/${slug}/`);
      else if (target.pillar && !(dateOf(target) && (dateOf(target) <= dateOf(article) || dateOf(target) <= today))) {
        problems.push(`links to /blog/${slug}/, which is released later`);
      }
    }
  }
  if (problems.length) log.push(`HELD ${article.slug}: ${[...new Set(problems)].join('; ')}`);
  else uploaded.push(article);
}

// 3. Status follows the calendar.
for (const article of uploaded) {
  if (article.publication_status === 'SCHEDULED' && article.scheduled_for <= today) {
    article.publication_status = 'PUBLISHED';
    article.published_at = article.scheduled_for;
    article.updated_at = article.scheduled_for;
    const metaPath = path.join(draftDir(article), 'meta.json');
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
    Object.assign(meta, { publication_status: 'PUBLISHED', published_at: article.published_at, updated_at: article.updated_at });
    fs.writeFileSync(metaPath, `${JSON.stringify(meta, null, 2)}\n`);
    log.push(`PUBLISHED ${article.slug} (${article.published_at})`);
  }
}

// 1. Pages.
const gate = (date) =>
  `  <script>(function(d){var t=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles'}).format(new Date());if(t<d)location.replace('/blog/');})('${date}');</script>\n`;
for (const article of uploaded) {
  const date = dateOf(article);
  let html = fillDates(
    fs.readFileSync(path.join(draftDir(article), 'article.html'), 'utf8'),
    date,
    article.updated_at || date,
  );
  const left = html.match(/{{[A-Z_]+}}/g);
  if (left) throw new Error(`${article.slug}: unfilled placeholders ${[...new Set(left)].join(', ')}`);
  if (date > today) html = html.replace(/(<meta charset="UTF-8">\n)/, `$1${gate(date)}`);
  if (writeIfChanged(path.join(blog, article.slug, 'index.html'), html)) log.push(`page ${article.slug}`);
}

// 2. Index cards, newest first.
const number = (a) => Number(a.article_id.match(/(\d+)$/)[1]);
const cards = [...uploaded]
  .sort((a, b) => dateOf(b).localeCompare(dateOf(a)) || number(b) - number(a))
  .map((a) => {
    const date = dateOf(a);
    const card = fillDates(fs.readFileSync(path.join(draftDir(a), 'card.html'), 'utf8'), date, date)
      .trim()
      .replace('<a class="blog-post-card"', `<a class="blog-post-card" data-release="${date}"${date > today ? ' hidden' : ''}`);
    return card
      .split('\n')
      .map((line) => (line ? `        ${line}` : line))
      .join('\n');
  });

const index = fs.readFileSync(indexPath, 'utf8');
const start = '<!-- BLOG-CARDS:START (newest first) -->';
const end = '<!-- BLOG-CARDS:END -->';
const from = index.indexOf(start);
const to = index.indexOf(end);
if (from < 0 || to < 0) throw new Error('Card markers not found in src/blog/index.html');
const nextIndex = `${index.slice(0, from)}${start}\n${cards.join('\n')}\n        ${index.slice(to)}`;
if (writeIfChanged(indexPath, nextIndex)) log.push('index cards');

if (writeIfChanged(registryPath, `${JSON.stringify(registry, null, 2)}\n`)) log.push('registry');

const released = uploaded.filter((a) => dateOf(a) <= today).length;
console.log(`blog-sync ${today}: ${uploaded.length} uploaded, ${released} released, ${uploaded.length - released} waiting for their date`);
for (const line of log) console.log(`  ${line}`);
