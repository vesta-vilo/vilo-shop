# How Accurate Is Wearable HRV?

*Nightly averages from the better-tested rings and watches sit close to ECG. Single short readings, frequency metrics and daytime readings are on weaker ground.*

**Short answer.** It depends on the device and on how the number is produced. When five consumer wearables were compared with a chest-strap electrocardiogram (ECG) over 536 nights, their nightly heart rate variability (HRV) values missed the ECG value by about 6% to 16% on average, depending on the device [1]. Nightly averages are the strongest output. Single five-minute readings, metrics other than RMSSD (the most common HRV formula) and some individual users show larger errors [2][3]. Agreement also worsens with movement [4]. Every result applies only to the models and software tested.

## Why HRV is harder to measure than heart rate

HRV is calculated from the time between consecutive heartbeats, in milliseconds. An ECG times each beat from the heart's electrical signal. A ring or watch uses photoplethysmography (PPG), a light sensor that detects each pulse of blood arriving under the skin; our explainer on [how wearables measure heart rate](/blog/how-wearables-measure-heart-rate/) covers the mechanics. Strictly, the result is pulse rate variability, which researchers use as an estimate of HRV [4].

Heart rate is forgiving: it is an average, so a slightly mistimed or missed pulse barely moves it. HRV is not. The authors of a 2024 ring study point out that HRV depends on the accuracy and continuity of every interval, and that pulse timing from PPG is likely to be noisier than beat timing from ECG [3].

Missed beats are common even in still conditions. In 20 healthy volunteers sitting at a screen with the arm kept still, the beat-interval series from an Apple Watch was missing about 10% of intervals, in gaps of 3.3 to 10.4 seconds. RMSSD and SDNN still did not differ significantly from a chest strap, but frequency-domain power was significantly lower because of the gaps [5]. (RMSSD and SDNN are two time-domain formulas, explained in [RMSSD vs SDNN](/blog/rmssd-vs-sdnn/).)

## What validation studies show

### Nightly averages: close for some devices, not all

The largest recent comparison followed 13 healthy adults at home and compared each device's reported nightly RMSSD with a chest-strap ECG [1].

| Device as tested | Nights | Mean absolute error | Mean absolute percentage error | Concordance (CCC) |
|---|---|---|---|---|
| Garmin Fenix 6 | 150 | 5.3 ms | 10.5% | 0.87 |
| Oura Gen 3 | 470 | 3.9 ms | 7.2% | 0.97 |
| Oura Gen 4 | 139 | 3.9 ms | 6.0% | 0.99 |
| Polar Grit X Pro | 206 | 7.3 ms | 16.3% | 0.82 |
| WHOOP 4.0 | 289 | 4.2 ms | 8.2% | 0.94 |

