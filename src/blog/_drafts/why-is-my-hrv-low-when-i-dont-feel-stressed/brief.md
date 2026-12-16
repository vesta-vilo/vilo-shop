# Research Brief: VILO-STR-019

- **Topic ID:** VILO-STR-019
- **Proposed title:** Why Is My HRV Low When I Don't Feel Stressed?
- **Slug:** why-is-my-hrv-low-when-i-dont-feel-stressed
- **Pillar / cluster:** stress (Stress & Nervous System) / Stress Signals
- **Recommended format:** Real-world Signal (`real-world-signal`), 700 to 1,100 words
- **Research date:** 2026-12-15 (live web: WebSearch, WebFetch, NCBI E-utilities for PubMed abstracts, PMC for full text)
- **Status:** DRAFT_READY (agent self-assessment; needs editorial and scientific review)

## Primary search question

Why is my HRV low when I don't feel stressed?

## Search intent

Informational, problem-interpretation. The reader sees a low HRV or a "stressed" label that contradicts how they feel and wants to know whether the device is wrong, whether they are stressed without knowing it, or whether something is wrong with their health.

## Target audience

US adults who wear a ring or watch that reports HRV or a stress score. No medical background assumed.

## User problem

The device says "stress" on a calm day. The reader cannot tell whether to trust the number, their own feeling, or neither.

## Information gap (what I observed in results)

- Results for the query were manufacturer and health-publisher explainers on low HRV in general (Polar, Welltory, GoodRx, Cleveland Clinic) and a WHOOP community thread.
- The Welltory article (dated 2026) lists causes (stress, sleep, alcohol, training, illness, dehydration, caffeine, age, health conditions) and cites Cleveland Clinic, a WHOOP blog post and one cohort study. It does not address the felt-stress mismatch directly and ends in a product pitch. The Polar article could not be opened (HTTP 404 on the URL tried), so it was judged only from the search summary.
- Search summaries of these pages repeat the line that stress "registers physiologically even when you don't feel it". None of the results I saw cited the field studies that measured how weakly wearable HRV tracks self-reported stress, which is the direct evidence for this question.
- Not measured: search volume, difficulty, AI answer content. None is claimed.

## Scientific evidence

Access note: PubMed abstracts were retrieved through NCBI E-utilities (`efetch`). PMC full texts were read through the fetch tool, which returns a model-generated extraction and reads only the first 100,000 characters of a page; where that cut-off applied it is noted. The JMIR publisher page for Hirten 2021 returned empty content, so the PMC copy was used.

### S1. Shaffer F, Ginsberg JP (2017)
- **Title:** An Overview of Heart Rate Variability Metrics and Norms
- **Journal:** Frontiers in Public Health 5:258. DOI 10.3389/fpubh.2017.00258 (PMC5624990)
- **Evidence type:** Narrative review
- **Main findings used:** HRV is "the fluctuation in the time intervals between adjacent heartbeats". RMSSD is "the primary time-domain measure used to estimate the vagally mediated changes reflected in HRV". Time-domain HRV declines with age; context of recording matters; "Higher HRV is not always better".
- **Limitations:** narrative review; says nothing about wearables' stress scores.
- **Supports:** definition; RMSSD mainly parasympathetic; formula and recording length change the value.
- **Access:** full text (first 100,000 characters of the PMC page; tail not read).

