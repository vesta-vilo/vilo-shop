# RMSSD vs SDNN: Which HRV Number Is Your Wearable Showing?

*Both are "HRV in milliseconds," but they are different calculations, and one of them changes far more with the length of the recording.*

**Short answer.** RMSSD and SDNN are two formulas for heart rate variability (HRV), both reported in milliseconds. RMSSD measures how much each beat-to-beat interval differs from the next, and mainly reflects fast, parasympathetic ("rest and digest") control of the heart. SDNN is the standard deviation of all the intervals in a recording, so it captures every source of variation and depends heavily on how long the recording is [1]. Apple's HealthKit stores HRV as SDNN [2]. Fitbit says it uses RMSSD [3], and a 2025 validation study reports that the Garmin, Oura, Polar and WHOOP models it tested all report RMSSD [4].

## Two formulas built from the same heartbeats

Both metrics start from the same raw material: the time between consecutive normal heartbeats, called NN or inter-beat intervals. Our explainer on [what heart rate variability measures](/blog/what-is-heart-rate-variability/) covers where that variation comes from.

- **RMSSD** (root mean square of successive differences) takes the difference between each interval and the next, squares those differences, averages them and takes the square root [1]. It only ever compares neighbors.
- **SDNN** (standard deviation of NN intervals) asks how widely all the intervals in the recording are spread around their average [1]. It does not care which beat came after which.

Because RMSSD is built from beat-to-beat differences, it mostly indexes fast oscillations in heart rate and, in the words of Shaffer and Ginsberg's review, is "largely unaffected by trends" across a longer recording. The same review calls it the primary time-domain measure of vagally mediated change, meaning change driven by the vagus nerve, the main parasympathetic nerve to the heart [1].

SDNN reflects both the sympathetic and parasympathetic branches. What dominates depends on the conditions: in short resting recordings the main source is still parasympathetic, breathing-linked variation, while in 24-hour recordings slower rhythms contribute substantially [1].

## Which devices report which

| Device or platform | Metric | Source |
|---|---|---|
| Apple Watch (HealthKit) | SDNN | Apple developer documentation [2] |
| Fitbit | RMSSD, from the longest sleep period in the past 24 hours | Fitbit Help [3] |
| Garmin Fenix 6, Oura Gen 3 and Gen 4, Polar Grit X Pro, WHOOP 4.0 | RMSSD, measured during sleep | Dial et al. 2025 [4] |

Apple's documentation says HealthKit "uses SDNN heart rate variability" and that samples are recorded automatically on Apple Watch [2]. Fitbit counts only sleep periods longer than three hours [3]. The validation study describes different rules across the brands it tested: some average the whole sleep period, one uses the first four hours after sleep onset, and one weights its value toward the last period of slow-wave (deep) sleep. Two RMSSD devices are therefore not necessarily measuring the same stretch of the night [4]. Methods can change, so check your device's current documentation.

## Why the recording window matters more for SDNN

In a Dutch study, Munoz and colleagues took four- to five-minute resting recordings from 3,387 adults in a general-population cohort, then recalculated both metrics from shorter slices of the same recordings [5].

| Slice of the same recording | Mean SDNN | Mean RMSSD |
|---|---|---|
| 10 seconds | 25.5 ms | 27.8 ms |
| 30 seconds | 29.1 ms | 28.2 ms |
| 120 seconds | 34.0 ms | 29.2 ms |
| Full 240–300 seconds | 35.8 ms | 29.5 ms |

Mean SDNN rose by about 10 ms as the window lengthened. Mean RMSSD moved by less than 2 ms. On every agreement measure the authors used, RMSSD from a short slice matched the full recording better than SDNN did. They concluded that a single 10-second recording gives a valid RMSSD, while SDNN needs 30 seconds or several averaged 10-second recordings [5].

Two things follow. First, SDNN is not always the bigger number: in the 10-second slices, RMSSD was slightly higher on average. Second, an SDNN value means little without its recording length. The review states that shorter recordings produce smaller values and that 24-hour, short-term (about five minutes) and ultra-short-term values are not interchangeable [1].

## The SDNN in health research is usually not the SDNN on your wrist

Much of the evidence linking HRV to health outcomes uses SDNN. The review calls 24-hour SDNN the "gold standard" for medical stratification of cardiac risk, and the often-quoted categories (below 50 ms unhealthy, above 100 ms healthy) come from 24-hour monitoring of heart attack survivors [1]. It also notes that 24-hour SDNN predicts future heart attack risk where five-minute SDNN does not [1].

In people without known cardiovascular disease, a meta-analysis of eight studies (21,988 participants) found that those with the lowest SDNN had a higher risk of a first cardiovascular event than those with the highest (relative risk 1.35, 95% CI 1.10 to 1.67) [6]. That is an association across groups. It does not show that low SDNN causes heart disease, and it says nothing about a single spot reading from a watch.

