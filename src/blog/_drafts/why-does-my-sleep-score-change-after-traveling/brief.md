# Research Brief: VILO-CIR-017

- **Topic ID:** VILO-CIR-017
- **Proposed title:** Why Does My Sleep Score Change After Traveling?
- **Slug:** why-does-my-sleep-score-change-after-traveling
- **Pillar / cluster:** circadian (Circadian Rhythm & Daily Habits) / Jet Lag and Travel
- **Recommended format:** real-world-signal (700 to 1,100 words)
- **Research date:** 2026-12-15 (live web search and page fetches)
- **Status set by agent:** DRAFT_READY

## Primary search question

Why does my wearable's sleep score go down (or change) after I travel, and how long until it is back to normal?

## Search intent

Informational, problem-driven. The reader has just seen an unexpected score during or after a trip and wants to know whether it is real, what caused it and when it will pass.

## Target audience

US adults who wear a sleep-tracking ring, watch or band and travel for work or leisure, including trips that do not cross time zones.

## User problem

The score drops after a trip even when the night felt long enough, or stays low for days after the reader feels recovered. The reader cannot tell jet lag from a bad hotel night, a short pre-flight night or a tracking artifact.

## Information gap (observed in search results on 2026-12-15)

- Results for this question and close variants were dominated by one manufacturer blog post (Oura, many language versions) summarizing the Willoughby et al. 2025 study, the NUS press release about the same study, and general jet lag pages (CDC, AASM, Mayo Clinic, BMJ Best Practice). The Oura post was opened and outlined; the other competing pages were seen as titles and result summaries only.
- The Oura post reports the study's findings but, as read, does not mention the first-night effect, does not explain how a composite score reacts, does not discuss wearable accuracy limits or the study's observational design, and does not cover same-time-zone trips.
- General jet lag pages explain circadian misalignment but do not connect it to a wearable score.
- Not found in the results: a page that separates the three overlapping causes (short pre-travel night, circadian misalignment, unfamiliar environment) and says which one a wearable can and cannot distinguish.
- No search volume or difficulty data was collected; none is claimed.

## Scientific evidence

Access level is what was actually retrieved on 2026-12-15.

### S1. Willoughby et al. 2025

- **Title:** Insights about travel-related sleep disruption from 1.5 million nights of data
- **Authors:** Willoughby AR, Vallat R, Ong JL, Chee MWL
- **Year / journal:** 2025, Sleep 48(7):zsaf077
- **URL / DOI:** https://doi.org/10.1093/sleep/zsaf077 (read at https://academic.oup.com/sleep/article/48/7/zsaf077/8109488; abstract also read via Europe PMC, PMID 40127035, PMCID PMC12246376)
- **Evidence type:** Large observational study of consumer wearable data
- **Sample:** 64,847 outbound trips of at least 1,000 km by 57,240 Oura Ring Gen3 users (North America 90.4%, Europe 9.6%); 1,469,123 sleep periods; 15 days before and after travel. 37,232 of the trips crossed zero time zones.
- **Main findings:** Sleep 30 to 50 minutes shorter on the night before transmeridian travel, mainly from earlier waking. Travel-day sleep reduced by 13.57 to 61.87 minutes depending on direction and distance. Duration within about 12 minutes of baseline after about 2 days. Sleep timing (in destination local time) did not fully return to baseline within 15 days. After transmeridian travel, proportion of wake after sleep onset rose and REM fell, in some cases for over a week. Greater disruption eastward and with more time zones.
- **Limitations:** Observational. Outbound trips only; data dropped after a further time zone change. Naps excluded. No data on light, alcohol, caffeine, hypnotics, cabin class. Location inferred from IP address. Likely mostly leisure travelers. One author is an Oura employee and one sits on Oura's medical advisory board. Stages are wearable estimates. The paper does not analyze a composite sleep score or the first-night effect.
- **Supports:** Short answer; pre-travel short night; recovery timeline; east vs west; architecture lag.
- **Access:** Full text (first 100,000 characters of the page: abstract through discussion and acknowledgments; reference list and figures not read; architecture changes are given as proportions, not minutes).

### S2. CDC Yellow Book 2026, Jet Lag Disorder

