# Research Brief: VILO-WEA-086

- **Topic ID:** VILO-WEA-086
- **Slug:** how-to-read-wearable-trends
- **Proposed title:** How Should You Read Trends Instead of Single Nights? (registry title kept)
- **Primary search question:** How should you read wearable trends instead of single nights?
- **Search intent:** Informational, how-to. The reader has been told "look at trends, not single nights" and wants to know what that means in practice: how many nights, compared with what, and when a change counts.
- **Target audience:** US adults who wear a ring, watch or band to bed and check sleep, resting heart rate, HRV or a composite score each morning.
- **User problem:** One bad number in the morning feels meaningful, and one good number after trying something feels like proof. The reader has no rule for telling noise from change.
- **Pillar / cluster / format:** wearables / Interpretation / action-lab
- **Scheduled for:** 2027-03-25
- **Research date:** 2026-12-17 (live web; full texts read through the NCBI BioC API and PMC pages, abstracts through the NCBI E-utilities API)
- **Status:** DRAFT_READY (evidence check pass, safety check pass; writer's self-assessment)

## Information gap

Search results seen on 2026-12-17 are mostly news features and vendor posts that repeat "focus on trends, not a single night" without saying how many nights make a usable average, what to compare it with, or why a single extreme reading misleads. We did not find a consumer page that brings together (a) a reliability study of a consumer tracker giving minimum nights per metric, (b) regression to the mean as the reason a bad night is usually followed by a better one, and (c) the fact that no validated threshold exists for a "meaningful" change. Competing pages were seen as search summaries, not read in full.

## Unique editorial angle

Give a procedure, not a slogan: fix the conditions, find your own range, check how many nights are in the average, then run three checks (size, persistence, agreement) before acting. Be explicit about which numbers come from research and which steps are our suggestion. Say plainly that an average is slow and that symptoms outrank data.

## Scientific and official sources

### S1 [ref 1]. Lau et al. 2022
- **Title:** Minimum number of nights for reliable estimation of habitual sleep using a consumer sleep tracker
- **Authors:** Lau T, Ong JL, Ng BKL, Chan LF, Koek D, Tan CS, Müller-Riemenschneider F, Cheong K, Massar SAA, Chee MWL
- **Journal / year:** Sleep Advances, 2022;3(1):zpac026. https://doi.org/10.1093/sleepadvances/zpac026
- **Evidence type:** Observational reliability analysis (intraclass correlation) of longitudinal consumer-tracker data
- **Sample:** 107,144 nights from 1,041 working adults aged 21 to 40, Singapore (Fitbit wrist tracker), January to November 2019; checked on data from one month and one year later
- **Findings used:** Nights needed for "good" (ICC 0.60) and "very good" (ICC 0.80) estimates: weekly mean total sleep time 3 and 5; monthly mean 5 and 10; weekly variability 5 and 6; monthly variability 11 and 18. Weekdays and weekends were also analysed separately.
- **Limitations:** Young, mostly degree-educated office workers in one equatorial city; one device brand; tests how well a subset of nights reproduces the full-period average, not accuracy against a sleep lab and not any health outcome. The paper's conclusion paragraph gives "5–6 nights for a 1-month period", which does not match its own abstract and results (5 and 10); we used the abstract and results figures.
- **Supports:** How many nights an average needs; variability needs more nights than the mean.
- **Access:** Full text (PMC10104388).

### S2 [ref 2]. Buchheit 2014
- **Title:** Monitoring training status with HR measures: do all roads lead to Rome?
- **Author:** Buchheit M
- **Journal / year:** Frontiers in Physiology, 2014;5:73. https://doi.org/10.3389/fphys.2014.00073
- **Evidence type:** Narrative review (the author calls it a technology report)
- **Findings used:** Correlations with running performance "could only be observed using the average of at least 3–4 days of HR and HRV data, as opposed to isolated measures taken on single days"; "using 4 tests halves the noise"; "there is currently no evidence that changes greater than any fraction of the CV would actually be meaningful in practice".
- **Limitations:** Athletes, short morning recordings; narrative, not systematic. Applying it to overnight consumer data in non-athletes is an extrapolation.
- **Access:** Full text (PMC3936188).

### S3 [ref 3]. Bellenger et al. 2022
- **Title:** Evaluating the Typical Day-to-Day Variability of WHOOP-Derived Heart Rate Variability in Olympic Water Polo Athletes
- **Authors:** Bellenger CR, Miller D, Halson SL, Roach GD, Maclennan M, Sargent C
- **Journal / year:** Sensors (Basel), 2022;22(18):6723. https://doi.org/10.3390/s22186723
- **Evidence type:** Observational study; the figure used is the authors' summary of earlier studies
- **Sample:** 11 elite male water polo players (own data); the 3% to 13% range summarises earlier team and endurance sport studies
- **Findings used:** "typical day-to-day variability in ... lnRMSSD ranges between 3 and 13% measured via coefficient of variation".
- **Limitations:** Athletes; log-transformed RMSSD, so percentages look smaller than raw millisecond swings. The research group receives support from the device maker (noted in sibling article VILO-HRV-038).
- **Access:** Full text (PMC9505647).

### S4 [ref 4]. Quer et al. 2020
- **Title:** Inter- and intraindividual variability in daily resting heart rate and its associations with age, sex, sleep, BMI, and time of year: Retrospective, longitudinal cohort study of 92,457 adults
- **Authors:** Quer G, Gouda P, Galarnyk M, Topol EJ, Steinhubl SR
- **Journal / year:** PLOS ONE, 2020;15(2):e0227709. https://doi.org/10.1371/journal.pone.0227709
- **Evidence type:** Retrospective longitudinal cohort (wearable data)
- **Sample:** 92,457 US adults wearing a wrist heart-rate tracker for at least 35 weeks, about 33 million daily values
- **Findings used:** "Most subjects had a median weekly fluctuation in RHR of only 3 bpm"; "20% experienced at least 1 week in which their RHR fluctuated by 10 bpm or more"; one person's normal can differ from another's "by as much as 70 bpm"; within individuals resting heart rate "was much more consistent over time".
- **Limitations:** Device owners, not a representative sample; commercial device; no clinical data. The paper also discusses resting heart rate rises before infection; we did not use that.
- **Access:** Full text (PMC7001906).

### S5 [ref 5]. Barnett et al. 2005
- **Title:** Regression to the mean: what it is and how to deal with it
- **Authors:** Barnett AG, van der Pols JC, Dobson AJ
- **Journal / year:** International Journal of Epidemiology, 2005;34(1):215–220. https://doi.org/10.1093/ije/dyh299
- **Evidence type:** Methods paper (statistics)
- **Findings used:** Regression to the mean "can make natural variation in repeated data look like real change. It happens when unusually large or small measurements tend to be followed by measurements that are closer to the mean."
- **Limitations:** A general statistical paper, not about wearables. Applying it to nightly scores is our inference and is labelled so in the article.
- **Access:** Abstract only (PubMed 15333621; publisher full text is paywalled).

### S6 [ref 6]. Plews et al. 2014
- **Title:** Monitoring training with heart rate-variability: how much compliance is needed for valid assessment?
- **Authors:** Plews DJ, Laursen PB, Le Meur Y, Hausswirth C, Kilding AE, Buchheit M
- **Journal / year:** International Journal of Sports Physiology and Performance, 2014;9(5):783–790. https://doi.org/10.1123/ijspp.2013-0455
- **Evidence type:** Observational analysis in trained triathletes
- **Findings used:** "Practitioners using HRV to monitor training adaptation should use a minimum of 3 (randomly selected) valid data points per week."
- **Limitations:** Trained triathletes during an overload block; sample size not given in the abstract.
- **Access:** Abstract only (PubMed 24334285).

### S8 [ref 8]. Khosla et al. 2018 (AASM)
- **Title:** Consumer Sleep Technology: An American Academy of Sleep Medicine Position Statement
- **Authors:** Khosla S, Deak MC, Gault D, Goldstein CA, Hwang D, Kwon Y, O'Hearn D, Schutte-Rodin S, Yurcheshen M, Rosen IM, Kirsch DB, Chervin RD, Carden KA, Ramar K, Aurora RN, Kristo DA, Malhotra RK, Martin JL, Olson EJ, Rosen CL, Rowley JA; AASM Board of Directors
- **Journal / year:** Journal of Clinical Sleep Medicine, 2018;14(5):877–880. https://doi.org/10.5664/jcsm.7128
- **Evidence type:** Official position statement
- **Findings used:** Consumer sleep technologies "cannot be utilized for the diagnosis and/or treatment of sleep disorders at this time" but "may be utilized to enhance the patient-clinician interaction when presented in the context of an appropriate clinical evaluation".
- **Limitations:** Dated 2018; devices have changed. It does not discuss reading trends.
- **Access:** Full text opened on PMC (PMC5940440) through the fetch tool; the quoted sentences were checked word for word in the abstract text from the NCBI API.

### S9 [ref 9]. Baron et al. 2017
- **Title:** Orthosomnia: Are Some Patients Taking the Quantified Self Too Far?
- **Authors:** Baron KG, Abbott S, Jao N, Manalo N, Mullen R
- **Journal / year:** Journal of Clinical Sleep Medicine, 2017;13(2):351–354. https://doi.org/10.5664/jcsm.6472
- **Evidence type:** Case series (three patients)
- **Findings used:** Describes patients preoccupied with perfecting their tracker data and names the pattern orthosomnia.
- **Limitations:** Three cases; no prevalence; the authors say they do not know the patients' sleep before the tracker, so cause cannot be shown. Used as a caution only, stated with those limits.
- **Access:** Full text (PMC5263088 page); the count of three cases, the definition and the limitation were checked in the raw page text.

## Community context (anecdote only)

- **S7 [ref 7]. TrainerRoad Forum, "HRV in mid-2026... Still A Big Deal?"** (July 2026). https://www.trainerroad.com/forum/t/hrv-in-mid-2026-still-a-big-deal/114320. Two posters said HRV has to stay low for several days or nights before they read anything into it; others used it as a daily check or saw no benefit. Used as one sentence of anecdote.
- reddit.com (r/ouraring search) was tried once and blocked the fetch tool. No Reddit thread is cited.

## Related registry articles read

- VILO-HRV-038 why-does-my-hrv-change-every-day (scheduled 2027-01-12): same 3% to 13% figure and the same sources 2, 3 and 6; this article links to it and does not repeat its worked example.
- VILO-REC-020 what-to-track-to-understand-recovery (published): covers which signals to log; this article covers how to read them over time.
- VILO-WEA-067 why-do-two-wearables-show-different-data (scheduled 2027-02-25): linked for "one device".
- VILO-REC-021 what-is-a-readiness-score (scheduled 2026-12-18): linked for composite scores.

## Evidence gaps

- No study found that tests whether reading trends, as opposed to single nights, improves any health outcome in the general public.
- No validated threshold for a meaningful change in a consumer wearable metric; the article says so.
- The "two to four weeks" baseline window, the weekly-versus-monthly split and the "several weeks" clinician rule of thumb are our suggestions and are labelled as such.
- No minimum-nights study found for overnight resting heart rate or for composite scores.

## Topic score (writer's estimate, out of 100): 80

- **Search / AI query relevance (20/25):** "Trends not single nights" is standard advice in news coverage of sleep trackers; the how-to behind it is a natural follow-up question. No volume data.
- **Existing content gap (21/25):** Pages seen repeat the slogan without numbers or a procedure.
- **Vilo brand relevance (17/20):** Central to interpreting any ring's nightly data. The article makes no claim about Vilo's product.
- **Scientific evidence availability (10/15):** One direct consumer-tracker reliability study, one large resting heart rate cohort, athlete HRV work, a statistics paper. No outcome trials.
- **Business relevance (12/15):** Helps owners use data sensibly; no direct product tie.
