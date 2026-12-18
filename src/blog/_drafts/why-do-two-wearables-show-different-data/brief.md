# Research Brief: VILO-WEA-067

- **Topic ID:** VILO-WEA-067
- **Slug:** why-do-two-wearables-show-different-data
- **Proposed title:** Why Do My Ring and My Watch Show Different Numbers?
- **Primary search question:** Why do my ring and my watch show different numbers?
- **Search intent:** Informational, problem-solving. The reader owns two devices (or is switching) and wants to know whether one is wrong and which to trust.
- **Target audience:** US adults wearing a smart ring and a smartwatch or band at the same time, or comparing a new device with an old one.
- **User problem:** Two devices on the same body report different HRV, deep sleep, sleep time, steps or readiness for the same night or day.
- **Pillar / cluster / format:** wearables / Tracking Accuracy / real-world-signal
- **Scheduled for:** 2027-02-25
- **Research date:** 2026-12-17 (live web; full texts read through the NCBI BioC API, Europe PMC and Apple's documentation JSON endpoint)
- **Status:** DRAFT_READY (evidence check pass, safety check pass; writer's self-assessment)

## Information gap

Search results for this question (seen 2026-12-17) are dominated by product face-offs ("ring vs watch, which is better") and vendor posts arguing for one form factor. They usually name one cause (SDNN vs RMSSD, or finger vs wrist) and then rank products. We did not find a page that sets the four separate causes side by side (formula, time window, body site, software) and then shows same-person, same-night data from peer-reviewed studies. Competing pages were seen as search summaries, not read in full.

## Unique editorial angle

Do not rank devices. Explain that two devices are answering slightly different questions, show how large the disagreement is when researchers put several devices on one person, and give the reader a rule: one device per metric, own trend, symptoms outrank numbers.

## Scientific and official sources

### S1 [ref 1]. Hartmann et al. 2019
- **Title:** Quantitative Comparison of Photoplethysmographic Waveform Characteristics: Effect of Measurement Site
- **Authors:** Hartmann V, Liu H, Chen F, Qiu Q, Hughes S, Zheng D
- **Journal / year:** Frontiers in Physiology, 2019;10:198. https://doi.org/10.3389/fphys.2019.00198
- **Evidence type:** Experimental (within-subject lab comparison)
- **Sample:** 36 healthy adults (24 F, 12 M), mean age 32.7
- **Findings used:** One reflective infrared (880 nm) sensor moved across six sites, one-minute recordings, supine, normal and deep breathing. Under normal breathing, share of recordings with all four waveform characteristics analyzable: finger 95% (34 of 36), wrist under 86%, arm 83%, earlobe 81%, wrist upper 67%, forehead 61%. Mean amplitude at the finger significantly larger than at the other five sites (all p < 0.001).
- **Limitations:** Lab sensor on a finger clip, not a ring at the base of the finger and not a consumer wrist device; one-minute still recordings; outcome is waveform analyzability, not heart rate or HRV accuracy; authors call it a pilot.
- **Supports:** Body site changes the raw PPG signal.
- **Access:** Full text (PMC6412091).

### S2 [ref 2]. Apple developer documentation
- **Title:** heartRateVariabilitySDNN (HealthKit). https://developer.apple.com/documentation/healthkit/hkquantitytypeidentifier/heartratevariabilitysdnn
- **Evidence type:** Manufacturer documentation
- **Findings used:** "While there are multiple ways of computing HRV, HealthKit uses SDNN heart rate variability, which uses the standard deviation of the inter-beat (RR) intervals between normal heartbeats"; "The system automatically records samples on Apple Watch."
- **Limitations:** Describes the HealthKit data type, not how often or when the watch samples. Can change.
- **Access:** Full page text, read through the documentation's JSON endpoint on 2026-12-17 (the HTML page is script-rendered).

### S3 [ref 3]. Dial et al. 2025
- **Title:** Validation of nocturnal resting heart rate and heart rate variability in consumer wearables
- **Authors:** Dial MB, Hollander ME, Vatne EA, Emerson AM, Edwards NA, Hagen JA
- **Journal / year:** Physiological Reports, 2025;13(16):e70527. https://doi.org/10.14814/phy2.70527
- **Evidence type:** Validation study (home, repeated nights, chest-strap ECG reference)
- **Sample:** 13 healthy adults, 536 nights (figures as stated in the sibling article VILO-WEA-047; not restated in this article)
- **Findings used (methods and discussion, not accuracy figures):** All five devices report HRV as RMSSD. Oura Gen 3 and Gen 4 segment the night into five-minute samples and average them for the entire night. Polar Grit X Pro uses a four-hour window after sleep onset. WHOOP 4.0 weights toward the last slow-wave sleep. Garmin Fenix 6 defines RHR as "the lowest 30 min average in a 24 h period"; the authors could not identify the period and omitted it from RHR analysis. Manufacturers "do not describe how signal artifact is filtered, how signal quality is interpreted, or how interpolation of missing data is conducted." PPG is "highly sensitive to noise" and devices should be worn per manufacturer recommendations.
- **Limitations:** The device rules are the authors' summary of manufacturer documentation for specific models; they can change.
- **Access:** Full text (PMC12367097).

### S4 [ref 4]. Robbins et al. 2024
- **Title:** Accuracy of Three Commercial Wearable Devices for Sleep Tracking in Healthy Adults
- **Authors:** Robbins R, Weaver MD, Sullivan JP, Quan SF, Gilmore K, Shaw S, Benz A, Qadri S, Barger LK, Czeisler CA, Duffy JF
- **Journal / year:** Sensors (Basel), 2024;24(20):6532. https://doi.org/10.3390/s24206532
- **Evidence type:** Validation study (single inpatient night, PSG reference, three devices worn at once)
- **Sample:** 35 adults aged 20 to 50 without sleep disorders; device results for 35 (Oura), 33 (Fitbit), 29 (Apple)
- **Findings used (the paper's device-versus-PSG comparison table, device means):** Total sleep 421 / 428 / 442 min; deep sleep 95 / 79 / 51 min (PSG 95 / 94 / 94 in the matching subsets). Oura Ring Gen3 on the index finger of the non-dominant hand, Fitbit Sense 2 on one wrist, Apple Watch Series 8 on the other.
- **Limitations:** One scheduled eight-hour lab night; healthy sleepers; different n per device, so the three device means do not come from an identical set of people; one software version each. Conflict of interest: Robbins is a member of the Oura Ring Medical Advisory Board and reports consulting fees from Oura Ring Inc.
- **Open point for the reviewer:** The sibling article VILO-WEA-008 says Oura funded this study. The PMC copy read for this article contains the conflict-of-interest statement but no funding statement, so this article states only the advisory-board and consulting disclosure. Check the publisher's page.
- **Access:** Full text (PMC11511193).

### S5 [ref 5]. Doherty et al. 2025
- **Title:** Readiness, recovery, and strain: an evaluation of composite health scores in consumer wearables
- **Authors:** Doherty C, Baldwin M, Lambe R, Burke D, Altini M
- **Journal / year:** Translational Exercise Biomedicine, 2025;2(2):128–144. https://doi.org/10.1515/teb-2025-0001
- **Evidence type:** Review of manufacturer documentation and literature
- **Findings used:** 14 composite scores, 10 manufacturers; "significant discrepancies were identified in data collection timeframes, metric weighting, and proprietary scoring methodologies"; "None of the manufacturers disclosed their exact algorithmic formulas."
- **Access:** Abstract only (Crossref record; publisher page returned HTTP 405).

### S6 [ref 6]. Miller et al. 2022
- **Title:** A Validation of Six Wearable Devices for Estimating Sleep, Heart Rate and Heart Rate Variability in Healthy Adults
- **Authors:** Miller DJ, Sargent C, Roach GD
- **Journal / year:** Sensors (Basel), 2022;22(16):6317. https://doi.org/10.3390/s22166317
- **Evidence type:** Validation study (single lab night, PSG and ECG reference, six devices worn at once)
- **Sample:** 53 healthy young adults (26 F, 27 M, 25.4 ± 5.9 years)
- **Findings used:** Mean bias in total sleep time vs PSG: Apple Watch S6 +39.5, Garmin Forerunner 245 +43.8, Polar Vantage V −0.8, Oura Gen 2 +1.5, WHOOP 3.0 −12.2, Somfit −5.5 min. HRV sampling: Garmin from a three-minute period about 30 to 60 minutes before lights out; Polar from a four-hour period within sleep; Apple (via the third-party Sleep Watch app) and Oura periods "not specified."
- **Limitations:** Older hardware; one device is a forehead patch, not a ring or watch; Apple data came through a third-party app. Conflict of interest: the research group receives funding and equipment from WHOOP.
- **Access:** Full text (Europe PMC, PMC9412437).

### S7 [ref 7]. Kristiansson et al. 2023
- **Title:** Validation of Oura ring energy expenditure and steps in laboratory and free-living
- **Authors:** Kristiansson E, Fridolfsson J, Arvidsson D, Holmäng A, Börjesson M, Andersson-Hall U
- **Journal / year:** BMC Medical Research Methodology, 2023;23:50. https://doi.org/10.1186/s12874-023-01868-x
- **Evidence type:** Validation study (14-day free-living, hip pedometer reference)
- **Sample:** 32 enrolled, 30 in the free-living part; 389 person-days in the step comparison
- **Findings used (free-living comparison table):** Mean daily steps Oura 13,446 vs Yamax pedometer on the right hip 11,322; mean difference 2,124 (SD 4,256); r = 0.77.
- **Limitations:** Ring on a self-selected finger; the reference is a hip pedometer, not a watch, so this is ring-versus-hip, used here to show the effect of wear location. A 2023 correction updated the MAPE values; MAPE is not cited in the article.
- **Access:** Full text (PMC9950693) and the correction notice (PMC10492264).

## Community context (anecdote only)

- reddit.com could not be fetched (one attempt, blocked).
- An Apple Support Community thread on whether overnight Apple Watch HRV is meaningful compared with a ring appeared in search results; the thread URL redirected and could not be opened. It is not cited.
- Search summaries of consumer comparisons repeat the same user question: two devices, same night, different HRV and deep sleep. Used only to frame the scenario. No community post is used as evidence.

## Evidence gaps

- No peer-reviewed study was found that compares a consumer ring and a consumer watch on the same person for daytime heart rate, steps or temperature. The step evidence is ring versus hip.
- No published conversion between brands' HRV values or scores was found.
- Skin temperature differences between finger and wrist were left out for lack of a source read in full.
- No published data on Vilo's own ring was available, so the article makes no statement about it.

## Internal links (checked against registry.json on 2026-12-17)

- /blog/rmssd-vs-sdnn/ (VILO-HRV-032, scheduled 2027-01-03)
- /blog/what-is-a-readiness-score/ (VILO-REC-021, scheduled 2026-12-18)
- /blog/how-accurate-are-wearable-sleep-stages/ (VILO-WEA-008, PUBLISHED)
- /blog/how-accurate-is-wearable-hrv/ (VILO-WEA-047, scheduled 2027-01-26)

All are earlier than 2027-02-25. Figures shared with those drafts (Robbins deep sleep bias, Dial device rules, Miller HRV sampling) were checked for consistency.

## Topic score (out of 100): 84

| Dimension | Score | Justification |
|---|---|---|
| Search / AI query relevance | 21/25 | A common owner question; search results show many "ring vs watch" pages. No volume data was measured. |
| Existing content gap | 21/25 | Results rank products; few explain the four causes with same-night study data. |
| Vilo brand relevance | 18/20 | A ring maker's readers often also wear a watch. |
| Scientific evidence availability | 11/15 | Good same-night sleep data; thin on ring-versus-watch for daytime metrics. |
| Business relevance | 13/15 | Addresses a trust question for prospective ring buyers without product claims. |

## Evidence QA (2026-12-17)

Every figure in the article was re-read in the source's own text or tables: Hartmann results paragraph; Apple documentation text; Dial methods and discussion; Robbins comparison table and conflict-of-interest statement; Doherty abstract; Miller methods 2.4 and results 3.1 to 3.6; Kristiansson Table 2 and methods. Changes made during QA: removed an uncited sentence that heart rate and HRV shift across the night; removed an unsupported explanation of why hand and hip step counts differ; removed the reason given for the smaller Fitbit and Apple samples (the paper does not state it plainly); two inferences are labelled as ours in the text.
