# Research Brief: VILO-WH-084

- **Topic ID:** VILO-WH-084
- **Proposed title:** Can a Wearable Predict Your Period?
- **Slug:** can-a-wearable-predict-your-period
- **Pillar / cluster:** Women's Health / Cycle Tracking
- **Format:** Real-world Signal
- **Scheduled for:** 2027-03-22
- **Research date:** 2026-12-17 (live web search and source retrieval)
- **Status:** DRAFT_READY (evidence check pass, safety check pass; self-assessed)

## Primary search question

Can a wearable (ring or watch) predict when my period will start?

## Search intent

Informational, with a troubleshooting sub-intent: "my device's period prediction was wrong, why?" and a risk-laden adjacent intent: "can I rely on it for birth control or conception timing?"

## Target audience

US adults who menstruate and wear, or are considering, a ring or watch with cycle features.

## User problem

The device gives a specific date. The period arrives days off. The reader does not know whether the sensors do anything beyond a calendar, how much to trust the date, or whether the estimate is safe to use for pregnancy decisions.

## Information gap

Pages found in search fall into two groups: manufacturer pages that quote their own accuracy figures, and news pieces about apps. Few separate two different questions: dating ovulation (some evidence) and predicting the start of a period (very little evidence). I found no independent, peer-reviewed study that reports day-level error for period-start prediction by a consumer ring or watch. Manufacturer-reported figures exist and were deliberately not used.

## Unique editorial angle

Explain why sensors help at all (the post-ovulation phase varies less than the pre-ovulation phase, and temperature can register ovulation after the fact), state plainly that this is an inference rather than a tested result, and keep ovulation-dating evidence separate from period-prediction evidence. State without hedging that the estimate is not contraception.

## Scientific and official sources

All seven journal articles were read as full-text raw XML from PMC through the NCBI E-utilities API, and every figure used was checked against the article text or tables.

