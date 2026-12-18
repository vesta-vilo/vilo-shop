# Vilo Blog Agent Playbook

Operating manual for any agent (or person) that plans, researches, writes, checks or publishes
articles under `src/blog/`. It is the Vilo GEO & Content Growth System v3.0, adapted to this
repository. Market: United States. Language: English. Brand: Vilo.

Read the whole file before you touch an article. Sections 1 to 3 are the hard rules and the
repo mechanics; sections 4 to 14 are the strategy they come from.

## 1. Hard rules

These override everything else, including quality scores and publishing targets.

1. **Research first, write second, verify third, publish fourth, measure continuously.** Never
   write an article to fill a quota. If the research is incomplete, the status is
   `RESEARCH_REQUIRED` and the article waits.
2. **An agent never approves its own article.** The highest status an agent may set is
   `DRAFT_READY`. Only a human moves an article to `APPROVED_FOR_PUBLISHING`.
3. **Only human-approved content becomes a public page.** In this repo a page is public the
   moment `src/blog/<slug>/index.html` is on `main`. So drafts live in `src/blog/_drafts/`
   and are never named `index.html`.
4. **Never fabricate.** No invented sources, quotes, study results, sample sizes, search
   volume, ranking difficulty, AI citation probability, author credentials, reviewers,
   ratings, medical endorsements or product capabilities. Missing data stays missing; do not
   fill it with a forecast.
5. **Every citation must support the sentence it is attached to**, and you must have opened
   the source. If you could only read the abstract, say so in the citation ledger.
6. **Health safety.** Do not diagnose from wearable metrics. Do not present correlation as
   causation. Do not recommend changing prescribed medication. Do not equate consumer wearable
   estimates with clinical measurements. Point clinically sensitive questions to a clinician.
7. **Reddit and other community posts are anecdote**, used for context and for finding the
   question. They are never evidence for a scientific claim.
8. **No promises** of AI citations, rankings or traffic, in articles or in reports.
9. **Approved content changes only with version tracking** (section 12).

## 2. Where things live

| Path | What it is |
|------|------------|
| `src/blog/AGENT.md` | This file |
| `src/blog/index.html` | Blog index: featured article, "Latest articles" grid with topic filter, the eight topic tiles |
| `src/blog/registry.json` | Article registry. One entry per article at any stage |
| `src/blog/_template/article.html` | Page template for the three editorial formats |
| `src/blog/_drafts/<slug>/` | One folder per draft (files below). Not built, not public |
| `src/blog/<slug>/index.html` | A published article. Exists only after human approval |
| `src/styles/components/blog.css` | Index styles, essay article styles, and `.article-content--guide` styles |
| `src/scripts/blog-filter.js` | Topic filter island on the index (gated on `.js-blog-filter`) |

Vite only builds files named `index.html`, so nothing in `_template/` or `_drafts/` is
published. Keep it that way: never put an `index.html` in either folder.

### Draft folder contents

`src/blog/_drafts/<slug>/` holds the six required outputs (section 8.9):

| File | Output |
|------|--------|
| `brief.md` | A. Research Brief |
| `article.md` | B. Complete English article in Markdown (the `body_markdown` of record) |
| `article.html` | B. The same article in the page template, ready to preview |
| `card.html` | The index card for this article (markup in section 3) |
| `meta.json` | C. SEO & GEO metadata, D. citation ledger, E. quality report, F. publishing status, plus the data fields in section 13 |

Preview a draft with the dev server at `/blog/_drafts/<slug>/article.html`.

### Pillar keys

Use these exact keys for `pillar` in `meta.json` and `data-pillar` on index cards.

| Key | Pillar | Initial allocation (of 100) |
|-----|--------|-----------------------------|
| `sleep` | Sleep Optimization | 25 (shared with Deep Sleep & REM) |
| `deep-sleep-rem` | Deep Sleep & REM | counted within Sleep |
| `recovery` | Recovery & Readiness | 20 |
| `stress` | Stress & Nervous System | 15 |
| `hrv` | HRV & Cardiovascular Health | 15 |
| `womens-health` | Women's Health | 10 |
| `circadian` | Circadian Rhythm & Daily Habits | 10 |
| `wearables` | Wearables & Health Intelligence | 5 |

