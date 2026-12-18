# Research Brief: VILO-SLP-030

Research date: 2026-12-17. Researched and drafted by an agent; nothing here has been checked by a human.

Status: `DRAFT_READY` (evidence check pass, safety check pass; self-assessed score 84, one point under the 85 target because the evidence base is weak).

## Topic

- **Topic ID:** VILO-SLP-030
- **Proposed title:** Does Room Temperature Affect REM Sleep? (unchanged)
- **Slug:** does-room-temperature-affect-rem-sleep
- **Pillar / cluster:** sleep (Sleep Optimization) / Sleep Environment
- **Recommended format:** evidence-brief (800 to 1,200 words; body is 1,113)
- **Scheduled for:** 2026-12-31
- **Primary search question:** Does room temperature affect REM sleep?
- **Search intent:** Informational. The reader wants a yes or no, the direction (hot or cold), and a temperature to aim for.
- **Target audience:** US adults who track sleep stages and see REM vary between nights or seasons, and people who have read that a cold bedroom "boosts REM".
- **User problem:** Popular advice gives one narrow range (60s °F) and says both hot and cold rooms cut REM. The reader cannot tell which of that comes from real bedrooms and which from laboratory setups that do not resemble a bed with covers.

## Information gap (what I observed)

Page opened: Sleep Foundation, "Best Temperature for Sleep" (last updated July 11, 2025). Seen in search results only, not opened: Cleveland Clinic, GoodRx, Calm, Tom's Guide, TechRadar, mattress-brand blogs, a sleep-tech vendor post reporting a large in-house analysis.

- The page opened recommends 65 to 68°F, says the body stops most temperature regulation in REM and that heat reduces REM, and has no limitations section. It does not separate laboratory studies of unclothed sleepers from bedrooms with bedding.
- Search snippets from other pages repeat 60 to 67°F. I did not find a page that names the studies behind the REM claim and their sample sizes.
- The vendor analysis (over 1.75 million nights, by its own description) is not peer reviewed and is not cited in the article.
- No search volume or difficulty data was available, and none is estimated.

## Unique editorial angle

Trace the REM claim to its sources and show what each one tested: (1) heat reduces REM in lab studies, humid heat more so; (2) the "cold hurts REM" finding comes from men sleeping in shorts with no covers; with bedding, cool rooms did not change stages; (3) the mechanism (weaker thermoregulation in REM) and the competing reading that REM loss is general sleep disruption; (4) real-bedroom evidence on REM is one small wrist-tracker field study plus indirect studies; (5) no study establishes a best temperature for REM.

Overlap check against registry.json: VILO-DSR-027 (what-does-rem-sleep-do, scheduled 2026-12-27) covers REM function and is linked. VILO-DSR-052 (why-is-my-rem-sleep-low, 2027-02-02) and VILO-SLP-099 (why-do-i-wake-up-hot-at-night, 2027-04-14) are later and adjacent; this article stays on room temperature and REM and does not cover general causes of low REM or night-time overheating. VILO-WEA-008 covers tracker stage accuracy and is linked instead of repeated. No published draft states figures on bedroom temperature that this article could contradict (checked by searching the existing drafts for "temperature").

## Scientific evidence

Access notes: pmc.ncbi.nlm.nih.gov returned a browser check to the fetch tool. Full texts were read as PMC XML through the NCBI E-utilities API, converted to plain text and read directly (not through a summarizer). PubMed abstracts were read as raw text from the same API. tandfonline.com returned 403.

### [1] Okamoto-Mizuno & Mizuno 2012

- **Title:** Effects of thermal environment on sleep and circadian rhythm
- **Authors:** Okamoto-Mizuno K, Mizuno K
- **Year / journal:** 2012, *Journal of Physiological Anthropology* 31(1):14. https://doi.org/10.1186/1880-6805-31-14 (PMC3427038)
- **Evidence type:** Narrative review
- **Main findings:** Heat or cold exposure typically increases wakefulness and decreases REM and slow-wave sleep. In semi-nude subjects cold is more disruptive than heat. With bedding and clothing, heat disturbs sleep and cold does not affect sleep stages (no significant difference at 13 to 23°C or 3 to 17°C; bed climate stays nearly constant). Humid heat adds to the load. In humans, thermosensitivity is reduced in REM; sweating is delayed and reduced; shivering is confined to stages 1 and 2. In the elderly, even mild heat increases wakefulness and decreases REM. One cited study at 32°C and 80% humidity affected only slow-wave sleep, so "REM may be well-preserved in real-life situations".
- **Limitations:** Narrative, not systematic; many underlying studies are small and in young Japanese men; authors cite their own work heavily.
- **Supports:** short answer, mechanism, heat, humidity, bedding, older adults, the complication about deep sleep.
- **Access:** Full text.

