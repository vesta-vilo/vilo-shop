# Research Brief: VILO-SLP-018

Research date: 2026-12-15. Researched and drafted by an agent; nothing here has been checked by a human.

## Topic

- **Topic ID:** VILO-SLP-018
- **Proposed title:** What Is the Relationship Between Sleep Regularity and Health?
- **Slug:** sleep-regularity-and-health
- **Pillar / cluster:** sleep (Sleep Optimization) / Sleep Regularity
- **Recommended format:** evidence-brief (800 to 1,200 words)
- **Primary search question:** What is the relationship between sleep regularity and health?
- **Search intent:** Informational. The reader wants to know whether a consistent sleep schedule matters for health, how strong the evidence is, and what a "regularity" number means.
- **Target audience:** US adults who have seen headlines that regularity "beats" duration, and wearable users who see a regularity or consistency score.
- **User problem:** Headlines and device scores imply that irregular sleep shortens life. The reader cannot tell how big the effect is, whether it is causal, or what a good score would be.

## Information gap (what I observed in current results)

Pages opened: Oura blog "Why a Consistent Sleep Schedule is Key…" (dated November 10, 2026), Harvard Gazette (September 19, 2023). Seen in search results only, not opened: Whoop "Sleep Consistency" pages, Tom's Guide, National Geographic, Stronger by Science, Ultrahuman, Sleep Cycle.

- The two pages I opened report the associations with hedged wording but neither has a limitations section, and neither says plainly that the studies are observational.
- Neither explains how regularity is calculated, or that different studies use different measures.
- I did not see any page point out that the two UK Biobank mortality papers report very different SRI medians (81 and 60) from the same recordings, or that the two papers are the same cohort and so not independent confirmation.
- Vendor pages give user-base averages and targets for their own scores (search snippet: Whoop states a member average near 68% and suggests 80% as a goal). These are not clinical benchmarks.
- No search volume or difficulty data was available to me, and none is estimated here.

## Unique editorial angle