- **Authors:** Riedy SM, Williams SG
- **Year / publisher:** 2026 edition, page dated April 23, 2025, Centers for Disease Control and Prevention
- **URL:** https://www.cdc.gov/yellow-book/hcp/travel-air-sea/jet-lag-disorder.html
- **Evidence type:** Official guidance for clinicians
- **Main points:** Jet lag is a sleep disorder caused by rapid travel across time zones; ICSD-3 criteria require at least two time zones. Average adaptation 1.5 hours per day westward and 1 hour per day eastward; intrinsic period slightly longer than 24 hours. For short trips (for example under 2 days), avoid adapting and keep sleep, activity and eating on home time. Also contains melatonin dose statements, which the article deliberately does not repeat.
- **Limitations:** Written for health professionals; summary guidance without effect sizes.
- **Supports:** Definition; adjustment rates; east vs west explanation; short-trip advice.
- **Access:** Full page.

### S3. AASM Sleep Education, Jet Lag

- **Author:** American Academy of Sleep Medicine (reviewed by Reeba Mathew, MD and Virginia Skiba, MD)
- **Year:** Reviewed August 2020
- **URL:** https://sleepeducation.org/healthy-sleep/jet-lag/
- **Evidence type:** Official patient guidance
- **Main points:** May begin after at least two time zones; eastward usually harder; estimated one day per time zone to adjust; worsened by sleep loss, stress, caffeine and alcohol, among others; sunlight at destination; talk to a sleep provider before melatonin or light therapy because wrong timing can worsen misalignment; a sleep doctor is not needed unless you travel often and keep struggling or suspect another sleep disorder.
- **Limitations:** Patient page, last reviewed 2020, no citations on the page.
- **Supports:** One-day-per-zone estimate; aggravating factors; light and melatonin caution; when to see a doctor.
- **Access:** Full page (the fetch tool returned a truncated page; the page HTML was downloaded and its text read directly).

### S4. Ding et al. 2022

- **Title:** A meta-analysis of the first-night effect in healthy individuals for the full age spectrum
- **Authors:** Ding L, Chen B, Dai Y, Li Y
- **Year / journal:** 2022, Sleep Medicine 89:159–165
- **URL / DOI:** https://doi.org/10.1016/j.sleep.2021.12.007 (abstract read via Europe PMC, PMID 34998093)
- **Evidence type:** Meta-analysis
- **Sample:** 53 studies, 1,422 healthy subjects, mean ages 9.2 to 85.5 years
- **Main findings:** First PSG night versus second: longer sleep onset latency, wake after sleep onset and REM latency; lower total sleep time, sleep efficiency and REM; more N1. No difference in N2 or slow-wave sleep. Young adults (20 to 29) least affected. Few differences between nights 2 and 3.
- **Limitations:** Laboratory or PSG nights with electrodes, not travel. Effect sizes in minutes were not available from the abstract, so none are quoted.
- **Supports:** First-night effect description.
- **Access:** Abstract only.

### S5. Tamaki et al. 2016

- **Title:** Night watch in one brain hemisphere during sleep associated with the first-night effect in humans
- **Authors:** Tamaki M, Bang JW, Watanabe T, Sasaki Y
- **Year / journal:** 2016, Current Biology 26(9):1190–1194
- **URL / DOI:** https://doi.org/10.1016/j.cub.2016.02.063 (read at https://pmc.ncbi.nlm.nih.gov/articles/PMC4864126, author manuscript)
- **Evidence type:** Peer-reviewed experimental study
- **Sample:** 35 young healthy adults in total across the experiments (per-experiment counts not confirmed from the page; roughly 11 to 13 each by the reported statistics)
- **Main findings:** On the first night, slow-wave activity in the left default-mode network was lower than the right; the left hemisphere responded more to deviant sounds; more arousals and faster responses. Not seen on the second session.
- **Limitations:** Small samples; first sleep cycle only; slow-wave sleep only; laboratory setting.
- **Supports:** One proposed mechanism for the first-night effect.
- **Access:** Full text (author manuscript).

### S6. Sprajcer et al. 2022

- **Title:** Can we put the first night effect to bed? An analysis based on a large sample of healthy adults
- **Authors:** Sprajcer M, Gupta C, Roach G, Sargent C
- **Year / journal:** 2022, Chronobiology International 39(12):1567–1573
- **URL / DOI:** https://doi.org/10.1080/07420528.2022.2133611 (abstract read via Europe PMC, PMID 36220800)
- **Evidence type:** Peer-reviewed experimental study
- **Sample:** 124 healthy adults, mean age 22.7
- **Main findings:** No night 1 versus night 2 difference in sleep onset latency, total sleep time, wake after sleep onset or sleep efficiency; more stage 1 and less stage 2 and 3 on night 1.
- **Limitations:** Young adults (the group Ding et al. found least affected); fixed 9-hour sleep opportunity; laboratory.
- **Supports:** The caveat that the first-night effect is not universal.
- **Access:** Abstract only.

