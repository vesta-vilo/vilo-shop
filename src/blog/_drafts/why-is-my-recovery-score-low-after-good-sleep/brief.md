# Research Brief: VILO-REC-003

- **Topic ID:** VILO-REC-003
- **Proposed title:** Why Is My Recovery Score Low After a Good Night's Sleep?
- **Slug:** why-is-my-recovery-score-low-after-good-sleep
- **Pillar / cluster:** recovery (Recovery & Readiness) / Recovery Scores
- **Recommended format:** real-world-signal (700 to 1,100 words)
- **Research date:** 2026-12-15 (live web search and page fetches)
- **Status:** DRAFT_READY (agent self-set; needs editorial and scientific review)

## Primary search question

Why is my recovery (or readiness) score low after a good night's sleep?

## Search intent

Informational, problem-solving. The reader has a specific mismatch on their screen (high sleep score, low recovery score) and wants to know whether the device is wrong, whether something is wrong with them, and what to do today.

## Target audience

US adults who wear a ring, band or watch that reports a daily recovery or readiness score. Mostly non-specialists; some train regularly.

## User problem

The two scores seem to contradict each other. Users either lose trust in the device or change their day (skip training, worry about illness) on a single number they do not understand.

## Information gap (what I observed)

- Search results for the query were dominated by manufacturer pages (WHOOP, Oura), vendor community forums (WHOOP, Garmin, Fitbit, Samsung) and marketing blogs from apps (Kygo, Welltory).
- The one competing article I opened (kygo.app, "what lowers recovery score") lists causes and links some studies, but leads with company-reported percentages, does not give sample sizes or populations, promotes its own product throughout, and only briefly covers measurement error. It states a "1 to 3 day" pre-symptom signal without a citation.
- Manufacturer pages explain their own score but not the limits of composite scores in general.
- I did not find a brand-neutral article that (a) explains that the score is HRV and resting heart rate against a personal baseline, (b) gives the actual study numbers for the common causes, and (c) states how large the measurement error of the inputs is. That is the gap this article targets.
- I did not measure search volume or ranking difficulty and make no claim about either.

## Scientific evidence

### S1. Composite scores: what goes into them

- **Title:** Readiness, recovery, and strain: an evaluation of composite health scores in consumer wearables
- **Authors:** Doherty C, Baldwin M, Lambe R, Burke D, Altini M
- **Year / journal:** 2025, Translational Exercise Biomedicine 2(2):128–144
- **DOI:** https://doi.org/10.1515/teb-2025-0001
- **Evidence type:** Systematic evaluation (review) of manufacturer documentation and literature
- **Sample:** 14 composite health scores from 10 manufacturers
- **Main findings:** HRV used in 86% of scores, resting heart rate in 79%, physical activity and sleep duration in 71% each. Scores differ in data windows, weighting and scoring. No manufacturer disclosed its exact formula; few gave empirical or peer-reviewed validation.
- **Limitations:** Based on public documentation, which may be incomplete or outdated. One author (Altini) is described on his own Substack as an advisor to Oura and founder of HRV4Training.
- **Claims supported:** Recovery scores lean on HRV and resting heart rate; formulas are undisclosed; composite scores lack validation.
- **Access:** ABSTRACT ONLY (via the Crossref record). The publisher page returned HTTP 405 to the fetch tool. Full text not read; page numbers and percentages come from the Crossref metadata and abstract.

### S2. Alcohol and overnight HRV

- **Title:** Acute Effect of Alcohol Intake on Cardiovascular Autonomic Regulation During the First Hours of Sleep in a Large Real-World Sample of Finnish Employees: Observational Study
- **Authors:** Pietilä J, Helander E, Korhonen I, Myllymäki T, Kujala UM, Lindholm H
- **Year / journal:** 2018, JMIR Mental Health 5(1):e23
- **DOI:** https://doi.org/10.2196/mental.9519 (PMC5878366)
- **Evidence type:** Large observational study, within-subject comparison of alcohol and alcohol-free days
- **Sample:** 4,098 Finnish employees (55.8% female, mean age 45.1), 12,411 recording days; chest-worn two-electrode R-R recorder (Firstbeat Bodyguard)
- **Main findings (first 3 hours of sleep, vs no-alcohol days; low / moderate / high intake):** RMSSD −2.0 / −5.7 / −12.9 ms; heart rate +1.4 / +4.0 / +8.7 bpm; HRV-derived recovery percentage −9.3 / −24.0 / −39.2 percentage units. Dose categories: low ≤0.25, moderate >0.25–0.75, high >0.75 g/kg. Effects similar in active and sedentary people; HR and RMSSD effects stronger in younger participants.
- **Limitations:** Observational; alcohol dose and timing self-reported; sleep quality and duration not analyzed as outcomes; several authors employed by Firstbeat, which makes the device and software.
- **Claims supported:** Even low alcohol intake is associated with lower HRV and higher heart rate early in sleep; fitness and youth are not protective.
- **Access:** FULL TEXT read (PMC).

