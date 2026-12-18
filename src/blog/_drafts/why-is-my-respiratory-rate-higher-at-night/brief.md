# Research Brief: VILO-REC-087

- **Topic ID:** VILO-REC-087
- **Proposed title:** Why Is My Respiratory Rate Higher Than Usual at Night?
- **Slug:** why-is-my-respiratory-rate-higher-at-night
- **Pillar / cluster:** Recovery & Readiness / Illness Signals
- **Format:** Real-world Signal
- **Scheduled for:** 2027-03-27
- **Status:** DRAFT_READY (evidence check and safety check both pass, self-assessed)
- **Research date:** 2026-12-17, live web

## Primary search question

Why is my respiratory rate higher than usual at night?

## Search intent

Informational, with a worry behind it. The reader's wearable showed a nightly breathing rate above their usual and they want to know what causes that and whether it means they are ill.

## Target audience

US adults who wear a ring, band or watch that reports a sleeping respiratory rate.

## User problem

A number that normally never moves has moved. The reader wants the likely causes, a sense of how big a change is unusual, and a clear line for when breathing symptoms need medical care.

## Information gap

Search results are dominated by device makers' support pages and blog posts. They list causes (illness, alcohol, altitude, stress, exercise) without sources, rarely give the measured night-to-night spread, and almost never say how large the device's own error is or how often an illness shows no rise at all. Few pages separate the clinical 12 to 20 range for breaths counted at rest from a sleep estimate made by a sensor.

## Scientific evidence

All sources were opened on 2026-12-17. Figures in the article were checked against the sources' own text (PMC XML fetched through NCBI E-utilities and searched as plain text; raw HTML for MedlinePlus and the forum).

1. **Miller DJ, Capodilupo JV, Lastella M, Sargent C, Roach GD, Lee VH, Capodilupo ER (2020).** Analyzing changes in respiratory rate to predict the risk of COVID-19 infection. *PLoS ONE* 15(12):e0243693. https://doi.org/10.1371/journal.pone.0243693
   - Type: observational wearable data; model development and validation.
   - Sample: 25,000 randomly selected wristband users with 30 consecutive nights (750,000 nights) for the stability analysis; 271 people with COVID-19 symptoms for the model.
   - Findings: mean within-person standard deviation of nightly respiratory rate 0.51 ± 0.20 breaths per minute, coefficient of variation 3.28% (against 8.60% for resting heart rate and 27.20% for HRV). The model flagged 20% of COVID-19 positive people in the two days before symptoms (not used in the article).
   - Limits: users who logged 30 straight nights; health status not checked; four of seven authors employed or funded by the device maker.
   - Supports: how steady the number is; FAQ 3. Full text read.
2. **MedlinePlus, National Library of Medicine (review date April 1, 2025).** Rapid shallow breathing. https://medlineplus.gov/ency/article/007198.htm
   - Official health information: normal adult rate at rest 12 to 20 breaths per minute; call 911 or go to the emergency room if breathing rapidly with cyanosis, chest pain, chest wall retractions, fever, labored breathing, a first episode, or worsening symptoms.
   - Supports: short answer, normal range, emergency guidance. Raw HTML checked.
3. **Natarajan A, Su HW, Heneghan C, Blunt L, O'Connor C, Niehaus L (2021).** Measurement of respiratory rate using wearable devices and applications to COVID-19 detection. *NPJ Digital Medicine* 4:136. https://doi.org/10.1038/s41746-021-00493-6
   - Type: observational wearable data with a sleep-lab validation.
   - Sample: 10,000 users aged 20 to 69 over 14 nights; 28 participants (52 measurements) for validation; 3,236 users in the COVID-19 dataset.
   - Findings: 90% of nightly values between 11.8 and 19.2 per minute, mean 15.4; rate estimated from respiratory sinus arrhythmia in deep or light sleep; mean absolute error 0.46 per minute against sleep-study airflow; 36.4% of symptomatic COVID-19 cases had at least one night 3 or more per minute above their usual between the day before symptoms and five days after.
   - Limits: users assumed healthy without evidence; sleep apnea not excluded; COVID-19 status self-reported; all authors affiliated with the device maker.
   - Supports: range between people, how the number is made, how often illness shows no rise. Full text read.
