# Research Brief: VILO-WEA-047

- **Topic ID:** VILO-WEA-047
- **Proposed title:** How Accurate Is Wearable HRV?
- **Slug:** how-accurate-is-wearable-hrv
- **Pillar / cluster:** wearables (Wearables & Health Intelligence) / Tracking Accuracy
- **Recommended format:** evidence-brief (800–1,200 words)
- **Scheduled for:** 2027-01-26
- **Research date:** 2026-12-17 (live web search; full texts pulled from PubMed Central through the NCBI BioC API, abstracts through NCBI E-utilities, bibliographic details checked against Crossref)
- **Status:** DRAFT_READY (evidence check and safety check both pass, self-assessed)

## Primary search question

How accurate is the HRV number from a ring or watch compared with an ECG?

## Search intent

Informational, evaluative. The reader already tracks HRV and wants to know how far to trust the number, often after seeing two devices disagree.

## Target audience

US adults who wear a ring, watch or band and follow HRV or a score built on it, with no physiology background.

## User problem

HRV is shown to the millisecond, which implies precision. People do not know whether the value is close to a clinical measurement, whether a daytime spot reading is as good as the overnight value, or why a second device shows a different number.

## Information gap (observed)

- Search results for the query were mostly vendor and app blogs plus news write-ups of the 2025 five-device study (Dial et al.), typically presented as a ranking of brands. These were seen as search summaries only and are not cited.
- As summarized, they rarely separate nightly averages from short windows, rarely mention the lab study in which app-reported HRV agreed poorly with ECG (Miller et al.), and do not point out that two studies of the same ring brand found very different average offsets.
- Gap this article fills: what the number is (pulse rate variability), which conditions make it trustworthy (nightly average, RMSSD, stillness), how much studies disagree, and the conflicts of interest behind some results.

## Scientific and official sources

### S1. Dial MB, Hollander ME, Vatne EA, Emerson AM, Edwards NA, Hagen JA (2025)
- **Title:** Validation of nocturnal resting heart rate and heart rate variability in consumer wearables
- **Journal:** Physiological Reports 13(16):e70527
- **DOI/URL:** https://doi.org/10.14814/phy2.70527 (read as PMC12367097)
- **Evidence type:** Validation study, repeated nights at home
- **Sample size:** 13 healthy adults (6 female), 536 nights in total; 139 to 470 nights per device for HRV
- **Main findings:** Nightly RMSSD vs Polar H10 chest-strap ECG. MAPE: Oura Gen 4 5.96%, Oura Gen 3 7.15%, WHOOP 4.0 8.17%, Garmin Fenix 6 10.52%, Polar Grit X Pro 16.32%. MAE 3.91 to 7.27 ms. CCC 0.82 to 0.99. MAPE above 10% regarded as unacceptable. Devices sample different parts of the night.
- **Limitations:** 13 participants; healthy adults; reference is a chest strap, not a clinical multi-lead ECG; proprietary algorithms that change. The z-score CCC values in the text and in Table 4 disagree with each other, and the limits of agreement printed for one device do not centre on its bias, so the article uses neither. The conclusion paragraph orders Garmin and Polar differently from Table 3; the article follows the table.
- **Claims supported:** headline accuracy range, device table, sampling-window differences, call for validation in arrhythmia, algorithms change.
- **Access:** full text. Funded by the Air Force Research Laboratory; authors declare no competing interests.

### S2. Cao R, Azimi I, Sarhaddi F, Niela-Vilen H, Axelin A, Liljeberg P, Rahmani AM (2022)
- **Title:** Accuracy Assessment of Oura Ring Nocturnal Heart Rate and Heart Rate Variability in Comparison With Electrocardiography in Time and Frequency Domains: Comprehensive Analysis
- **Journal:** Journal of Medical Internet Research 24(1):e27487
- **DOI/URL:** https://doi.org/10.2196/27487 (read as PMC8808342)
- **Evidence type:** Validation study, one night at home
- **Sample size:** 46 recruited, 35 analysed
- **Main findings:** Nightly RMSSD r = 0.962, mean bias −15.88 ms. Five-minute RMSSD r = 0.915, bias −14.97 ms, 95% interval −44.07 to 14.13 ms. SDNN r = 0.518 (5 min) and 0.885 (night). LF:HF r = 0.355 and 0.698.
- **Limitations:** One night; healthy adults; sleep only. The paper labels the Bland–Altman interval "95% CI"; the article calls it "the study's 95% interval". The paper does not state the ring generation and the article does not either.
- **Claims supported:** correlation with offset, short-window spread, weaker SDNN and LF/HF.
- **Access:** full text.