### S3. Exercise load and nocturnal HRV

- **Title:** Effects of exercise intensity and duration on nocturnal heart rate variability and sleep quality
- **Authors:** Myllymäki T, Rusko H, Syväoja H, Juuti T, Kinnunen ML, Kyröläinen H
- **Year / journal:** 2012 (Epub 2011), European Journal of Applied Physiology 112(3):801–809
- **DOI:** https://doi.org/10.1007/s00421-011-2034-9 (PMID 21667290)
- **Evidence type:** Controlled within-subject experiment
- **Sample:** 14 healthy men; three intensities (45%, 60%, 75% of VO2max) and three durations (30, 60, 90 min)
- **Main findings:** Higher intensity raised nocturnal heart rate but did not change nocturnal HRV. The 90-minute session raised nocturnal heart rate and lowered nocturnal HRV versus control. Neither intensity nor duration changed actigraphic or subjective sleep quality.
- **Limitations:** Small, male-only sample; single sessions; actigraphy rather than polysomnography.
- **Claims supported:** A long session can lower overnight HRV while sleep quality measures stay unchanged.
- **Access:** FULL TEXT read in the QA pass (PDF copy); first pass was abstract only. Confirmed: evening running sessions, 90-minute session at moderate intensity, wrist actigraphy and questionnaire for sleep quality.

### S4. Resting heart rate before illness symptoms

- **Title:** Pre-symptomatic detection of COVID-19 from smartwatch data
- **Authors:** Mishra T, Wang M, Metwally AA, et al. (21 authors; senior author Snyder MP, Stanford)
- **Year / journal:** 2020, Nature Biomedical Engineering 4(12):1208–1220
- **DOI:** https://doi.org/10.1038/s41551-020-00640-6 (PMC9020268)
- **Evidence type:** Retrospective observational cohort analysis
- **Sample:** 32 COVID-19 cases with Fitbit data, from a cohort of about 5,300
- **Main findings:** 26 of 32 (81%) showed changes in heart rate, steps or sleep; 22 of 25 with symptom dates showed the change at or before symptom onset; an online algorithm flagged 63% of cases before symptoms from resting heart rate elevated against a 28-day personal baseline.
- **Limitations:** Small sample; retrospective; self-reported dates; not pathogen-specific; elevations also seen with other illnesses, alcohol, travel and emotional stress; healthy controls triggered alarms; device not approved for illness detection.
- **Claims supported:** Resting heart rate can rise above baseline before symptoms of infection, and this signal is non-specific.
- **Access:** FULL TEXT read (NIH author manuscript on PMC).

### S5. Psychological stress and HRV

- **Title:** Stress and Heart Rate Variability: A Meta-Analysis and Review of the Literature
- **Authors:** Kim HG, Cheon EJ, Bai DS, Lee YH, Koo BH
- **Year / journal:** 2018, Psychiatry Investigation 15(3):235–245
- **DOI:** https://doi.org/10.30773/pi.2017.08.17 (PMC5900369)
- **Evidence type:** Literature review of 37 studies (narrative; despite the title there is no pooled quantitative analysis)
- **Main findings:** The most frequently reported HRV change under stress was low parasympathetic activity (lower HF power, higher LF).
- **Limitations:** Heterogeneous stressors and measures, mostly short daytime recordings; many confounders; authors say many results are difficult to interpret. Not specific to overnight HRV.
- **Claims supported:** Psychological stress is commonly accompanied by lower parasympathetic HRV indices (indirect support only for overnight readings).
- **Access:** FULL TEXT read (PMC).

### S6. Accuracy of the inputs

- **Title:** Validation of nocturnal resting heart rate and heart rate variability in consumer wearables
- **Authors:** Dial MB, Hollander ME, Vatne EA, Emerson AM, Edwards NA, Hagen JA
- **Year / journal:** 2025, Physiological Reports 13(16):e70527
- **DOI:** https://doi.org/10.14814/phy2.70527 (PMC12367097)
- **Evidence type:** Device validation study against a Polar H10 ECG chest strap
- **Sample:** 13 healthy adults, 536 nights; five devices
- **Main findings:** Nocturnal HRV mean absolute percentage error ranged from 5.96% to 16.32% across five devices; resting heart rate from 1.67% to 3.00% across the four devices compared (one excluded for a non-aligned time window).
- **Limitations:** Small healthy sample; proprietary algorithms change; one device's weighted HRV was compared with an all-night average (a published letter disputes that comparison). Funded by the US Air Force Research Laboratory; no competing interests declared.
- **Claims supported:** Wearable nocturnal HRV and resting heart rate are estimates with device-dependent error.
- **Access:** FULL TEXT read (PMC; last ~1,500 characters of boilerplate not read).

