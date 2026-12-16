# Research Brief: VILO-STR-005

- **Topic ID:** VILO-STR-005
- **Proposed title:** Why Does My Wearable Show Stress After Eating?
- **Slug:** why-does-my-wearable-show-stress-after-eating
- **Pillar / cluster:** stress (Stress & Nervous System) / Stress Signals
- **Recommended format:** Real-world Signal (`real-world-signal`), 700 to 1,100 words
- **Research date:** 2026-12-15 (live web: WebSearch, WebFetch, NCBI E-utilities for PubMed records)
- **Status:** DRAFT_READY (agent self-assessment; needs editorial and scientific review)

## Primary search question

Why does my wearable (ring or watch) show stress after I eat?

## Search intent

Informational, problem-interpretation. The reader has seen a specific pattern in their own data and wants to know whether it is normal, what causes it, and whether it means something is wrong (often: "is this a food intolerance?").

## Target audience

US adults who wear a ring or watch with a stress, HRV or "body battery" style feature and check the daytime graph. Not athletes specifically. No medical background assumed.

## User problem

The device labels a calm, pleasant moment (sitting after lunch or dinner) as stress. The reader does not feel stressed and cannot tell whether to trust the device, change how they eat, or worry.

## Information gap (what I observed in results)

- The top results for this question were community threads (a Garmin forum thread, a Fitbit community thread, a WHOOP community post) and general "how wearables measure stress" articles (Fortune, Katie Couric Media, Digital Trends). Vendor material mentions meals in one line: Garmin's manual lists "nutrition" as affecting stress; an Oura blog post names "a big meal".
- One third-party explainer targets the exact Garmin query (ntro.it.com); the domain did not resolve when I tried to open it, so I could not assess it.
- I did not find a result that (a) cites the primary physiology studies on post-meal heart rate, cardiac output and HRV, (b) says the HRV evidence is mixed, and (c) addresses the food-intolerance interpretation that keeps appearing in community threads.
- Not measured: search volume, difficulty, AI answer content. None is claimed here.

## Scientific evidence

Access note: PubMed pages blocked the fetch tool (cookie wall), so PubMed records were retrieved through NCBI E-utilities (`efetch`, abstract text). Springer and Cambridge full texts were not reachable (login redirect; scanned PDF without text layer).

### S1. Waaler, Eriksen, Toska (1991)
- **Title:** The effect of meal size on postprandial increase in cardiac output
- **Journal:** Acta Physiologica Scandinavica 142(1):33-39. DOI 10.1111/j.1748-1716.1991.tb09125.x
- **Evidence type:** Experimental, within-subject crossover (randomized meal order)
- **Sample:** 4 healthy individuals; small meal and a meal 2.5 times larger, each given twice
- **Main findings:** Cardiac output rose after every meal, peaking 30 to 60 min after the end of the meal, from increases in both heart rate and stroke volume. Larger meal gave a considerably larger and longer rise; at 2 h cardiac output was nearly or fully back to baseline after the small meal and still markedly elevated after the large meal. Mean arterial pressure fell or was almost unchanged; total peripheral resistance fell.
- **Limitations:** n = 4; meal energy not stated in abstract; 1991 Doppler method; healthy subjects only.
- **Supports:** heart rate and cardiac output rise after meals; meal-size dose response; time course.
- **Access:** abstract only.

### S2. Sidery, Macdonald (1994)
- **Title:** The effect of meal size on the cardiovascular responses to food ingestion
- **Journal:** British Journal of Nutrition 71(6):835-848. DOI 10.1079/BJN19940190
- **Evidence type:** Experimental, within-subject
- **Sample:** 8 healthy females; 1, 2 and 3 MJ high-carbohydrate meals; 120 min follow-up
- **Main findings:** Blood pressure unchanged. Heart rate (P < 0.0005) and cardiac output (P < 0.005) rose after all three meals. Integrated cardiac output increment greater after 3 MJ than after 1 and 2 MJ (P < 0.05). Superior mesenteric artery blood flow rose after all meals, more after 3 MJ at several time points.
- **Limitations:** n = 8, women only, high-carbohydrate meals only. Abstract gives no absolute heart rate values.
- **Supports:** heart rate and cardiac output rise; gut blood flow rises; blood pressure stable; meal-size effect.
- **Access:** abstract only (publisher PDF downloaded but is a scanned image with no text layer; not read).
- **Note:** the kcal equivalents in the article (about 240, 480, 720 kcal) are my conversion at 1 MJ = 239 kcal.