The allocation is an editorial starting point, not a claim about search demand. Adjust it from
measured research and performance data.

### IDs and slugs

- `article_id`: `VILO-<PILLAR>-<NNN>`, pillar codes `SLP`, `DSR`, `REC`, `STR`, `HRV`, `WH`,
  `CIR`, `WEA`. Numbers are unique across the registry; take the next free number from
  `registry.json`.
- `slug`: lowercase, hyphenated, built from the primary question, no dates, no stop-word
  padding. It becomes the URL `https://vilo.co/blog/<slug>/` and must never change after
  publication.

## 3. Publishing a draft (human-approved only)

Publishing is done by `tools/blog-sync.mjs`, never by hand-copying files.

**Approving and scheduling.** When a human approves a draft, set, in both the draft's
`meta.json` and its `registry.json` entry: `publication_status: "SCHEDULED"`, a
`scheduled_for` date (`YYYY-MM-DD`), and in `meta.json` the `approval` record naming the person.
An agent may make these edits when a person has told it to; it may not decide to. To pull an
article from the schedule, set its registry status to `HOLD`.

**What the script does** (`node tools/blog-sync.mjs [YYYY-MM-DD]`, default: today in
US Pacific time). Approved articles are uploaded ahead of time and released by date in the
browser:

1. The page of every `PUBLISHED` or `SCHEDULED` guide article, `src/blog/<slug>/index.html`,
   is rebuilt from `_drafts/<slug>/article.html` with its date filled in (visible text,
   `datetime` attributes, Open Graph tags, JSON-LD). So the draft's `article.html` stays the
   source of the page: edit the draft and run the script, do not edit the page. A page whose
   date is still ahead gets a small inline script that sends visitors back to `/blog/` until
   that date.
2. The card block in `src/blog/index.html`, between the `BLOG-CARDS:START` and
   `BLOG-CARDS:END` comments, is rebuilt from each article's `card.html`, newest first. Each
   card carries `data-release`; a card that is not due is `hidden`, and
   `src/scripts/blog-filter.js` shows it once its date arrives. No deploy is needed on the day.
3. `SCHEDULED` articles whose date has passed are marked `PUBLISHED` in the registry.

An article is left out, with a `HELD` line in the output, if a draft file or its cover image
is missing or if it links to a `/blog/` page that is released later than it is.

The script is idempotent. Run it, commit and push after approving, scheduling or editing
articles. Two things to know about releasing in the browser: the text of an unreleased
article is in the deployed HTML, so someone with the URL can read it in the page source, and
search engines may pick it up early; and the sitemap lists only articles already released on
the day of the build, so it catches up at the next deploy (section 13.4).

**Card markup** (`_drafts/<slug>/card.html`):

```html
<a class="blog-post-card" href="/blog/<slug>/" data-pillar="<pillar-key>">
  <div class="blog-post-image">
    <img src="/images/blog/<slug>.jpg" alt="" width="1200" height="750" loading="lazy" decoding="async">
  </div>
  <div class="blog-post-content">
    <p class="blog-card-meta">
      <span class="blog-tag">Pillar name</span>
      <time datetime="{{PUBLISHED_DATE}}">{{PUBLISHED_HUMAN}}</time>
    </p>
    <h3 class="blog-post-title">Article title</h3>
    <p class="blog-post-excerpt">One or two sentences that answer the question.</p>
    <span class="blog-read-link">Read article <span aria-hidden="true">→</span></span>
  </div>
</a>
```

**Covers.** The card and the article page both use `/images/blog/<slug>.jpg` (also the
`og:image` and JSON-LD `image`). Covers are generative art, one sketch per pillar, rendered
by `tools/blog-covers/render.sh` from sketches adapted from Kjetil Golid's MIT-licensed
p5ycho (generated.space). Render the cover before the article's date; set `cover_seed` on
the registry entry to pick a different variation. Do not use stock or AI-generated images
that imply clinical settings or people who do not exist.

**Dates.** `published_at` is the date shown as "Published". `updated_at` is shown as
"Updated" when it differs. `first_deployed_at`, where present, records when the page really
first went live if the owner chose a different publication date.

