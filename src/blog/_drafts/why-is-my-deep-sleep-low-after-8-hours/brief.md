# Research Brief: VILO-DSR-011

- **Topic ID:** VILO-DSR-011
- **Proposed title:** Why Is My Deep Sleep Low Even After Eight Hours?
- **Slug:** why-is-my-deep-sleep-low-after-8-hours
- **Pillar / cluster:** deep-sleep-rem (Deep Sleep & REM) / Sleep Stages
- **Recommended format:** Real-world Signal (700 to 1,100 words)
- **Research date:** 2026-12-15
- **Status:** DRAFT_READY (agent self-assessment; not reviewed by a human)

## Primary search question

Why is my deep sleep low even after eight hours of sleep?

## Search intent

Informational, problem-solving. The reader has a specific tracker reading (low deep sleep minutes on a night with enough total sleep) and wants to know whether it is a real problem, a normal pattern or a device artifact. A secondary intent is "how do I get more deep sleep"; this article does not try to answer that one.

## Target audience

US adults who track sleep with a ring, watch or band and see a low deep sleep figure despite a full night. No science background assumed.

## User problem

People assume deep sleep scales with total sleep, so a low figure after eight hours looks like a fault in their sleep. Forum posts show them asking whether the device or their body is broken.

## Information gap (observed on 2026-12-15)

- **Sleep Foundation, "Deep Sleep"** (page states updated July 16, 2025; read via page summary tool): gives 10% to 20% of sleep, about 40 to 110 minutes, and a long list of contributors (aging, insomnia, apnea, pain, medications, caffeine, alcohol). It does not explain why longer sleep adds little deep sleep, does not mention naps, says only that trackers "aren't perfect", and does not say in which direction alcohol changes deep sleep.
- **WHOOP, "How much deep sleep do you need"**: appeared in results; page returned HTTP 403 and was not read. The search snippet attributed to it a claim that the body cannot reach deep sleep while processing alcohol. That snippet is unverified and is not quoted in the article; the article cites the lab literature on alcohol instead.
- Other results: Bustle listicles, a supplement brand blog (Cymbiotika), a Yahoo news item, Tom's Guide. Not read in full.

Gap this article fills: (1) the homeostatic explanation, that deep sleep tracks time awake and is front-loaded, so hours seven and eight add little; (2) size and direction of wearable deep sleep error in minutes; (3) what two alcohol abstracts report, neither of which describes a loss of deep sleep; (4) the disagreement between two meta-analyses on how much deep sleep percentage falls with age.

## Scientific evidence

Access notes: PubMed abstracts were retrieved through NCBI E-utilities. PMC and NIH pages were fetched directly. Europe PMC full-text endpoints returned 500/503 during this session. Nothing below is taken from memory alone.

### 1. NINDS, Brain Basics: Understanding Sleep
- **Authors:** National Institute of Neurological Disorders and Stroke (NIH)
- **Year:** last reviewed February 25, 2025
- **URL:** https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-understanding-sleep
- **Evidence type:** official guidance / public education
- **Main findings:** Stage 3 non-REM is deep sleep and "occurs in longer periods during the first half of the night"; increasingly longer REM periods occur later in the sleep session; the homeostatic sleep drive strengthens every hour awake and causes longer and deeper sleep after a period without sleep.
- **Limitations:** educational summary, no primary data.
- **Supports:** timing of deep sleep; sleep pressure; REM later in the night.
- **Access:** full page read (page text fetched and searched).

### 2. Dijk DJ. Regulation and functional correlates of slow wave sleep
- **Year / journal:** 2009, Journal of Clinical Sleep Medicine 5(2 Suppl):S6-S15
- **URL:** https://pmc.ncbi.nlm.nih.gov/articles/PMC2824213/ (PMID 19998869)
- **Evidence type:** narrative review of experimental studies
- **Sample size:** review; one cited study had 103 healthy subjects (41 aged 20 to 30, 31 aged 40 to 55, 31 aged 66 to 83)
- **Main findings:** slow-wave activity (SWA) "is primarily determined by time awake, almost independently of the circadian phase"; rise rate and maximum SWA decline across consecutive NREM episodes; naps, particularly late afternoon or early evening, reduced SWS/SWA in the initial part of the following night; SWA and SWS were negatively correlated with number of awakenings, persisting after accounting for age; most hypnotics (benzodiazepines, Z-drugs) reduce SWS and SWA; ethanol is listed among compounds that can enhance SWS.
- **Limitations:** narrative, single author, published in a journal supplement; author discloses research support and consulting from several pharmaceutical companies; much of the underlying work is in small samples of young men; 2009.
- **Supports:** time-awake dependence; decline across the night; naps; broken sleep association; hypnotics.
- **Access:** full text read (PMC page text fetched; key sentences checked verbatim).