An evidence audit rather than a pitch for consistency: (1) define regularity and the three common measures; (2) give the main cohort results with absolute context (sample, deaths or events, adjusted estimates, confidence intervals); (3) show that the risk signal sits mostly at the very irregular end (Cribb's plateau above the median); (4) show that SRI values are not comparable across methods; (5) state clearly that no trial evidence exists. The how-to is left to VILO-SLP-010.

Overlap check against registry.json: VILO-SLP-010 (how-to-build-a-consistent-sleep-schedule) is the action lab and already links here. It cites Windred 2024 (about 61,000 adults, 20% to 48%, median SRI 81, roughly six years) and the NSF consensus. This article uses the same figures and adds detail; it gives no schedule-building steps. No other registry entry targets this intent.

## Scientific evidence

Access notes: PMC pages worked for the first fetches and later returned a browser check, so later sources were read through the NCBI E-utilities API (PubMed abstracts; PMC XML where the publisher allows it). ScienceDirect, sleephealthjournal.org, nih.gov news and Europe PMC (after one success) returned 403 or 503. All sources were read through a fetch tool that returns a summary of the page text, so quoted figures should be re-checked against the PDFs by the scientific reviewer.

### [1] Windred et al. 2024

- **Title:** Sleep regularity is a stronger predictor of mortality risk than sleep duration: a prospective cohort study
- **Authors:** Windred DP, Burns AC, Lane JM, Saxena R, Rutter MK, Cain SW, Phillips AJK
- **Year / journal:** 2024, *Sleep* 47(1):zsad253. https://doi.org/10.1093/sleep/zsad253 (PMC10782501)
- **Evidence type:** Prospective cohort (UK Biobank)
- **Sample:** 60,977 (abstract; the body text gives 60,997 in one place). Mean age 62.8, 55.0% female. 7 days of wrist accelerometry.
- **Main findings:** Median SRI 81.0 (IQR 73.8 to 86.3). 1,859 deaths over mean 6.30 years. Versus the least regular fifth, the top four fifths had 20% to 48% lower all-cause mortality. Table 2: minimally adjusted HRs 0.72, 0.62, 0.54, 0.52; fully adjusted 0.80, 0.75, 0.72, 0.70 (0.59 to 0.83 for the top fifth). Cardiometabolic mortality 22% to 57% lower, cancer 16% to 39% lower. SRI models fit better than duration models (AIC); adding duration to SRI did not significantly improve fit (p = 0.14 to 0.20).
- **Limitations:** Observational; one week of data; covariates measured at a different time; 97.2% white; possible over-adjustment for mediators; authors say regularity "may be both a cause and marker of premature mortality risk".
- **Supports:** mortality association, comparison with duration, median SRI 81, limitations.
- **Access:** Full text via PMC (first 100,000 of about 109,000 characters; the end, mostly references, not read).

### [2] Cribb et al. 2023

- **Title:** Sleep regularity and mortality: a prospective analysis in the UK Biobank
- **Authors:** Cribb L, Sha R, Yiallourou S, Grima NA, Cavuoto M, Baril AA, Pase MP
- **Year / journal:** 2023, *eLife* 12:RP88359. https://doi.org/10.7554/eLife.88359 (PMC10666928)
- **Evidence type:** Prospective cohort (UK Biobank, same cohort as [1])
- **Sample:** 88,975; mean age 62; 56% women; median follow-up 7.1 years; 3,010 deaths.
- **Main findings:** Median SRI 60 (SD 10); the Results text gives 61 in one place. Non-linear association. Versus median: 5th percentile (SRI 41) HR 1.53 (1.41 to 1.66); 95th percentile (SRI 75) HR 0.90 (0.81 to 1.00). CVD mortality 1.88 (1.61 to 2.21) at the 5th percentile. With BMI, physical activity, systolic blood pressure and blood pressure medication added, the 5th-percentile all-cause HR was 1.22 (1.07 to 1.39). Adding sleep duration and wake after sleep onset gave similar results.
- **Limitations:** Observational; residual confounding; accelerometer sleep estimation can misclassify; no sleep diaries; the default algorithm does not detect naps.
- **Supports:** shape of the association, median SRI 60, attenuation after further adjustment, measurement limits.
- **Access:** Full text via PMC page and PMC XML (body read; appendix tables and references truncated). The eLife site itself would not load, so the eLife assessment was not read.

### [3] Huang, Mariani, Redline 2020

- **Title:** Sleep irregularity and risk of cardiovascular events: the Multi-Ethnic Study of Atherosclerosis
- **Year / journal:** 2020, *Journal of the American College of Cardiology* 75(9):991–999. https://doi.org/10.1016/j.jacc.2019.12.054 (PMC7237955)
- **Evidence type:** Prospective cohort (MESA, US)
- **Sample:** 1,992 free of CVD; mean age about 69; 7-day wrist actigraphy; median follow-up 4.9 years; 111 events.
- **Main findings:** SD of sleep duration >120 min vs ≤60 min: HR 2.14 (1.24 to 3.68). SD of sleep-onset time >90 min vs ≤30 min: HR 2.11 (1.13 to 3.91). Adjusted for risk factors, average sleep duration and other sleep variables. Similar after excluding shift workers and early events.
- **Limitations:** Modest sample and few events; short follow-up; reverse causation and residual confounding not excluded; actigraphy agrees only modestly with polysomnography.
- **Supports:** cardiovascular association, SD-based measure, measurement limits.
- **Access:** Full text (author manuscript on PMC).

### [4] Kalkanis et al. 2025

- **Title:** Sleep regularity as an important component of sleep hygiene: a systematic review
- **Authors:** Kalkanis A, Lenkens D, Steiropoulos P, Testelmans D
- **Year / journal:** 2025, *Sleep Medicine Reviews* 84:102203. https://doi.org/10.1016/j.smrv.2025.102203
- **Evidence type:** Systematic review, narrative synthesis (no meta-analysis)
- **Sample:** 59 studies (3,140 records screened; search to July 1, 2025).
- **Main findings:** Meta-analysis not feasible because of heterogeneity. Moderate-certainty evidence (van Tulder taxonomy) linking irregular timing to depression and anxiety symptoms, higher BMI, insulin resistance, hypertension and incident cardiovascular events. Five low-bias cohorts showed 20% to 88% higher all-cause mortality in the least regular sleepers. Low SRI associated with a 26% to 53% higher dementia risk.
- **Limitations:** Abstract only, so the included-study list and grading details were not checked. The underlying studies are observational.
- **Supports:** breadth of associations and the certainty rating.
- **Access:** Abstract only (PubMed, PMID 41259946).

### [5] Phillips et al. 2017

- **Title:** Irregular sleep/wake patterns are associated with poorer academic performance and delayed circadian and sleep/wake timing
- **Authors:** Phillips AJK, Clerx WM, O'Brien CS, Sano A, Barger LK, Picard RW, Lockley SW, Klerman EB, Czeisler CA
- **Year / journal:** 2017, *Scientific Reports* 7:3216. https://doi.org/10.1038/s41598-017-03171-4 (PMC5468315)
- **Evidence type:** Observational study with circadian phase measurement
- **Sample:** 61 undergraduates, about 30 days of sleep diaries; 12 most and 12 least regular compared.
- **Main findings:** Introduces the SRI: percentage probability of being in the same state at two time points 24 h apart; 100 = identical daily timing, 0 = random. Sleep duration did not differ between groups (7.16 vs 7.27 h) and did not correlate with SRI (r = 0.05). Melatonin onset later in irregular sleepers (00:08 vs 21:32); lower-amplitude daily light rhythm.
- **Limitations:** Small; one university; diaries; melatonin measured once; association only. Note: the fetch summary reported an "average delay of 2.2 h" in the text while the group means differ by about 2.6 h, so the article says "more than two hours".
- **Supports:** SRI definition, regularity independent of duration, circadian-timing hypothesis.
- **Access:** Full text via PMC (first 100,000 of about 106,000 characters).

### [6] Fischer, Klerman, Phillips 2021

- **Title:** Measuring sleep regularity: theoretical properties and practical usage of existing metrics
- **Year / journal:** 2021, *Sleep* 44(10):zsab103. https://doi.org/10.1093/sleep/zsab103 (PMC8503839)
- **Evidence type:** Simulation / methods study
- **Main findings:** No standard measure exists. Standard deviation and interdaily stability measure deviation from a person's average; composite phase deviation and SRI measure change between consecutive days; social jet lag measures weekly but not daily change. SD and CPD did not capture fragmentation; IS and SRI responded similarly to naps and awakenings. SD and IS need more than a week of data for unbiased estimates.
- **Limitations:** Abstract only; simulations, not health outcomes.
- **Supports:** lack of a standard, what each measure captures.
- **Access:** Abstract only (PMC page showed a browser check; PMC XML is abstract-only for this publisher).

### [7] Huang, Redline 2019

- **Title:** Cross-sectional and prospective associations of actigraphy-assessed sleep regularity with metabolic abnormalities: the Multi-Ethnic Study of Atherosclerosis
- **Year / journal:** 2019, *Diabetes Care* 42(8):1422–1429. https://doi.org/10.2337/dc19-0596 (PMC6647049)
- **Evidence type:** Cohort (cross-sectional n = 2,003; prospective n = 970)
- **Main findings:** Per 1-hour increase in SD of sleep duration, 27% higher odds of metabolic syndrome (95% CI 1.10 to 1.47); per 1-hour increase in SD of sleep-onset timing, 23% higher (1.06 to 1.42). Prospective: OR 1.27 (0.97 to 1.65) for duration variability and 1.36 (1.03 to 1.80) for timing variability.
- **Limitations:** Abstract only; observational; the prospective duration estimate's interval includes 1.
- **Supports:** metabolic association.
- **Access:** Abstract only (PubMed, PMID 31167888).

### [8] Sletten et al. 2023

- **Title:** The importance of sleep regularity: a consensus statement of the National Sleep Foundation sleep timing and variability panel
- **Year / journal:** 2023, *Sleep Health* 9(6):801–820. https://doi.org/10.1016/j.sleh.2023.07.016
- **Evidence type:** Expert consensus with literature review (modified Delphi, RAND/UCLA method, two voting rounds)
- **Sample:** 63 full-text publications.
- **Main findings:** Consensus that consistent sleep onset and offset timing is important for health, safety and performance; when weekday sleep is insufficient, catch-up sleep on non-work days may be beneficial.
- **Limitations:** Abstract only in this session (publisher pages returned 403), so I attribute to it only what the abstract states. The sibling draft VILO-SLP-010 reports reading the full text.
- **Supports:** official-guidance statement; catch-up sleep in the FAQ.
- **Access:** Abstract only (PubMed, PMID 37684151).

### [9] Zuraikat et al. 2020

- **Title:** Sleep regularity and cardiometabolic heath: is variability in sleep patterns a risk factor for excess adiposity and glycemic dysregulation? ("heath" is the spelling in the published title as returned by PMC)
- **Authors:** Zuraikat FM, Makarem N, Redline S, Aggarwal B, Jelic S, St-Onge MP
- **Year / journal:** 2020, *Current Diabetes Reports* 20(8):38. https://doi.org/10.1007/s11892-020-01324-w (PMC7584347)
- **Evidence type:** Narrative review
- **Main findings:** Reliable association between irregular sleep and cardiometabolic risk; all studies observational; "a key gap" is determining causality; proposed mechanisms include circadian disruption, melatonin and overeating or poorer diet.
- **Supports:** causality gap, hypothesized mechanisms.
- **Access:** Full text (PMC XML).

### Read but not cited

- Zuraikat FM et al. Consistency is key: sleep regularity predicts all-cause mortality. *Sleep* 2024;47(1) (editorial on [1]; full text). Says randomized trials are needed and the UK Biobank lacks diversity. Consistent with the article's limits section.
- Chaput JP et al. Sleep timing, sleep consistency, and health in adults: a systematic review. *Appl Physiol Nutr Metab* 2020;45(10 Suppl 2):S232–S247 (abstract). 41 articles, 92,340 participants; evidence quality very low to moderate. Superseded for this article by [4].
- Donzella SM et al. Chronotype, sleep timing, sleep regularity, and cancer risk: a systematic review. *Sleep* 2025;48(6):zsaf059 (abstract). No consistent association with cancer incidence. Not used, to keep the article focused; a reviewer may want it added as a counterweight to the cancer-mortality figures in [1].

### Evidence gaps

- I found no randomized trial in which making sleep more regular changed a health outcome, and no Mendelian randomization study, in the searches I ran. This was a limited search, and the article says "we found no" for that reason.
- A PubMed record for a 2026 BMJ Open protocol (Arora et al., PMID 42971617) describes a planned meta-analysis of sleep irregularity and mortality; no pooled estimate exists in what I found.

## Community context

Reddit could not be reached: the fetch tool refused old.reddit.com and the search tool refused the reddit.com domain. A search limited to Garmin, Fitbit and Hacker News forums returned no threads. **No community posts were read, and none are used in the article.** What I can say from vendor pages and news results is only that consumer devices compute regularity over different windows with different formulas and publish their own targets, which is a likely source of the "what is a good score" question. A human should check r/ouraring, r/whoop and r/sleep for how users actually phrase it.

## Topic score (self-assessed from what was observed)

| Dimension | Score | Justification |
|-----------|-------|---------------|
| Search / AI query relevance | 19 / 25 | The question has recent mainstream coverage (National Geographic, Tom's Guide, vendor blogs in the results). No volume data seen. |
| Existing content gap | 17 / 25 | Coverage exists, but the pages I opened omit study design limits, measurement differences and the same-cohort issue. |
| Vilo brand relevance | 17 / 20 | Sleep timing is something a ring user sees daily; it is the evidence base for VILO-SLP-010. |
| Scientific evidence availability | 13 / 15 | Large cohorts, a 2025 systematic review and a consensus statement exist. No trials. |
| Business relevance | 10 / 15 | Educational; no product claim is made because I could not confirm any Vilo regularity feature. |
| **Total** | **76 / 100** | Worth researching; evidence-led explainer. |
