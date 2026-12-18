# Research Brief: VILO-SLP-041

- **Topic ID:** VILO-SLP-041
- **Proposed title:** Why Is My Sleep Efficiency Low When I Slept Through the Night?
- **Slug:** why-is-my-sleep-efficiency-low
- **Pillar / cluster:** sleep (Sleep Optimization) / Sleep Quality
- **Recommended format:** real-world-signal
- **Scheduled for:** 2027-01-17
- **Research date:** 2026-12-17
- **Status:** DRAFT_READY (agent self-assessment; not reviewed by a human)

## Primary search question

Why is my sleep efficiency low when I slept through the night?

## Search intent

Informational, problem-solving. The reader has a tracker number that contradicts their memory of the night and wants to know which one to believe and whether anything is wrong.

## Target audience

US adults who use a ring or watch, see a sleep efficiency in the low or mid 80s (or lower), and do not remember being awake.

## User problem

"Efficiency" sounds like a grade on how well they slept. People do not know that the number counts time falling asleep and time in bed after waking, that brief wakings are normal and often not remembered, or that devices misjudge wake in both directions.

## Information gap (observed)

Search run on 2026-12-17: "what is sleep efficiency how is it calculated what is a good sleep efficiency why is mine low". Results were mostly brand blogs (RingConn, Sleep Cycle, Blackroll) and Wikipedia. Pages opened: RingConn guide (dated July 29, 2026) and Sleep Cycle (December 29, 2020). The Sleep Foundation and Oura URLs I tried returned 404, so they were not assessed.

- Both opened pages give 85% as the reference figure without saying where it comes from.
- Neither gives any polysomnography validation data for how well devices measure wake or efficiency.
- Neither covers wakings that people do not remember. RingConn says brief awakenings are common.
- RingConn notes that apps and diaries may define the periods differently. Sleep Cycle defines efficiency against total time in bed and also says time not trying to sleep does not count, without resolving the two.
- No page addressed the specific mismatch in the query: an unbroken night by memory and a low number.

## Unique editorial angle

1. The number is a fraction. Most of what lowers it on an "unbroken" night sits at the edges of the night, not in the middle.
2. Healthy, screened adults in a sleep lab averaged about 90% on polysomnography, with 46 to 50 minutes awake in eight hours. 100% is not the baseline.
3. Memory is a poor record of the night: one small study puts the average recall threshold at about four minutes of wakefulness.
4. Device error runs both ways, with numbers: six wrist devices undercounted wake; one ring overcounted it.
5. The denominator is not standardized even between research papers, so cross-app comparison is unsafe.

## Scientific and official sources

Access note: PubMed abstracts and PMC full text were read through the NCBI E-utilities API (efetch) as raw text. For Reed and Sacco, efetch returns only the abstract; the PMC page was read through WebFetch, which summarizes with a small model, and Europe PMC returned server errors. reddit.com blocked the fetch tool.