### [2] Libert et al. 1982

- **Title:** Thermoregulatory adjustments to thermal transients during slow wave sleep and REM sleep in man
- **Authors:** Libert JP, Candas V, Muzet A, Ehrhart J
- **Year / journal:** 1982, *Journal de Physiologie (Paris)* 78(3):251-257. PMID 7166740 (no DOI listed)
- **Evidence type:** Laboratory experiment. **Sample:** 5 nude men.
- **Main findings:** Air temperature raised from 25 to 41°C during slow-wave and REM episodes; sweat gland activity persisted in REM at a lower level than in slow-wave sleep.
- **Limitations:** Five men; extreme, brief heating.
- **Supports:** reduced sweating in REM.
- **Access:** Abstract only.

### [3] Haskell et al. 1981

- **Title:** The effects of high and low ambient temperatures on human sleep stages
- **Authors:** Haskell EH, Palca JW, Walker JM, Berger RJ, Heller HC
- **Year / journal:** 1981, *Electroencephalography and Clinical Neurophysiology* 51(5):494-501. https://doi.org/10.1016/0013-4694(81)90226-1
- **Evidence type:** Laboratory experiment. **Sample:** 6 men, nude except for shorts, on a nylon-webbing bed.
- **Main findings:** Five temperatures: 21, 24, 29 (thermoneutrality), 34, 37°C. Temperatures above or below thermoneutrality had similar effects on sleep; 21°C was the most disruptive; cold generally more disruptive than warm; marked individual differences in sensitivity to cold. Authors conclude REM decreases "probably result from a general disruption of sleep processes".
- **Limitations:** Six men; no bedding; the abstract gives no minutes per stage.
- **Supports:** origin of the cold-and-REM claim; competing interpretation; individual differences.
- **Access:** Abstract only.

### [4] Okamoto-Mizuno et al. 1999

- **Title:** Effects of humid heat exposure on human sleep stages and body temperature
- **Authors:** Okamoto-Mizuno K, Mizuno K, Michie S, Maeda A, Iizuka S
- **Year / journal:** 1999, *Sleep* 22(6):767-773. PMID 10505822
- **Evidence type:** Laboratory experiment. **Sample:** 7 healthy men, mean age 22.7, wearing only shorts.
- **Main findings:** Four conditions (29 or 35°C; 50% or 75% relative humidity). 35°C/75% caused more wake and lower sleep efficiency; REM and stage 3 were significantly lower at 35/75 than at 29/50 and 35/50.
- **Limitations:** Seven young men; very hot conditions; no covers.
- **Supports:** humid heat and REM.
- **Access:** Abstract only.

### [5] Harding, Franks & Wisden 2019

- **Title:** The temperature dependence of sleep
- **Year / journal:** 2019, *Frontiers in Neuroscience* 13:336. https://doi.org/10.3389/fnins.2019.00336 (PMC6491889)
- **Evidence type:** Narrative review (mostly animal circuits; some human material)
- **Main findings used:** "In optimal room temperatures, approximately 19–21°C, we attempt to establish skin microclimates between 31 and 35°C."
- **Limitations:** The human microclimate figures are cited from other work that I did not open.
- **Supports:** bedding microclimate; the 19 to 21°C figure.
- **Access:** Full text.

### [6] Xiong et al. 2020

- **Title:** Associations of bedroom temperature and ventilation with sleep quality
- **Authors:** Xiong J, Lan L, Lian Z, de Dear R
- **Year / journal:** 2020, *Science and Technology for the Built Environment* 26(9):1274-1284. https://doi.org/10.1080/23744731.2020.1756664
- **Evidence type:** Observational field study. **Sample:** 48 householders, summer, Sydney; five consecutive days each; wrist-wearable sensors plus a bedroom monitoring station.
- **Main findings:** Sleep efficiency and REM percentage negatively correlated with bedroom operative temperature: per 1 K, 1.036% and 1.647% lower.
- **Limitations:** Abstract does not say whether the changes are percentage points; stages from wrist sensors; short and small; observational.
- **Supports:** the only field evidence on REM found.
- **Access:** Abstract only.

