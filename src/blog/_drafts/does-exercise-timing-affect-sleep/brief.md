# Research Brief: VILO-REC-015

- **Topic ID:** VILO-REC-015
- **Proposed title:** Does Exercise Timing Affect Sleep?
- **Slug:** does-exercise-timing-affect-sleep
- **Pillar / cluster:** recovery (Recovery & Readiness) / Training and Sleep
- **Recommended format:** Evidence Brief (800 to 1,200 words)
- **Research date:** 2026-12-15
- **Status:** DRAFT_READY (agent self-assessment; not reviewed by a human)

## Primary search question

Does exercise timing affect sleep?

## Search intent

Informational, with a practical decision behind it: "Is it OK to train in the evening, and how long before bed should I stop?" Secondary intent for wearable users: "Why are my overnight heart rate and HRV worse after a late session?"

## Target audience

US adults who train regularly, often after work, and who track sleep or recovery with a ring, watch or band. No science background assumed.

## User problem

Readers have heard two opposite rules ("never exercise at night" and "evening exercise is fine"). They want to know which is right and where the limit is.

## Information gap (observed on 2026-12-15)

Competing pages opened:

- **Sleep Foundation, "What's the Best Time of Day to Exercise for Sleep?"** (updated December 10, 2026): says there is no single best time; cites Stutz 2019 and Youngstedt 2019 among 15 references; gives no sample sizes or effect sizes; does not cite the 2025 Nature Communications wearable study or the 2021 and 2026 Sleep Medicine Reviews meta-analyses.
- **Harvard Health, "Does exercising at night affect sleep?"** (July 24, 2024): short Q&A built on one review (the Stutz meta-analysis, not named); no sample sizes, no wearable data, no circadian content.
- Search results also listed Nike, Peloton, Outside, Fortune and Houston Methodist pages (seen as result snippets only, not opened). Snippets showed some of them report the 2025 Monash/WHOOP study and some the 2021 meta-analysis, usually one or the other.

Gap this article fills: it puts the lab meta-analyses (2019, 2021, 2022, 2026) next to the 2025 wearable cohort, explains why they look contradictory (lab trials mostly test light-to-moderate strain; the cohort is observational and separates strain levels), gives the actual effect sizes, and states the limits of both, including the WHOOP author affiliation.

## Scientific evidence

Access notes: nature.com and link.springer.com redirected to a login/cookie wall and pubmed.ncbi.nlm.nih.gov returned a cookie page. PubMed abstracts were retrieved through NCBI E-utilities (efetch). PMC full text was retrieved through the E-utilities PMC endpoint for the three open-access papers. Nothing below is from memory alone.

### S1 (ref 1). Stutz, Eiholzer, Spengler 2019
- **Title:** Effects of Evening Exercise on Sleep in Healthy Participants: A Systematic Review and Meta-Analysis
- **Journal:** Sports Medicine 2019;49(2):269-287. DOI 10.1007/s40279-018-1015-0. PMID 30374942
- **Evidence type:** systematic review and meta-analysis (random effects)
- **Sample:** 23 studies of a single evening exercise session vs no-exercise control, healthy adults
- **Main findings:** REM latency +7.7 min (p = 0.032); slow-wave sleep +1.3 percentage points (p = 0.041); stage 1 −0.9 pp (p = 0.001). Higher temperature at bedtime associated with lower sleep efficiency and more wake after sleep onset; higher physical stress associated with lower sleep efficiency and more WASO; all significant moderator effects disappeared after removing one study. Conclusion: studies do not support the hypothesis that evening exercise negatively affects sleep, "rather the opposite"; sleep-onset latency, total sleep time and sleep efficiency "might be impaired after vigorous exercise ending ≤ 1 h before bedtime."
- **Full-text details (QA pass):** 275 participants; average age 28.9; 17 of 23 studies male only; exercise ended on average 1.8 h before bedtime (range 0.12 to 4 h). The ≤ 1 h exception is illustrated by one trial (Oda and Shirakawa): vigorous running for 30 min ending 1 h before bed, SOL +14.0 min, TST −14.6 min, SE −3.1 pp; moderate exercise ending 1 h or 0.5 h before bed had no effect. Not supported by the regression or moderator analyses; presented as a hypothesis. Authors call the pooled effects small and not robust to removing single studies.
- **Limitations:** single-session trials; moderator results fragile; mostly young men.
- **Supports:** claims C1, C4, C5, C15.
- **Access:** full text (open-access copy in the ETH Research Collection, DOI 10.3929/ethz-b-000304049), read in the QA pass; abstract via E-utilities before that.