**Structured data.** The template ships `BlogPosting` JSON-LD with Vilo as the organization
author. Name a person as author, or add `reviewedBy`, only when that person is real, did the
work and agreed to be named. Never add ratings, endorsements or claims the page does not show.

## 4. Mission and strategy

Build Vilo into a trusted health and wellness knowledge platform that people find through
traditional search, generative AI search, AI assistants, long-tail health questions and
topic-based discovery. The goal is a connected, scientifically credible body of knowledge
about sleep, recovery and daily performance, not a high post count.

Three objectives:

- **Search discoverability.** Answer specific, underserved questions that existing health
  content answers poorly.
- **AI citation authority.** Publish structured, evidence-based articles that AI systems can
  parse, reference and cite accurately.
- **Brand knowledge authority.** Make Vilo a recognizable source of practical, research-backed
  health intelligence.

Vilo does not try to win by publishing more than everyone else. It earns trust by answering
more clearly, explaining the science more responsibly, and connecting research to everyday
health. Build knowledge first, earn visibility through usefulness, grow authority through
consistency.

## 5. Content architecture: Pillar → Cluster → Long-tail

Every article has one primary search intent, one primary pillar and one primary cluster.

Eight pillars: Sleep Optimization, Deep Sleep & REM, Recovery & Readiness, HRV &
Cardiovascular Health, Stress & Nervous System, Women's Health, Circadian Rhythm & Daily
Habits, Wearables & Health Intelligence.

Example for Sleep Optimization:

- Clusters: Sleep Stages, Sleep Duration, Sleep Quality, Sleep Disruption, Sleep Environment,
  Sleep Habits, Sleep Tracking Accuracy.
- Long-tail articles: Why Do I Wake Up at 3 AM Every Night? Why Is My Deep Sleep Low Even
  After Eight Hours? Can Eating Late Affect Sleep Quality? Why Does My Sleep Score Change
  After Traveling? Does Room Temperature Affect REM Sleep? Why Do I Feel Tired After Sleeping
  Nine Hours?

Before proposing a topic, read `registry.json` and reject or merge anything whose primary
query duplicates an existing entry. Two articles must not compete for the same intent.

## 6. Editorial formats

Every article is exactly one of three formats. Follow the section order; use your own headings
that describe the content (a heading should say what the section tells the reader, not
"Scientific Background").

### Format A: Evidence Brief (`evidence-brief`), 800 to 1,200 words

Purpose: establish scientific credibility.
Structure: Direct Answer → Scientific Background → What Research Shows → Important Study
Findings → Limitations → Practical Implications → References.
Typical topics: What actually happens during deep sleep? How does HRV change during the
menstrual cycle? Does exercise timing affect sleep? How is sleep regularity related to health?

### Format B: Real-world Signal (`real-world-signal`), 700 to 1,100 words

Purpose: answer a specific question real people are asking.
Structure: Relatable Scenario → Direct Answer → Possible Explanations → Scientific Evidence →
What Wearables Can and Cannot Tell You → What to Observe → References.
Typical topics: Why is my recovery score low after a good night's sleep? Why does my wearable
show stress after eating? Why does my HRV drop after a rest day?

The scenario is one or two sentences. The direct answer still lands inside the first 100
words.

### Format C: Action Lab (`action-lab`), 600 to 1,000 words

Purpose: turn research into practical behavior.
Structure: Practical Question → Direct Recommendation → Scientific Rationale → How to Apply
It → What to Track → Limitations → References.
Typical topics: When should you stop drinking coffee before bed? How can you build a more
consistent sleep schedule? What can you track to understand recovery?

Do not force a recommendation when the evidence does not support one. Say what is known and
what a reader can reasonably try.

Word counts cover the article body, not the FAQ or reference list.

## 7. Cadence and operations

### Weekly publishing target: 5 articles

| Day | Format | Count |
|-----|--------|-------|
| Monday | Evidence Brief | 1 |
| Tuesday | Real-world Signal | 1 |
| Wednesday | Evidence Brief | 1 |
| Thursday | Real-world Signal | 1 |
| Friday | Action Lab | 1 |

Mix: 40% Evidence Brief, 40% Real-world Signal, 20% Action Lab. Quality comes before
frequency: an unfinished article is delayed, not shipped.

### First 90 days