4. **Jensen MM, Kellett JG, Hallas P, Brabrand M (2019).** Fever increases heart rate and respiratory rate; a prospective observational study of acutely admitted medical patients. *Acute Medicine* 18(3):141–143. https://pubmed.ncbi.nlm.nih.gov/31536050/
   - Type: observational cohort of hospital vital signs. 4,493 patients.
   - Findings: respiratory rate 1.4 ± 0.1 breaths per minute higher per 1 °C (1.2 after adjustment; 2.3 above 38 °C). Authors call the association modest.
   - Limits: comparison across patients at admission, not within one person; hospital patients; the abstract calls the study prospective but says data were retrospectively extracted.
   - Supports: fever paragraph. **Abstract only.** The 2015 conference abstract of the same data (PMC4511462) was read in full and gives the same 1.4 figure.
5. **Goodale BM, Shilaih M, Falco L, Dammeier F, Hamvas G, Leeners B (2019).** Wearable Sensors Reveal Menses-Driven Changes in Physiology and Enable Prediction of the Fertile Window: Observational Study. *Journal of Medical Internet Research* 21(4):e13404. https://doi.org/10.2196/13404
   - Type: prospective observational cohort, wrist sensor worn during sleep. 193 women, 708 cycles analyzed.
   - Findings: nightly respiratory rate (90th-percentile nightly value) 16.40 in the fertile window, 16.57 follicular, 16.68 early luteal, 16.86 menses, 17.04 late luteal; alcohol or a large meal in the three hours before sleep associated with a higher nightly rate.
   - Limits: women aged 18 to 40 with regular cycles, trying to conceive; self-reported covariates; several authors employed by the sensor maker.
   - Supports: alcohol and meal paragraph, cycle paragraph. Full text read.
6. **Centers for Disease Control and Prevention (page dated April 23, 2025).** High-Altitude Travel and Altitude Illness, CDC Yellow Book. https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html
   - Official guidance: ventilation increases on ascent; above about 2,700 m (9,000 ft) some periodic breathing in sleep is nearly universal.
   - Access: opened with WebFetch; quotes come from the fetch tool and were not checked in the page source.
   - Supports: altitude paragraph. The step from "more ventilation" to "a higher wearable reading" is our inference and is worded as such.
7. **Jung H, Kim D, Choi J, Joo EY (2023).** Validating a Consumer Smartwatch for Nocturnal Respiratory Rate Measurements in Sleep Monitoring. *Sensors (Basel)* 23(18):7976. https://doi.org/10.3390/s23187976
   - Type: device validation against polysomnography. 195 sleep clinic patients.
   - Findings: root mean squared error of the overnight average 1.13 per minute overall, 0.46 with an apnea-hypopnea index under 30, 1.74 with severe sleep apnea; the watch tended to overestimate with more apnea events.
   - Limits: one lab night; clinic patients; two authors work for the manufacturer, which funded the study.
   - Supports: size of device error. Full text read.
8. **Garmin Forums (April 5, 2025).** Sudden change in respiration rate....January 18 Me or the watch???? https://forums.garmin.com/sports-fitness/running-multisport/f/forerunner-255-series/408495/sudden-change-in-respiration-rate-january-18-me-or-the-watch
   - Community anecdote, not evidence. Raw page checked.
9. **MedlinePlus, National Library of Medicine (review date April 1, 2025).** Breathing difficulty. https://medlineplus.gov/ency/article/003075.htm
   - Official health information: see a provider for breathing difficulty with fever, wheezing, shortness of breath at rest or that wakes you at night, among others; emergency care if it comes on suddenly or interferes with breathing and talking.
   - Supports: when to see a provider. Raw HTML checked.
