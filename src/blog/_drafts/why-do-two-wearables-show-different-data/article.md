# Why Do My Ring and My Watch Show Different Numbers?

*Wearables & Health Intelligence · Real-world Signal · By the Vilo Editorial Team*

*Two devices on the same body can disagree without either being broken. They read different places, different stretches of the night and, sometimes, different formulas.*

You wore a ring and a watch to bed. In the morning one app shows a much lower HRV than the other, and they disagree about how much deep sleep you got.

**Short answer.** Usually neither device is faulty. Two wearables rarely measure the same thing in the same way. They sit on different parts of the body [1], can use different formulas under the same label [2][3], average different parts of the night, and run their own undisclosed software [3]. When 35 adults wore a ring and two watches on the same lab night, the three devices reported average deep sleep of 95, 79 and 51 minutes [4]. Compare each device with its own history, not with the other device.

## Four reasons the numbers part ways

### 1. The same label can hide a different formula

Heart rate variability (HRV) is the variation in time between heartbeats, and there are several ways to calculate it. Apple's developer documentation says HealthKit "uses SDNN heart rate variability," the standard deviation of the intervals between beats [2]. A 2025 validation study of five other wearables (Garmin Fenix 6, Oura Gen 3 and Gen 4, Polar Grit X Pro, WHOOP 4.0) notes that all of them report HRV as RMSSD, a formula based on the difference between each interval and the next [3]. Both come out in milliseconds, but they are different quantities. Our explainer on [RMSSD vs SDNN](/blog/rmssd-vs-sdnn/) covers why one cannot be read as the other.

### 2. Each device picks its own slice of the night

The same study lists the makers' published rules. The two rings split the night into five-minute samples and average them all. One watch uses only a four-hour window after sleep onset. One band weights its value toward the last period of deep sleep. One watch defines resting heart rate as the lowest 30-minute average in a 24-hour period; the researchers could not tell which 30 minutes it had used and left it out of that comparison [3]. Two devices that each follow their own rule correctly can therefore report different values for the same night.

### 3. A finger and a wrist give the sensor different raw material

Rings and watches both use photoplethysmography (PPG), a light sensor that detects each pulse of blood under the skin. In 36 healthy adults lying still, researchers moved one lab sensor between six body sites. With normal breathing, 95% of finger recordings were fully analyzable, compared with 86% from the underside of the wrist and 67% from the top of the wrist, and the pulse signal was significantly larger at the finger than at any other site [1].

That experiment used an infrared lab sensor clipped to the finger for one minute at a time, not a consumer ring or watch. It shows that location changes the raw signal, not which product gives the better number.

### 4. The software is different, and mostly undisclosed

The raw signal still has to be cleaned and interpreted. According to the 2025 study, manufacturers do not describe how they filter out noise, judge signal quality or fill in missing data [3]. A 2025 review of 14 composite scores from 10 manufacturers found "significant discrepancies" in data collection timeframes and metric weighting, and reported that none of the manufacturers disclosed its exact formula [5]. If one device gives you a readiness score of 80 and another gives you 65, they are answering two different sums; see [what a readiness score is](/blog/what-is-a-readiness-score/).

## What happens when researchers put several devices on one person

**Sleep stages.** In a Boston hospital study, 35 adults aged 20 to 50 without sleep disorders wore an Oura Ring Gen3 on the index finger, a Fitbit Sense 2 on one wrist and an Apple Watch Series 8 on the other, while polysomnography (PSG, the lab sleep test) recorded the same night [4].

| Average for the night | Oura Ring Gen3 | Fitbit Sense 2 | Apple Watch Series 8 |
|---|---|---|---|
| Total sleep | 421 min | 428 min | 442 min |
| Deep sleep | 95 min | 79 min | 51 min |

These are group averages; the paper reports them for 35, 33 and 29 participants respectively. PSG measured about 95 minutes of deep sleep [4]. The three averages for total sleep sit within 21 minutes of each other, while those for deep sleep span 44 minutes. The two watches were both on wrists and still disagreed with each other, so body site cannot be the whole explanation; that is our reading of the table, not a conclusion the authors draw. The lead author sits on Oura's medical advisory board and reports consulting fees from the company [4]. For more on stage estimates, see [how accurate wearable sleep stages are](/blog/how-accurate-are-wearable-sleep-stages/).

**Sleep time and HRV.** In an Australian sleep lab, 53 young adults wore six devices at once for one night. Against PSG, average error in total sleep time ranged from a 12-minute underestimate to a 44-minute overestimate, depending on the device. For HRV, one app's value came from a three-minute test before lights out, another's from a four-hour period within sleep, and for two others the sampling period was not specified [6]. That research group receives funding and equipment from WHOOP.