### S2. Martinez GJ, Grover T, Mattingly SM, Mark G, D'Mello S, Aledavood T, Akbar F, Robles-Granda P, Striegel A (2022)
- **Title:** Alignment Between Heart Rate Variability From Fitness Trackers and Perceived Stress: Perspectives From a Large-Scale In Situ Longitudinal Study of Information Workers
- **Journal:** JMIR Human Factors 9(3):e33754. DOI 10.2196/33754 (PMC9389384)
- **Evidence type:** Observational longitudinal field study
- **Sample:** 657 information workers, Garmin vivosmart 3, 14,695 ecological momentary assessments over 8 weeks; follow-up of 327 for 1 week
- **Main findings:** Across time windows from 5 minutes to 24 hours, models explained on average 1% (SD 0.5%, marginal R2) of the variance in perceived stress; the best window (8 AM to 6 PM) explained 2.2%. Authors: wearable HRV "should not be considered a proxy for perceived stress".
- **Limitations (authors'):** homogeneous, higher-income and higher-education sample; self-report timing could not be verified; follow-up items not validated. The HRV features associated with stress were LF/HF, VLF power, triangular index and SDANN, not RMSSD. Wrist data in windows of 5 minutes to 24 hours around daytime surveys, not an overnight ring average. Key figures re-checked in the raw full text during the QA pass.
- **Supports:** the central claim that wearable HRV barely tracks felt stress in daily life.
- **Access:** abstract in full via E-utilities; full text via PMC (first 100,000 characters).

### S4. Kim HG, Cheon EJ, Bai DS, Lee YH, Koo BH (2018)
- **Title:** Stress and Heart Rate Variability: A Meta-Analysis and Review of the Literature
- **Journal:** Psychiatry Investigation 15(3):235–245. DOI 10.30773/pi.2017.08.17 (PMC5900369)
- **Evidence type:** Literature review (titled meta-analysis, but no pooled effect sizes are reported)
- **Sample:** 37 publications
- **Main findings:** HRV variables changed under stress in most studies; the most frequent pattern was low parasympathetic activity (lower HF, higher LF). Variation was inconsistent; breathing, posture, age, sex, obesity, smoking, alcohol and medication are named as confounders.
- **Limitations:** no quantitative pooling; mostly short induced-stress tasks; the abstract's conclusion is stronger than the body.
- **Supports:** lab link between stress and lower parasympathetic HRV, and its inconsistency.
- **Access:** full text. The article calls it "a review of 37 studies", not a meta-analysis, on purpose.

### S5. Siepe BS, Tutunji R, Rieble CL, Proppert RKK, Fried EI (2025)
- **Title:** Associations between ecological momentary assessment and passive sensor data in a large student sample
- **Journal:** Journal of Psychopathology and Clinical Science 134(8):912–925. DOI 10.1037/abn0001013
- **Evidence type:** Observational cohort (3 months)
- **Sample:** 781 students, Garmin vivosmart 4
- **Main findings:** sleep measures agreed between self-report and wearable; tiredness weaker; "measures of stress did not overlap for most individuals".
- **Limitations:** students; one device; the wearable measure is Garmin's stress score, not raw HRV.
- **Supports:** wearable stress and felt stress often disagree.
- **Access:** abstract only.

### S6. Pietilä J, Helander E, Korhonen I, Myllymäki T, Kujala UM, Lindholm H (2018)
- **Title:** Acute Effect of Alcohol Intake on Cardiovascular Autonomic Regulation During the First Hours of Sleep in a Large Real-World Sample of Finnish Employees: Observational Study
- **Journal:** JMIR Mental Health 5(1):e23. DOI 10.2196/mental.9519
- **Evidence type:** Observational, within-subject
- **Sample:** 4,098 employees with at least one recorded day with and one without alcohol
- **Main findings:** dose-dependent increase in sympathetic and decrease in parasympathetic regulation in the first 3 hours of sleep; effects present at low intake (≤0.25 g/kg), all P < .001.
- **Limitations:** self-reported intake; three authors had industry employment (Firstbeat, Nokia).
- **Supports:** alcohol lowers overnight parasympathetic activity even at low doses.
- **Access:** abstract only (the sibling draft VILO-REC-003 cites specific RMSSD values from the full text; this article does not repeat them).

### S7. Myllymäki T, Rusko H, Syväoja H, Juuti T, Kinnunen ML, Kyröläinen H (2012)
- **Title:** Effects of exercise intensity and duration on nocturnal heart rate variability and sleep quality
- **Journal:** European Journal of Applied Physiology 112(3):801–809. DOI 10.1007/s00421-011-2034-9
- **Evidence type:** Experimental, within-subject
- **Sample:** 14 healthy men, runs starting at 6 p.m.
- **Main findings:** nocturnal HRV lower after the 90-minute moderate run than on the control day (p < 0.01); intensity raised nocturnal heart rate but not HRV; sleep quality unchanged.
- **Limitations:** n = 14, men only, evening exercise.
- **Supports:** a long session can lower overnight HRV while sleep looks normal.
- **Access:** abstract only.

### S8. Zhang S, Niu X, Ma J, Wei X, Zhang J, Du W (2025)
- **Title:** Effects of sleep deprivation on heart rate variability: a systematic review and meta-analysis
- **Journal:** Frontiers in Neurology (2025), article 1556784. DOI 10.3389/fneur.2025.1556784 (PMC12394884)
- **Evidence type:** Systematic review and meta-analysis of RCTs
- **Sample:** 11 studies, 549 healthy participants; RMSSD and SDNN pooled from 4 studies each
- **Main findings:** RMSSD SMD −0.24 (95% CI −0.47 to −0.00, p < 0.05, I² = 22%); SDNN not significant; HF not significant (p = 0.06); LF/HF increased with high heterogeneity.
- **Limitations (authors'):** few studies with time-domain measures; small samples; wide age range; English and Chinese publications only. Deprivation ranged from under 4 hours to 72 hours, so it is not the same as an ordinary short night. The RMSSD confidence interval touches zero.
- **Supports:** only a qualified statement: lower RMSSD after experimental sleep loss, weak evidence.
- **Access:** full text (first 100,000 characters). Key figures re-checked in the raw Europe PMC full-text XML during the QA pass; volume 16 confirmed from the PubMed record (Front Neurol. 2025;16:1556784). The article states this finding qualitatively, without the effect size.

### S9. Hirten RP, Danieletto M, Tomalin L, et al. (2021)
- **Title:** Use of Physiological Data From a Wearable Device to Identify SARS-CoV-2 Infection and Symptoms and Predict COVID-19 Diagnosis: Observational Study
- **Journal:** Journal of Medical Internet Research 23(2):e26107. DOI 10.2196/26107 (PMC7901594)
- **Evidence type:** Prospective observational
- **Sample:** 297 health care workers with Apple Watch; 13 reported a positive PCR test
- **Main findings:** amplitude of the circadian pattern of SDNN differed between infected and uninfected participants (P = .006) and in the 7 days before and after diagnosis versus uninfected periods (P = .01); the amplitude was lower in infected periods.
- **Limitations (authors'):** few cases; sporadic HRV sampling by the watch; SDNN only; self-reported diagnosis; sleep not captured.
- **Supports:** HRV pattern can shift around an infection; small signal.
- **Access:** full text via PMC (fetch-tool extraction, then re-checked in the raw Europe PMC XML during the QA pass: amplitude 0.29 ms and 1.22 ms versus 5.31 ms; average level, MESOR, not significantly different). The article describes this literally as a smaller day-to-night swing, not as lower HRV.

### S10. Williams DP, Koenig J, Carnevali L, Sgoifo A, Jarczok MN, Sternberg EM, Thayer JF (2019)
- **Title:** Heart rate variability and inflammation: A meta-analysis of human studies
- **Journal:** Brain, Behavior, and Immunity 80:219–226. DOI 10.1016/j.bbi.2019.03.009
- **Evidence type:** Meta-analysis
- **Sample:** 51 studies
- **Main findings:** generally negative associations between HRV indices and inflammatory markers; strongest for SDNN and HF-HRV.
- **Limitations:** associations, mostly cross-sectional; effect sizes not in the abstract; chronic low-grade inflammation is not the same as an acute infection.
- **Supports:** lower HRV goes with higher inflammation markers (association).
- **Access:** abstract only (paywalled).

### S11. Castro-Sepulveda M, Cerda-Kohler H, Pérez-Luco C, Monsalves M, Andrade DC, Zbinden-Foncea H, Báez-San Martín E, Ramírez-Campillo R (2015)
- **Title:** Hydration status after exercise affect resting metabolic rate and heart rate variability
- **Journal:** Nutrición Hospitalaria 31(3):1273–1277. DOI 10.3305/nh.2015.31.3.8523
- **Evidence type:** Small parallel-group experiment
- **Sample:** 14 college athletes (7 dehydration, 7 rehydration), −3.4% body mass
- **Main findings:** four hours later only the dehydration group showed a significant reduction in HRV.
- **Limitations:** n = 7 per group; exercise-induced, large fluid loss; the abstract does not name the HRV metric.
- **Supports:** only the cautious statement that heavy dehydration lowered HRV in one tiny study.
- **Access:** abstract only.

### S12. Schmalenberger KM, Eisenlohr-Moul TA, Würth L, Schneider E, Thayer JF, Ditzen B, Jarczok MN (2019)
- **Title:** A Systematic Review and Meta-Analysis of Within-Person Changes in Cardiac Vagal Activity across the Menstrual Cycle
- **Journal:** Journal of Clinical Medicine 8(11):1946. DOI 10.3390/jcm8111946
- **Evidence type:** Systematic review and meta-analysis
- **Sample:** 37 studies, 1,004 individuals
- **Main findings:** significant decrease in cardiac vagal activity from the follicular to the luteal phase.
- **Supports:** cycle phase as a non-emotional cause. Consistent with sibling draft VILO-WH-006, which covers it in depth.
- **Access:** abstract only.

### S13. Natarajan A, Pantelopoulos A, Emir-Farinas H, Natarajan P (2020)
- **Title:** Heart rate variability with photoplethysmography in 8 million individuals: a cross-sectional study
- **Journal:** The Lancet Digital Health 2(12):e650–e657. DOI 10.1016/S2589-7500(20)30246-6
- **Evidence type:** Cross-sectional
- **Sample:** 8,203,261 Fitbit users
- **Main findings:** HRV metrics decrease with age; strong diurnal variation; HF power (0600–0700 h) decreased by 82.0% in men and 80.9% in women from age 20 to 60.
- **Limitations:** cross-sectional; Fitbit owners; funded by Fitbit.
- **Supports:** age effect; why comparing with others misleads. Same figures as sibling draft VILO-HRV-004.
- **Access:** abstract only.

### Vendor / reference sources
- **S3. Oura Blog, "Which Day of the Week Are Oura Members Most Stressed?" (Locke Hughes, Jan 23, 2024).** Page read. Describes stressed time as periods when the body shows signs of stress (lower-than-usual HRV, quicker resting pulse, faster breathing, temperature dips) and names workouts, alcohol, sauna and heavy meals as triggers. Vendor content, used only for what a vendor says its own feature does.
- **S14. Cleveland Clinic, "Heart Rate Variability (HRV)".** Page read twice. States that a low HRV "can be a sign of health problems, including heart conditions", lists stress, anxiety or depression, sleep, BMI and aging as factors, says "an EKG is more accurate" than a smartwatch and that a healthcare provider is the best source for understanding HRV. Shows "Last updated on 09/02/2026" (date format ambiguous, so the reference gives an access date). It gives no specific threshold for seeking care; the article's "several weeks with no explanation" advice is labelled in the text as Vilo's own rule of thumb, not a clinical guideline.

### Evidence gaps
- No study was found that tests an overnight ring HRV reading against felt stress; the two field studies used wrist-tracker data around daytime surveys (HRV windows from 5 minutes to 24 hours).
- No good evidence was found on everyday mild dehydration and resting HRV. One search for a resting randomized crossover study found none.
- No evidence-based threshold exists (that I found) for how long a low wearable HRV should persist before seeing a clinician.
- Medication and caffeine effects are named in reviews but were not researched for this article and are left out.

## Community context (anecdote only)

- **Reddit:** old.reddit.com could not be fetched ("unable to fetch") and no Reddit thread surfaced in searches. No Reddit content is used.
- **WHOOP Community, "Very Low HRV Average Causing Possible Recovery Score Issues" (July 2026), read.** A 20-year-old athletic user with an average HRV near 18 ms asks whether a low baseline makes recovery and stress scores inaccurate. No replies at the time of reading.
- **Suunto forum, "Why am I always stressed?", read.** A new watch owner reports constant "stressed" readings on vacation and after full nights of sleep while not feeling stressed; replies point to resting heart rate settings, sleep, alcohol and activity.
- **Takeaway:** the recurring question is "is the device wrong or am I?", often mixed with worry about a low absolute number compared with other people. Neither thread is cited in the article.

## Unique editorial angle

Separate the two meanings of "stress". The wearable's stress is a body state inferred from HRV; felt stress is a report. Field studies put a number on how little the two overlap (about 1% of variance), which makes a low reading on a calm day unsurprising. Then list the non-emotional causes with one study each and honest limits (especially hydration, where the evidence is thin), avoid the unsupported "you are stressed and don't know it" claim, and say when a persistent low reading is worth a clinician's time.

## Overlap check (registry.json)

- VILO-STR-005 (stress after eating): meals are mentioned in one line and linked, not repeated.
- VILO-REC-003 (low recovery after good sleep): shares alcohol, training and illness as causes. This article uses the same Pietilä and Myllymäki studies consistently, a different illness study (Hirten, HRV-based, where VILO-REC-003 uses Mishra, heart-rate-based), and stays on the felt-stress question, not the composite score.
- VILO-HRV-004 (what HRV is): definitions and device accuracy are linked, not repeated; the Natarajan age figures match.
- VILO-WH-006 (cycle): one line and a link.
- VILO-HRV-012 (HRV drop after a rest day) is not yet drafted; no overlap in intent.

## Topic score (internal editorial priority, not a ranking forecast)

| Dimension | Score | Justification (from what was observed) |
|-----------|-------|-----------------------------------------|
| Search / AI query relevance | 20 / 25 | Several publishers target "low HRV" causes and forum users ask this exact mismatch question; no volume data available, so scored conservatively. |
| Existing content gap | 19 / 25 | Cause lists are well covered by competitors; none seen cited the field studies on HRV versus felt stress or flagged how thin the hydration evidence is. |
| Vilo brand relevance | 18 / 20 | Interpreting HRV and stress labels is central to a health-tracking ring. |
| Scientific evidence availability | 12 / 15 | Two large field studies and three meta-analyses exist; several causes rest on small studies and seven sources were abstract-only. |
| Business relevance | 10 / 15 | Builds trust in reading wearable data; no product tie and no product claims. |
| **Total** | **79 / 100** | Worth researching; just under the high-priority threshold. |
