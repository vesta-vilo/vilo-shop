# Research Brief: VILO-STR-062

- **Topic ID:** VILO-STR-062
- **Slug:** does-meditation-change-hrv
- **Proposed title:** Does Meditation Change HRV?
- **Primary search question:** Does meditation change (raise) HRV?
- **Search intent:** Informational. The reader meditates or is considering it, owns a wearable, and wants to know whether practice will show up in their HRV number.
- **Target audience:** US adults who track HRV with a ring or watch and use, or are curious about, mindfulness or meditation apps.
- **Pillar / cluster / format:** Stress & Nervous System / Stress Regulation / Evidence Brief
- **Scheduled for:** 2027-02-17
- **Status:** DRAFT_READY (research done on the live web 2026-12-17; evidence and safety self-checks pass)

## User problem

People are told that meditation "improves HRV" and then see one of two things: a reading that jumps during a session, or an overnight average that does not move after weeks of practice. They cannot tell which of these is the real effect, or whether a flat number means the practice is not working.

## Information gap

Search summaries and vendor pages seen during research mostly state that meditation raises HRV over time. The largest meta-analysis of randomized trials does not support that as stated: the pooled effect on resting HRV was not significant, disappeared against active controls and in low-risk-of-bias trials, and did not persist at follow-up. Few consumer pages separate the in-session change (partly a breathing effect) from a baseline change, and few mention that RMSSD behaves differently at slow breathing rates.

## Unique editorial angle

Split the question in two (during a session vs resting baseline), report what each body of evidence shows, explain the breathing confound in plain language, and tell the reader what a flat overnight trend does and does not mean. Point to exercise for readers whose goal is the number itself.

## Scientific evidence

1. **Brown L, Rando AA, Eichel K, Van Dam NT, Celano CM, Huffman JC, Morris ME. The Effects of Mindfulness and Meditation on Vagally Mediated Heart Rate Variability: A Meta-Analysis.** *Psychosomatic Medicine*. 2021;83(6):631–640. https://doi.org/10.1097/PSY.0000000000000900
   - Evidence type: meta-analysis of RCTs. 19 RCTs, n analysed 1,465 (606 in mindfulness arms); 16 RCTs in the primary resting-state comparison.
   - Findings: no significant increase in resting vagally mediated HRV vs controls (g = 0.38, 95% CI −0.014 to 0.77; outlier removed g = 0.19, −0.02 to 0.39). Passive controls g = 0.52 (0.07 to 0.96); active controls g = −0.03. Low risk of bias g = 0.044; unclear or high g = 0.64. Dose not a moderator. Four trials with follow-up (mean 23.5 weeks): no difference. Pre-post change in the intervention arm alone was significant (g = 0.33), which the authors call the less rigorous analysis. Only 3 of 19 trials controlled for respiration. I² = 89%.
   - Limitations: high heterogeneity; 7 of 19 at low risk of bias; short ECG recordings in most trials; no long-term meditators.
   - Supports: the main answer, the subgroup details, the breathing caveat, several limits.
   - Access: full text (author manuscript, PMC8243562). Forest plots and supplement not readable.

2. **Takezawa J, Geng S, Fujino M, Miyake M, Sasahara K, Yatani K, Niida A. Daily Stress and Heart Rate Variability Among Mindfulness Meditation Practitioners: mHealth Observational Study.** *Journal of Medical Internet Research*. 2026;28:e78244. https://doi.org/10.2196/78244
   - Evidence type: observational. 90 healthy adults in Japan (19 meditators with at least 1 year of practice, 32 runners, 39 controls), wrist smartwatch for 3 weeks; 632 logged meditation sessions.
   - Findings: RMSSD 4.675 ms higher during meditation than in the 10 minutes before (95% credible interval 2.962 to 6.380); more than 30 minutes to return to baseline. Average RMSSD: meditators median 40.8 ms vs controls 42.0 ms (no significant difference); runners 47.0 ms (P<.001 vs controls). Perceived Stress Scale lower in meditators than controls (median 21 vs 25, adjusted P = .05).
   - Limitations: small, self-selected groups; wrist PPG; no respiration data, so breathing effects cannot be separated; mixed meditation styles; one co-author employed by the device maker (recruitment only, per disclosure).
   - Supports: the in-session rise, its duration, the lack of a baseline difference.
   - Access: full text (PMC13263660). Figures and appendices not viewed.

3. **Laborde S, et al. Effects of voluntary slow breathing on heart rate and heart rate variability: A systematic review and a meta-analysis.** *Neuroscience & Biobehavioral Reviews*. 2022;138:104711. https://doi.org/10.1016/j.neubiorev.2022.104711
   - Evidence type: systematic review and meta-analysis, 223 studies (172 during breathing).
   - Findings: vagally mediated HRV increases during slow breathing, immediately after one session and after multi-session interventions.
   - Supports: the breathing mechanism.
   - Access: abstract only. No effect size quoted.

4. **Rådmark L, Sidorchuk A, Osika W, Niemi M. A Systematic Review and Meta-Analysis of the Impact of Mindfulness Based Interventions on Heart Rate Variability and Inflammatory Markers.** *Journal of Clinical Medicine*. 2019;8(10):1638. https://doi.org/10.3390/jcm8101638
   - Evidence type: systematic review and meta-analysis of randomized and non-randomized controlled trials; 10 studies, 607 participants; four studies had an HRV outcome.
   - Findings: "mixed and inconclusive results", attributed to few studies and a lack of large rigorous RCTs.
   - Supports: agreement with source 1.
   - Access: full text (PMC6833066). Pooled HRV estimates not extracted and not quoted.