### 3. Ohayon MM, Carskadon MA, Guilleminault C, Vitiello MV. Meta-analysis of quantitative sleep parameters from childhood to old age in healthy individuals
- **Year / journal:** 2004, Sleep 27(7):1255-1273
- **DOI:** https://doi.org/10.1093/sleep/27.7.1255 (PMID 15586779)
- **Evidence type:** meta-analysis
- **Sample size:** 65 studies, 3,577 subjects aged 5 to 102
- **Main findings:** in adults, percentage of SWS decreased with age; "percentage of SWS (n = 1544) linearly decreased at a rate of about 2% per decade of age"; only sleep efficiency continued to decrease significantly after age 60; effect sizes depended on how well subjects were screened.
- **Limitations:** studies from 1960 to 2003 using older (Rechtschaffen and Kales) scoring; heterogeneous screening; "2% per decade" is read here as percentage points of sleep time.
- **Supports:** age decline in deep sleep share.
- **Access:** abstract read via E-utilities; full-text PDF (University of Pennsylvania copy) obtained, text extracted with a script and the adult results passage read. Tables and figures were not legible in the extraction.

### 4. Boulos MI, Jairam T, Kendzerska T, Im J, Mekhael A, Murray BJ. Normal polysomnography parameters in healthy adults: a systematic review and meta-analysis
- **Year / journal:** 2019, The Lancet Respiratory Medicine 7(6):533-543
- **DOI:** https://doi.org/10.1016/S2213-2600(19)30057-8 (PMID 31006560)
- **Evidence type:** systematic review and meta-analysis
- **Sample size:** 169 studies, 5,273 participants
- **Main findings:** per decade of age, total sleep time fell 10.1 minutes, sleep efficiency fell 2.1%, wake after sleep onset rose 9.7 minutes, arousal index rose; change in N3 percentage per decade was -0.1% (95% CI -0.1 to 0.0), not significant.
- **Limitations:** study-level meta-regression of healthy controls scored with AASM 2007/2012 rules; cannot show individual trajectories.
- **Supports:** uncertainty about the size of the age effect on deep sleep percentage.
- **Access:** abstract only. Normative N3 means are in tables that were not accessible.

### 5. Robbins R, Weaver MD, Sullivan JP, et al. Accuracy of three commercial wearable devices for sleep tracking in healthy adults
- **Year / journal:** 2024, Sensors 24(20):6532
- **DOI:** https://doi.org/10.3390/s24206532 (read at https://pmc.ncbi.nlm.nih.gov/articles/PMC11511193/)
- **Evidence type:** experimental device validation vs PSG
- **Sample size:** 35 healthy adults aged 20 to 50, one inpatient night, eight hours in bed
- **Main findings:** PSG deep sleep mean 94 to 95 minutes (SD 35 to 38); device means 95, 79 and 51 minutes (differences 0, -15, -43); deep sleep sensitivity 79.5%, 61.7%, 50.5%; most common error was deep labeled as light.
- **Limitations:** funded by Oura Ring Inc.; first author on Oura's medical advisory board; one night; healthy adults; three device models and their software versions at the time.
- **Supports:** size of wearable deep sleep error; spread of normal deep sleep in healthy adults (FAQ).
- **Access:** full text. Tables 2 and 4, funding and conflicts read directly from the PMC page text in the QA pass.

### 6. Schyvens AM, Peters B, Van Oost NC, et al. A performance validation of six commercial wrist-worn wearable sleep-tracking devices for sleep stage scoring compared to polysomnography
- **Year / journal:** 2025, SLEEP Advances 6(2):zpaf021
- **DOI:** https://doi.org/10.1093/sleepadvances/zpaf021
- **Evidence type:** experimental device validation vs PSG
- **Sample size:** 62 adults (52 male), patients with suspected sleep apnea and healthy participants
- **Main findings:** deep sleep bias vs PSG: -3.89, -2.19, +31.49, +44.44 and -25.20 minutes for the five devices reporting four stages (a sixth device merges stages and showed +73.20); conclusions say higher-agreement devices "could be effectively used to track prolonged and significant changes in sleep architecture".
- **Limitations:** one lab night; 84% male; device-specific; algorithm versions change.
- **Supports:** direction and size of deep sleep error; use for sustained trends.
- **Access:** full text, first 100,000 of about 165,000 characters read via page summary tool (covers abstract, methods, results tables and conclusions as reported; funding statement not seen in this session).