Concordance (Lin's concordance correlation coefficient) is 1.0 when two methods give identical values. The authors treated a percentage error above 10% as unacceptable [1].

### A high correlation can hide an offset

In 35 healthy adults monitored for one night at home, an Oura ring's nightly RMSSD correlated closely with ECG (r = 0.96) yet read 15.9 ms lower on average [2]. An earlier study of 49 adults, whose lead author was affiliated with the ring's maker, reported a mean bias of only −1.2 ms [6]. A third, in 114 adults in a sleep lab, found mean differences of 2.5 to 3.8 ms after discarding five-minute segments in which fewer than 80% of intervals were rated valid, a filter that removed roughly 30% to 35% of segments [3].

So a device can track ECG closely while its absolute number sits some distance from it, and that distance differs between studies of the same brand. The studies used different methods, and nothing in them explains the gap.

### One lab night with app-reported values looked worse

A study of 53 young adults over a single lab night tested six devices [7]. For the four whose values were taken from consumer apps (Apple Watch Series 6 through a third-party app, Garmin Forerunner 245, Polar Vantage V and Oura Gen 2), RMSSD read 8.7 to 22.4 ms low on average, and intraclass correlation with ECG ranged from 0.24 to 0.67. The lowest figure came from a three-minute test taken while awake. For WHOOP 3.0, the maker supplied beat intervals for the whole sleep period and the researchers calculated RMSSD themselves; intraclass correlation was 0.99 [7].

The authors call the app-based comparisons "naive," because some apps do not say which part of the night they sample. Part of that error may therefore be a mismatch in timing between device and ECG. Five of the six devices also overestimated low HRV and underestimated high HRV. The research group receives funding and equipment from WHOOP [7].

### Short windows and other metrics are weaker

In the 35-person ring study, five-minute RMSSD still correlated well with ECG (r = 0.92), but individual five-minute readings ranged from about 44 ms below ECG to 14 ms above it (the study's 95% interval). SDNN correlated at 0.52 in five-minute windows and 0.88 as a nightly average. The LF/HF ratio, a frequency-domain metric, reached only 0.35 and 0.70 [2].

The 114-person study concluded that five-minute errors were probably random noise, which averaging reduces, and recommended windows of at least 30 minutes. It also found that more than half of its 22 participants aged 45 to 68 had a median five-minute HRV error above 10%, while most younger participants stayed below it [3].

### Older pooled evidence

A meta-analysis of 23 studies published before July 2017 found that HRV from portable devices differed from ECG by a small standardized amount (effect size 0.23, 95% CI 0.05 to 0.42), with results varying widely between studies [8]. Its search ended eight years before the comparison in the table above was published.

## Limits of this evidence

- **Small, healthy samples.** The studies enrolled 13 to 114 people, nearly all described as healthy. Irregular rhythms such as atrial fibrillation interfere with HRV readings, and the authors of the five-device study call for validation in people who have them [1].
- **Sleep and stillness.** The ring studies cover sleep only [1][2][3]. A review of studies comparing pulse-based and ECG-based variability found sufficient accuracy at rest and agreement that was often unacceptable during physical activity [4].
- **Moving targets.** Algorithms are proprietary and updated, so a result describes one hardware and software version [1].
- **Different yardsticks.** Reference devices, error statistics and time windows differ across studies, so their numbers cannot be ranked against each other.
- **Interests.** One study had a manufacturer-affiliated lead author [6] and one group receives manufacturer support [7].
- **Access.** We read three sources as abstracts only [4][6][8].

## What this means for reading your own number

- **Prefer the nightly value** to spot checks, and compare like with like.
- **Follow your own trend on one device.** An offset from ECG matters less if it is stable. For what moves the number from night to night, see [why HRV changes every day](/blog/why-does-my-hrv-change-every-day/).
- **Do not compare absolute values** with a friend's device, a chest strap or a clinical reference range.
- **Treat LF/HF and single short readings with caution.**
- **See a clinician about symptoms.** Palpitations, fainting, chest pain or shortness of breath need medical attention whatever your HRV shows. A wearable HRV value cannot diagnose or rule out a heart condition.

## Related questions

**Is a chest strap more accurate than a ring or watch for HRV?**
A chest strap records the heart's electrical signal, and validation studies use it as the reference that optical devices are judged against [1][5]. Against that reference, nightly RMSSD from five wearables was off by about 6% to 16% on average, depending on the device [1].

**Why do two wearables give me different HRV numbers?**
Apart from sensor differences, they may not measure the same part of the night. One validation study describes devices that average the whole sleep period, one that uses the first four hours of sleep, and one that weights its value toward the last period of deep sleep [1]. Some also report a different formula.

**Can I trust a daytime HRV reading from a wearable?**
Less than an overnight one. A review of studies comparing pulse-based and ECG-based variability found sufficient accuracy at rest, but agreement that was often unacceptable during physical activity [4]. Take any daytime reading sitting or lying still, and repeat it under the same conditions.

## References

1. Dial MB, Hollander ME, Vatne EA, Emerson AM, Edwards NA, Hagen JA. Validation of nocturnal resting heart rate and heart rate variability in consumer wearables. *Physiological Reports*. 2025;13(16):e70527. https://doi.org/10.14814/phy2.70527
2. Cao R, Azimi I, Sarhaddi F, Niela-Vilen H, Axelin A, Liljeberg P, Rahmani AM. Accuracy Assessment of Oura Ring Nocturnal Heart Rate and Heart Rate Variability in Comparison With Electrocardiography in Time and Frequency Domains: Comprehensive Analysis. *Journal of Medical Internet Research*. 2022;24(1):e27487. https://doi.org/10.2196/27487
3. Liang T, Yilmaz G, Soon CS. Deriving Accurate Nocturnal Heart Rate, rMSSD and Frequency HRV from the Oura Ring. *Sensors (Basel)*. 2024;24(23):7475. https://doi.org/10.3390/s24237475
4. Schäfer A, Vagedes J. How accurate is pulse rate variability as an estimate of heart rate variability? A review on studies comparing photoplethysmographic technology with an electrocardiogram. *International Journal of Cardiology*. 2013;166(1):15–29. https://doi.org/10.1016/j.ijcard.2012.03.119
5. Hernando D, Roca S, Sancho J, Alesanco Á, Bailón R. Validation of the Apple Watch for Heart Rate Variability Measurements during Relax and Mental Stress in Healthy Subjects. *Sensors (Basel)*. 2018;18(8):2619. https://doi.org/10.3390/s18082619
6. Kinnunen H, Rantanen A, Kenttä T, Koskimäki H. Feasible assessment of recovery and cardiovascular health: accuracy of nocturnal HR and HRV assessed via ring PPG in comparison to medical grade ECG. *Physiological Measurement*. 2020;41(4):04NT01. https://doi.org/10.1088/1361-6579/ab840a
7. Miller DJ, Sargent C, Roach GD. A Validation of Six Wearable Devices for Estimating Sleep, Heart Rate and Heart Rate Variability in Healthy Adults. *Sensors (Basel)*. 2022;22(16):6317. https://doi.org/10.3390/s22166317
8. Dobbs WC, Fedewa MV, MacDonald HV, Holmes CJ, Cicone ZS, Plews DJ, Esco MR. The Accuracy of Acquiring Heart Rate Variability from Portable Devices: A Systematic Review and Meta-Analysis. *Sports Medicine*. 2019;49(3):417–435. https://doi.org/10.1007/s40279-019-01061-5

*This article is for general education and is not medical advice. Consumer wearables estimate signals such as sleep stages and HRV; they do not diagnose medical conditions. Talk to a qualified clinician about symptoms, and before changing any prescribed treatment.*