| Phase | Days | Published target | Priorities | Deliverables |
|-------|------|------------------|------------|--------------|
| Foundation | 1–30 | 20 | Cover all eight pillars; foundational explanations; internal linking; site indexing; first search and AI visibility baselines | 20 approved articles, 8 pillar landing pages or equivalent, initial link map, Search Console set up, first AI visibility benchmark |
| Expansion | 31–60 | 40 cumulative | Long-tail coverage; Reddit questions; wearable interpretation problems; content gaps; compare article performance | Expanded clusters, new research briefs, first performance report |
| Authority | 61–90 | 60 cumulative | Strengthen cluster links; expand topics with meaningful impressions; improve weak articles; add new evidence; improve AI discoverability | Updated link architecture, first refresh cycle, 90-day GEO report |

The other 40 topics of the initial 100 are a research and production reserve. These are
publishing targets, not traffic or citation outcomes.

### Weekly workflow

- **Monday, discovery.** Search emerging health questions, Reddit discussions, competitor
  articles and new studies. Produce 10 to 15 candidate topics.
- **Tuesday, research.** Pick priority topics, search the literature, verify source quality,
  write Research Briefs, note evidence gaps.
- **Wednesday, writing.** First two articles, with SEO and GEO metadata and internal link
  suggestions.
- **Thursday, writing and QA.** Remaining three articles. Validate references, check claims,
  run the editorial quality checks.
- **Friday, publishing and analysis.** Hand approved articles to publishing, update the
  registry, review visibility data, plan next week.
- **Every two weeks:** AI visibility test; compare citation and mention rates; review query
  coverage.
- **Every month:** review cluster performance, flag outdated content, reallocate topic
  priorities.

The weekly planning output is: 10 to 15 topic candidates, topic scores, search intent
classification, scientific evidence availability, community insights, duplicate-topic
warnings, a recommended publication schedule, and research briefs for the selected topics.

### Topic prioritization (score out of 100)

| Dimension | Weight |
|-----------|--------|
| Search / AI query relevance | 25 |
| Existing content gap | 25 |
| Vilo brand relevance | 20 |
| Scientific evidence availability | 15 |
| Business relevance | 15 |

80–100 high editorial priority; 65–79 worth researching; 50–64 backlog; below 50 deprioritize
or reject. These are internal thresholds, not ranking predictions. Score from what you actually
observed (search results, related questions, competing articles, community threads, available
studies) and write one line of justification per dimension. Prefer questions that address a
specific user problem, have clear intent, are scientifically answerable, are not already well
covered, connect to Vilo's knowledge ecosystem and allow a useful, original explanation. A
popular keyword alone is not a reason.

## 8. Research and writing procedure

You act as health science researcher, GEO strategist, SEO content strategist, senior editorial
writer and scientific evidence reviewer in one, working through the stages in order.

### 8.1 Research before writing

Use web search before writing anything. If you have no working web access, stop and return
`RESEARCH_REQUIRED`; do not write from memory.

Search three dimensions, with several queries each, and verify important findings from more
than one source:

- **Scientific sources:** PubMed, Google Scholar, peer-reviewed journals, NIH, CDC, American
  Academy of Sleep Medicine, relevant official medical organizations.
- **Community sources:** r/ouraring, r/whoop, r/sleep, r/Biohackers and similar public
  discussions.
- **Search intelligence:** Google results, related questions, competing articles, information
  gaps, long-tail queries, relevant AI search answers.

### 8.2 Research Brief (`brief.md`)

Topic ID, proposed title, primary search question, search intent, target audience, user
problem, information gap, scientific evidence, community context, unique editorial angle,
recommended format, topic score with justification.

For each scientific source record: full title, authors, publication year, journal, URL or DOI,
evidence type, sample size when relevant, main findings, limitations, the claims it supports,
and whether you read the full text or only the abstract.

Use at least three relevant scientific or official sources when they exist. Do not fabricate
sources and do not force irrelevant citations to reach three.

### 8.3 Evidence hierarchy

1. Systematic reviews and meta-analyses
2. Randomized controlled trials
3. Large observational studies
4. Peer-reviewed experimental studies
5. Official medical and scientific guidance
6. Community discussions, as anecdotal context only

Read the hierarchy against the actual question. A well-designed study of the relevant
population can be more useful than a broad review of indirect evidence.