### 7. Gardiner C, Weakley J, Burke LM, et al. The effect of caffeine on subsequent sleep: a systematic review and meta-analysis
- **Year / journal:** 2023, Sleep Medicine Reviews 69:101764
- **DOI:** https://doi.org/10.1016/j.smrv.2023.101764 (PMID 36870101)
- **Evidence type:** systematic review and meta-analysis
- **Sample size:** 24 studies
- **Main findings:** caffeine reduced total sleep time by 45 minutes and deep sleep (N3 and N4) by 11.4 minutes and 1.4% of sleep.
- **Limitations:** doses and timing vary across the pooled studies; abstract does not give confidence intervals.
- **Supports:** caffeine as a contributor.
- **Access:** abstract only.

### 8. Ebrahim IO, Shapiro CM, Williams AJ, Fenwick PB. Alcohol and sleep I: effects on normal sleep
- **Year / journal:** 2013, Alcoholism: Clinical and Experimental Research 37(4):539-549
- **DOI:** https://doi.org/10.1111/acer.12006 (PMID 23347102)
- **Evidence type:** qualitative systematic review of studies in healthy volunteers
- **Main findings:** at all doses, a more consolidated first half of sleep and more disruption in the second half; the majority of studies confirm an increase in SWS in the first half of the night; total-night SWS increased at high doses; REM onset delayed.
- **Limitations:** qualitative, no pooled estimates; lab doses near bedtime.
- **Supports:** alcohol does not simply reduce deep sleep.
- **Access:** abstract only.

