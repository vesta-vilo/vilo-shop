# Research Brief: VILO-WH-064

- **Topic ID:** VILO-WH-064
- **Proposed title:** Why Did My Temperature and HRV Change After Starting Birth Control?
- **Slug:** does-birth-control-affect-hrv-and-temperature
- **Pillar / cluster:** womens-health (Women's Health) / Cycle Physiology
- **Recommended format:** real-world-signal (Format B)
- **Scheduled for:** 2027-02-20
- **Research date:** 2026-12-17 (live web search; abstracts and PMC full text through NCBI E-utilities; web pages through a fetch tool and curl)
- **Status:** DRAFT_READY

## Primary search question

Why did my temperature and HRV change after starting birth control?

## Search intent

Informational, with a reassurance component and a safety boundary. The reader has recently started hormonal contraception (most often a combined pill), sees a different temperature or HRV pattern on a wearable, and wants to know whether that is expected and what it means.

## Target audience

US women roughly 18 to 45 who wear a ring or watch and have started, or are about to start, hormonal contraception.

## User problem

The monthly wave in temperature and HRV that the reader had learned to read has gone or changed shape. She cannot tell whether the contraceptive caused it, whether the new numbers are "worse", or whether the data says anything about how well the method is working.

## Information gap (observed on 2026-12-17)

- Searches returned wearable-company blog pages and the primary papers. I read search-result summaries of the company pages, not the pages themselves, so this is a limited observation.
- Not seen in the summaries: that the group averages for HRV in the largest dataset are confounded by a five-year age gap; that two 24-hour studies found no temperature difference between active and placebo phases; that no study follows wearable users from before to after starting.
- The 2026 living review (source 10) states in its abstract that contraceptive users "exhibited lower HRV". The number it cites from source 3 is the cycle amplitude, not the average level. The article keeps those two things apart.
- No search volume or difficulty data were available; none is claimed.

## Scientific evidence

Numbering matches the article's reference list.

### S1. MedlinePlus drug information (reference [1])
- **Title:** Ethinyl Estradiol and Norethindrone (Oral Contraceptives). U.S. National Library of Medicine. Last revised 05/15/2025. https://medlineplus.gov/druginfo/meds/a601050.html
- **Evidence type:** official patient drug information.
- **Main findings used:** combinations of estrogen and progestin work mainly by preventing ovulation; list of symptoms that need an immediate call or emergency care; do not stop without talking to a doctor.
- **Limitations:** the page covers one family of combined pills.
- **Access:** full page, raw text.

### S2. Baker, Siboza & Fuller 2020 (reference [2])
- **Title:** Temperature regulation in women: Effects of the menstrual cycle. *Temperature* 7(3):226–262. https://doi.org/10.1080/23328940.2020.1735927
- **Evidence type:** narrative review.
- **Main findings used:** core temperature 0.3–0.7°C higher in the luteal phase; pill users have low endogenous and high synthetic hormone levels; resting core temperature higher in the active than the placebo phase; 24-hour temperatures in active-phase users similar to the luteal phase; two 24-hour studies found no active/placebo difference in mean or minimum; rise most likely due to progestin outweighing ethinyl estradiol; newer formulations may differ.
- **Limitations:** narrative, not systematic; the underlying studies are small.
- **Access:** PMC page through a fetch tool that returns short verbatim clauses. Raw XML is not available.

### S3. Jasinski et al. 2024 (reference [3])
- **Title:** A Novel method for quantifying fluctuations in wearable derived daily cardiovascular parameters across the menstrual cycle. *npj Digital Medicine* 7:373. https://doi.org/10.1038/s41746-024-01394-0
- **Evidence type:** retrospective observational, company wearable data. 11,590 participants (9,968 naturally cycling, 1,661 pill users), 45,811 cycles.
- **Main findings used:** amplitude (final 7 days vs days 2–8) 2.73 bpm and 4.65 ms in naturally cycling users, 0.28 bpm and −0.51 ms in pill users; mean RMSSD 59.93 vs 63.46 ms; mean age 35.53 vs 30.88.
- **Limitations:** authors employed by WHOOP, patent filed; self-reported pill use and bleeding; pills only; no hormones measured. Table 4 prints 2.3 bpm where the text says 2.73.
- **Access:** full text, raw XML.

### S4. Baker et al. 2001 (reference [4])
- **Title:** Sleep and 24 hour body temperatures: a comparison in young men, naturally cycling women and women taking hormonal contraceptives. *J Physiol* 530(3):565–574. https://doi.org/10.1111/j.1469-7793.2001.0565k.x
- **Evidence type:** cross-sectional laboratory study, 8 per group.
- **Main findings used:** mean 24-hour rectal temperature 37.0°C follicular, 37.4°C luteal, 37.5°C on active pills; pill users had taken them for at least 3 months.
- **Limitations:** eight women; comparison between different women; pills of the late 1990s; one night.
- **Access:** abstract as raw text; Table 3 and methods through a fetch tool, read twice.

### S5. Charkoudian & Johnson 1999 (reference [5])
- **Title:** Reflex control of cutaneous vasoconstrictor system is reset by exogenous female reproductive hormones. *J Appl Physiol* 87(1):381–385. https://doi.org/10.1152/jappl.1999.87.1.381
- **Evidence type:** within-person laboratory experiment, 8 women.
- **Main findings used:** waking oral temperature 36.60 vs 36.37°C on high-hormone vs low-hormone (placebo) days.
- **Limitations:** eight women; temperature was a secondary measure.
- **Access:** abstract only.

### S6. Dittmar, Möllgaard & Engelhard 2024 (reference [6])
- **Title:** Menstrual cycle phases and dosage of synthetic hormonal contraceptives influence diurnal rhythm characteristics of distal skin temperature. *Chronobiol Int* 41(5):684–696. https://doi.org/10.1080/07420528.2024.2342945
- **Evidence type:** observational; 27 monophasic pill users, 14 non-users.
- **Main findings used:** no difference in acrophase or amplitude of wrist skin temperature rhythm between pseudo-phases in pill users; both differed between phases in non-users.
- **Limitations:** two 24-hour days per phase; daily rhythm, not night-time level.
- **Access:** abstract only.

### S7. Sims, Ware & Capodilupo 2021 (reference [7])
- **Title:** Patterns of endogenous and exogenous ovarian hormone modulation on recovery metrics across the menstrual cycle. *BMJ Open Sport Exerc Med* 7(3):e001047. https://doi.org/10.1136/bmjsem-2021-001047
- **Evidence type:** retrospective observational, company wearable data. 4,594 respondents (3,870 natural, 455 combined, 269 progestin-only).
- **Main findings used:** in combined users HRV starts high and drops quickly in the withdrawal week, then rises through active weeks; resting heart rate starts low; progestin-only pattern similar to natural cycles.
- **Limitations:** two authors affiliated with WHOOP; self-reported; phases assigned as cycle quarters; progestin type unknown for combined pills; data collected in late 2020.
- **Access:** full text, raw XML (figures not readable as text; no figure values used).

### S8. Ahokas et al. 2023 (reference [8])
- **Title:** Nocturnal Heart Rate Variability in Women Discordant for Hormonal Contraceptive Use. *Med Sci Sports Exerc* 55(7):1342–1349. https://doi.org/10.1249/MSS.0000000000003158
- **Evidence type:** prospective observational; 19 naturally menstruating, 11 combined, 12 progestin-only.
- **Main findings used:** in combined users HRV higher and heart rate lower in the inactive phase than in the first active week; hormone concentrations varied across four weeks in progestin-only users.
- **Limitations:** small groups of physically active women; two nights averaged per time point.
- **Access:** abstract only. Device and contraceptive types from source 10.

### S9. Pereira et al. 2023 (reference [9])
- **Title:** The effects of oral contraceptives on resting autonomic function and the autonomic response to physiological stressors: a systematic review. *Clin Auton Res* 33(6):859–892. https://doi.org/10.1007/s10286-023-00996-0
- **Evidence type:** systematic review, 40 studies.
- **Main findings used:** HRV findings inconsistent, possibly due to estrogen dose.
- **Access:** abstract only.

### S10. de Jager et al. 2026 (reference [10])
- **Title:** Wearable-Derived Heart Rate Variability Across the Menstrual Cycle, Hormonal Contraceptive Use, and Reproductive Life Stages in Females: A Living Systematic Review. *Sports Med* 56(5):1153–1173. https://doi.org/10.1007/s40279-025-02388-y
- **Evidence type:** living systematic review, 16 studies, search to December 2025.
- **Main findings used:** heterogeneity precluded meta-analysis; description of source 8's groups (hormonal IUD; pills or rings).
- **Access:** full text, raw XML.

### Considered and not used
- Reinberg et al. 1996 (*Chronobiol Int*): higher 24-hour mean heart rate in pill users. Dropped: the abstract and the attached summary disagree on group sizes.
- Charkoudian & Johnson 1997 and 1999 (*Am J Physiol*): sweating and vasodilation thresholds on the pill. Consistent with the article but beyond its scope.

## Community context

reddit.com blocked the fetch tool (one attempt, r/ouraring search). One web search for forum threads returned none. No forum post is used. The scenario in the article is a generic composite, not a quotation. This is a gap: a human could check r/ouraring and r/whoop for how users describe the change.

## Unique editorial angle

1. The supported finding is that the monthly swing disappears. A change in the average HRV level is not established, and the group averages in the largest dataset are confounded by age.
2. Temperature on the pill sits near the luteal level in small lab studies, and the placebo-week dip is inconsistent.
3. Nobody has tracked the switch itself with a wearable. The article says so in the first 100 words.
4. A firm boundary: the data cannot show whether a contraceptive is working and is not a reason to start, stop or switch.

## Related registry entries read

- VILO-WH-025 body-temperature-and-the-menstrual-cycle (draft read; same 0.3–0.7°C figure and the same summary of source 2 on pills).
- VILO-WH-006 how-hrv-changes-during-the-menstrual-cycle (draft read; same Jasinski figures: 2.73 bpm, 4.65 ms, 0.28 bpm, −0.51 ms, days 2 to 8).
- VILO-WH-045 night-sweats-before-period (meta and page structure read).
- VILO-HRV-038 why-does-my-hrv-change-every-day (linked, not read in full).

## Topic score (internal, from what was observed)

| Dimension | Score | Justification |
|-----------|-------|---------------|
| Search / AI query relevance | 19/25 | A specific question that wearable users on contraception plausibly ask; no volume data. |
| Existing content gap | 20/25 | Summaries seen were company pages; none separated swing from level or stated the before/after gap. |
| Vilo brand relevance | 17/20 | Ring temperature and HRV interpretation for women. |
| Scientific evidence availability | 10/15 | Two large wearable datasets and one review, but small, old temperature studies and no before/after study. |
| Business relevance | 11/15 | Helps a core audience read their data; no product claim made. |
| **Total** | **77/100** | Worth researching. |

## QA outcome

Evidence check: pass. Safety check: pass. Details are in `meta.json` under `quality_report` and in the ledger notes.

First things for a human reviewer:
1. The temperature figures from Baker 2001 (37.0 / 37.4 / 37.5°C) were read from Table 3 through a fetch tool, not raw text.
2. The statement that no study has followed wearable users from before to after starting contraception is an absence claim based on this session's searches.