10. **National Heart, Lung, and Blood Institute (last updated January 9, 2025).** Sleep Apnea: Symptoms. https://www.nhlbi.nih.gov/health/sleep-apnea/symptoms
    - Official guidance: breathing that starts and stops, frequent loud snoring, gasping for air; talk to a healthcare provider.
    - Access: opened with WebFetch; same wording as cited in VILO-HRV-051.

### Evidence gaps

- No systematic review, trial or guideline was found on night-to-night changes in wearable respiratory rate. The article says there is no official range for sleep and no cut-off for wearable readings.
- No sourced evidence was found for stress, hard training or room temperature raising the nightly figure, although vendor pages list them. They are left out.
- The size of the alcohol and meal effect in breaths per minute was not extracted, so the article reports the association only.
- No independent (non-maker) validation of a ring's respiratory rate was found in this search. The accuracy figures come from a wrist tracker and a smartwatch.
- Sleep-stage differences in breathing (Douglas et al., Thorax 1982, abstract read) were considered and left out to keep the article on one question.

## Community context

reddit.com was not used. A public device forum thread (source 8) shows the typical confusion: a reading that sat at 12 for months turned higher and erratic, and the user could not tell whether their health or the watch had changed; a reply suspected a software update. Other threads on the same forum ask why sleeping respiration is higher than waking. These are used as anecdote and to shape the question only.

## Unique editorial angle

Give the reader three numbers the vendor pages leave out: how little the nightly rate normally moves within one person (about half a breath), how large a device's own error can be (about half a breath to more than one), and how often a confirmed infection produced no clear rise (most cases). Then separate what a clinician means by a fast breathing rate from what a sensor estimates during sleep, and state the symptoms that need care.

## Recommended format

Real-world Signal: scenario, direct answer, possible explanations with evidence, what wearables can and cannot tell you, what to observe, references.

## Internal links

- /blog/why-does-recovery-drop-before-getting-sick/ (VILO-REC-068, scheduled 2027-02-26)
- /blog/why-is-my-sleeping-heart-rate-high/ (VILO-HRV-051, scheduled 2027-02-01)
- /blog/how-alcohol-affects-hrv-and-sleep/ (VILO-HRV-013, published)
- /blog/why-do-two-wearables-show-different-data/ (VILO-WEA-067, scheduled 2027-02-25)

All are published or scheduled earlier than this article. Consistency: the Goodale sample (193 women, 708 cycles, aged 18 to 40) matches VILO-HRV-051; the NHLBI sleep apnea wording matches VILO-HRV-051. This article cites the 2021 respiratory rate paper by the same group whose 2020 paper is cited in VILO-REC-068 and VILO-HRV-051; the two papers report different figures and do not conflict.

## Topic score (self-assessed, internal): 78 / 100

| Dimension | Score | Justification |
|-----------|-------|---------------|
| Search / AI query relevance | 20 / 25 | Vendor support pages and several forum threads ask this exact question. No search volume data was collected. |
| Existing content gap | 20 / 25 | Top results are maker pages with unsourced cause lists and no error or miss-rate figures. |
| Vilo brand relevance | 16 / 20 | Fits a ring maker's audience. No Vilo feature is claimed. |
| Scientific evidence availability | 9 / 15 | Large observational wearable datasets and official guidance exist; no trials or reviews, and most studies are by device makers. |
| Business relevance | 13 / 15 | Builds trust in how to read a nightly metric without overclaiming. |

## Safety notes for reviewers

- The article states that the number cannot detect or rule out an illness and that a normal reading does not mean the lungs or heart are fine.
- Emergency and see-a-provider guidance is taken from MedlinePlus and NHLBI and is not tied to any wearable threshold.
- The sleep apnea validation result is used only to show measurement error. The article does not suggest the reading can indicate apnea.
- No Vilo product capability is mentioned.