### S2 (ref 2). Leota et al. 2025
- **Title:** Dose-response relationship between evening exercise and sleep
- **Authors:** Leota J, Presby DM, Le F, Czeisler MÉ, Mascaro L, Capodilupo ER, Wiley JF, Drummond SPA, Rajaratnam SMW, Facer-Childs ER
- **Journal:** Nature Communications 2025;16:3297. DOI 10.1038/s41467-025-58271-x. PMID 40234380, PMCID PMC12000559
- **Evidence type:** large retrospective observational cohort (within-person modelling, generalized additive mixed models)
- **Sample:** 14,689 WHOOP subscribers, 4,084,354 person-nights, Sep 1 2021 to Aug 31 2022; mean age 37.9; 73.83% men; each wore the device at least 350 days and logged at least 50 exercises in the analysis window.
- **Table values used (QA pass):** Light vs no exercise at −2 h: sleep onset +3.99 min, sleep duration −8.35 min.
- **Main findings:** Later exercise timing and higher strain associated with later sleep onset, shorter sleep, lower sleep quality, higher nocturnal resting heart rate, lower nocturnal HRV. "Regardless of strain, exercise bouts ending ≥4 hours before sleep onset are not associated with changes in sleep." Light or moderate strain ending more than about 2 h before habitual sleep onset: sleep onset and quality similar to non-exercise nights. Maximal vs light strain ending 2 h before habitual sleep onset: sleep onset 36.0 min later, sleep duration 5.4% (22.2 min) shorter, RHR 6.8% (3.9 beats/min) higher, HRV 14.1% (8.3 units RMSSD) lower, sleep quality 0.87 pp lower. Strain categories: light (e.g. brisk walk, slow jog; 30 min at 65% HRmax; 46.5% of sessions), moderate (35.8%), high (15.3%), maximal (hockey match, half marathon; 2.4%). Findings did not differ by gender, age or BMI.
- **Limitations (authors'):** device cannot detect when sleep was first attempted, so no sleep-onset latency; strain score may underestimate strength training; no control for confounds such as bright light; physically active sample only. Discussion also lists caffeine, food and alcohol around evening exercise as possible behavioural contributors. Note also: all exercise levels were associated with slightly higher RHR and lower HRV than non-exercise days, even 6 to 10 h before sleep (authors call these minimal).
- **Conflicts:** two authors (E.R.C., D.M.P.) are WHOOP employees; data are proprietary WHOOP data; no specific funding.
- **Supports:** claims C2, C3, C9 to C14, C17, C18.
- **Access:** full text (PMC XML), including Tables 1 to 6, methods, limitations and competing interests.

### S3 (ref 3). Frimpong et al. 2021
- **Title:** The effects of evening high-intensity exercise on sleep in healthy adults: A systematic review and meta-analysis
- **Journal:** Sleep Medicine Reviews 2021;60:101535. DOI 10.1016/j.smrv.2021.101535. PMID 34416428
- **Evidence type:** systematic review and meta-analysis of experimental trials
- **Sample:** 15 acute studies, 194 participants, good sleepers aged 18 to 50
- **Main findings:** acute evening high-intensity exercise ending 0.5 to 4 h before bedtime decreased REM sleep (−2.34%; p = 0.002); no other significant changes; regular evening HIE did not disrupt sleep; HIE 2 to 4 h before bedtime does not disrupt sleep.
- **Limitations:** healthy good sleepers only; small trials.
- **Supports:** claim C6.
- **Access:** abstract only (paywalled; no open copy found). The abstract reports "−2.34%" for REM sleep; because the unit could not be confirmed, the article states the REM reduction qualitatively and quotes no number.

### S4 (ref 4). Yue et al. 2022
- **Title:** Different Intensities of Evening Exercise on Sleep in Healthy Adults: A Systematic Review and Network Meta-Analysis
- **Journal:** Nature and Science of Sleep 2022;14:2157-2177. DOI 10.2147/NSS.S388863. PMCID PMC9760070
- **Evidence type:** systematic review and network meta-analysis
- **Sample:** 28 studies, 325 participants (290 male, 35 female; mean age 25, range 18 to 49); 23 studies men only
- **Main findings:** no significant differences between intensities, except that high-intensity evening exercise reduced REM sleep vs no exercise (MD −1.95%, 95% CrI −3.58 to −0.35). Moderate intensity ranked best, non-significant trends.
- **Limitations:** almost all young men, good sleepers, acute sessions.
- **Supports:** claims C7, C15.
- **Access:** full text (PMC XML); participant table read.

### S5 (ref 5). Souabni et al. 2026
- **Title:** Effects of morning versus evening exercise on sleep: a systematic review of comparative studies with a meta-analysis of randomized controlled trials
- **Journal:** Sleep Medicine Reviews 2026;90:102358. DOI 10.1016/j.smrv.2026.102358. PMID 42632303
- **Evidence type:** systematic review; meta-analysis of RCTs
- **Sample:** 25 studies (5 observational, 2 non-randomized, 18 RCTs; 16 RCTs pooled)
- **Main findings:** no clear overall advantage of morning over evening exercise for most sleep outcomes; evening/nighttime exercise associated with higher WASO (SMD −0.51, 95% CI −0.89 to −0.12), to be interpreted with caution because of possible small-study effects; differences more apparent at higher intensities.
- **Supports:** claim C8.
- **Access:** abstract only.

### S6 (ref 6). Youngstedt, Elliott, Kripke 2019
- **Title:** Human circadian phase-response curves for exercise
- **Journal:** The Journal of Physiology 2019;597(8):2253-2268. DOI 10.1113/JP276943. PMCID PMC6462487
- **Evidence type:** laboratory experimental study
- **Sample:** 99 aerobically fit adults (51 aged 59 to 75; 48 aged 18 to 30)
- **Main findings:** 1 h moderate treadmill exercise on 3 consecutive days at one of eight clock times, under a 90-minute ultrashort sleep-wake schedule in dim light. Phase advances of the urinary melatonin metabolite (aMT6s) rhythm at 7 am and 1 to 4 pm; delays from 7 to 10 pm; no significant age or sex differences.
- **Limitations:** artificial schedule; measures circadian phase, not sleep; fit volunteers.
- **Supports:** claim C16.
- **Access:** abstract plus parts of the full text (methods) on PMC.

### S7 (ref 7). Kredlow et al. 2015
- **Title:** The effects of physical activity on sleep: a meta-analytic review
- **Journal:** Journal of Behavioral Medicine 2015;38(3):427-449. DOI 10.1007/s10865-015-9617-6. PMID 25596964
- **Evidence type:** meta-analysis; 66 studies
- **Main findings:** regular exercise has small beneficial effects on total sleep time and sleep efficiency, small-to-medium on sleep onset latency, moderate on sleep quality. Time of day was one of several moderators (direction not given in abstract, so not used).
- **Supports:** claim C19.
- **Access:** abstract only.

### S8 (ref 8). NHLBI, Healthy Sleep Habits
- **URL:** https://www.nhlbi.nih.gov/health/sleep-deprivation/healthy-sleep-habits (last updated March 24, 2022)
- **Evidence type:** official guidance
- **Text used:** "Use the hour before bed for quiet time. Avoid intense exercise and bright artificial light..."
- **Supports:** claim C20.
- **Access:** full page.

### Read but not cited
- ETH Zurich press release on S1 (EurekAlert!, December 13, 2018, https://www.eurekalert.org/news-releases/617842): cited in the first draft for the single-study caveat; replaced in the QA pass by the paper's own full text.
- Myllymäki et al. 2011, J Sleep Res (abstract): 11 fit young adults, exhaustive cycling ending about 2 h 13 min before bed; sleep quality unchanged, heart rate higher during sleep (54 vs 51), mainly in the first three hours. Consistent with S2; left out for length.
- CDC "About Sleep" (May 15, 2024) and AASM Sleep Education "Healthy Sleep Habits" (updated August 2020): both say to exercise regularly and give no timing advice.

### Evidence gaps
- No randomized trial tests a "four-hour rule"; the threshold comes from one observational cohort of one brand's users.
- Lab trials are almost all in young men; women, older adults and people with insomnia are under-studied.
- Full text of S3 (Frimpong), S5 (Souabni) and S7 (Kredlow) was not available; only counts and qualitative conclusions from their abstracts are used.
- In S2 the authors' "four hours" summary and their tables differ slightly: at −4 h maximal sessions still differ from light ones (summed contrasts about 18 min later onset, about 9 min shorter sleep); at −6 h the differences are under 1 min. The article describes a gradual transition and attributes the four-hour statement to the authors.
- Chronotype (morning vs evening types) may change the response; no source read in full addressed it well enough to cite, so it is not in the article.

## Community context (anecdote only)

- reddit.com and old.reddit.com could not be fetched (tool blocked), so no Reddit thread was read and none is characterized.
- The WHOOP community forum search (three queries on evening or late workouts and sleep) returned no thread on this question.
- No community content is used in the article. This research dimension is incomplete.

## Unique editorial angle

"Evening exercise is fine" and "evening exercise hurts sleep" are both headlines from real studies. The article reconciles them: the question is the combination of how hard and how late, and the two bodies of evidence (small controlled lab trials, one large uncontrolled wearable cohort) have different weaknesses. It also connects the finding to what a wearable user actually sees the next morning (overnight heart rate and HRV).

## Internal links (registry slugs)

- why-is-my-recovery-score-low-after-good-sleep (body, keep reading)
- what-happens-during-deep-sleep (body, keep reading)
- what-to-track-to-understand-recovery (body, keep reading)
- why-does-my-hrv-drop-after-a-rest-day (keep reading)

All targets are unpublished at draft time. Overlap check: VILO-REC-003 covers a long training day as one cause of a low score, using a different study (Myllymäki 2012); this article covers timing and links to it instead of repeating it.

## Topic score: 83 / 100 (self-assessed, internal priority only)

| Dimension | Score | Justification (observed only) |
|-----------|-------|-------------------------------|
| Search / AI query relevance | 21 / 25 | The query returned dedicated pages from Sleep Foundation, Harvard Health, Nike, Peloton and Outside; no volume data was available and none is claimed. |
| Existing content gap | 17 / 25 | The topic is well covered, but the two pages opened give no effect sizes and neither combines the lab meta-analyses with the 2025 cohort. |
| Vilo brand relevance | 17 / 20 | Training load and overnight heart signals are central to the Recovery & Readiness pillar. |
| Scientific evidence availability | 14 / 15 | Four meta-analyses, one very large cohort and one circadian experiment; no RCT of a timing threshold. |
| Business relevance | 14 / 15 | Helps wearable users read overnight heart rate and HRV after late sessions; no product claim made. |