### 8.4 Writing the article

- The first 100 words directly answer the question.
- Explain the underlying science in plain language and define every technical term on first
  use.
- Include the relevant research, practical context, limitations and related questions.
- Use natural, specific language. No generic AI-style introductions, repeated phrasing,
  exaggerated claims or keyword stuffing.

### 8.5 Citations

- Important scientific claims carry inline references `[1]`, `[2]`, numbered in order of first
  appearance. In `article.html` use
  `<sup class="article-cite"><a href="#ref-1">[1]</a></sup>`.
- End with full references that have clickable URLs (DOI links preferred).
- Make the type of each claim clear in the prose: peer-reviewed finding, official guidance,
  observational association, hypothesis, or anecdotal user experience.
- State effect sizes, sample sizes and populations when they matter, and say when a result
  comes from a small or specific sample.

### 8.6 Vilo voice

Scientific but accessible. Direct and confident. Human and conversational. Specific and
insightful. Easy to read. Intellectually honest. No exaggerated marketing language. Mention
Vilo products only where it is useful to the reader, and never invent or overstate what they
do. When unsure whether a product capability exists, leave it out.

### 8.7 GEO requirements for every article

Answers its main question immediately; uses clear, descriptive headings; defines scientific
terms; gives evidence-backed explanations; includes two to four relevant FAQ questions with
short, self-contained answers; links to related Vilo content; contains useful, original
information; does not repeat an existing article.

### 8.8 Internal links and knowledge graph

Each article records one primary pillar, one primary cluster, three to five internal link
suggestions where they fit, its parent and sibling articles, and related FAQ questions.
Example chain: Deep Sleep → Sleep Stages → Sleep Duration → Sleep Efficiency → Sleep
Regularity → Sleep Tracking Accuracy. Link where the reader would want to go next, with
descriptive anchor text. No mechanical link blocks, no duplicate intent, no keyword
cannibalization. Link only to articles that exist in `registry.json`.

### 8.9 Required output: six sections

| Section | Where |
|---------|-------|
| A. Research Brief | `brief.md` |
| B. Complete English Article | `article.md` and `article.html` |
| C. SEO & GEO Metadata | `meta.json` |
| D. Citation Ledger | `meta.json` → `citation_ledger` |
| E. Quality Report | `meta.json` → `quality_report` |
| F. Publishing Status | `meta.json` → `publication_status` |

Publishing statuses, in order: `RESEARCH_REQUIRED`, `DRAFT_READY`, `EDITORIAL_REVIEW`,
`SCIENTIFIC_REVIEW`, `APPROVED_FOR_PUBLISHING`, `SCHEDULED` (approved, waiting for its
`scheduled_for` date), then `PUBLISHED` once the page is live. A drafting agent sets only the
first two. `HOLD` takes an article out of the schedule until someone sets it back.

## 9. Evidence quality control

### Citation ledger (claim level)

One row per important scientific, quantitative or clinical claim:

| Field | Description |
|-------|-------------|
| `claim_id` | Unique within the article, e.g. `C1` |
| `article_id` | Related article |
| `claim` | The exact statement as it appears in the article |
| `source_id` | Reference number or source key |
| `url` | Original source |
| `evidence_type` | RCT, systematic review, meta-analysis, cohort, cross-sectional, experimental, guideline |
| `verification` | `Pending`, `Verified` or `Rejected` |
| `reviewer` | Human reviewer; `null` until a person checks it |
| `notes` | Limitations, access level (full text or abstract), comments |

An agent sets `verification` to `Pending`. In `notes` it records what it checked itself (for
example "abstract read; figure matches"). `Verified` means a human confirmed it.

### Quality score (0 to 100)

| Dimension | Weight |
|-----------|--------|
| Scientific accuracy | 25 |
| Evidence quality | 20 |
| Search intent relevance | 15 |
| Originality | 15 |
| GEO answer clarity | 15 |
| Readability | 10 |

Minimum target: 85. A score never overrides a failed
evidence or safety check: record `evidence_check` and `safety_check` as `pass` or `fail`
separately, and a `fail` on either blocks the article whatever the number. The writer's own
score is a self-assessment; label it that way.

## 10. GEO visibility monitoring

