# Research Brief: VILO-REC-068

- **Topic ID:** VILO-REC-068
- **Proposed title:** Why Does My Recovery Drop Before I Feel Sick?
- **Slug:** why-does-recovery-drop-before-getting-sick
- **Pillar / cluster:** Recovery & Readiness / Illness Signals
- **Format:** Real-world Signal
- **Scheduled for:** 2027-02-26
- **Status:** DRAFT_READY (evidence check and safety check both pass, self-assessed)
- **Research date:** 2026-12-17, live web

## Primary search question

Why does my recovery score drop before I feel sick?

## Search intent

Informational, with a worry behind it: the reader saw a low score, then got ill (or fears they will), and wants to know whether the score "knew" and whether a low score means illness is coming.

## Target audience

US adults who wear a ring, band or watch that gives a daily recovery or readiness score.

## User problem

A score fell with no obvious cause. The reader wants to know what is happening in the body, how reliable the pattern is, and what to do with it.

## Information gap

Search results are dominated by device makers' own blog posts and coaching sites, which describe the early dip as a feature and rarely give miss rates or false alarms. The studies themselves are mostly about resting heart rate and COVID-19, not about a recovery score and not about colds. Few pages say plainly that the same data that caught some cases early missed most of them on the day before symptoms.

## Scientific evidence

All sources were opened on 2026-12-17. Figures in the article were checked against the papers' own text (PMC XML fetched through NCBI E-utilities and searched as plain text).

1. **Alavi A, Bogu GK, Wang M, et al., Snyder MP (2022).** Real-time alerting system for COVID-19 and other stress events using wearable data. *Nature Medicine* 28(1):175–184. https://doi.org/10.1038/s41591-021-01593-2
   - Type: prospective and retrospective cohort. 3,318 enrolled, 2,155 with wearable data, 84 COVID-19 cases analyzed (50 retrospective).
   - Findings: alerts for pre-symptomatic and asymptomatic infection in 67 of 84 (80%); pre-symptomatic signals a median of 3 days before symptom onset; other infections, stress, alcohol and travel also triggered alerts (1.15 alert days per person against 3.42 for COVID-19 cases).
   - Limits: COVID-19 only; self-reported symptom dates; alerts based on overnight resting heart rate, not a recovery score.
   - Supports: short answer, false-alarm section, FAQ. Full text read.
2. **CDC (page dated Aug 18, 2025).** Preventing Spread of Respiratory Viruses When You're Sick. https://www.cdc.gov/respiratory-viruses/prevention/precautions-when-sick.html
   - Official guidance: stay home and away from others with symptoms; return after 24 hours of improving symptoms and no fever without medication; emergency care for warning signs such as trouble breathing or chest pain.
   - Access: opened with WebFetch; quotes come from the fetch tool. cdc.gov refused a direct download, so wording was not checked in the page source.
3. **Grzesiak E, Bent B, McClain MT, et al., Dunn J (2021).** Assessment of the Feasibility of Using Noninvasive Wearable Biometric Monitoring Sensors to Detect Influenza and the Common Cold Before Symptom Onset. *JAMA Network Open* 4(9):e2128534. https://doi.org/10.1001/jamanetworkopen.2021.28534
   - Type: viral challenge cohort. 31 H1N1 and 18 rhinovirus participants analyzed.
   - Findings: median symptom onset 48 hours after H1N1 inoculation (range 9 to 96); models on wristband data distinguished infection from non-infection with accuracy up to 92% (H1N1) and 88% (rhinovirus).
   - Limits: small; research-grade wristband; cross-validated models with no external validation; healthy young adults.
   - Supports: gap between infection and symptoms; evidence beyond COVID-19. Full text read.
4. **Herlitz GN, Arlow RL, Cheung NH, et al., Gale SC (2015).** Physiologic variability at the verge of systemic inflammation: multiscale entropy of heart rate variability is affected by very low doses of endotoxin. *Shock* 43(2):133–139. https://doi.org/10.1097/SHK.0000000000000276
   - Type: randomized placebo-controlled laboratory experiment, 25 healthy volunteers.
   - Findings: temperature responded from 0.25 ng/kg; TNF-α, IL-6 and heart rate from 0.5 ng/kg; RMSSD significantly below placebo at 1 and 2 ng/kg from 1 to 6 hours.
   - Limits: very small dose groups; intravenous endotoxin is a model of inflammation, not an infection.
   - Supports: immune activation alone moves heart rate and HRV. Full text (author manuscript) read.
5. **Mishra T, Wang M, Metwally AA, et al., Snyder MP (2020).** Pre-symptomatic detection of COVID-19 from smartwatch data. *Nature Biomedical Engineering* 4(12):1208–1220. https://doi.org/10.1038/s41551-020-00640-6
   - Type: retrospective observational. 32 COVID-19 cases, 73 healthy controls, 15 other illness events.
   - Findings: 26 of 32 had alterations; 22 of 25 detected at or before symptom onset; median heart rate increase 7 bpm in the first period of onset; healthy individuals also had alarms.
   - Limits: small; retrospective; self-reported dates.
   - Supports: studies list, false alarms. Full text read. Same figures as VILO-REC-003.