### S3. Lu, Zou, Orr, Chen (1999)
- **Title:** Postprandial changes of sympathovagal balance measured by heart rate variability
- **Journal:** Digestive Diseases and Sciences 44(4):857-861. DOI 10.1023/A:1026698800742
- **Evidence type:** Experimental, within-subject (fasting vs fed)
- **Sample:** 9 healthy volunteers; ECG 30 min fasting and 60 min after a 500 kcal test meal
- **Main findings:** LF/HF ratio higher than fasting in both post-meal 30 min periods (2.50 and 2.68 vs 1.78, P < 0.05). HF lower in both periods (P < 0.05). Authors conclude a sustained elevation of the ratio lasting 1 h, mainly from diminished vagal activity.
- **Limitations:** n = 9; only 60 min recorded; LF/HF interpretation is contested (see S7); no no-meal control described in abstract.
- **Supports:** HRV (HF) dips after a meal for at least an hour.
- **Access:** abstract only.

### S6. Vaz, Turner, Kingwell, Chin, Koff, Cox, Jennings, Esler (1995)
- **Title:** Postprandial sympatho-adrenal activity: its relation to metabolic and cardiovascular events and to changes in meal frequency
- **Journal:** Clinical Science 89(4):349-357. DOI 10.1042/cs0890349
- **Evidence type:** Experimental (isotope dilution noradrenaline spillover)
- **Sample:** size not stated in the abstract, so the Vilo article does not give one; 3.15 MJ mixed meal; 120 min
- **Main findings:** Whole-body and forearm plasma noradrenaline spillover increased significantly after the meal; adrenaline secretion unaltered. The 0.1 Hz component of heart rate variability was unaltered, while the 0.1 Hz component of systolic pressure rose.
- **Limitations:** sample size unknown from abstract; the HRV component in this study did not change, which is itself a mixed signal.
- **Supports:** sympathetic nervous activity rises after a meal; not an adrenaline response.
- **Access:** abstract only.

### S7. Shaffer, Ginsberg (2017)
- **Title:** An Overview of Heart Rate Variability Metrics and Norms
- **Journal:** Frontiers in Public Health 5:258. DOI 10.3389/fpubh.2017.00258 (PMC5624990)
- **Evidence type:** Narrative review
- **Main findings used:** HRV defined as the fluctuation in the time intervals between adjacent heartbeats. LF/HF ratio is controversial; LF power is not a pure index of sympathetic drive.
- **Limitations:** narrative review; does not discuss meals.
- **Supports:** HRV definition; caution about the LF/HF "balance" ratio.
- **Access:** full text (first 100,000 characters of the PMC page, covering the body; the tail of the reference list was not read).