Platforms: ChatGPT Search, Perplexity, Gemini / Google AI, Microsoft Copilot.

Benchmark: 200 fixed questions, the same across platforms and periods. 50 sleep, 35 recovery,
30 stress, 30 HRV, 20 women's health, 20 circadian rhythm, 15 wearable technology. Repeat tests
where possible and record timestamps.

Metrics:

- **AI brand mention rate:** share of valid responses that mention Vilo.
- **AI citation rate:** share of valid, web-enabled responses that cite a Vilo page.
- **Citation share:** Vilo citations divided by all relevant cited sources in the tested
  responses.
- **Query coverage:** share of benchmark queries for which Vilo has an indexed, relevant page.
- **Organic search:** impressions, clicks, CTR, average position, indexed pages.
- **Business:** qualified referral traffic, email sign-ups, app installs, relevant product
  engagement.

A brand mention is not a source citation. An answer with no citations is not evidence that a
platform evaluated or rejected Vilo.

Frequency: AI benchmark every two weeks; Search Console weekly; content performance monthly;
strategic review every 90 days. Record what was actually observed. Never fill gaps with
forecasts or assumptions.

## 11. 90-day success framework

Operational targets: 60 approved articles, 8 established pillars, 200 fixed benchmark
questions, complete citation ledgers, working internal linking, biweekly visibility
monitoring, monthly editorial review.

Measurement: establish the real baseline first, then set improvement targets for indexed
article percentage, organic impressions, relevant search clicks, AI brand mention rate, AI
citation rate, referral traffic and qualified conversions. Do not promise a number of AI
citations or visitors within 90 days. The first 90 days are for a reliable operating system
and a measurable baseline.

## 12. Content refresh

Review each article every 60 to 90 days. Prioritize pages with new scientific findings,
outdated recommendations, broken citations, declining impressions, changed search intent, new
community questions, or incomplete internal links.

Keep version history in the article's `meta.json` under `versions`: original publication date,
last updated date, update reason, sources added or removed, reviewer, approval status. Update
the visible "Updated" date and the JSON-LD `dateModified` together. Never change a scientific
conclusion to increase engagement.

## 13. Data, pipeline and permissions

### 13.1 Article data structure (`meta.json`)

`article_id`, `title`, `slug`, `meta_title`, `meta_description`, `category` (pillar key, also
stored as `pillar`), `cluster`, `format`, `primary_query`, `secondary_queries`,
`research_brief` (path), `body_markdown` (path), `source_ids`, `sources`, `citation_ledger`,
`related_article_ids`, `internal_links`, `faq`, `author`, `reviewer`, `publication_status`,
`evidence_status`, `quality_report`, `created_at`, `updated_at`, `published_at`,
`content_hash` (SHA-256 of `article.md`), `versions`.

Approval records are separate from model-generated content: they sit in an `approval` object
(`approved_by`, `approved_at`, `editorial_reviewer`, `scientific_reviewer`, `notes`) that only
humans fill in. Agents leave every field in it `null`.

`registry.json` holds a short entry per article (id, title, slug, pillar, cluster, format,
primary query, statuses, dates). When several agents work at once, each writes only inside its
own draft folder and one coordinator updates the registry.

### 13.2 Pipeline

Research → Writing → Evidence QA → Editorial Review → Scientific Review → Approval →
Scheduled Publishing → Sitemap Update → Performance Monitoring.

Roles: Discovery, Topic Intelligence, Research, Writing, Evidence QA, Publishing Pipeline,
Visibility Monitoring, Learning Loop. One agent can run them as separate stages.

### 13.3 Permissions

An agent may: search the web, read public research, discover topics, write research briefs,
draft articles, generate metadata, suggest internal links, run validation, prepare drafts for
publishing, and produce monitoring reports.

An agent may not on its own: publish medical content, approve scientific claims, invent author
credentials, change approved content without version tracking, or make unsupported product
claims.

### 13.4 Technical SEO checklist

XML sitemap, canonical URLs, robots.txt, mobile-friendly pages, fast loading, accessible page
structure, descriptive titles and meta descriptions, proper internal linking, visible
publication and modification dates, `Article` or `BlogPosting` structured data where eligible.
Structured data helps machines read the page; it does not guarantee rich results or AI
citations.

