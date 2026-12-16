# What Is Heart Rate Variability, and What Does It Actually Measure?

*HRV is a millisecond-level timing measurement, and what it means depends on the formula, the device and the time window behind the number.*

**Short answer.** Heart rate variability (HRV) is the fluctuation in the time between one heartbeat and the next, usually reported in milliseconds [1]. A heart beating 60 times a minute does not beat exactly once per second: consecutive gaps might be 0.95, 1.08 and 1.01 seconds. HRV summarizes how much those gaps vary. It is an indirect readout of how your autonomic nervous system is adjusting your heart rhythm, and RMSSD, the metric tested in the wearable studies below, mainly reflects the parasympathetic ("rest and digest") branch. It is not a direct measure of stress, fitness or heart health.

## Where the beat-to-beat variation comes from

Your heart rhythm is adjusted continuously by the autonomic nervous system, the part of the nervous system that runs without conscious control. It has two branches. The sympathetic branch speeds the heart up. The parasympathetic branch, acting through the vagus nerve, slows it down.

The two branches work on different clocks. In their review of HRV metrics, Shaffer and Ginsberg note that parasympathetic nerves change heart rate in under a second, while sympathetic effects take more than five seconds [1]. Fast, beat-to-beat changes are therefore mostly parasympathetic.

Two reflexes produce much of the short-term variation [1]:

- **Respiratory sinus arrhythmia:** the heart speeds up slightly as you breathe in and slows as you breathe out, driven by the vagus nerve.
- **The baroreflex:** a feedback loop in which pressure sensors in the arteries prompt the heart to speed up or slow down to keep blood pressure steady.

This is why the same review states that "a healthy heart is not a metronome" [1]. Some irregularity is the visible trace of these control systems working.

## One name, several different numbers

"HRV" is a family of calculations, not a single measurement. The ones you are most likely to meet [1]:

| Metric | What is calculated | What it mainly reflects |
|---|---|---|
| RMSSD | Root mean square of the differences between successive beat intervals (ms) | Fast, vagally mediated (parasympathetic) changes |
| SDNN | Standard deviation of all normal beat intervals in the recording (ms) | Overall variability; both branches contribute |
| HF power | Variation in the 0.15–0.40 Hz band, the range of normal breathing | Parasympathetic activity |
| LF power | Variation in the 0.04–0.15 Hz band | At rest, baroreflex activity rather than sympathetic drive |

Recording length changes the result as much as the formula does. The review separates 24-hour, short-term (about 5 minutes) and ultra-short-term (under 5 minutes) recordings and warns that their values are not interchangeable [1]. A 24-hour SDNN from a clinical monitor and an overnight RMSSD from a ring are both "HRV in milliseconds," but they are different quantities.

## What research says HRV can and cannot tell you

**It is not a stress-versus-relaxation gauge.** A popular explanation says HRV shows the "balance" between the sympathetic and parasympathetic branches, often expressed as the LF/HF ratio. That idea has not held up well. In a 2013 editorial reviewing the physiological evidence, Billman argued that LF power is a mix of sympathetic, parasympathetic and other influences, that directly recorded sympathetic nerve activity does not track LF power, and that the ratio "cannot accurately quantify" the balance between the two branches [2]. Shaffer and Ginsberg likewise call the ratio controversial [1]. This is an expert critique rather than a trial result, but it is widely cited and worth knowing when an app describes a "balance" score.

**It falls with age and changes across the day.** A cross-sectional study of about 8 million Fitbit users found that HRV metrics decreased with age, with the measures linked to parasympathetic activity declining faster than the others. HRV also showed strong variation by time of day. SDRR, an SDNN-type measure of overall variability, differed between men and women, while RMSSD did not [3]. Because the study compared different people at one point in time, it describes population patterns, not how one person's HRV will change.

**Low HRV is associated with cardiovascular risk in groups.** A meta-analysis of eight prospective cohort studies (21,988 adults without known cardiovascular disease) found that people in the lowest SDNN group had a 35% higher risk of a first cardiovascular event than those in the highest group (relative risk 1.35, 95% CI 1.10–1.67) [4]. This is an association in populations. It does not show that low HRV causes heart disease, that raising HRV lowers risk, or that one person's reading predicts their future.

**Higher is not automatically better.** Some medical conditions can themselves increase measured variability, so the review cautions that "higher HRV is not always better" [1].

## How well a ring or watch captures it

Clinical HRV comes from an electrocardiogram (ECG), which records the heart's electrical signal. Rings and watches use photoplethysmography (PPG): a light sensor that detects the pulse of blood under the skin and estimates beat timing from it.

