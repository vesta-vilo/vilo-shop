#!/usr/bin/env node
/**
 * Blog publisher. Run from anywhere: `node tools/blog-sync.mjs [YYYY-MM-DD]`.
 *
 * 1. Publishes every registry article whose status is SCHEDULED and whose `scheduled_for`
 *    date has arrived (date in America/Los_Angeles, or the date passed as an argument).
 * 2. Rebuilds the page of every PUBLISHED guide article from its draft
 *    (`src/blog/_drafts/<slug>/article.html`) with the dates in the registry.
 * 3. Rebuilds the card block of `src/blog/index.html`, newest first.
 *
 * It is idempotent: running it again on the same day changes nothing. The daily GitHub
 * Actions run calls it before the build and commits what changed. See src/blog/AGENT.md.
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
const log = [];

// 1. Publish what is due. An article may only link to pages that are live once it is
//    published, so due articles go out oldest first and a broken link holds one back.
const live = new Set(registry.articles.filter((a) => a.publication_status === 'PUBLISHED').map((a) => a.slug));
const due = guides
  .filter((a) => a.publication_status === 'SCHEDULED' && a.scheduled_for && a.scheduled_for <= today)
  .sort((a, b) => a.scheduled_for.localeCompare(b.scheduled_for));

for (const article of due) {
  const dir = draftDir(article);
  const problems = [];
  for (const file of ['article.html', 'card.html', 'meta.json']) {
    if (!fs.existsSync(path.join(dir, file))) problems.push(`missing ${file}`);
  }
  if (!problems.length) {
    const html = fs.readFileSync(path.join(dir, 'article.html'), 'utf8');
    for (const [, slug] of html.matchAll(/href="\/blog\/([^"/#]+)\/?"/g)) {
      if (slug !== article.slug && !live.has(slug)) problems.push(`links to unpublished /blog/${slug}/`);
    }
    if (!fs.existsSync(path.join(root, 'public', 'images', 'blog', `${article.slug}.jpg`))) {
      problems.push('missing cover image');
    }
  }
  if (problems.length) {
    log.push(`HELD ${article.slug}: ${[...new Set(problems)].join('; ')}`);
    continue;
  }

  article.publication_status = 'PUBLISHED';
  article.published_at = article.scheduled_for;
  article.updated_at = article.scheduled_for;
  live.add(article.slug);

  const metaPath = path.join(dir, 'meta.json');
  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  meta.publication_status = 'PUBLISHED';
  meta.published_at = article.published_at;
  meta.updated_at = article.updated_at;
  meta.versions = [
    ...(meta.versions || []),
    { version: 1, date: article.published_at, reason: 'Scheduled publication', reviewer: null },
  ];
  fs.writeFileSync(metaPath, `${JSON.stringify(meta, null, 2)}\n`);
  log.push(`PUBLISHED ${article.slug} (${article.published_at})`);
}

// 2. Pages of published guide articles.
const published = guides.filter((a) => a.publication_status === 'PUBLISHED' && a.published_at);
for (const article of published) {
  const source = path.join(draftDir(article), 'article.html');
  if (!fs.existsSync(source)) continue;
  const html = fillDates(fs.readFileSync(source, 'utf8'), article.published_at, article.updated_at || article.published_at);
  const left = html.match(/{{[A-Z_]+}}/g);
  if (left) throw new Error(`${article.slug}: unfilled placeholders ${[...new Set(left)].join(', ')}`);
  if (writeIfChanged(path.join(blog, article.slug, 'index.html'), html)) log.push(`page ${article.slug}`);
}

// 3. Index cards, newest first.
const number = (a) => Number(a.article_id.match(/(\d+)$/)[1]);
const cards = published
  .filter((a) => fs.existsSync(path.join(draftDir(a), 'card.html')))
  .sort((a, b) => b.published_at.localeCompare(a.published_at) || number(b) - number(a))
  .map((a) => {
    const card = fillDates(fs.readFileSync(path.join(draftDir(a), 'card.html'), 'utf8'), a.published_at, a.published_at);
    return card
      .trim()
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

const nextRegistry = `${JSON.stringify(registry, null, 2)}\n`;
if (writeIfChanged(registryPath, nextRegistry)) log.push('registry');

const waiting = guides.filter((a) => a.publication_status === 'SCHEDULED').length;
console.log(`blog-sync ${today}: ${published.length} published, ${waiting} scheduled`);
for (const line of log) console.log(`  ${line}`);
