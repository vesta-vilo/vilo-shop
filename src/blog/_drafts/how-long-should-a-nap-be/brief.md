# Research Brief: VILO-SLP-060

Research date: 2026-12-17. Researched and drafted by an agent; nothing here has been checked by a human.

## Topic

- **Topic ID:** VILO-SLP-060
- **Proposed title:** How Long Should a Nap Be?
- **Slug:** how-long-should-a-nap-be
- **Pillar / cluster:** sleep (Sleep Optimization) / Sleep Habits
- **Recommended format:** action-lab (600 to 1,000 words)
- **Scheduled for:** 2027-02-14
- **Primary search question:** How long should a nap be?
- **Search intent:** Informational with a practical outcome. The reader wants a number of minutes and wants to know why naps sometimes leave them groggy.
- **Target audience:** US adults who nap or want to, including wearable users who see naps logged.
- **User problem:** The reader has heard "20 minutes" and "90 minutes", does not know which applies, and sometimes wakes from a nap feeling worse.

## Information gap (what I observed in search results)

A search for the question returned clinic and publisher explainers (Ohio State, Cleveland Clinic, GoodRx, Medical News Today, NCOA, Tom's Guide), mattress and app vendors, one wearable vendor page, and the NIOSH module cited here. I read search-result summaries of these pages, not the pages themselves, so the points below are limited to what the summaries showed.

- They converge on "20 to 30 minutes" and on the 90-minute sleep-cycle idea.
- The summaries did not show any page saying that the lengths in the studies are minutes asleep, not minutes lying down, or that the two direct comparisons of nap length disagree on the best one.
- No search volume or difficulty data was available, and none is estimated here.

## Unique editorial angle

1. Report the two head-to-head nap-length experiments side by side, including where they disagree (10 minutes in 2006, 30 minutes in 2023).
2. Separate minutes asleep from minutes lying down, using the sleep-onset figures and the authors' own 40 to 45 minute allowance from the 2023 study.
3. Say plainly that a meta-analysis found nap duration did not change the size of the cognitive benefit, so the choice is mainly about sleep inertia and practicality.
4. State the long-nap health association as an association, with the review that says direction is unknown.

Overlap check against registry.json:

- VILO-DSR-001 (what-happens-during-deep-sleep, published) defines deep sleep; linked, not repeated.
- VILO-SLP-036 (how-much-sleep-do-adults-need, scheduled 2027-01-09) covers night sleep need; linked.
- VILO-SLP-049 (why-does-it-take-so-long-to-fall-asleep, scheduled 2027-01-29) covers sleep onset at night; linked from the step on limiting naps.
- VILO-WEA-008 (how-accurate-are-wearable-sleep-stages, published) covers device accuracy; linked.
- VILO-CIR-065 (why-do-i-get-sleepy-in-the-afternoon, 2027-02-22), VILO-SLP-069 (can-you-catch-up-on-sleep, 2027-02-28) and VILO-DSR-092 (how-long-is-a-sleep-cycle, 2027-04-03) are scheduled later; not linked. This article does not explain the afternoon dip, sleep debt or sleep-cycle length beyond one attributed NIOSH sentence.
- No other draft makes claims about nap length. VILO-STR-043 quotes NHLBI listing long daytime naps among habits that raise the risk of sleep problems; consistent with this article.

## Scientific evidence

Access notes: PubMed abstracts were read as raw text through the NCBI E-utilities API. PMC full text was read as XML through the same API where the publisher allows it (sources 3, 7, 9). The two official pages were downloaded and the nap passages read as raw page text. Figures and quotations were checked against that raw text, not against a tool summary.

### [1] Brooks and Lack 2006

- **Title:** A brief afternoon nap following nocturnal sleep restriction: which nap duration is most recuperative?
- **Authors:** Brooks A, Lack L
- **Year / journal:** 2006, *Sleep* 29(6):831–840. https://doi.org/10.1093/sleep/29.6.831 (PMID 16796222)
- **Evidence type:** Experimental, repeated measures (no nap, and naps of 5, 10, 20 and 30 minutes of sleep)
- **Sample:** 24 healthy young adults, good sleepers, not regular nappers; night sleep restricted to about 5 hours; nap at 3:00 PM; 3 hours of testing
- **Main findings:** 5 minutes: few benefits. 10 minutes: immediate improvements in all outcome measures, some maintained for as long as 155 minutes. 20 minutes: improvements emerging 35 minutes after the nap and lasting up to 125 minutes. 30 minutes: impaired alertness and performance immediately after (sleep inertia), then improvements lasting up to 155 minutes. Authors: the 10-minute nap was overall the most effective.
- **Limitations:** Small; young adults; sleep-restricted; non-nappers; one laboratory.
- **Supports:** the short answer and the four-length list.
- **Access:** Abstract only.

### [2] NHLBI, Healthy Sleep Habits

- **Title:** Sleep Deprivation and Deficiency: Healthy Sleep Habits
- **Publisher:** National Heart, Lung, and Blood Institute (NIH). Last updated March 24, 2022. https://www.nhlbi.nih.gov/health/sleep-deprivation/healthy-sleep-habits
- **Evidence type:** Official guidance
- **Main findings (verbatim):** "Napping during the day may boost your alertness and performance. However, if you have trouble falling asleep at night, limit naps or take them earlier in the afternoon. Adults should nap for no more than 20 minutes."
- **Limitations:** No references given for the 20-minute figure.
- **Supports:** the 20-minute guidance; limiting naps when night sleep is the problem.
- **Access:** Full page text.

### [3] Leong et al. 2023

- **Title:** Influence of mid-afternoon nap duration and sleep parameters on memory encoding, mood, processing speed, and vigilance
- **Authors:** Leong RLF, Lau T, Dicom AR, Teo TB, Ong JL, Chee MWL
- **Year / journal:** 2023, *Sleep* 46(4):zsad025. https://doi.org/10.1093/sleep/zsad025 (PMC10091091)
- **Evidence type:** Randomized-order within-participant experiment (wake; naps of 10, 30 and 60 minutes of sleep, verified with polysomnography)
- **Sample:** 32 adults aged 21 to 35 (12 men) with habitual short sleep, 6 to 6.5 hours in bed; 56.25% habitual nappers
- **Main findings:** All naps improved positive mood and self-reported sleepiness up to 240 minutes. Only the 30-minute nap improved memory encoding. Vigilance improvements moderate; none for speed of processing. Sleep inertia after the 30- and 60-minute naps, resolved within 30 minutes. Table 1: N3 sleep 0.31, 8.52 and 21.57 minutes in the 10-, 30- and 60-minute naps; N1 latency 10.28, 7.70 and 7.90 minutes. Woke from N3: 6.3% (10 min), 54.8% (30 min), 6.7% (60 min). Authors: no clear "winning" nap duration; 30 minutes "the best trade-off between practicability and benefit"; allow about 40 to 45 minutes to obtain 30 minutes of sleep.
- **Limitations:** Authors call the sample small for the number of questions; no power to compare habitual and non-habitual nappers; night sleep after the nap was not measured; young adults in Singapore.
- **Supports:** the 30-minute alternative, the deep-sleep figures, the time-to-fall-asleep step, the 30-minute recovery gap.
- **Access:** Full text (PMC XML).

### [4] Hilditch, Dorrian and Banks 2017

- **Title:** A review of short naps and sleep inertia: do naps of 30 min or less really avoid sleep inertia and slow-wave sleep?
- **Authors:** Hilditch CJ, Dorrian J, Banks S
- **Year / journal:** 2017, *Sleep Medicine* 32:176–190. https://doi.org/10.1016/j.sleep.2016.12.016 (PMID 28366332)
- **Evidence type:** Literature review with defined selection criteria
- **Main findings:** Defines sleep inertia as "the period of grogginess and impaired performance experienced after waking". Studies have mixed results on the onset of slow-wave sleep and the duration and severity of sleep inertia after short naps; the variation is likely due to sleep/wake history before the nap and time of day at waking. Very few studies of short naps at night.
- **Limitations:** Number of included studies is not in the abstract.
- **Supports:** the definition of sleep inertia; "the 30-minute line is not exact".
- **Access:** Abstract only.

### [5] NIOSH training module, Nap Duration

- **Title:** NIOSH Training for Nurses on Shift Work and Long Work Hours. Module 7: Napping, an Important Fatigue Countermeasure. Nap Duration (page 5 of 13)
- **Publisher:** National Institute for Occupational Safety and Health (CDC). Last reviewed March 31, 2020. Archived page: https://archive.cdc.gov/www_cdc_gov/niosh/work-hour-training-for-nurses/longhours/mod7/05.html
- **Evidence type:** Official training material (not a clinical guideline)
- **Main findings (verbatim extracts):** "sleep becomes deeper the longer you sleep, reaching the deepest level (slow-wave sleep) in about 1 hour. If you awaken after about 1 hour of sleep (when in deep sleep), your functioning might deteriorate considerably due to 'sleep inertia.'" "If you wake up from a nap in either 20 minutes (before going into deeper sleep) or about 90 minutes (predicted to be the end of a sleep cycle), grogginess from sleep inertia may be less". "if you are very sleep deprived when you start your nap, your brain may progress to deep sleep more quickly." "If you work a daytime schedule, a brief (<20-minute) nap is recommended. Set an alarm for 15 to 30 minutes to wake up." A brief nap "does not disrupt subsequent sleep at night".
- **Limitations:** Written for nurses; hosted on the CDC archive site, so it is no longer maintained; its numbered references were not opened.
- **Supports:** deeper sleep with longer naps; the alarm guidance; the 90-minute FAQ; brief naps and night sleep.
- **Access:** Full page text.

### [6] Mograss et al. 2022

- **Title:** The effects of napping on night-time sleep in healthy young adults
- **Authors:** Mograss M, Abi-Jaoude J, Frimpong E, Chalati D, Moretto U, Tarelli L, Lim A, Dang-Vu TT
- **Year / journal:** 2022, *Journal of Sleep Research* 31(5):e13578. https://doi.org/10.1111/jsr.13578 (PMID 35253300)
- **Evidence type:** Observational (actigraphy)
- **Sample:** 62 healthy adults, mean age 23.5
- **Main findings:** Late naps (less than 7 hours before the night sleep episode) were associated with poorer measures of night sleep quality than early naps (all p ≤ 0.02). Frequent nappers (3 or more naps in 8 days) had more fragmented night sleep. Nap duration (60 minutes or less against more than 60) was not associated with the outcomes.
- **Limitations:** Observational; young adults; actigraphy, not polysomnography.
- **Supports:** the early-afternoon step and the night-sleep FAQ.
- **Access:** Abstract only.

### [7] Dutheil et al. 2021

- **Title:** Effects of a Short Daytime Nap on the Cognitive Performance: A Systematic Review and Meta-Analysis
- **Authors:** Dutheil F, Danini B, Bagheri R, Fantini ML, Pereira B, Moustafa F, Trousselard M, Navel V
- **Year / journal:** 2021, *International Journal of Environmental Research and Public Health* 18(19):10212. https://doi.org/10.3390/ijerph181910212 (PMC8507757)
- **Evidence type:** Systematic review and meta-analysis
- **Sample:** 11 studies, 381 participants, almost all laboratory; mean nap 55.4 ± 29.4 minutes (15 to 90)
- **Main findings:** Cognitive performance improved after a nap (effect size 0.18, 95% CI 0.09 to 0.27), especially alertness (0.29, 0.10 to 0.48). Duration of nap did not influence cognitive performance. Naps before 1 p.m. did better than later ones.
- **Limitations:** Small laboratory studies; possible publication bias. The effect size for early naps is printed differently in the abstract (0.24, -0.07 to 0.34) and the results text (0.28, 0.10 to 0.46), so that figure is not used in the article.
- **Supports:** the limitation that length did not change the size of the benefit.
- **Access:** Full text (PMC XML).

### [8] Yamada et al. 2015

- **Title:** Daytime Napping and the Risk of Cardiovascular Disease and All-Cause Mortality: A Prospective Study and Dose-Response Meta-Analysis
- **Authors:** Yamada T, Hara K, Shojima N, Yamauchi T, Kadowaki T
- **Year / journal:** 2015, *Sleep* 38(12):1945–1953. https://doi.org/10.5665/sleep.5246 (PMID 26158892)
- **Evidence type:** Meta-analysis of prospective cohort studies
- **Sample:** 11 cohort studies, 151,588 participants, mean follow-up 11 years
- **Main findings:** Napping 60 minutes or more a day was associated with cardiovascular disease (rate ratio 1.82, 95% CI 1.22 to 2.71) and all-cause mortality (1.27, 1.11 to 1.45) compared with not napping. Napping less than 60 minutes a day was not associated with either.
- **Limitations:** Observational; napping is self-reported in cohort studies; cannot show cause.
- **Supports:** the long-nap association.
- **Access:** Abstract only (PMC XML not released by the publisher through the API).

### [9] Mantua and Spencer 2017

- **Title:** Exploring the nap paradox: are mid-day sleep bouts a friend or foe?
- **Authors:** Mantua J, Spencer RMC
- **Year / journal:** 2017, *Sleep Medicine* 37:88–97. https://doi.org/10.1016/j.sleep.2017.01.019 (PMC5598771)
- **Evidence type:** Narrative review
- **Main findings (verbatim extracts):** "directionality is still unknown between napping and cardiac events"; "there is no direct evidence suggesting that mid-day napping is detrimental"; frequent napping "may merely be a reflection of poor nocturnal sleep".
- **Limitations:** Narrative, not systematic; the "no direct evidence" sentence is written about older populations.
- **Supports:** the caution on reading the long-nap association as cause.
- **Access:** Full text (PMC XML).

### Considered and not cited

- Tietzel and Lack 2002 (*J Sleep Res* 11:213–218; abstract read): 30- and 90-second naps gave no measurable benefit, a 10-minute nap did (n = 16). Consistent with [1]; left out for length.
- Milner and Cote 2009 (*J Sleep Res* 18:272–281): the abstract contains no findings; not cited.

## Community context

reddit.com blocked the fetch tool (one attempt). Two further searches for public forum threads returned publisher articles, not forum posts. No community post is quoted in the article. The user problem (groggy after a "20-minute" nap, unsure between 20 and 90 minutes) is taken from the related questions and article angles seen in search results, and is recorded here as a gap in community research.

## Evidence gaps

- Four of nine sources were read as abstract only (1, 4, 6, 8).
- No trial tested a 90-minute nap against shorter naps in the sources opened; the article says so.
- "An alarm about 25 minutes out" is the article's own arithmetic and is labelled as such.
- Caffeine before a nap ("coffee nap") was not researched and is not mentioned.
- No evidence on nap length in older adults or shift workers was reviewed; the article limits its claims to the populations studied.

## Topic score (self-assessed, from what was observed)

| Dimension | Score | Justification |
|-----------|-------|---------------|
| Search / AI query relevance | 21 / 25 | A common, clearly worded question with many competing explainers; no volume data. |
| Existing content gap | 15 / 25 | Heavily covered. The gap is narrow: sleep minutes against lying-down minutes, and the disagreement between the two direct experiments. |
| Vilo brand relevance | 15 / 20 | Sleep habits are core; naps sit beside the night-sleep articles. |
| Scientific evidence availability | 12 / 15 | Two direct experiments, one review, two meta-analyses, official guidance. Samples are small. |
| Business relevance | 9 / 15 | Informational; no product claim is made. |
| **Total** | **72 / 100** | Worth researching. |

## Status

DRAFT_READY. Evidence and safety checks passed on the drafting agent's own QA pass (see meta.json). Not reviewed by a human.