### S3. Liang T, Yilmaz G, Soon CS (2024)
- **Title:** Deriving Accurate Nocturnal Heart Rate, rMSSD and Frequency HRV from the Oura Ring
- **Journal:** Sensors (Basel) 24(23):7475
- **DOI/URL:** https://doi.org/10.3390/s24237475 (read as PMC11644394)
- **Evidence type:** Validation study, sleep laboratory, secondary analysis of two studies
- **Sample size:** 114 (92 aged 20–44, 22 aged 45–68)
- **Main findings:** With an 80% validity threshold, mean rMSSD bias 2.50 to 3.79 ms; about 30–35% of five-minute segments rejected. Agreement improves over 30-minute and night windows. More than half of older participants had five-minute HRV median absolute percentage error above 10%. HRV is more sensitive than HR to the accuracy and continuity of intervals.
- **Limitations:** Researcher-applied filter on exported interval data, not the value shown in the app; lab setting; healthy participants; supplementary tables not read.
- **Claims supported:** why HRV is harder than HR, effect of data quality and window length, age difference.
- **Access:** full text. Authors declare no conflicts of interest.

### S4. Schäfer A, Vagedes J (2013)
- **Title:** How accurate is pulse rate variability as an estimate of heart rate variability? A review on studies comparing photoplethysmographic technology with an electrocardiogram
- **Journal:** International Journal of Cardiology 166(1):15–29
- **DOI/URL:** https://doi.org/10.1016/j.ijcard.2012.03.119 (PMID 22809539)
- **Evidence type:** Narrative review
- **Main findings (abstract):** Sufficient accuracy at rest; physical activity and some mental stressors impair agreement, "often to an inacceptable extent"; studies are hard to compare quantitatively.
- **Limitations:** Abstract only. Published 2013; covers PPG and other pulse-wave technologies, mostly not consumer wearables.
- **Claims supported:** the PRV/HRV distinction, rest versus activity.
- **Access:** abstract only.

### S5. Hernando D, Roca S, Sancho J, Alesanco Á, Bailón R (2018)
- **Title:** Validation of the Apple Watch for Heart Rate Variability Measurements during Relax and Mental Stress in Healthy Subjects
- **Journal:** Sensors (Basel) 18(8):2619
- **DOI/URL:** https://doi.org/10.3390/s18082619 (read as PMC6111985)
- **Evidence type:** Validation study, seated laboratory protocol
- **Sample size:** 20 healthy volunteers
- **Main findings:** About 10% of RR intervals missing from the watch series, in gaps of 3.3 to 10.4 s. No significant differences in time-domain parameters versus a Polar H7 chest strap. LF and HF power significantly lower, attributed to the gaps.
- **Limitations:** watchOS 4.2 and the Breathe app; seated, arm kept still; chest-strap reference; small sample. The article does not give the watch model because the paper's model was not confirmed.
- **Claims supported:** missed beats and their effect on time-domain versus frequency-domain metrics.
- **Access:** full text.

### S6. Kinnunen H, Rantanen A, Kenttä T, Koskimäki H (2020)
- **Title:** Feasible assessment of recovery and cardiovascular health: accuracy of nocturnal HR and HRV assessed via ring PPG in comparison to medical grade ECG
- **Journal:** Physiological Measurement 41(4):04NT01
- **DOI/URL:** https://doi.org/10.1088/1361-6579/ab840a (PMID 32217820)
- **Evidence type:** Validation study
- **Sample size:** 49
- **Main findings (abstract):** Nightly average HRV r² = 0.980, mean bias −1.2 ms.
- **Limitations:** Abstract only. The PubMed affiliation of the first author includes Oura Health Ltd. Participants were aged 15 to 72; the abstract calls them adults and so does the article.
- **Claims supported:** contrast in offset between studies of the same brand.
- **Access:** abstract only.