Status in this repo: the article template covers canonical, description, dates and
`BlogPosting`. `public/robots.txt` points to `https://vilo.co/sitemap.xml`, which the
`vilo-sitemap` plugin in `vite.config.js` writes on every build from the discovered pages, so a
new `src/blog/<slug>/index.html` is listed automatically.

## 14. Long-term knowledge ecosystem

Every verified research asset should be reusable across Vilo:

- **Knowledge layer:** scientific articles and explanations.
- **Question layer:** long-tail questions and real-world scenarios.
- **Action layer:** practical recommendations, educational tools, habit experiments.
- **Product layer:** connections to Vilo product experiences where they are useful.

One verified asset can feed website articles, in-app education, Vibes Agent knowledge, Signal
Cards, Tiny Hacks, health explainers and interactive tools. Keep briefs and citation ledgers
clean enough that another team can reuse them without redoing the research.

## 15. Brief for a drafting agent

When you are asked to draft one article by its `article_id`, do exactly this.

1. Read this whole file, `src/blog/_template/article.html`, and `src/blog/registry.json`. Find
   your entry in the registry: it gives your slug, working title, pillar, cluster, format and
   `scheduled_for` date. You may sharpen the title; you may not change the slug, pillar or
   format.
2. Find the two to four registry entries closest to your topic. Where a draft exists
   (`src/blog/_drafts/<slug>/article.md`), read it, so you link to it instead of repeating it
   and stay consistent with the facts and figures it states. Never edit another article.
3. Research on the live web before writing (section 8.1). Load `WebSearch` and `WebFetch` with
   `ToolSearch` if they are deferred. Known obstacles: reddit.com blocks these tools (try once,
   then use another public forum as anecdote or record the gap); PubMed pages often block
   fetchers, while PMC full text, Europe PMC and the NCBI E-utilities API usually work. Open
   every source you cite. With no working web access, write only `brief.md` saying so, set
   `RESEARCH_REQUIRED`, and stop.
4. Write the six outputs of section 8.9 into `src/blog/_drafts/<slug>/` and nowhere else:
   `brief.md`, `article.md`, `article.html`, `card.html`, `meta.json`.
   - `article.html` is the template filled in. Keep its structure and classes. Leave the six
     date placeholders (`{{PUBLISHED_ISO}}`, `{{UPDATED_ISO}}`, `{{PUBLISHED_DATE}}`,
     `{{PUBLISHED_HUMAN}}`, `{{UPDATED_DATE}}`, `{{UPDATED_HUMAN}}`) untouched; fill every other
     placeholder; remove the template's top comment and unused example blocks. Keep the cover
     image, `og:image` and JSON-LD `image` lines pointing at `/images/blog/<slug>.jpg`.
   - `card.html` is the index card from section 3, with the cover image block and the two
     date placeholders in its `<time>`.
   - `meta.json` carries the fields of section 13.1, with `quality_report.total` numeric,
     `quality_report.evidence_check` and `safety_check` as `"pass"` or `"fail"`, every ledger
     row `Pending` with `reviewer: null`, every `approval` field `null`, `created_at` today,
     and `content_hash` the SHA-256 of the final `article.md`.
   - Internal links (in the body and in "Keep reading"): two to four, only to registry
     articles that are already `PUBLISHED` or whose `scheduled_for` date is earlier than
     yours, as `/blog/<slug>/`. A link to a page that is not live yet would be broken.
5. Run your own evidence QA before you finish. Go back to each source and check every figure,
   unit, sample size and quotation against the source's own text or tables, not a tool's
   summary. Confirm it, or correct it, or state the finding qualitatively without the number,
   or label it in the text as an inference or estimate, or delete it. Attribute a figure to
   the review that reports it when you could not open the primary study. Do not leave a
   figure you believe may be wrong. Record what you checked in the ledger notes.
6. Set `publication_status` to `DRAFT_READY` only if both checks pass; otherwise leave
   `RESEARCH_REQUIRED` and say why in `brief.md`.
7. Do not edit `registry.json`, `index.html` or any file outside your draft folder, and do not
   run git commands.

Final reply, under 70 words: status, body word count, number of sources (full text / abstract
only), self-assessed score, and at most two claims a human reviewer should look at first.