1. **Bull JR, Rowland SP, Berglund Scherwitzl E, Scherwitzl R, Gemzell Danielsson K, Harper J. Real-world menstrual cycle characteristics of more than 600,000 menstrual cycles.** *npj Digital Medicine*, 2019. https://doi.org/10.1038/s41746-019-0152-7
   - Evidence type: large retrospective cohort of app users. Sample: 124,648 users, 612,613 ovulatory cycles.
   - Findings used: mean cycle 29.3 days; per-user cycle length variation (SD of a user's cycle lengths) 2.6 ± 2.5 days; follicular phase 16.9 ± 5.3 days; luteal phase 12.4 ± 2.4 days (95% interval 7 to 17); variation in cycle length attributed mainly to timing of ovulation (introduction, citing earlier work).
   - Limitations: funded by the app's maker, with employee and founder authors; only ovulatory cycles with enough temperature entries; users not representative.
   - Access: full text.
2. **Thigpen N, Patel S, Zhang X. Oura Ring as a Tool for Ovulation Detection: Validation Analysis.** *Journal of Medical Internet Research*, 2025. https://doi.org/10.2196/60667
   - Evidence type: retrospective validation against self-reported home LH tests. Sample: 964 participants, 1,155 ovulatory cycles.
   - Findings used: temperature-based method detected 96.4% of ovulations, mean absolute error 1.26 days; calendar method 3.44 days; fewer detections in short cycles; not intended for people who do not ovulate because of hormonal contraceptives; no detection must not be read as anovulation.
   - Limitations: all authors employed by the manufacturer; ovulatory cycles only; reference is a urine test, not ultrasound; does not test period prediction.
   - Access: full text.
3. **Yu JL, Su YF, Zhang C, Jin L, Lin XH, Chen LT, Huang HF, Wu YT. Tracking of menstrual cycles and prediction of the fertile window via measurements of basal body temperature and heart rate as well as machine-learning algorithms.** *Reproductive Biology and Endocrinology*, 2022. https://doi.org/10.1186/s12958-022-00993-4
   - Evidence type: prospective observational cohort with algorithm development, Shanghai. Sample: 89 regular and 25 irregular menstruators (305 and 77 cycles).
   - Findings used: menses model sensitivity 70.70% (regular) and 36.30% (irregular).
   - Limitations: temperature came from an ear thermometer, only heart rate from the wristband; small irregular group; single centre; supplementary methods not read.
   - Access: full text.
4. **Lyzwinski L, Elgendi M, Menon C. Innovative Approaches to Menstruation and Fertility Tracking Using Wearable Reproductive Health Technology: Systematic Review.** *Journal of Medical Internet Research*, 2024. https://doi.org/10.2196/45139
   - Evidence type: systematic review, 13 studies.
   - Findings used: wearables hold promise for identifying cycle phases; less accurate with irregular cycles; more validation studies needed.
   - Limitations: PubMed/MEDLINE search to mid-2022; no meta-analysis; protocol not registered. Study tables not read in detail.
   - Access: full text.
5. **Grieger JA, Norman RJ. Menstrual Cycle Length and Patterns in a Global Cohort of Women Using a Mobile Phone App.** *Journal of Medical Internet Research*, 2020. https://doi.org/10.2196/17109
   - Evidence type: retrospective cohort of app users. Sample: 1,579,819 women.
   - Finding used: 16.32% had a 28-day median cycle.
   - Limitations: self-entered data from one app.
   - Access: full text.
6. **Worsfold L, Marriott L, Johnson S, Harper JC. Period tracker applications: What menstrual cycle information are they giving women?** *Women's Health*, 2021. https://doi.org/10.1177/17455065211049905
   - Evidence type: bench test. Five simulated profiles, six cycles each, 10 apps.
   - Finding used: constant 28-day profile predicted correctly by all apps; other profiles 0 to 8 days out.
   - Limitations: simulated users, six cycles of history, apps not wearables; two authors employed by SPD Development Company Ltd.
   - Access: full text.
7. **Broad A, Biswakarma R, Harper JC. A survey of women's experiences of using period tracker applications.** *Women's Health*, 2022. https://doi.org/10.1177/17455057221095246
   - Evidence type: online survey, 330 complete responses, promoted on social media.
   - Findings used: most said their app was right most of the time; 72.1% (238/330) said a period had started later than predicted; more than half said one had started earlier.
   - Limitation and QA note: the paper prints "54.9% (189/330)" for "earlier", which is internally inconsistent (189/330 is 57.3%). The article gives no number for that item. Self-selected sample; experience, not measured accuracy.
   - Access: full text.
8. **Office on Women's Health (HHS). Birth control methods.** https://womenshealth.gov/a-z-topics/birth-control-methods
   - Official guidance. Used for 24 pregnancies per 100 women in the first year of typical use of natural family planning. Read through a fetch tool.
9. **U.S. Food and Drug Administration. De Novo Classification Request for Natural Cycles: Decision Summary (DEN170052).** https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN170052.pdf
   - Regulator document. Used only for: FDA identifies "software application for contraception" as a device type, Class II, 21 CFR 884.5370; decision date 10 August 2018 (from the FDA De Novo database record). First page read as decoded text; the rest of the PDF was not read.
10. **Office on Women's Health (HHS). Period problems.** https://womenshealth.gov/menstrual-cycle/period-problems
    - Official guidance. Used for when to see a doctor. Read through a fetch tool.

## Community context

reddit.com blocked the fetch tool (tried once, r/ouraring search). No forum post is cited. The opening scenario (prediction off by several days in either direction) is illustrative and consistent with the survey in source 7; it is not presented as evidence.

## Sources tried and not used

- FDA press release of 10 August 2018: both known URLs returned 404.
- ACOG FAQ on fertility awareness: HTTP 402.
- eCFR text of 21 CFR 884.5370: blocked by a redirect. The FDA decision summary quotes the same identification text.
- FDA 510(k) K253694 letter: PDF not readable. Not cited.
- Manufacturer accuracy pages: not independent, not cited.

## Recommended format

Real-world Signal: scenario, direct answer, possible explanations, evidence, what wearables can and cannot tell you, what to observe.

## Related registry articles read

- VILO-WH-025 body-temperature-and-the-menstrual-cycle (scheduled 2026-12-24): linked for the temperature mechanism instead of repeating it. Consistent: the rise follows ovulation and cannot predict it.
- VILO-WH-064 does-birth-control-affect-hrv-and-temperature (scheduled 2027-02-20): linked for hormonal contraception.
- VILO-WH-006 and VILO-WH-016 (published): linked.
- VILO-WH-094 how-to-track-cycle-with-sleep-and-hrv is scheduled later (2027-04-06) and is not linked.

## Topic score (self-assessed, internal)

| Dimension | Score | Justification |
|-----------|-------|---------------|
| Search / AI query relevance | 21/25 | Search returns many pages on this exact question, mostly vendor or news content. No search-volume data was available. |
| Existing content gap | 20/25 | Few pages separate ovulation dating from period prediction or state the lack of independent data. |
| Vilo brand relevance | 16/20 | Core wearable-interpretation topic; the article makes no product claim. |
| Scientific evidence availability | 9/15 | Good data on cycle variability; thin direct evidence on period prediction. |
| Business relevance | 11/15 | Relevant to ring buyers; handled without product promotion. |
| **Total** | **77/100** | Worth researching. |

## Evidence QA summary

Every figure in the article was re-checked against the source's own text or tables. One figure was removed (source 7, inconsistent percentage). The step from "sensors can date ovulation" to "period estimates tighten after ovulation" is labelled in the article as an inference. No product feature of Vilo is mentioned. The contraception warning appears in the short answer, a note block and the FAQ.
