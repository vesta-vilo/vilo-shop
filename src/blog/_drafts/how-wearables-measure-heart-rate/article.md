# How Do Wearables Measure Heart Rate?

*Rings and watches count pulses of blood with light rather than heartbeats with electrodes, which is why their readings are strongest when you are still.*

**Short answer.** Most rings, watches and bands measure heart rate with photoplethysmography (PPG). A small LED shines light into the skin and a detector measures how much comes back. The volume of blood in the tissue under the sensor rises and falls with every heartbeat, so the returning light flickers in step with your pulse, and software counts those pulses [1]. Chest straps and clinical monitors instead record the heart's electrical signal, called electrocardiography or ECG [2]. In validation studies, optical readings sit close to ECG at rest and during sleep and drift further from it during movement [1][3].

## Light in, pulse out: how the optical sensor works

A PPG signal is, in the words of a 2022 review in *Proceedings of the IEEE*, "a measure of arterial blood volume, which fluctuates with each heartbeat" [1]. The sensor never sees the heart. It sees the pulse wave arriving in the tissue under the device.

There are two ways to arrange the parts. In transmission mode, light passes through the tissue to a detector on the other side. In reflectance mode, the LED and the detector sit side by side and the detector reads the light that bounces back. Smartwatches and fitness bands use reflectance mode at the wrist [1].

The color of the light matters. Common wavelengths are green, red and infrared, and longer wavelengths penetrate deeper into tissue. The review reports that green, the shortest of the three, is often used in reflectance mode and gives higher-quality signals, more robustness to temperature changes and more accurate heart rate monitoring [1].

## How a flickering signal becomes a number

The raw signal contains more than the pulse: breathing, movement and changes in contact all leave marks on it. Most methods start by filtering out frequencies that could not be a heartbeat. From there, the review describes two main routes [1]:

- **Find the dominant rhythm.** The algorithm identifies the strongest repeating frequency in a window of signal and uses a tracking step so that estimates do not jump implausibly from one window to the next.
- **Detect each pulse.** The algorithm marks the peak of every pulse wave and measures the time between peaks, known as inter-beat intervals. The same intervals are the raw material for [heart rate variability](/blog/what-is-heart-rate-variability/).

Movement can also be measured directly. A signal from an accelerometer (a motion sensor) can serve as a reference for what movement looks like, so that it can be removed from the optical signal [1].

## What validation studies show

**At rest and in controlled tests, the average error is small.** A 2020 systematic review of 158 publications covering nine consumer brands found that every brand measured heart rate to within ±3% on average in controlled settings, with a slight overall tendency to read low [4]. The IEEE review cites a summary mean absolute error (the average size of the miss, ignoring direction) for wrist devices of 2.15 beats per minute (bpm) at rest [1].

**During exercise, the error grows.** The same summary puts the error at 7.70 bpm for treadmill exercise and 10.64 bpm for cycling [1]. In a study of 53 adults wearing six wearable devices against an ECG, absolute error during activity was on average 30% higher than at rest, and the devices differed significantly from one another [3]. The four consumer devices in that study missed by an average of 7.2 bpm at rest and 10.2 bpm during activity, which is larger than the summary resting figure above. That gap between studies is our observation, not a tested finding, but it suggests results depend heavily on the device and the test protocol.

**During sleep, agreement with ECG is closest.** In 35 healthy adults monitored for one night, an Oura ring's average nightly heart rate correlated almost perfectly with ECG (r above 0.99), with a mean difference of less than half a beat per minute [5]. A 2025 study of 13 healthy adults across 536 nights compared four wearables with a chest-strap ECG and found average errors in nightly resting heart rate between about 1.7% and 3% [2]. This fits the review's note that PPG signal quality is highest during sleep, when movement and ambient light are minimal [1].

## What throws an optical reading off

- **Movement.** Motion shifts the sensor against the skin. With rhythmic exercise there is a specific failure called signal crossover: the sensor locks on to the repeating motion of walking or jogging and mistakes it for the heartbeat [3]. Small movements count too. In the 53-person study, error was higher during typing than at rest for every device [3].
- **Fit.** Good skin contact is needed for a clean signal, and higher contact pressure has been found to improve accuracy during exercise [1].
- **Reduced blood flow to the skin.** Narrowing of the small vessels in the hands and arms (peripheral vasoconstriction) can produce a low-quality signal [1].
- **Skin tone, possibly.** Melanin absorbs light, so darker skin could in theory weaken the signal. The evidence is unsettled. A systematic review of 10 studies and 469 participants found that four reported lower accuracy in darker skin and four found no difference; none found higher accuracy in darker skin, and only three included the darkest skin type [6]. The 53-person study, which enrolled all six skin-type categories, found no statistically significant difference [3].