### S7. Miller DJ, Sargent C, Roach GD (2022)
- **Title:** A Validation of Six Wearable Devices for Estimating Sleep, Heart Rate and Heart Rate Variability in Healthy Adults
- **Journal:** Sensors (Basel) 22(16):6317
- **DOI/URL:** https://doi.org/10.3390/s22166317 (read as PMC9412437)
- **Evidence type:** Validation study, one night in a sleep laboratory
- **Sample size:** 53 (aged 25.4 ± 5.9 years)
- **Main findings:** RMSSD bias and intraclass correlation: Apple Watch −9.6 ms, 0.67; Garmin −22.4 ms, 0.24; Polar −8.7 ms, 0.65; Oura Gen 2 −10.2 ms, 0.63; WHOOP 3.0 −4.5 ms, 0.99; Somfit −20.5 ms, 0.69. Proportional bias in five of six devices. Garmin value from a 3-minute test while awake.
- **Limitations:** One night; sampling periods of some apps unknown, so the authors call these comparisons "naive"; WHOOP and Somfit supplied data directly; authors' group receives funding and equipment from WHOOP.
- **Claims supported:** app-reported values can agree poorly; timing mismatch; proportional bias.
- **Access:** full text. Somfit (a forehead patch) is left out of the article's summary of app-reported devices and counted only in "five of the six".

### S8. Dobbs WC, Fedewa MV, MacDonald HV, Holmes CJ, Cicone ZS, Plews DJ, Esco MR (2019)
- **Title:** The Accuracy of Acquiring Heart Rate Variability from Portable Devices: A Systematic Review and Meta-Analysis
- **Journal:** Sports Medicine 49(3):417–435
- **DOI/URL:** https://doi.org/10.1007/s40279-019-01061-5 (PMID 30706234)
- **Evidence type:** Systematic review and meta-analysis
- **Sample size:** 23 studies, 301 effects
- **Main findings (abstract):** Absolute standardized difference from ECG ES = 0.23 (95% CI 0.05–0.42), I² = 78.6%. Articles published before July 29, 2017.
- **Limitations:** Abstract only; "portable devices" is broader than optical wearables and the abstract does not list device types.
- **Claims supported:** older pooled estimate.
- **Access:** abstract only.

## Sources opened but not cited

- Stone JD et al. 2021, Frontiers in Sports and Active Living (PMC7956986): seven technologies, but only five participants and several phone-camera apps. Left out as too small to add anything.

## Community context (anecdote only)

- reddit.com could not be fetched (one attempt). No Reddit material is used.
- One Garmin user-forum thread was opened: the poster sees a large gap between HRV from a watch and from a chest strap and asks which is correct. This confirms the question people ask; it is not used as evidence and is not cited in the article.

## Unique editorial angle

Answer "how accurate" by condition instead of by brand: nightly average versus short window, RMSSD versus other metrics, still versus moving, and show that the published numbers for one brand span from about 1 ms to about 16 ms of average offset.

## Internal links

All targets are PUBLISHED or scheduled before 2027-01-26: how-wearables-measure-heart-rate (2026-12-28), rmssd-vs-sdnn (2027-01-03), why-does-my-hrv-change-every-day (2027-01-12), what-is-heart-rate-variability (published). Figures for Dial and Cao match those already stated in VILO-HRV-004, VILO-WEA-028 and VILO-HRV-038.

## Topic score (self-assessed): 84

- **Search / AI query relevance (21/25):** a direct, common question; forum threads and many vendor pages target it.
- **Existing content gap (20/25):** existing pages mostly rank brands from one study; few explain conditions or conflicts.
- **Vilo brand relevance (18/20):** HRV accuracy is central to a health ring; the article makes no claim about Vilo's device.
- **Scientific evidence availability (12/15):** several validation studies with full text, but small samples and one older meta-analysis; little on daytime use.
- **Business relevance (13/15):** builds trust with readers evaluating wearables.

## Evidence gaps

- No recent meta-analysis of optical wearable HRV was found.
- No study was found that measures ring HRV accuracy during daytime activity; the movement statement rests on a 2013 review abstract.
- Skin tone and HRV accuracy were not researched for this article.
- No validation data for Vilo's own ring was available, so the article says nothing about it.