### S8. Sauder, Johnston, Skulas-Ray, Campbell, West (2012)
- **Title:** Effect of meal content on heart rate variability and cardiovascular reactivity to mental stress
- **Journal:** Psychophysiology 49(4):470-477. DOI 10.1111/j.1469-8986.2011.01335.x (PMC3403707)
- **Evidence type:** Randomized crossover study
- **Sample:** 20 healthy adults aged 20 to 31 (hemodynamic and HRV data from 18); three test meals of 826 to 855 kcal differing in fat type and amount
- **Main findings:** Post-meal measurements began two hours after the meal. Resting heart rate 62.7 vs 67.1 bpm (p < .001); cardiac output 6.1 vs 7.2 L/min (+18%); total peripheral resistance -17%; diastolic pressure -4%; HF HRV 62.3 vs 57.5 normalized units (d = -0.28). Meal content had no effect on resting measures or stress reactivity. Authors recommend controlling for time since last meal.
- **Limitations (authors'):** no no-meal control; one post-meal time point at 2 h; respiration not measured; small young healthy sample; did not replicate the group's earlier study.
- **Supports:** heart rate still elevated and HF HRV modestly lower two hours after a meal; fat type did not matter.
- **Access:** full text on PMC; tables, methods and discussion confirmed against the raw PMC XML in the QA pass. Note: one Discussion sentence says cardiac output "was reduced by 1.1 l/min", contradicting the paper's own Table 2 and abstract (increase); the article follows the table.

### S9. Ambarish, Barde, Vyas, Deepak (2005)
- **Title:** Comparison between pre-prandial and post-prandial heart rate variability (HRV)
- **Journal:** Indian Journal of Physiology and Pharmacology 49(4):436-442. PMID 16579397
- **Evidence type:** Experimental, within-subject
- **Sample:** 15 healthy adults (13 men, 2 women); 5 min ECG before lunch and 15 min, 1 h, 2 h after
- **Main findings:** No significant change in time-domain or frequency-domain HRV measures at any post-meal time point.
- **Limitations:** n = 15; lunch not standardized in the abstract; short recordings.
- **Supports:** the HRV evidence is mixed (included as the counter-example).
- **Access:** abstract only.

### S10. Siepe, Tutunji, Rieble, Proppert, Fried (2025)
- **Title:** Associations between ecological momentary assessment and passive sensor data in a large student sample
- **Journal:** Journal of Psychopathology and Clinical Science 134(8):912-925. DOI 10.1037/abn0001013
- **Evidence type:** Observational cohort (3 months, intensive longitudinal)
- **Sample:** 781 students wearing a Garmin vivosmart 4
- **Main findings:** Sleep measures showed robust self-report/wearable associations; tiredness weaker; "measures of stress did not overlap for most individuals".
- **Limitations:** students; one older device; self-reported stress and physiological arousal may be different constructs (authors' point). Says nothing about meals.
- **Supports:** wearable stress scores and felt stress often disagree.
- **Access:** abstract only.

### Official / vendor / reference sources
- **S4. Garmin, Venu Sq 2 Owner's Manual, "Heart Rate Variability and Stress Level".** Page read in full. States the watch analyzes HRV while inactive to determine stress, and that training, physical activity, sleep, nutrition and general life stress all affect the stress level. Vendor documentation, not evidence of accuracy.
- **S5. Oura Blog, "Which Day of the Week Are Oura Members Most Stressed?" (Locke Hughes, Jan 23, 2024).** Page read. Defines stressed time as periods when the body shows signs of stress (lower-than-usual HRV, faster resting heart rate, higher respiratory rate, lower body temperature trends) and names "a big meal" among causes. Vendor marketing content; used only for what the vendor says its feature does.
- **S11. Merck Manual Consumer Version, "Postprandial Hypotension" (Thompson AD, Shea MJ; reviewed Aug 2024).** Page read. Occurs in up to one-third of older adults, virtually never in younger people; more likely with high blood pressure, Parkinson disease, multiple system atrophy, diabetes; symptoms dizziness, light-headedness, faintness, falls. Medical reference, used for the "when to see a clinician" point.

### Considered and not cited
- Cao & Pilowsky 2014 (Auton Neurosci): posture-specific; too narrow for this article.
- Bond et al. 2015 (Am J Physiol Heart): adolescents, HIIT study; a test meal lowered HRV at every visit, but the population is off-target.
- Heremans et al. 2020 (Obes Surg): neural network detected food intake from ECG HRV features; interesting but indirect.

### Evidence gaps
- No systematic review or meta-analysis of post-meal HRV in healthy adults was found.
- No study was found that tests a consumer wearable's stress score against standardized meals.
- No study was found validating wearable stress scores for detecting food intolerance.
- All direct physiology studies are small (4 to 20 people) and mostly 1990s to 2012.

## Community context (anecdote only)

- **Garmin forums, "Stress levels after eating" (fenix 6 series, thread over 5 years old), read in full.** The original poster sees high stress after some meals and asks whether it is digestion or food sensitivity. Repliers report larger or longer rises after larger meals, carb-heavy or fatty meals and alcohol; one moves dinner earlier so the rise is gone by bedtime. One reply suggests a specific medical condition and an elimination diet; another user objects to diagnosing from watch data.
- **Fitbit community ("Stress notifications while eating") and WHOOP community** threads appeared in search results; the Fitbit URL now redirects and was not readable, so only the search snippets were seen (a user linking alerts to gluten; a WHOOP user using the stress monitor to spot food reactions).
- **Reddit:** reddit.com could not be fetched from this environment and no Reddit thread surfaced in three searches. No Reddit content is used or quoted.
- **Takeaway:** the recurring community questions are "is this normal?" and "does this mean I react to this food?". The second is the main misreading the article should address.

## Unique editorial angle

Treat the post-meal reading as a correct measurement with a misleading label: the heart really is working harder, and the studies show by how much and for how long. Then be honest that the HRV evidence is small and mixed, that a stress score cannot identify the cause, and that the food-intolerance reading has no validation behind it. Close with what to compare in one's own data and which symptoms matter more than the graph.

## Overlap check (registry.json)

- VILO-STR-019 "Why Is My HRV Low When I Don't Feel Stressed?" is the nearest sibling. This article stays on the meal trigger and links to it for the general case.
- VILO-HRV-004 (what HRV is) and VILO-HRV-013 (alcohol) are linked, not repeated.
- No registry entry covers meals or digestion. No duplicate intent found.

## Topic score (internal editorial priority, not a ranking forecast)

| Dimension | Score | Justification (from what was observed) |
|-----------|-------|-----------------------------------------|
| Search / AI query relevance | 19 / 25 | The exact question appears in Garmin, Fitbit and WHOOP community threads and one dedicated third-party article; no volume data was available, so scored conservatively. |
| Existing content gap | 21 / 25 | Results were forum threads and general stress-tracking explainers; none seen cited the primary post-meal physiology studies or addressed mixed HRV evidence. |
| Vilo brand relevance | 17 / 20 | Directly about interpreting a health-tracking wearable's daytime signal; core to a smart ring brand's knowledge base. |
| Scientific evidence availability | 10 / 15 | Direct human studies exist but are small and old, HRV results conflict, and there is no systematic review or wearable-specific meal study. |
| Business relevance | 10 / 15 | Builds trust in interpreting wearable data; no direct product tie and no product claims made. |
| **Total** | **77 / 100** | Worth researching; near the high-priority threshold. |