### 9. Gardiner C, Weakley J, Burke LM, et al. The effect of alcohol on subsequent sleep in healthy adults: a systematic review and meta-analysis
- **Year / journal:** 2025, Sleep Medicine Reviews 80:102030
- **DOI:** https://doi.org/10.1016/j.smrv.2024.102030 (PMID 39631226)
- **Evidence type:** systematic review and meta-analysis
- **Sample size:** 27 studies
- **Main findings:** delayed REM onset and reduced REM duration, dose-dependent from a low dose (up to 0.50 g/kg, about two standard drinks); shorter latency to N3 only at high doses; effects on total sleep time, efficiency and wake after sleep onset could not be determined.
- **Limitations:** abstract does not report a pooled effect on N3 duration.
- **Supports:** REM, not deep sleep, is the clearest casualty of alcohol.
- **Access:** abstract only (an open-access PDF exists in the authors' university repository; not read).

### 10. NHLBI, Sleep Apnea: Symptoms
- **Authors:** National Heart, Lung, and Blood Institute (NIH)
- **Year:** last updated January 9, 2025
- **URL:** https://www.nhlbi.nih.gov/health/sleep-apnea/symptoms
- **Evidence type:** official guidance
- **Main findings:** symptoms include breathing that starts and stops, frequent loud snoring, gasping for air, daytime sleepiness and tiredness.
- **Supports:** when to see a clinician.
- **Access:** full page read (page text fetched and searched).

### Checked but not cited
- Werth E, Dijk DJ, Achermann P, Borbély AA. Dynamics of the sleep EEG after an early evening nap. Am J Physiol 1996 (abstract read; primary source behind the nap finding in source 2).
- Borbély AA, et al. The two-process model of sleep regulation: a reappraisal. J Sleep Res 2016 (abstract read; full text returned 403).
- Lee YJ, et al. Interrater reliability of sleep stage scoring. J Clin Sleep Med 2022 (abstract read; N3 kappa 0.57). Left to the sibling accuracy article.

## Evidence gaps

- No study was found that directly compares deep sleep minutes in seven-hour and eight-hour sleepers at home. The statement that the last hours add little deep sleep is an inference from sources 1 and 2, and the article labels it as an inference in the text.
- Wearable validation covers specific devices in single lab nights. No published validation of a Vilo device was looked for or cited, and the article makes no claim about it.
- Night-to-night variability of lab-measured deep sleep within one person was not researched.

## Community context (anecdote only)

- **Reddit:** old.reddit.com could not be fetched and a Reddit-targeted search returned no threads. Gap recorded; no Reddit content is used.
- **Garmin Forums, "Deep sleep accuracy?"** (Forerunner 945 forum; relative dates only, original post over seven years old): owners report 10 to 20 minutes of deep sleep a night, compare with higher figures on another brand and question the algorithm. https://forums.garmin.com/sports-fitness/running-multisport/f/forerunner-945/171463/deep-sleep-accuracy/1589112
- **Singletrack World forum, "Deep Sleep"** (started November 11, 2020): original poster reports about 8 minutes of deep sleep after eight hours in bed and asks whether trackers can separate stages; replies report 30 minutes to 3 hours and advise looking at weekly trends on one device. https://singletrackworld.com/forum/off-topic/deep-sleep/
- **Fitbit Community, "Very little deep sleep"**: seen only as a search snippet; the URL now redirects to a Google Health community landing page, so the thread was not read.

Use in the article: one sentence saying such posts exist, labeled as anecdote, with no scientific claim attached.

## Unique editorial angle

Explain the reading with sleep-pressure physiology (deep sleep follows time awake, not time asleep), then give the measurement error in minutes, then report what two alcohol abstracts say (more slow-wave sleep early, less REM), without claiming more than the abstracts state. Do not offer tips for raising deep sleep, because none of the cited studies tested a home method.

## Overlap check (registry.json)

- VILO-DSR-001 (what happens during deep sleep): functions of the stage; linked, not repeated. Facts kept consistent (first-half timing, Ohayon 65 studies / 3,577 people, Robbins 35 adults and roughly 50% to 80% deep sleep sensitivity).
- VILO-WEA-008 (wearable accuracy): full validation evidence; this article uses only the deep sleep minute errors and links out. Figures match (0 to 43-minute underestimate; 25-minute underestimate to 44-minute overestimate).
- VILO-SLP-009 (tired after nine hours): different intent (feeling tired vs a low stage number); linked.
- VILO-CIR-007 (coffee timing) and VILO-HRV-013 (alcohol): one bullet each here, with links.

## Topic score (out of 100): 80

| Dimension | Score | Justification (observed only) |
|-----------|-------|-------------------------------|
| Search / AI query relevance | 20 / 25 | The exact question returns consumer articles, a Sleep Foundation page and multi-page forum threads on three device communities; no volume data was available and none is claimed. |
| Existing content gap | 20 / 25 | The pages read or summarized list causes but do not explain front-loading, quantify tracker error, or state the direction of the alcohol effect. Several competitors were not read in full. |
| Vilo brand relevance | 18 / 20 | Interpreting a sleep-stage reading from a wearable is central to a smart ring maker's audience. |
| Scientific evidence availability | 11 / 15 | Two NIH pages, three meta-analyses, two reviews and two validation studies exist, but four were read as abstracts only and no study tests the eight-hour question directly. |
| Business relevance | 11 / 15 | Builds trust with tracker users; no direct product claim is made or possible from this evidence. |

## Evidence QA pass (2026-12-15)

Sources are numbered here as in the final article (Boulos is 4, Robbins 5, Schyvens 6).

- Last-hours claim: no source found that states it; labelled as an inference in the article and the section heading softened.
- Age: Ohayon's wording is now quoted ("at a rate of about 2% per decade of age") instead of being converted to percentage points; Boulos is presented as a conflicting result with its abstract figures.
- Alcohol: limited to the literal content of the two abstracts; the synthesis sentence was removed and the text says only abstracts were read. The open-access PDF of source 9 was downloaded but its text could not be extracted.
- Robbins: Tables 2 and 4 read directly and confirmed (deep sleep 95/79/51 vs PSG 95/94/94 minutes; sensitivity 79.5/61.7/50.5%).
- Schyvens: deep sleep bias values confirmed in a second pass (-3.89, -2.19, +31.49, +44.44, -25.20; merged-stage device +73.20 excluded).
- Dijk: the summed "103 adults" replaced by the three group sizes the review gives; "not on how long you stay asleep" removed.
- Sibling drafts re-read; overlapping figures are unchanged and consistent.