### [7] Baniassadi et al. 2023

- **Title:** Nighttime ambient temperature and sleep in community-dwelling older adults
- **Authors:** Baniassadi A, Manor B, Yu W, Travison T, Lipsitz L
- **Year / journal:** 2023, *Science of the Total Environment* 899:165623. https://doi.org/10.1016/j.scitotenv.2023.165623 (PMC10529213)
- **Evidence type:** Longitudinal observational. **Sample:** 50 adults aged 65 and over, Boston area; 10,903 person-nights; wearable ring and bedroom sensors.
- **Main findings:** Sleep most efficient and restful at 20 to 25°C; 5 to 10% drop in efficiency from 25 to 30°C; nonlinear; between-subject variation in strength and even direction. Outcomes were efficiency, restlessness and total sleep time. REM was not analyzed.
- **Limitations:** One city; relatively high socioeconomic status; observational.
- **Supports:** real-bedroom range, individual variation, the statement that no best REM temperature is established.
- **Access:** Full text.

### [8] Moyen et al. 2024

- **Title:** Sleeping for one week on a temperature-controlled mattress cover improves sleep and cardiovascular recovery
- **Year / journal:** 2024, *Bioengineering (Basel)* 11(4):352. https://doi.org/10.3390/bioengineering11040352 (PMC11048088)
- **Evidence type:** Within-subject free-living intervention, not randomized. **Sample:** 54 adults (27 women, 27 men), mean age 36.
- **Main findings:** Home sleep test with single-channel EEG for eight nights. Women at cooler first-half settings: REM +9 min (+25%, p = 0.033). Men: deep sleep +14 min.
- **Limitations:** Funded by the manufacturer; most authors employees, shareholders or consultants; self-chosen settings; ambient temperature not measured; subgroup results.
- **Supports:** one sentence on bed cooling, with the funding stated. The product is not named in the article.
- **Access:** Full text.

### Considered and not cited

- Minor et al. 2022, *One Earth* (wristband data, outdoor temperature and sleep duration): no abstract or full text could be read directly, and it does not report REM.
- Lan et al. 2014, *Building and Environment* (23, 26, 30°C): seen only as a secondhand description.
- A 2017 mini-review on REM and thermoregulation (Cerri et al.): not retrieved.
- A 2026 SSRN preprint on UK summer bedrooms (higher temperature associated with higher actigraphy sleep efficiency in 59 adults): not peer reviewed, no REM data; noted here as a sign that field results are not uniform.

## Community context

reddit.com blocked the fetch tool (one attempt). A web search for forum threads on room temperature and REM returned vendor and publisher pages, not threads. No community source is used; this is a recorded gap.

## Official guidance

A search for CDC, AASM or NHLBI pages on bedroom temperature returned none, so the article cites no official guidance and says no study establishes a best temperature for REM.

## Topic score (internal; not a ranking prediction)

| Dimension | Score | Justification |
|-----------|-------|---------------|
| Search / AI query relevance | 19 / 25 | Many publisher and brand pages answer "best temperature for sleep"; the REM-specific question appears in their text. No volume data. |
| Existing content gap | 18 / 25 | The page opened does not separate no-covers lab data from bedrooms or state limits. |
| Vilo brand relevance | 15 / 20 | Sleep-stage estimates and night-to-night variation are core to a ring user's experience. |
| Scientific evidence availability | 9 / 15 | Mechanism and lab findings exist; field evidence on REM is thin; no trials or systematic review found. |
| Business relevance | 9 / 15 | Educational. No product claim is made. |
| **Total** | **70 / 100** | Worth researching; evidence-led explainer with stated limits. |

## Evidence QA (2026-12-17)

Every figure, unit, sample size and the one quotation were checked against raw source text. Changes made in QA: the mattress-cover sentence was corrected (men gained deep sleep; the draft had said men showed no REM change); a definition of thermoneutrality not found in the abstract was removed; an uncited sentence about dreaming was removed; "young men" was changed to "men" for the three lab experiments, since only one abstract gives ages. Fahrenheit values are my conversions.

Reviewer priorities: C12 (per-1°C REM figure, abstract only, unit ambiguity) and C7 ("no covers" in the 1981 study inferred from the abstract and the 2012 review).

Before publishing: confirm `/blog/what-does-rem-sleep-do/` is live (scheduled 2026-12-27; no draft existed on 2026-12-17).