5. **Balban MY, et al. Brief structured respiration practices enhance mood and reduce physiological arousal.** *Cell Reports Medicine*. 2023;4(1):100895. https://doi.org/10.1016/j.xcrm.2022.100895
   - Evidence type: remote RCT, 108 enrolled; 24 randomized to five minutes a day of mindfulness meditation, 84 to breathing exercises; 28 days.
   - Findings: no significant change in wearable-recorded HRV (measured during sleep) or resting heart rate in either the meditation or the breathwork groups.
   - Limitations: small meditation arm (22 analyzed), very small daily dose.
   - Supports: no drift in overnight wearable HRV over a month.
   - Access: full text (PMC9873947).

6. **Natarajan A. Heart rate variability during mindful breathing meditation.** *Frontiers in Physiology*. 2023;13:1017350. https://doi.org/10.3389/fphys.2022.1017350
   - Evidence type: analytical methods paper with secondary analysis of a public dataset (8 Chi and 4 Kundalini yoga meditators).
   - Findings: RMSSD preferentially weights high-frequency components and underestimates variability when breathing is slow; the author argues it is a parasympathetic marker only when respiratory rate is about 12 per minute or more.
   - Limitations: single author employed by Google, funded by Google; tiny meditation sample; proposes the author's own alternative metric (not mentioned in the article).
   - Supports: the measurement caveat.
   - Access: full text (PMC9899909). Derivation not independently checked.

7. **Pascoe MC, Thompson DR, Jenkins ZM, Ski CF. Mindfulness mediates the physiological markers of stress: Systematic review and meta-analysis.** *Journal of Psychiatric Research*. 2017;95:156–178. https://doi.org/10.1016/j.jpsychires.2017.08.004
   - Evidence type: meta-analysis of RCTs with active controls, 45 studies.
   - Findings: all meditation forms together reduced cortisol, C-reactive protein, blood pressure, heart rate, triglycerides and TNF-alpha.
   - Supports: meditation may change other markers even where HRV does not move.
   - Access: abstract only. Effect sizes and trial quality not seen.

8. **National Center for Complementary and Integrative Health. Meditation and Mindfulness: Effectiveness and Safety.** NIH. Last updated June 2022. https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety
   - Evidence type: official consumer guidance.
   - Used for: few risks; about 8 percent of participants in a 2020 review had a negative effect, most commonly anxiety and depression; do not replace conventional care or postpone seeing a provider.
   - Access: page text downloaded and read.

### Found but not cited

- Lumma AL, Kok BE, Singer T. Is meditation always relaxing? *International Journal of Psychophysiology*. 2015;97(1):38–45. The abstract reports higher heart rate during loving-kindness and observing-thoughts meditation than during breathing meditation. A five-page corrigendum was published in 2017 (doi:10.1016/j.ijpsycho.2017.02.014) and could not be opened, so the study is left out.

## Community context

reddit.com was blocked for the research tools (one attempt). A web search for forum threads on meditation and overnight HRV returned vendor blog pages, not user discussions. No anecdote is used in the article. This is a gap, not evidence of absence.

## Search intelligence

Search summaries for "does meditation increase HRV" surfaced the Brown 2021 and Rådmark 2019 reviews alongside vendor pages stating that meditation raises HRV over months. Competing pages were assessed from search summaries only.

## Duplicate check

No registry entry has this primary query. Nearest neighbors and how this article differs:

- `slow-breathing-and-stress` (VILO-STR-014): paced breathing and perceived stress. Linked; its Laborde and Balban figures are reused consistently.
- `how-to-improve-hrv` (VILO-HRV-059): levers for resting HRV; states it reviewed no meditation evidence. Linked for the exercise point.
- `rmssd-vs-sdnn` (VILO-HRV-032) and `what-is-heart-rate-variability` (VILO-HRV-004): background, linked.

## Topic score (self-assessed, from what was observed)

| Dimension | Score | Justification |
|---|---|---|
| Search / AI query relevance (25) | 20 | A direct, commonly phrased question; search summaries show many pages answering it. |
| Existing content gap (25) | 19 | Pages seen in summaries assert a benefit; few report the null pooled result or the breathing confound. |
| Vilo brand relevance (20) | 16 | HRV interpretation is central to a health ring's readers. |
| Scientific evidence availability (15) | 12 | One good meta-analysis, a second review, one RCT arm, one recent wearable study; little on long-term practice. |
| Business relevance (15) | 9 | Educational; no product claim made. |
| **Total** | **76** | Worth researching. |

## Self-checks

- **Evidence check: pass.** Every source opened; figures re-read against source text. Corrections made during QA are listed in `meta.json` under `quality_report.evidence_check_note`.
- **Safety check: pass.** No diagnosis from wearable data, no causal reading of observational results, official guidance quoted on risks and on not delaying care, clinician referral for symptoms.

## For the human reviewer, first

1. The passive-versus-active control and risk-of-bias subgroup figures from Brown 2021 (C7, C8): the overall moderator test for control type was not significant, and the article reports subgroup estimates only.
2. The sentence that slow, regular breathing is common during meditation "even when nobody instructs it" (C4): the first half is the source's wording, the second half is the drafting agent's gloss.
