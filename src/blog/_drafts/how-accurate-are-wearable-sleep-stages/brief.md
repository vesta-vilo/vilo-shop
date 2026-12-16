# Research Brief: VILO-WEA-008

- **Topic ID:** VILO-WEA-008
- **Proposed title:** How Accurate Are Wearable Sleep Stages?
- **Slug:** how-accurate-are-wearable-sleep-stages
- **Pillar / cluster:** wearables (Wearables & Health Intelligence) / Sleep Tracking Accuracy
- **Recommended format:** evidence-brief (800 to 1,200 words)
- **Research date:** 2026-12-15 (live web search and page fetches)
- **Status set by agent:** DRAFT_READY

## Primary search question

How accurate are the sleep stages (light, deep, REM, awake) reported by consumer wearables, compared with a lab sleep study?

## Search intent

Informational. The reader wants a number-backed verdict on whether to trust stage data, and what to do with it.

## Target audience

US adults who own or are considering a sleep-tracking ring, watch or band and see nightly stage breakdowns they do not know how to interpret.

## User problem

The app shows precise minutes of deep and REM sleep. The reader cannot tell whether a "low deep sleep" night is real, whether to compare devices, or whether stage data means anything medically.

## Information gap (observed in search results on 2026-12-15)

- The results for this query and close variants were dominated by (a) the primary studies themselves and (b) press coverage of one 2024 three-device study (Wareable, TechRadar, Tom's Guide, Sleep Review) plus manufacturer blog posts about that same study. Only titles and search-result summaries of these competing pages were read, not the full pages.
- That coverage centers on which brand "won" a single manufacturer-funded study in healthy adults. What was not visible in the results: a plain-language synthesis that (1) separates sleep-versus-wake accuracy from stage accuracy, (2) shows that the same device model gets very different agreement scores in healthy versus clinic samples, and (3) explains that human scorers also disagree on PSG.
- No search volume or difficulty data was collected; none is claimed.

## Scientific evidence

Access level is what was actually retrieved through the fetch tool on 2026-12-15.

### S1. Robbins et al. 2024

- **Title:** Accuracy of Three Commercial Wearable Devices for Sleep Tracking in Healthy Adults
- **Authors:** Robbins R, Weaver MD, Sullivan JP, Quan SF, Gilmore K, Shaw S, Benz A, Qadri S, Barger LK, Czeisler CA, Duffy JF
- **Year / journal:** 2024, Sensors (Basel) 24(20):6532
- **URL / DOI:** https://doi.org/10.3390/s24206532 (read at https://pmc.ncbi.nlm.nih.gov/articles/PMC11511193/)
- **Evidence type:** Experimental validation study against PSG (single lab night)
- **Sample:** 35 healthy adults aged 20 to 50, no sleep disorders; analyzed n = 35 / 33 / 29 by device
- **Main findings:** Sleep sensitivity 95% to 97%. Four-stage kappa 0.65 (Oura Ring Gen3), 0.55 (Fitbit Sense 2), 0.60 (Apple Watch Series 8). Stage sensitivity 50.5% to 86.1%. Deep sleep mean difference 0, -15 and -43 minutes.
- **Limitations:** One night; fixed 8 h sleep episode (authors say this overestimates concordance); healthy adults only; proprietary algorithms; wake specificity not reported in the retrieved text. Funded by Oura Ring Inc.; first author is on Oura's medical advisory board.
- **Supports claims (meta.json ledger IDs):** C1, C2, C3, C7, C13, C15, C19
- **Access:** Full text (supplementary tables not read)

### S2. Schyvens et al. 2025

- **Title:** A performance validation of six commercial wrist-worn wearable sleep-tracking devices for sleep stage scoring compared to polysomnography
- **Authors:** Schyvens AM, Peters B, Van Oost NC, Aerts JM, Masci F, Neven A, Dirix H, Wets G, Ross V, Verbraecken J
- **Year / journal:** 2025, SLEEP Advances 6(2):zpaf021
- **URL / DOI:** https://doi.org/10.1093/sleepadvances/zpaf021
- **Evidence type:** Experimental validation study against PSG (single lab night)
- **Sample:** 62 adults (52 men, 10 women), mean age 46.0, sleep-center recruitment; 27 without sleep apnea, 35 with (18 mild, 12 moderate, 3 severe, 2 extremely severe)
- **Main findings:** Sleep sensitivity 91.68% to 96.27%; specificity 29.39% to 52.15%; kappa 0.21 to 0.53 ("fair to moderate"). Wake undercounted by 11.76 to 39.57 minutes. Deep sleep bias among four-stage devices from -25.20 to +44.44 minutes. Authors: agreement tended to decrease with apnea severity, but no definite conclusions.
- **Limitations:** One night; unequal n per device (20 to 41); mostly male; skin tone not collected; one device reports three states. Funded by VLAIO (Flemish public agency); no conflicts declared.
- **Reviewer note:** The page text has two internal inconsistencies (Fitbit Charge 5 TST bias in text vs table; wake accuracy 47.67% vs specificity 47.51%). Neither figure is used in the article. The methods do not state explicitly whether kappa was computed on four-state or two-state labels; the abstract and discussion tie it to multistate classification. The article reports the kappa range without calling it four-stage.
- **Supports claims (meta.json ledger IDs):** C1, C2, C3, C4, C6, C8, C13, C14, C17
- **Access:** Full main text, read in two parts (tables as rendered in page text)

### S3. Chinoy et al. 2021

- **Title:** Performance of seven consumer sleep-tracking devices compared with polysomnography
- **Authors:** Chinoy ED, Cuellar JA, Huwa KE, Jameson JT, Watson CH, Bessman SC, Hirsch DA, Cooper AD, Drummond SPA, Markwald RR
- **Year / journal:** 2021 (online Dec 2020), Sleep 44(5):zsaa291
- **URL / DOI:** https://doi.org/10.1093/sleep/zsaa291 (read at https://pmc.ncbi.nlm.nih.gov/articles/PMC8120339)
- **Evidence type:** Experimental validation study against PSG
- **Sample:** 34 healthy young adults (mean age 28.1)
- **Main findings:** Sleep sensitivity 0.93 to 0.99; wake specificity 0.18 to 0.54 (actigraphy 0.39). Stage estimates "inconsistent"; most devices misclassified roughly 30% to 50% of deep and REM epochs, most often as light sleep.
- **Limitations:** Healthy young adults; lab; older device models (four wearables, three non-wearables); race/ethnicity not collected. Funded by the Office of Naval Research; no conflicts declared.
- **Supports claims (meta.json ledger IDs):** C2, C3, C5, C11, C17
- **Access:** Full article body read; the fetch truncated inside the reference list; supplementary tables not read

### S4. Birrer et al. 2024

- **Title:** Evaluating reliability in wearable devices for sleep staging
- **Authors:** Birrer V, Elgendi M, Lambercy O, Menon C
- **Year / journal:** 2024, npj Digital Medicine 7:74
- **URL / DOI:** https://doi.org/10.1038/s41746-024-01016-9 (read at https://pmc.ncbi.nlm.nih.gov/articles/PMC10948771)
- **Evidence type:** Scoping review (PRISMA), 35 articles, 62 wearable setups (includes research devices, not only consumer products)
- **Main findings:** PSG uses EEG, EOG, EMG, ECG; wearables mainly accelerometer plus PPG, some with temperature. Mean accuracy 87.2% for sleep/wake (53 devices) and 65.2% for four-stage (9 devices). Only 17% to 20% reported the algorithm.
- **Limitations:** Scoping review, no pooled meta-analysis; heterogeneous devices and metrics.
- **Supports claims (meta.json ledger IDs):** C12, C16
- **Access:** Full main text (reference list truncated)

### S5. Lee YJ et al. 2022

- **Title:** Interrater reliability of sleep stage scoring: a meta-analysis
- **Authors:** Lee YJ, Lee JY, Cho JH, Choi JH
- **Year / journal:** 2022, Journal of Clinical Sleep Medicine 18(1):193-202
- **URL / DOI:** https://doi.org/10.5664/jcsm.9538 (PMID 34310277)
- **Evidence type:** Meta-analysis (11 studies)
- **Main findings:** Manual scoring kappa 0.76 overall (95% CI 0.71 to 0.81); W 0.70, N1 0.24, N2 0.57, N3 0.57, REM 0.69.
- **Limitations:** Pools studies using two different scoring rule sets.
- **Supports claims (meta.json ledger IDs):** C18
- **Access:** **Abstract only**, via the Europe PMC record. The publisher page returned 404 and PubMed blocked the fetch.

### S6. Lee T et al. 2023

- **Title:** Accuracy of 11 Wearable, Nearable, and Airable Consumer Sleep Trackers: Prospective Multicenter Validation Study
- **Authors:** Lee T, Cho Y, Cha KS, Jung J, Cho J, Kim H, Kim D, Hong J, Lee D, Keum M, Kushida CA, Yoon IY, Kim JW
- **Year / journal:** 2023, JMIR mHealth and uHealth 11:e50983
- **URL / DOI:** https://doi.org/10.2196/50983 (read at https://pmc.ncbi.nlm.nih.gov/articles/PMC10654909/)
- **Evidence type:** Prospective multicenter validation study against PSG
- **Sample:** 75 Korean adults aged 19 to 70 with subjective sleep discomfort, two sites; mean AHI 18.18 (SD 20.39)
- **Main findings (five wearables only):** Macro F1 0.4910 to 0.5814; kappa 0.2976 to 0.4185. Wake F1 0.35 to 0.55 and deep F1 0.31 to 0.59 were the two lowest categories for each wearable.
- **Limitations:** Korean sample only; lab; unequal data collection across sites. Conflict of interest: several authors hold stock or options in Asleep, maker of one of the non-wearable apps tested (not a device discussed in the article).
- **Supports claims (meta.json ledger IDs):** C9, C10, C13, C19
- **Access:** Full text (figures and appendices not read)

### S7. Khosla et al. 2018 (AASM)

- **Title:** Consumer Sleep Technology: An American Academy of Sleep Medicine Position Statement
- **Authors:** Khosla S, Deak MC, Gault D, et al.; AASM Board of Directors
- **Year / journal:** 2018, Journal of Clinical Sleep Medicine 14(5):877-880
- **URL / DOI:** https://doi.org/10.5664/jcsm.7128 (read at https://pmc.ncbi.nlm.nih.gov/articles/PMC5940440)
- **Evidence type:** Official position statement (guideline)
- **Main findings:** Consumer sleep technology cannot be used to diagnose or treat sleep disorders at this time; it may enhance the patient-clinician interaction within an appropriate clinical evaluation.
- **Limitations:** Published 2018. No newer AASM statement was searched for specifically; a reviewer should confirm it is still current.
- **Supports claims (meta.json ledger IDs):** C20
- **Access:** Full text (tables are images, not read)

### S8. Baron et al. 2017

- **Title:** Orthosomnia: Are Some Patients Taking the Quantified Self Too Far?
- **Authors:** Baron KG, Abbott S, Jao N, Manalo N, Mullen R
- **Year / journal:** 2017, Journal of Clinical Sleep Medicine 13(2):351-354
- **URL / DOI:** https://doi.org/10.5664/jcsm.6472 (read at https://pmc.ncbi.nlm.nih.gov/articles/PMC5263088)
- **Evidence type:** Case series (3 patients)
- **Main findings:** Describes patients preoccupied with tracker data whose beliefs were hard to change in treatment.
- **Limitations:** Three cases; not a formal diagnosis; no prevalence data.
- **Supports claims (meta.json ledger IDs):** C21
- **Access:** Full text

### Found but not cited

- Miller et al. 2022, "A Validation of Six Wearable Devices for Estimating Sleep, Heart Rate and Heart Rate Variability in Healthy Adults" (Sensors): seen in search results only, not opened, so not cited.
- Systematic review of Fitbit Charge 4, Garmin Vivosmart 4 and WHOOP versus PSG (PMC11004611): seen in search results only, not opened, so not cited.

## Community context

**Not obtained.** Reddit (r/ouraring, r/whoop, r/sleep, r/Biohackers) could not be searched or fetched from this environment: domain-restricted search returned an access error and a direct fetch was refused. General web searches aimed at surfacing threads returned none. No community anecdote is used or implied in the article. A human may want to add a line of real user context before publishing; the article does not depend on it.

## Unique editorial angle

Three things the visible coverage does not do together:

1. Separate the two questions: "asleep or awake?" (strong on sleep, weak on wake) versus "which stage?" (moderate).
2. Show population dependence by placing two studies that tested the same three models side by side (four-stage kappa lower for every shared model in the sample with sleep complaints), labelled in the article as Vilo's own comparison and not a measured effect.
3. Put the lab reference in perspective: human scorers agree substantially overall but only fairly on N1 (stated qualitatively in the article because only the abstract of that meta-analysis could be read).

No claim is made about Vilo's own ring; the product is not mentioned.

## Duplicate check against registry.json

No other entry targets tracking accuracy. Nearest neighbors are VILO-DSR-011 (why deep sleep is low) and VILO-DSR-001 (what deep sleep is); this article links to both and stays on measurement accuracy.

## Topic score (internal priority, not a ranking forecast)

| Dimension | Score | Justification (observed only) |
|-----------|-------|-------------------------------|
| Search / AI query relevance | 20 / 25 | The exact question returned multiple tech-press articles and recent studies, which shows active interest; no volume data was collected. |
| Existing content gap | 16 / 25 | Visible coverage focuses on one funded head-to-head study; a cross-study, population-aware synthesis was not seen. Competing pages were not read in full, so the gap may be smaller. |
| Vilo brand relevance | 18 / 20 | Directly about interpreting ring and watch sleep data, the core of the wearables pillar. |
| Scientific evidence availability | 14 / 15 | Four PSG validation studies, one scoping review, one meta-analysis and an AASM statement were available, most in full text. |
| Business relevance | 10 / 15 | Builds trust with prospective buyers, but the honest answer limits product claims and no Vilo data exists to cite. |
| **Total** | **78 / 100** | Worth researching (65 to 79 band). |

## Evidence QA pass (2026-12-15)

- S1, S2 and S6 re-opened. Deep sleep and wake minute differences and four-stage kappa values confirmed against the papers' own text and tables.
- S2 does not state whether its kappa is two-state or four-state; its kappa is reported only as the authors' range and is no longer used in any cross-study comparison.
- S5 full text could not be retrieved; its kappa figures were removed from the article and the finding is stated qualitatively.