## Limits of this evidence

- Most validation studies are small and enroll healthy adults. They say little about people with heart rhythm disorders.
- Results apply to the specific devices and software versions tested. The large systematic review was published in 2020 and covers older models [4].
- The ring studies cited here tested sleep only [2][5]. They do not show how rings perform during exercise.
- Lab protocols are short and scripted. The 53-person study compared rest, deep breathing, walking and typing [3], not a full day of ordinary life.

## What this means for reading your own data

- **Lean on resting and overnight numbers.** They are measured under the conditions where optical sensing works best. For a closer look at another overnight estimate, see [how accurate wearable sleep stages are](/blog/how-accurate-are-wearable-sleep-stages/).
- **Read workout heart rate as approximate,** especially during intervals or activities with a lot of arm or hand movement.
- **Wear the device snugly** and expect noisier readings when your hands are cold.
- **Follow trends on one device** instead of comparing single readings across devices. [What to track to understand recovery](/blog/what-to-track-to-understand-recovery/) covers how resting heart rate fits with other signals.
- **Do not use it to rule a heart problem in or out.** A wearable estimates pulse rate; it does not diagnose. Chest pain, fainting, shortness of breath, palpitations or a resting heart rate that stays unusually high or low are reasons to see a clinician, whatever the device shows.

## Related questions

**Why do wearables use green light?**
Green is the shortest of the wavelengths commonly used in PPG and does not penetrate as deep as red or infrared. A 2022 review reports that in reflectance mode, the arrangement used at the wrist, green gives higher-quality signals and more accurate heart rate monitoring [1].

**Is a chest strap more accurate than a ring or watch?**
A chest strap records the heart's electrical signal (ECG), which validation studies use as the reference that optical devices are judged against [2]. Optical readings come close to that reference at rest and during sleep and are less accurate during exercise [1][3].

**Does skin tone affect optical heart rate readings?**
It is not settled. In a systematic review of 10 studies, four found lower accuracy in darker skin and four found no difference [6]. The reviewers called the evidence inconclusive and asked for larger studies that include the full range of skin tones.

## References

1. Charlton PH, Kyriacou PA, Mant J, Marozas V, Chowienczyk P, Alastruey J. Wearable Photoplethysmography for Cardiovascular Monitoring. *Proceedings of the IEEE*. 2022;110(3):355–381. https://doi.org/10.1109/JPROC.2022.3149785
2. Dial MB, Hollander ME, Vatne EA, Emerson AM, Edwards NA, Hagen JA. Validation of nocturnal resting heart rate and heart rate variability in consumer wearables. *Physiological Reports*. 2025;13(16):e70527. https://doi.org/10.14814/phy2.70527
3. Bent B, Goldstein BA, Kibbe WA, Dunn JP. Investigating sources of inaccuracy in wearable optical heart rate sensors. *npj Digital Medicine*. 2020;3:18. https://doi.org/10.1038/s41746-020-0226-6
4. Fuller D, Colwell E, Low J, Orychock K, Tobin MA, Simango B, Buote R, Van Heerden D, Luan H, Cullen K, Slade L, Taylor NGA. Reliability and Validity of Commercially Available Wearable Devices for Measuring Steps, Energy Expenditure, and Heart Rate: Systematic Review. *JMIR mHealth and uHealth*. 2020;8(9):e18694. https://doi.org/10.2196/18694
5. Cao R, Azimi I, Sarhaddi F, Niela-Vilen H, Axelin A, Liljeberg P, Rahmani AM. Accuracy Assessment of Oura Ring Nocturnal Heart Rate and Heart Rate Variability in Comparison With Electrocardiography in Time and Frequency Domains: Comprehensive Analysis. *Journal of Medical Internet Research*. 2022;24(1):e27487. https://doi.org/10.2196/27487
6. Koerber D, Khan S, Shamsheri T, Kirubarajan A, Mehta S. Accuracy of Heart Rate Measurement with Wrist-Worn Wearable Devices in Various Skin Tones: a Systematic Review. *Journal of Racial and Ethnic Health Disparities*. 2023;10(6):2676–2684. https://doi.org/10.1007/s40615-022-01446-9

*This article is for general education and is not medical advice. Consumer wearables estimate signals such as sleep stages and HRV; they do not diagnose medical conditions. Talk to a qualified clinician about symptoms, and before changing any prescribed treatment.*