6. **Mason AE, Hecht FM, Davis SK, et al., Smarr BL (2022).** Detection of COVID-19 using multimodal data from a wearable device: results from the first TemPredict Study. *Scientific Reports* 12(1):3463. https://doi.org/10.1038/s41598-022-07314-0
   - Type: prospective observational cohort, smart ring. 63,153 participants; 73 confirmed cases for training.
   - Findings: the date of maximal physiological change fell a mean of 2.75 days before testing, symptom onset a mean of 1.98 days before testing; the physiological date was on or before symptom onset in 65% of cases; removing any data stream lowered performance; sensitivity 82%, specificity 63%.
   - Limits: the physiological date is defined in hindsight; the denominator for the 65% is inferred from a figure legend (67 cases with a symptom date); some authors hold related patent applications.
   - Supports: studies list, what to observe. Full text read.
7. **Rentería LI, Greenwalt CE, Johnson S, et al., Ormsbee MJ (2024).** Early Detection of COVID-19 in Female Athletes Using Wearable Technology. *Sports Health* 16(4):512–517. https://doi.org/10.1177/19417381231183709
   - Type: cohort, 14 NCAA Division I female athletes with enough data.
   - Findings: resting heart rate and respiratory rate higher and HRV lower on the day before a positive test; recovery score lower on the day of the positive test.
   - Limits: very small; timing relative to the test, not symptoms. **Abstract only.**
   - Supports: the one study found that reports a recovery score.
8. **Natarajan A, Su HW, Heneghan C (2020).** Assessment of physiological signs associated with COVID-19 measured using wearable devices. *NPJ Digital Medicine* 3:156. https://doi.org/10.1038/s41746-020-00363-7
   - Type: observational, 2,745 PCR-confirmed cases.
   - Findings: at 90% specificity a classifier detected 21% of cases on the day before symptoms, 31% on the day of symptoms and 43% the day after.
   - Limits: all authors employed by the device maker; recalled symptom dates.
   - Supports: "it often does not appear". Full text read. VILO-HRV-051 cites the 95%-specificity figure from the same paper.
9. **Altini M, Plews D (2021).** What Is behind Changes in Resting Heart Rate and Heart Rate Variability? *Sensors* 21(23):7932. https://doi.org/10.3390/s21237932
   - Type: observational app data, 28,175 users.
   - Findings: RMSSD 10% lower when sick and 12% lower after high alcohol intake; training changed HRV by 4.6%.
   - Limits: self-reported tags; one author develops the app; waking measurements.
   - Supports: non-specificity. Full text read. Same figures as VILO-HRV-038.
10. **CDC (page dated Aug 26, 2024).** Signs and Symptoms of Flu. https://www.cdc.gov/flu/signs-symptoms/index.html
    - Official guidance: emergency warning signs in adults; obtain medical care right away; consult a provider about other severe or concerning symptoms.
    - Access: as for source 2 (fetch tool quotes only).

## Community context (anecdote only)

- reddit.com returned HTTP 403 on one attempt and was not used.
- TrainerRoad forum thread "HRV illness-level low but not sick" (October 20, 2024): the opening poster says low HRV is often a precursor to getting sick for them; a reply describes resting heart rate up by almost 20 bpm and low HRV for weeks without any illness. Used as one labelled anecdote showing both experiences. https://www.trainerroad.com/forum/t/hrv-illness-level-low-but-not-sick/97399
- A Garmin forum thread ("Bad HRV-status correlates with having a cold?") has similar accounts; read through the fetch tool and not cited.

## Unique editorial angle

Put the early-warning results next to their miss rates. The same literature that reports a median three-day lead also reports a model that caught about one case in five on the day before symptoms, and alerts triggered by alcohol, stress and travel. The article also separates what was measured (mostly resting heart rate, in COVID-19) from what the reader asks about (a recovery score, usually before a cold).

## Evidence gaps

- No study found that tests a consumer recovery or readiness score as an early signal for colds or flu in the general population.
- The Doherty et al. 2025 review of composite scores, cited by sibling articles, could not be opened (HTTP 405). It is not cited here; the statement that most recovery scores rest on HRV and resting heart rate is carried by an internal link to the readiness score article.
- The two CDC pages were not checked against raw HTML.
- The Smarr et al. 2020 fever paper and the Radin et al. 2020 flu surveillance paper were opened but not used.

## Internal links

All are published or scheduled before 2027-02-26: what-is-a-readiness-score (2026-12-18), why-is-my-recovery-score-low-after-good-sleep (published), why-does-my-hrv-change-every-day (2027-01-12), should-you-train-with-a-low-recovery-score (2027-01-27).

Overlap check: VILO-REC-003 has one paragraph on infection (Mishra 2020) and VILO-HRV-051 has one on infection and sleeping heart rate (Natarajan 2020, Altini 2021). This article is the full treatment and uses figures consistent with both.

## Topic score (out of 100): 84

| Dimension | Score | Justification |
|-----------|-------|---------------|
| Search / AI query relevance | 21 / 25 | A common question in wearable forums and maker blogs; no search volume data was collected. |
| Existing content gap | 21 / 25 | Top results are maker and coaching pages that rarely state miss rates or false alarms. |
| Vilo brand relevance | 18 / 20 | Directly about reading a recovery score from a ring or band. |
| Scientific evidence availability | 11 / 15 | Several peer-reviewed wearable studies, but mostly COVID-19 and heart rate; almost nothing on recovery scores or colds. |
| Business relevance | 13 / 15 | Helps owners read a score responsibly; no product claim is made. |