| # | Source | Type | Sample | Main findings used | Limitations | Access |
|---|--------|------|--------|--------------------|-------------|--------|
| 1 | Reed DL, Sacco WP. Measuring Sleep Efficiency: What Should the Denominator Be? J Clin Sleep Med. 2016;12(2):263-266. doi:10.5664/jcsm.5498 | Review / methods commentary | n/a | SE is TST divided by TIB times 100; TIB taken literally includes reading, texting, talking, television before sleep and after the final awakening; proposes "duration of the sleep episode" as denominator | Opinion piece aimed at insomnia research; no data | Abstract verbatim; body via model summary only (no body figure used) |
| 2 | Robbins R, Weaver MD, Sullivan JP, et al. Accuracy of Three Commercial Wearable Devices for Sleep Tracking in Healthy Adults. Sensors (Basel). 2024;24(20):6532. doi:10.3390/s24206532 | Device validation vs PSG, one lab night | 35 adults aged 20 to 50 without a sleep disorder | PSG values: sleep latency 13 to 15 min, WASO 32 to 38 min, total wake 46 to 50 min in an 8 h episode, SE 90%. SE defined as share of the recording from lights out to lights on | Funded by Oura Ring Inc.; one supervised night; authors say not generalizable to home; large SDs | Full text and Table 4 (PMC11511193) |
| 3 | Ohayon M, Wickwire EM, Hirshkowitz M, et al. National Sleep Foundation's sleep quality recommendations: first report. Sleep Health. 2017;3(1):6-19. doi:10.1016/j.sleh.2016.11.006 | Expert consensus, modified Delphi RAND/UCLA, 3 voting rounds | 277 studies reviewed | Panel agreed sleep latency, awakenings over 5 min, WASO and sleep efficiency are appropriate indicators of sleep quality; no consensus on sleep architecture or naps | Consensus, not outcome data; applies to otherwise healthy people | Abstract only |
| 4 | National Sleep Foundation. What is good quality sleep? National Sleep Foundation provides guidance. News release, January 23, 2017. https://www.eurekalert.org/news-releases/532436 | Official summary of source 3 | n/a | At least 85% of time in bed asleep; asleep in 30 min or less; waking no more than once a night; awake 20 min or less after falling asleep | Press summary; the report gives thresholds by age group that I could not read | Full release |
| 5 | Schyvens AM, Peters B, Van Oost NC, et al. A performance validation of six commercial wrist-worn wearable sleep-tracking devices for sleep stage scoring compared to polysomnography. SLEEP Advances. 2025;6(2):zpaf021. doi:10.1093/sleepadvances/zpaf021 | Device validation vs PSG, one lab night | 62 adults (52 men), including people with suspected sleep apnea; 20 to 41 per device | All six devices underestimated WASO by 12.38 to 47.94 min and overestimated SE by 2.20 to 10.19 points; wide limits of agreement (one device -15.64 to +22.42 points); wake hard to detect because restful wake and sleep look alike in movement; SE computed against sleep period time | Single night; 84% male; clinic sample; public funding (VLAIO), no conflicts declared | Full text and Tables 4, 5 (PMC12038347) |
| 6 | Winser MA, McBean AL, Montgomery-Downs HE. Minimum duration of actigraphy-defined nocturnal awakenings necessary for morning recall. Sleep Med. 2013;14(7):688-691. doi:10.1016/j.sleep.2013.03.018 | Field study, actigraphy plus self-report | 39 healthy adults | Recall threshold mean 259 s, range 30 to 600 s; thresholds negatively associated with sleep efficiency | Small; actigraphy not PSG; authors call it preliminary | Abstract only |
| 7 | Chee NIYN, Ghorbani S, Golkashani HA, Leong RLF, Ong JL, Chee MWL. Multi-night validation of a sleep tracking ring in adolescents compared with a research actigraph and polysomnography. Nat Sci Sleep. 2021;13:177-190. doi:10.2147/NSS.S286070 | Device validation vs PSG, multiple nights | 53 healthy adolescents aged 15 to 19 | Ring underestimated TST by 32.8 to 47.3 min and overestimated WASO by 30.7 to 46.3 min | Adolescents; second-generation ring and older algorithm | Full text and Table 2 (PMC7894804) |
| 8 | Ohayon MM, Carskadon MA, Guilleminault C, Vitiello MV. Meta-analysis of quantitative sleep parameters from childhood to old age in healthy individuals. Sleep. 2004;27(7):1255-1273. doi:10.1093/sleep/27.7.1255 | Meta-analysis | 65 studies, 3,577 subjects aged 5 to 102 | In adults sleep efficiency decreased with age; only sleep efficiency kept decreasing significantly after 60 | Abstract gives no effect size; effect sizes depended on how subjects were screened | Abstract only |
| 9 | Khosla S, Deak MC, Gault D, et al. Consumer Sleep Technology: An American Academy of Sleep Medicine Position Statement. J Clin Sleep Med. 2018;14(5):877-880. doi:10.5664/jcsm.7128 | Position statement | n/a | Consumer sleep technology cannot be used to diagnose or treat sleep disorders; may enhance the patient-clinician interaction | 2018; devices have changed since | Abstract only |
| 10 | NHLBI. Sleep Apnea: Symptoms. Updated January 9, 2025. https://www.nhlbi.nih.gov/health/sleep-apnea/symptoms | Official guidance | n/a | Symptom list; "You may not know you have these symptoms until someone tells you." | Consumer-level page | Full page via fetch tool |

## Community context (anecdote only)

- reddit.com could not be opened (tool blocked, one attempt).
- A Fitbit Community thread on very low efficiency readings appeared in search results but now redirects to a Google Health community page, so it could not be read.
- Garmin forum thread "Sleep quality" (Venu 3 series, dated "over 1 year ago"): one poster felt they slept well and for longer than usual but got a low score; another said the watch counted them as asleep while they were awake. This is the mismatch the article addresses, in both directions. Not used as evidence and not quoted in the article.

## Consistency with neighbouring articles

- VILO-WEA-008 reports that the six-device study undercounted wake by "about 12 to 40 minutes". That is the paper's total wake figure (11.76 to 39.57 min). This article uses the WASO figure from the same paper (12.38 to 47.94 min) and says "time awake after falling asleep". Both are correct; no change needed there.
- The ring figure (31 to 46 minutes of extra wake in 53 adolescents) and the 2004 meta-analysis (65 studies, 3,577 people) match VILO-SLP-002.
- "Sleep efficiency (the share of time in bed spent asleep)" matches the definition used across the other drafts.

## Internal links

All three are PUBLISHED: `/blog/how-accurate-are-wearable-sleep-stages/`, `/blog/why-do-i-wake-up-at-3am/`, `/blog/why-am-i-tired-after-9-hours-of-sleep/`.

## Topic score (agent's estimate from what was observed)

| Dimension | Score | Justification |
|-----------|-------|---------------|
| Search / AI query relevance | 19 / 25 | Efficiency is a standard tracker metric and "good sleep efficiency" pages are common; no search volume data was available |
| Existing content gap | 21 / 25 | Opened pages lack validation data and do not address the remembered-night mismatch |
| Vilo brand relevance | 17 / 20 | Directly about reading a sleep-tracking metric |
| Scientific evidence availability | 11 / 15 | Good PSG validation data and a consensus report; recall evidence is thin; no data on how consumer apps define the window |
| Business relevance | 10 / 15 | Builds trust in reading wearable data; no product tie-in made |
| **Total** | **78 / 100** | Worth researching |

## Evidence gaps for a reviewer

1. The 85% / 30 minutes / once / 20 minutes markers come from the Foundation's news release. Check them against the tables in the full report, which also give age-specific ranges.
2. The recall-threshold study was read as abstract only and is small and preliminary; the article says so.
3. No Vilo product behavior is described. If Vilo's app defines its time-in-bed window in a specific way, a product owner could add one accurate sentence.