**Steps.** Over 14 days of normal life in 30 adults, an Oura ring averaged 13,446 steps a day while a pedometer on the hip averaged 11,322, a gap of about 2,100 steps. The two counts were still strongly correlated (r = 0.77) [7].

## What two devices can and cannot tell you

- **They can show direction.** Both saying last night was worse than usual is more informative than either number alone (our reasoning, not a tested finding).
- **They cannot referee each other.** Neither is the reference. In research that role belongs to PSG for sleep and an electrocardiogram (ECG) for heart rhythm [3][4].
- **They cannot be converted.** We found no published way to translate one brand's value into another's.
- **They cannot diagnose.** A gap between two consumer devices is not a sign of a health problem, and matching numbers do not rule one out.

## What to observe

- **One device per metric.** Follow your own trend on that device over weeks.
- **Check the definition.** Look up which HRV formula and which time window each app uses.
- **Wear it the same way.** The 2025 study stresses wearing devices as the manufacturer recommends, because PPG is sensitive to noise [3]. Keep the same finger or wrist.
- **Symptoms outrank numbers.** See a clinician about palpitations, fainting, chest pain, shortness of breath, or persistent poor sleep or daytime sleepiness, whatever either device shows.

## Related questions

**Which is more accurate, a ring or a watch?**
There is no general answer. Validation studies test specific models and software versions, and results differ by metric: devices that agree closely on total sleep time can disagree widely on deep sleep [4]. How close nightly HRV sits to ECG is covered in [how accurate wearable HRV is](/blog/how-accurate-is-wearable-hrv/).

**Why is the HRV gap between my two devices so large?**
The two most likely reasons are the formula and the time window. Apple's HealthKit stores HRV as SDNN [2], while the five other devices in one validation study report RMSSD [3], and devices average different parts of the night [3].

**Should I average the numbers from my two devices?**
No. The values can come from different formulas, time windows and body sites, so an average describes neither. Pick one device for each metric and follow its trend.

**Is it normal for step counts to differ by a couple of thousand?**
It can be. In one 14-day study, a ring counted about 2,100 more steps a day on average than a hip-worn pedometer, although the two counts were strongly correlated [7].

## References

1. Hartmann V, Liu H, Chen F, Qiu Q, Hughes S, Zheng D. Quantitative Comparison of Photoplethysmographic Waveform Characteristics: Effect of Measurement Site. *Frontiers in Physiology*. 2019;10:198. https://doi.org/10.3389/fphys.2019.00198
2. Apple Inc. heartRateVariabilitySDNN. *Apple Developer Documentation, HealthKit* (manufacturer documentation). Accessed December 17, 2026. https://developer.apple.com/documentation/healthkit/hkquantitytypeidentifier/heartratevariabilitysdnn
3. Dial MB, Hollander ME, Vatne EA, Emerson AM, Edwards NA, Hagen JA. Validation of nocturnal resting heart rate and heart rate variability in consumer wearables. *Physiological Reports*. 2025;13(16):e70527. https://doi.org/10.14814/phy2.70527
4. Robbins R, Weaver MD, Sullivan JP, Quan SF, Gilmore K, Shaw S, Benz A, Qadri S, Barger LK, Czeisler CA, Duffy JF. Accuracy of Three Commercial Wearable Devices for Sleep Tracking in Healthy Adults. *Sensors (Basel)*. 2024;24(20):6532. https://doi.org/10.3390/s24206532
5. Doherty C, Baldwin M, Lambe R, Burke D, Altini M. Readiness, recovery, and strain: an evaluation of composite health scores in consumer wearables. *Translational Exercise Biomedicine*. 2025;2(2):128–144. https://doi.org/10.1515/teb-2025-0001
6. Miller DJ, Sargent C, Roach GD. A Validation of Six Wearable Devices for Estimating Sleep, Heart Rate and Heart Rate Variability in Healthy Adults. *Sensors (Basel)*. 2022;22(16):6317. https://doi.org/10.3390/s22166317
7. Kristiansson E, Fridolfsson J, Arvidsson D, Holmäng A, Börjesson M, Andersson-Hall U. Validation of Oura ring energy expenditure and steps in laboratory and free-living. *BMC Medical Research Methodology*. 2023;23:50. https://doi.org/10.1186/s12874-023-01868-x

*This article is for general education and is not medical advice. Consumer wearables estimate signals such as sleep stages and HRV; they do not diagnose medical conditions. Talk to a qualified clinician about symptoms, and before changing any prescribed treatment.*