### S7. Jonasdottir et al. 2022

- **Title:** Sleep during travel balances individual sleep needs
- **Authors:** Jonasdottir SS, Bagrow J, Lehmann S
- **Year / journal:** 2022, Nature Human Behaviour 6(5):691–699
- **URL / DOI:** https://doi.org/10.1038/s41562-022-01291-0 (abstract read via Europe PMC, PMID 35210591; publisher page redirected to a login; the authors' "Behind the Paper" post at communities.springernature.com was also read)
- **Evidence type:** Large observational study of consumer wearable data
- **Sample:** About 20,000 individuals, 3.17 million nights, about 218,000 travel nights; mostly short trips without time zone changes
- **Main findings:** People who are underslept at home typically sleep more during travel; people averaging more than 7.5 hours typically sleep less.
- **Limitations:** Observational; device not identified in the abstract; self-selected wearable users.
- **Supports:** The statement that travel can raise as well as lower sleep.
- **Access:** Abstract only.

### S8. Oura, Sleep Contributors (manufacturer documentation)

- **URL:** https://support.ouraring.com/hc/en-us/articles/360057792293 (page shows "last updated December 1, 2026")
- **Evidence type:** Manufacturer documentation, used only as an example of how one composite score is built
- **Main points:** Seven contributors: total sleep, efficiency, restfulness, REM sleep, deep sleep, latency, timing. Optimal timing described as a sleep midpoint between midnight and 3am. The page does not mention travel or time zones.
- **Supports:** The example of a composite score with a timing component. Not used for any claim about how the device handles time zones.
- **Access:** Full page.

## Community context (anecdote only)

- **Reddit:** old.reddit.com could not be fetched by the tools ("unable to fetch"), and web searches for this question returned no Reddit threads. No Reddit content was read or used. This is a gap.
- **Garmin Forums:** A search returned several user threads about sleep records after time zone or clock changes. One was opened: "Time zone change seems to not update sleep" (https://forums.garmin.com/apps-software/mobile-apps-web/f/garmin-connect-web/391930/time-zone-change-seems-to-not-update-sleep). A frequent traveler between Central European Time and US time zones reports "no sleep data" after time zone changes; the thread is locked and no replies were visible. The other threads were seen only as search summaries. Used in the article as one anecdotal reference [9], labeled as such, with no claim about how common it is or how any device works.

## Unique editorial angle

Three overlapping causes, each with its own evidence: a short night before departure, a body clock still on home time, and the first-night effect of a new bedroom. Then an honest account of what a composite score can and cannot separate, including that the first-night evidence comes from sleep labs and has not been tested in hotels, and that travel raises sleep for some people.

## Decisions and exclusions

- No melatonin dose is given. The CDC page states doses; the article only passes on the AASM advice to talk to a sleep provider before using melatonin or light therapy.
- No statement about how Vilo or any other device handles time zones. No Vilo product feature is mentioned.
- "Social jet lag" and sleep regularity are left to VILO-SLP-018 and VILO-SLP-010; alcohol to VILO-HRV-013; stage accuracy to VILO-WEA-008.
- Cabin pressure, altitude and in-flight sleep were not covered: only one passing mention was verified (S1 discussion).

## Topic score: 77 / 100

| Dimension | Score | Justification (from what was observed) |
|-----------|-------|----------------------------------------|
| Search / AI query relevance | 18 / 25 | The question returns a manufacturer post in many languages plus press coverage of a 2025 study, which suggests active interest; no volume data was collected and no community threads on the exact question were retrieved. |
| Existing content gap | 19 / 25 | The visible results explain jet lag or summarize one study; none read connected the three causes to a composite score or named the first-night effect. Only one competing page was read in full. |
| Vilo brand relevance | 17 / 20 | A sleep-tracking ring produces exactly this score, and travelers are a natural audience. |
| Scientific evidence availability | 12 / 15 | One very large wearable study, a meta-analysis, official CDC and AASM guidance; but nothing measures composite scores and the first-night effect has not been studied in hotels. |
| Business relevance | 11 / 15 | Useful to existing wearers; no direct purchase intent. |

Band: 65 to 79, worth researching. This is an internal editorial score, not a ranking prediction.