### Non-scientific sources used in the article

- **Oura, "Your Oura Readiness Score & How To Measure It"** (https://ouraring.com/blog/readiness-score/, updated December 3, 2026). Manufacturer documentation, read in full. Used only to show what one manufacturer says its score contains and that HRV is compared with "usual patterns".
- **Doherty C, The Conversation, republished by ThePrint, April 13, 2025** (https://theprint.in/health/your-fitness-watch-score-isnt-a-diagnosis-dont-let-it-dictate-your-decisions/2588461). Commentary by the lead author of S1, read in full. Used for two points attributed to the author: baseline windows of 7 vs 28 days, and double counting of poor sleep and HRV.

### Evidence gaps

- No study I found tests a commercial recovery score against an outcome on mornings after objectively good sleep.
- Stress evidence is mostly daytime and short-term; overnight HRV after a stressful day is not well covered by what I read.
- S1 was read as an abstract only (re-checked verbatim in the QA pass); S3 was read in full in the QA pass.
- Not covered for lack of a verified source in this session: menstrual cycle phase, late meals, dehydration, travel and heat as causes. These should not be added without sources.

## Community context (anecdote only)

- **Reddit was not accessible.** Both the fetch tool and domain-restricted search refused reddit.com, so r/ouraring, r/whoop, r/sleep and r/Biohackers were not read. No Reddit content is used or described in the article.
- **WHOOP community forum, "Nonsensical recovery score - make it make sense" (October 2025)**, read: the original poster got a higher recovery after editing their sleep to be 55 minutes shorter; a reply describes a 100% sleep score with a 43% recovery after a roughly 10% HRV drop, from a low personal HRV of around 20. Cited in the article as one user's report.
- **WHOOP community forum, "Anybody have a sudden unexplained string of non-recovery" (November 2025)**, read: nine consecutive low-recovery nights with sleep scores of 90 to 100 while feeling well. Not cited in the article.
- Pattern across both: users see sleep and recovery as the same thing, and read a low recovery after good sleep as a device fault.
- A WHOOP FAQ page that addresses this exact question appeared in search results but returned HTTP 403 when opened, so it is not cited.

## Unique editorial angle

Brand-neutral and explicit about the mechanism: a recovery score is a heart-signal score judged against a personal baseline. Give the real numbers and sample sizes for the common causes, state plainly that the composite is not validated and that the inputs carry several percent of error, and end with a short observation checklist rather than a rule about training.

## Internal links (registry slugs)

- /blog/how-alcohol-affects-hrv-and-sleep/ (VILO-HRV-013)
- /blog/what-to-track-to-understand-recovery/ (VILO-REC-020, sibling in the pillar)
- /blog/why-is-my-hrv-low-when-i-dont-feel-stressed/ (VILO-STR-019)
- /blog/what-is-heart-rate-variability/ (VILO-HRV-004)

Overlap check: VILO-HRV-012 (HRV drop after a rest day) and VILO-STR-019 (low HRV without feeling stressed) are adjacent. This article stays on the sleep-score versus recovery-score mismatch and links out instead of explaining rest-day HRV or stress physiology in depth. All four link targets are still unpublished drafts; links must be checked at publish time (AGENT.md 3.2).

## Topic score: 81 / 100 (self-assessed, internal priority only)

| Dimension | Score | Justification (observed only) |
|-----------|-------|-------------------------------|
| Search / AI query relevance | 20 / 25 | The exact question appears in vendor FAQs and in several vendor community threads from 2025; no volume data was available and none is claimed. |
| Existing content gap | 19 / 25 | Results were vendor pages, forums and app marketing; the competing article opened lacks study detail and measurement-error context. Gap is real but not empty. |
| Vilo brand relevance | 18 / 20 | Core question for anyone wearing a health-tracking ring; sits in the Recovery & Readiness pillar. |
| Scientific evidence availability | 11 / 15 | Good direct evidence for alcohol and input accuracy; small studies for training load and illness; indirect for stress; no validation of composite scores. |
| Business relevance | 13 / 15 | Builds trust in how to read a wearable score; no product claim made or needed. |
