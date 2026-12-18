# Research Brief: VILO-HRV-032

- **Topic ID:** VILO-HRV-032
- **Proposed title:** RMSSD vs SDNN: Which HRV Number Is Your Wearable Showing?
- **Slug:** rmssd-vs-sdnn
- **Pillar / cluster:** hrv (HRV & Cardiovascular Health) / HRV Basics
- **Recommended format:** evidence-brief (800–1,200 words)
- **Scheduled for:** 2027-01-03
- **Research date:** 2026-12-17 (live web search; full texts pulled from PubMed Central through the NCBI E-utilities API)
- **Status:** DRAFT_READY (evidence check and safety check both pass, self-assessed)

## Primary search question

What is the difference between RMSSD and SDNN, and which one does my wearable show?

## Search intent

Informational, comparison. The reader has seen two HRV abbreviations, or two devices that disagree, and wants to know what each number is and whether they can be compared.

## Target audience

US adults who wear a ring, watch or strap, often more than one device or an Apple Watch alongside another app, with no physiology background.

## User problem

"HRV" is shown in milliseconds on every device, so people assume the numbers are comparable. An Apple Watch reading and a ring reading for the same person can differ widely, and age charts rarely say which formula they use.

## Information gap (observed)

- Search results for "Apple Watch SDNN vs RMSSD Oura Garmin Fitbit WHOOP" were mostly data-API vendor blogs and health-app blogs (Terra, Empirical Health, Thryve). These were seen as search summaries only and are not cited. As summarized, they state which device uses which formula, mostly without primary documentation, and at least one says SDNN is numerically larger than RMSSD for the same recording.
- That last point is not generally true: in Munoz et al. (S5), mean RMSSD exceeded mean SDNN in 10-second recordings and the order reversed by 30 seconds.
- Gap this article fills: device attributions tied to primary documentation or a peer-reviewed study, plus same-recording data showing how SDNN, far more than RMSSD, depends on window length, and a plain statement that 24-hour clinical SDNN categories do not apply to a wearable value.

## Scientific and official sources

### S1. Shaffer F, Ginsberg JP (2017)
- **Title:** An Overview of Heart Rate Variability Metrics and Norms
- **Journal:** Frontiers in Public Health 5:258
- **DOI/URL:** https://doi.org/10.3389/fpubh.2017.00258 (read as PMC5624990)
- **Evidence type:** Narrative review
- **Sample size:** n/a
- **Main findings:** Defines SDNN and RMSSD. RMSSD is the primary time-domain measure of vagally mediated change and is largely unaffected by trends in a long series. Both branches contribute to SDNN; in short resting recordings its main source is respiratory sinus arrhythmia, in 24-hour recordings LF power contributes significantly. 24-hour SDNN is the "gold standard" for cardiac risk stratification; the below-50 ms and above-100 ms categories come from 24-hour monitoring of heart attack survivors. Shorter epochs give smaller values; 24 h, short-term and ultra-short-term values are not interchangeable.
- **Limitations:** Narrative review; clinical categories cited from older primary studies not opened by us.
- **Claims supported:** definitions, physiology of each metric, recording-length dependence, clinical SDNN categories.
- **Access:** full text.

### S2. Apple Inc. (accessed 2026-12-17)
- **Title:** heartRateVariabilitySDNN, HealthKit, Apple Developer Documentation
- **URL:** https://developer.apple.com/documentation/healthkit/hkquantitytypeidentifier/heartratevariabilitysdnn
- **Evidence type:** Manufacturer documentation, not peer reviewed
- **Main findings:** "HealthKit uses SDNN heart rate variability"; "The system automatically records samples on Apple Watch."
- **Limitations:** Describes the HealthKit data type. Gives no sample duration or timing, so the article states none.
- **Claims supported:** Apple's HRV metric is SDNN.
- **Access:** full page text, read from Apple's documentation JSON because the HTML page needs JavaScript.

### S3. Google, Fitbit Help (accessed 2026-12-17)
- **Title:** Track your heart rate with your Pixel Watch or Fitbit device
- **URL:** https://support.google.com/fitbit/answer/14237938
- **Evidence type:** Manufacturer content, not peer reviewed
- **Main findings:** Fitbit uses RMSSD; the latest value is from the longest sleep period in the past 24 hours; only sleep periods over 3 hours count.
- **Limitations:** Read through a summarizing fetcher (same quoted sentences on two fetches); a human should open the page.
- **Claims supported:** Fitbit's metric and window.
- **Access:** page via WebFetch.

### S4. Dial MB, Hollander ME, Vatne EA, Emerson AM, Edwards NA, Hagen JA (2025)
- **Title:** Validation of nocturnal resting heart rate and heart rate variability in consumer wearables
- **Journal:** Physiological Reports 13(16):e70527
- **DOI/URL:** https://doi.org/10.14814/phy2.70527 (read as PMC12367097)
- **Evidence type:** Experimental device validation
- **Sample size:** 13 healthy adults, 536 nights
- **Main findings (used here):** Devices tested: Garmin Fenix 6, Oura Gen 3 and Gen 4, Polar Grit X Pro and WHOOP 4.0. "All devices report HRV as RMSSD." Each uses a different sampling and averaging rule during sleep.
- **Limitations:** Specific models; the metric statement is the authors' description from manufacturer material. Accuracy results are not reused in this article (they are in VILO-HRV-004 and VILO-HRV-024).
- **Claims supported:** which sleep wearables report RMSSD; differing night windows.
- **Access:** full text.

