# Research Brief: VILO-WEA-028

- **Topic ID:** VILO-WEA-028
- **Proposed title:** How Do Wearables Measure Heart Rate?
- **Slug:** how-wearables-measure-heart-rate
- **Pillar / cluster:** Wearables & Health Intelligence / Sensors
- **Format:** Evidence Brief
- **Scheduled for:** 2026-12-28
- **Status:** DRAFT_READY (evidence check pass, safety check pass; both self-assessed)
- **Research date:** 2026-12-17

## Primary search question

How do wearables (rings, watches, bands) measure heart rate?

## Search intent

Informational. The reader wants the mechanism explained and, right behind it, whether the number can be trusted.

## Target audience

US adults who own or are considering a ring or watch and want to understand what the heart rate number is before relying on it for training, sleep or recovery.

## User problem

People see a heart rate that is sometimes plainly wrong during a workout and do not know why, or assume the device records the heart directly the way a clinical monitor does.

## Information gap

Search results are dominated by manufacturer guides and consumer tech explainers. They describe the green light but seldom give study figures, seldom separate rest, sleep and exercise, and treat the skin tone question as settled in one direction or the other. Competing pages were seen as search-result summaries, not read in full.

## Unique editorial angle

Mechanism, signal processing and validation evidence in one place: what the sensor physically detects, how a number is made from it, and where published studies show it holds up (rest, sleep) and where it does not (movement). The skin tone evidence is reported as unsettled, which is what the systematic review found.

## Scientific evidence

1. **Charlton PH, Kyriacou PA, Mant J, Marozas V, Chowienczyk P, Alastruey J. Wearable Photoplethysmography for Cardiovascular Monitoring.** *Proceedings of the IEEE*. 2022;110(3):355-381. https://doi.org/10.1109/JPROC.2022.3149785
   - Evidence type: narrative review. Full text read (PMC7612541).
   - Findings used: definition of the PPG signal; reflectance vs transmission mode; wavelength and penetration depth; green light in reflectance mode; filtering, frequency tracking and peak detection; accelerometry as a motion reference; contact, contact pressure and vasoconstriction; summary error of wrist devices at rest (2.15 bpm) and in exercise (7.70 and 10.64 bpm); signal quality highest in sleep.
   - Limitations: narrative, not systematic. The error figures are secondary; the meta-analysis behind them was not opened.
   - Supports claims C1, C3 to C8, C10, C15, C18, C19.
2. **Dial MB, Hollander ME, Vatne EA, Emerson AM, Edwards NA, Hagen JA. Validation of nocturnal resting heart rate and heart rate variability in consumer wearables.** *Physiological Reports*. 2025;13(16):e70527. https://doi.org/10.14814/phy2.70527
   - Evidence type: device validation against a chest-strap ECG. 13 healthy adults, 536 nights. Full text read (PMC12367097).
   - Findings used: nightly resting heart rate error (MAPE) of 1.67% to 3.00% across four devices; the reference is a single-lead ECG chest strap.
   - Limitations: small sample, healthy adults, chest strap rather than clinical ECG, specific device generations.
   - Supports C2, C14.
3. **Bent B, Goldstein BA, Kibbe WA, Dunn JP. Investigating sources of inaccuracy in wearable optical heart rate sensors.** *npj Digital Medicine*. 2020;3:18. https://doi.org/10.1038/s41746-020-0226-6
   - Evidence type: device validation against ECG. 53 adults across Fitzpatrick skin types 1 to 6; six devices. Full text read (PMC7010823); supplements not read.
   - Findings used: error during activity on average 30% higher than at rest; consumer devices MAE 7.2 bpm at rest and 10.2 bpm during activity; significant differences between devices; no significant effect of skin tone; signal crossover; higher error during typing.
   - Limitations: about one hour per person, light activity only, 2018-era devices. Two Matters Arising comments on the skin tone result exist and were not read.
   - Supports C3, C11, C12, C16, C17, C21.