Validation studies suggest that overnight averages are the most trustworthy output. In 35 healthy adults monitored for one night, an Oura ring's nightly RMSSD correlated closely with ECG (r = 0.96) but read lower on average, by about 16 ms, and LF and LF/HF had high error rates [5]. A 2025 study of 13 healthy adults over 536 nights compared five wearables with a chest-strap ECG and found that agreement for nightly RMSSD varied by device, from a concordance of 0.99 down to 0.82, with average errors between roughly 6% and 16% [6].

## Limits of this evidence

- The wearable validation studies are small, include only healthy adults and test specific device generations; the authors of the 2025 study note that algorithms change and need revalidation [6].
- The risk evidence is observational and based on SDNN from recordings that ranged from 10 seconds to 24 hours across studies, not on the nightly RMSSD that wearable validation studies test [4].
- The large Fitbit dataset is cross-sectional and limited to people who own that device [3].
- The critique of LF/HF is an editorial, and the debate it belongs to is not fully settled [2].

## What this means for reading your own number

- **Compare yourself with yourself.** Age, time of day, metric and device all shift the number [1][3], so someone else's HRV is not a useful benchmark.
- **Look at trends across days,** not single readings, and stay on one device.
- **Treat it as context, not a verdict.** A change in HRV says your autonomic regulation shifted. It does not say why. Related articles cover common patterns, such as [how alcohol affects HRV and sleep](/blog/how-alcohol-affects-hrv-and-sleep/), [why HRV can be low when you don't feel stressed](/blog/why-is-my-hrv-low-when-i-dont-feel-stressed/) and [how HRV changes during the menstrual cycle](/blog/how-hrv-changes-during-the-menstrual-cycle/).
- **Do not use it to rule a heart problem in or out.** Palpitations, fainting, chest pain or breathlessness are reasons to see a clinician whatever your HRV shows.

## Related questions

**What is a normal HRV?**
There is no single normal value. HRV depends on age, time of day, the metric (RMSSD or SDNN) and the recording length [1][3]. Clinical cut-offs you may see quoted, such as an SDNN below 50 ms, come from 24-hour ECG recordings in patients and should not be read across to a nightly wearable value [1].

**Does HRV measure stress?**
Not directly. HRV reflects how the autonomic nervous system is regulating the heart, and stress is only one of many things that change it. The common claim that HRV shows a sympathetic-versus-parasympathetic "balance" is disputed in the research literature [2].

**Why is my HRV different on two devices?**
Devices can use different formulas, measure over different windows and process the pulse signal differently, and values from different recording lengths are not interchangeable [1]. In a 2025 comparison, wearables tested against the same ECG reference differed in how closely their nightly RMSSD matched an ECG reference [6].

## References

1. Shaffer F, Ginsberg JP. An Overview of Heart Rate Variability Metrics and Norms. *Frontiers in Public Health*. 2017;5:258. https://doi.org/10.3389/fpubh.2017.00258
2. Billman GE. The LF/HF ratio does not accurately measure cardiac sympatho-vagal balance. *Frontiers in Physiology*. 2013;4:26. https://doi.org/10.3389/fphys.2013.00026
3. Natarajan A, Pantelopoulos A, Emir-Farinas H, Natarajan P. Heart rate variability with photoplethysmography in 8 million individuals: a cross-sectional study. *The Lancet Digital Health*. 2020;2(12):e650–e657. https://doi.org/10.1016/S2589-7500(20)30246-6
4. Hillebrand S, Gast KB, de Mutsert R, Swenne CA, Jukema JW, Middeldorp S, Rosendaal FR, Dekkers OM. Heart rate variability and first cardiovascular event in populations without known cardiovascular disease: meta-analysis and dose-response meta-regression. *Europace*. 2013;15(5):742–749. https://doi.org/10.1093/europace/eus341
5. Cao R, Azimi I, Sarhaddi F, Niela-Vilen H, Axelin A, Liljeberg P, Rahmani AM. Accuracy Assessment of Oura Ring Nocturnal Heart Rate and Heart Rate Variability in Comparison With Electrocardiography in Time and Frequency Domains: Comprehensive Analysis. *Journal of Medical Internet Research*. 2022;24(1):e27487. https://doi.org/10.2196/27487
6. Dial MB, Hollander ME, Vatne EA, Emerson AM, Edwards NA, Hagen JA. Validation of nocturnal resting heart rate and heart rate variability in consumer wearables. *Physiological Reports*. 2025;13(16):e70527. https://doi.org/10.14814/phy2.70527

*This article is for general education and is not medical advice. Consumer wearables estimate signals such as sleep stages and HRV; they do not diagnose medical conditions. Talk to a qualified clinician about symptoms, and before changing any prescribed treatment.*