### S5. Munoz ML, van Roon A, Riese H, et al. (2015)
- **Title:** Validity of (Ultra-)Short Recordings for Heart Rate Variability Measurements
- **Journal:** PLoS ONE 10(9):e0138921
- **DOI/URL:** https://doi.org/10.1371/journal.pone.0138921 (read as PMC4586373)
- **Evidence type:** Cross-sectional method agreement study (PREVEND cohort, Netherlands)
- **Sample size:** 3,387 adults, mean age 53, 51% women
- **Main findings:** Table 3 means. SDNN: 25.48 ms (10 s), 29.14 (30 s), 33.96 (120 s), 35.81 (240–300 s). RMSSD: 27.78, 28.22, 29.15, 29.48. RMSSD outperformed SDNN on every agreement measure at every length. A single 10 s recording gives a valid RMSSD; SDNN needs 30 s or several averaged 10 s recordings.
- **Limitations:** Finger-pressure (Portapres) beat-to-beat recordings, supine, quiet room; not a wearable, not sleep. Short slices were cut from the same long recording, which inflates agreement (the authors address this by simulation).
- **Claims supported:** window-length dependence of SDNN versus RMSSD; SDNN is not always the larger number.
- **Access:** full text.

### S6. Hillebrand S, Gast KB, de Mutsert R, et al. (2013)
- **Title:** Heart rate variability and first cardiovascular event in populations without known cardiovascular disease: meta-analysis and dose-response meta-regression
- **Journal:** Europace 15(5):742–749
- **DOI/URL:** https://doi.org/10.1093/europace/eus341 (PubMed abstract, PMID 23370966)
- **Evidence type:** Meta-analysis of cohort studies
- **Sample size:** 8 studies, 21,988 participants
- **Main findings:** Lowest versus highest SDNN: pooled RR 1.35 (95% CI 1.10–1.67) for a first cardiovascular event.
- **Limitations:** Observational; abstract only, so recording lengths of the included studies were not checked here.
- **Claims supported:** SDNN is the metric in population risk research; association only.
- **Access:** abstract only.

### S7. Cao R, Azimi I, Sarhaddi F, et al. (2022)
- **Title:** Accuracy Assessment of Oura Ring Nocturnal Heart Rate and Heart Rate Variability in Comparison With Electrocardiography in Time and Frequency Domains: Comprehensive Analysis
- **Journal:** Journal of Medical Internet Research 24(1):e27487
- **DOI/URL:** https://doi.org/10.2196/27487 (read as PMC8808342)
- **Evidence type:** Experimental device validation
- **Sample size:** 35 healthy adults, overnight at home
- **Main findings:** Ring RMSSD accurate in 5-minute and per-night tests; SDNN (computed from the ring's inter-beat intervals) acceptable per night but not in 5-minute segments.
- **Limitations:** Small, healthy sample, one ring model.
- **Claims supported:** RMSSD is the sturdier ring output.
- **Access:** full text.

### Opened but not cited
- Hernando D, et al. Validation of the Apple Watch for Heart Rate Variability Measurements during Relax and Mental Stress in Healthy Subjects. Sensors 2018 (PMC6111985). 20 volunteers; validates RR intervals from guided sessions against a chest strap, not the automatic SDNN value in the Health app, so it does not answer this article's question.

### Could not be opened
- Task Force of the ESC and NASPE. Heart rate variability: standards of measurement, physiological interpretation and clinical use. Circulation 1996;93:1043–1065. HTTP 403 at ahajournals.org, academic.oup.com and escardio.org. Not cited.
- Garmin HRV Status page (rendered without body text), Oura blog (redirected elsewhere), WHOOP (HTTP 403). Not cited.

## Community context

Reddit could not be opened (blocked for these tools, tried once). No other forum thread was opened, so no community anecdote is used in the article. The reader question is inferred from the search results, where "Apple vs Oura HRV different" style titles recur. This is a recorded gap.

## Unique editorial angle

Most pages say "Apple uses SDNN, others use RMSSD, don't compare." This article shows why with numbers from the same recordings: as the window grows from 10 seconds to five minutes, mean SDNN rises about 10 ms and mean RMSSD less than 2 ms. It also separates the 24-hour SDNN of clinical research from any short SDNN on a wrist.

## Internal links

- /blog/what-is-heart-rate-variability/ (PUBLISHED, parent)
- /blog/what-is-a-good-hrv-by-age/ (scheduled 2026-12-22)
- /blog/how-wearables-measure-heart-rate/ (scheduled 2026-12-28)

Consistency with existing drafts: the Hillebrand figures match VILO-HRV-004; the Cao study is described consistently with VILO-HRV-004 and VILO-WEA-028; this article does not repeat the Dial accuracy figures or the age tables.

## Topic score (out of 100): 82

| Dimension | Score | Justification |
|---|---|---|
| Search / AI query relevance | 20 / 25 | Comparison query with clear intent; recurring cross-device confusion in search results. No volume data available, none claimed. |
| Existing content gap | 20 / 25 | Competing pages seen are vendor blogs; none seen ties each device to a primary source or shows window-length data. Judged from search summaries. |
| Vilo brand relevance | 17 / 20 | Core HRV literacy for a ring audience. |
| Scientific evidence availability | 12 / 15 | Good review and a large agreement study; little peer-reviewed work on the Apple Watch automatic SDNN value. |
| Business relevance | 13 / 15 | Supports every other HRV article; no product claim made. |

## Evidence gaps

- No peer-reviewed validation of the Apple Watch automatic SDNN value was found and opened.
- No study comparing SDNN and RMSSD from the same wearable during sleep across window lengths.
- Device attributions are a snapshot of specific models and current documentation.
- Vilo's own HRV metric is not stated anywhere in the sources we may use, so the product is not mentioned.