4. **Fuller D, et al. Reliability and Validity of Commercially Available Wearable Devices for Measuring Steps, Energy Expenditure, and Heart Rate: Systematic Review.** *JMIR mHealth and uHealth*. 2020;8(9):e18694. https://doi.org/10.2196/18694
   - Evidence type: systematic review of 158 publications, nine brands; 29 studies (266 comparisons) on heart rate in controlled settings. Full text read (PMC7509623); appendices not read.
   - Findings used: all brands within ±3% on average for heart rate in controlled settings; slight tendency to underestimate (median error -1%).
   - Limitations: older devices; averages hide variation by activity and model.
   - Supports C9.
5. **Cao R, Azimi I, Sarhaddi F, Niela-Vilen H, Axelin A, Liljeberg P, Rahmani AM. Accuracy Assessment of Oura Ring Nocturnal Heart Rate and Heart Rate Variability in Comparison With Electrocardiography.** *Journal of Medical Internet Research*. 2022;24(1):e27487. https://doi.org/10.2196/27487
   - Evidence type: device validation against ECG. 35 healthy adults, one night. Full text read (PMC8808342).
   - Findings used: nightly average heart rate r = 0.99968 with ECG, mean bias -0.44.
   - Limitations: one night, healthy adults, one device generation; the table gives no unit for the heart rate bias (bpm assumed).
   - Supports C13.
6. **Koerber D, Khan S, Shamsheri T, Kirubarajan A, Mehta S. Accuracy of Heart Rate Measurement with Wrist-Worn Wearable Devices in Various Skin Tones: a Systematic Review.** *Journal of Racial and Ethnic Health Disparities*. 2023;10(6):2676-2684. https://doi.org/10.1007/s40615-022-01446-9
   - Evidence type: systematic review, 10 studies, 469 participants. Full text read (PMC9662769).
   - Findings used: four studies found lower accuracy in darker skin, four found no difference, two mixed; none found higher accuracy in darker skin; only three included Fitzpatrick type 6; authors call the evidence inconclusive.
   - Limitations: small and heterogeneous studies, wrist devices only; includes source 3.
   - Supports C20.

## Evidence gaps

- No peer-reviewed study of ring-based heart rate during exercise was found in this research. The article says the ring studies cover sleep only.
- No source was opened on heart rate accuracy in people with arrhythmias; the article makes no claim there beyond directing symptoms to a clinician.
- No published data on Vilo's own ring was available, so the article says nothing about how it measures or how accurate it is.

## Community context

reddit.com could not be fetched from this environment (one attempt, blocked). A web search for forum discussion returned manufacturer guides and tech articles, not threads. No community material is used, and none is cited.

## Related registry articles read

- VILO-HRV-004 what-is-heart-rate-variability (published): already explains ECG vs PPG for HRV and cites sources 2 and 5 with the same figures; linked instead of repeated.
- VILO-WEA-008 how-accurate-are-wearable-sleep-stages (published): same pillar; linked.
- VILO-REC-020 what-to-track-to-understand-recovery (published): linked as the next step.
- VILO-WEA-047 how-accurate-is-wearable-hrv and VILO-WEA-067 why-do-two-wearables-show-different-data are scheduled later and are not linked. This article stays on heart rate and leaves HRV accuracy and device-to-device differences to them.

## Topic score (self-assessed, from what was observed)

| Dimension | Score | Justification |
|---|---|---|
| Search / AI query relevance | 21 / 25 | A basic, frequently asked question; search results show many explainers on it. |
| Existing content gap | 17 / 25 | Coverage is plentiful but mostly vendor-written and light on study figures. |
| Vilo brand relevance | 19 / 20 | Core to a ring maker's knowledge base. |
| Scientific evidence availability | 14 / 15 | Two systematic reviews, a detailed review and several validation studies, all open access. |
| Business relevance | 12 / 15 | Builds trust in how readings should be read; no direct product claim is possible. |
| **Total** | **83 / 100** | High editorial priority. |

## Evidence QA performed (2026-12-17)

Each figure, sample size and the one quotation were checked against the source's own full text (NCBI BioC API or PMC XML), not against a tool summary. Bibliographic details were checked against Crossref. Corrections made during QA: "small arteries" became "tissue under the sensor"; "pooled" became "summary"; "six wrist devices" became "six wearable devices"; a sentence stating that devices carry an accelerometer was reworded to what the review supports. Points for a human reviewer are listed in `meta.json` under `quality_report.open_issues`.