For rings specifically, RMSSD looks like the sturdier output. In 35 healthy adults monitored overnight against an ECG, an Oura ring measured RMSSD accurately both in five-minute segments and as a nightly average. SDNN calculated from the ring's beat intervals was acceptable only as a nightly average [7].

## Limits of this evidence

- The device table rests on one company's developer documentation, one help page and one study of specific models.
- The window comparison used finger-pressure recordings in adults lying still in a quiet room, with a mean age of 53 [5]. It was not done with wearables, during sleep or during daily life.
- The ring study was small, enrolled healthy adults and tested a single ring model [7].
- We could not open the 1996 Task Force standards that define these metrics; the definitions here come from the 2017 review [1].
- We found no published formula for converting SDNN to RMSSD. Given how differently the two respond to window length, we would not expect a reliable one; that is our inference, not a tested finding.

## What this means for reading your own number

- **Find out which metric you have** before comparing with a chart, an article or a friend. An [HRV-by-age table](/blog/what-is-a-good-hrv-by-age/) built on RMSSD does not apply to an SDNN reading.
- **Do not compare across metrics or devices.** A 40 ms SDNN and a 40 ms RMSSD are not the same result, and neither is better.
- **Do not apply 24-hour clinical SDNN categories** to a wearable reading [1].
- **Follow your own trend on one device.** Both metrics rise and fall with your physiology; the direction over days and weeks is more informative than the absolute value. Since both depend on clean beat timing, it helps to know [how wearables measure heart rate](/blog/how-wearables-measure-heart-rate/).
- **See a clinician for symptoms.** Palpitations, fainting, chest pain or breathlessness need attention whichever HRV metric you track and whatever it shows. Neither number can diagnose or rule out a heart condition.

## Related questions

**Is RMSSD or SDNN better?**
Neither is better in general. RMSSD is the more specific marker of fast, parasympathetic activity and holds up better in short recordings [1][5]. SDNN captures overall variability and is the metric used in 24-hour clinical risk research [1]. Which is more useful depends on the recording length and the question.

**Can I convert Apple Watch SDNN to RMSSD?**
We found no validated conversion. The two formulas respond differently to recording length: in one study of 3,387 adults, mean SDNN rose about 10 ms between 10-second and five-minute windows while mean RMSSD rose less than 2 ms [5]. Compare each number only with its own history.

**Why is my HRV different on my watch and my ring?**
The devices may use different formulas, and even devices that share a formula can measure over different parts of the night [3][4]. Sensor placement and signal processing differ too. A gap between two devices is not, by itself, a sign that either is wrong or that anything is wrong with you.

## References

1. Shaffer F, Ginsberg JP. An Overview of Heart Rate Variability Metrics and Norms. *Frontiers in Public Health*. 2017;5:258. https://doi.org/10.3389/fpubh.2017.00258
2. Apple Inc. heartRateVariabilitySDNN. *Apple Developer Documentation, HealthKit* (manufacturer documentation). Accessed December 17, 2026. https://developer.apple.com/documentation/healthkit/hkquantitytypeidentifier/heartratevariabilitysdnn
3. Google. Track your heart rate with your Pixel Watch or Fitbit device. *Fitbit Help* (manufacturer content). Accessed December 17, 2026. https://support.google.com/fitbit/answer/14237938
4. Dial MB, Hollander ME, Vatne EA, Emerson AM, Edwards NA, Hagen JA. Validation of nocturnal resting heart rate and heart rate variability in consumer wearables. *Physiological Reports*. 2025;13(16):e70527. https://doi.org/10.14814/phy2.70527
5. Munoz ML, van Roon A, Riese H, Thio C, Oostenbroek E, Westrik I, de Geus EJC, Gansevoort R, Lefrandt J, Nolte IM, Snieder H. Validity of (Ultra-)Short Recordings for Heart Rate Variability Measurements. *PLoS ONE*. 2015;10(9):e0138921. https://doi.org/10.1371/journal.pone.0138921
6. Hillebrand S, Gast KB, de Mutsert R, Swenne CA, Jukema JW, Middeldorp S, Rosendaal FR, Dekkers OM. Heart rate variability and first cardiovascular event in populations without known cardiovascular disease: meta-analysis and dose-response meta-regression. *Europace*. 2013;15(5):742–749. https://doi.org/10.1093/europace/eus341
7. Cao R, Azimi I, Sarhaddi F, Niela-Vilen H, Axelin A, Liljeberg P, Rahmani AM. Accuracy Assessment of Oura Ring Nocturnal Heart Rate and Heart Rate Variability in Comparison With Electrocardiography in Time and Frequency Domains: Comprehensive Analysis. *Journal of Medical Internet Research*. 2022;24(1):e27487. https://doi.org/10.2196/27487

*This article is for general education and is not medical advice. Consumer wearables estimate signals such as sleep stages and HRV; they do not diagnose medical conditions. Talk to a qualified clinician about symptoms, and before changing any prescribed treatment.*
