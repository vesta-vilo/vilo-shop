# How Accurate Are Wearable Sleep Stages?

*Lab comparisons show consumer wearables are good at telling sleep from wake and only moderately good at telling light, deep and REM sleep apart.*

**Short answer.** Wearable sleep stages are estimates, and moderately accurate ones. In studies that test consumer devices against polysomnography (the overnight lab sleep test), current wearables label more than 90% of sleep correctly as sleep [1][2]. They are weaker on everything finer than that: they typically identify roughly half to four-fifths of the time spent in a given stage, and they miss roughly half or more of the time spent awake in bed [1][2][3]. Treat time asleep as the most reliable number, stage minutes as a rough guide, and long-term trends as more meaningful than any single night.

## Why a ring or watch can only estimate sleep stages

Sleep stages are defined by brain activity. Polysomnography (PSG) records brain waves (EEG), eye movements (EOG), muscle tone (EMG) and heart rhythm (ECG), and a trained scorer labels the night slice by slice; each slice is called an epoch [4]. Lab scoring separates non-REM sleep into stages N1, N2 and N3, plus REM sleep and wake.

A wearable has none of those brain, eye or muscle signals. Most consumer devices combine an accelerometer (a motion sensor) with photoplethysmography, or PPG, an optical sensor that reads the pulse through the skin; some add skin temperature [4]. An algorithm then infers the likely stage from movement and heart rhythm patterns and reports four categories: awake, light, deep and REM [1][2].

The lab reference is not perfect either. A meta-analysis of 11 studies found that human scorers reading the same PSG agree substantially overall, but only moderately on N2 and N3 and only fairly on N1 [5]. Studies usually express agreement as Cohen's kappa, which measures agreement beyond chance: 0 is chance and 1 is perfect.

## What validation studies show

### Sleep versus wake: strong on sleep, weak on wake

Across three PSG studies, devices correctly identified 92% to 99% of sleep epochs [1][2][3]. Wake is a different story. In a 2025 study of six wrist devices in 62 adults, only 29% to 52% of wake epochs were recognized as wake [2]. A 2021 study of seven devices in 34 healthy young adults found 18% to 54% [3]. Devices therefore tend to undercount wake time. In the 2025 study, the six devices undercounted it by about 12 to 40 minutes a night on average [2].

### Light, deep and REM: moderate agreement that varies by device and by sleeper

- **Healthy adults, three devices.** In 35 adults aged 20 to 50 without sleep disorders, an Oura Ring Gen3, Fitbit Sense 2 and Apple Watch Series 8 reached kappa values of 0.55 to 0.65 for four-stage classification. Sensitivity (the share of a stage's epochs the device found) ranged from 50.5% to 86.1% depending on the device and stage. Average deep sleep error ranged from zero to a 43-minute underestimate. Oura funded this study and one author sits on its medical advisory board [1].
- **Sleep-clinic sample, six wrist devices.** In 62 adults, 35 of whom had some degree of sleep apnea, kappa ranged from 0.21 to 0.53, which the authors call fair to moderate agreement. Among the devices reporting four stages, average deep sleep error ran from a 25-minute underestimate to a 44-minute overestimate [2].
- **Mixed sample, five wearables.** In 75 Korean adults with sleep complaints (average apnea-hypopnea index 18), five wearables scored a macro F1 of 0.49 to 0.58 and kappa of 0.30 to 0.42. Macro F1 averages a per-stage accuracy score across the four categories, with 1.0 as perfect. In the paper's per-stage scores, wake and deep sleep were the two lowest categories for each of the five [6].
- **Earlier devices.** The 2021 study concluded that stage estimates were inconsistent: most devices misclassified roughly 30% to 50% of deep and REM epochs, usually as light sleep [3].

A scoping review of 35 studies puts these in context: average accuracy was 87.2% for sleep-versus-wake and 65.2% for four-stage classification, though only nine device setups reported the latter [4].

### The same device scores differently in different people

Two of these studies tested the same three models and report four-stage kappa for each. Putting their tables side by side (our comparison, not one the authors make), every shared model scored lower in the Korean sample with sleep complaints than in the healthy adults; for the Apple Watch Series 8 the figures were 0.30 and 0.60 [1][6]. The studies differ in participants, software versions and methods, so this is a pattern, not a measured effect. It fits what the six-device study observed directly: agreement with PSG tended to fall as sleep apnea severity rose, although its authors caution that the subgroups were too small for firm conclusions [2].

## What these studies cannot tell you

- **One night, in a lab.** The two most recent studies recorded a single supervised night per person [1][2]. The authors of the three-device study note that testing only a scheduled eight-hour sleep episode overstates agreement, because it captures little quiet wakefulness [1].
- **Small, narrow samples.** Samples ranged from 34 to 75 people. Two studies enrolled only healthy adults [1][3], and one was 84% male [2].
- **Moving targets.** Algorithms are proprietary and periodically updated, so a published result describes one software version [1][2]. Only about one in five studies in the scoping review disclosed the algorithm used [4].
- **Skin tone.** Optical sensors can behave differently across skin tones, yet two studies note they did not collect that information [2][3].
- **Funding.** Some studies are manufacturer-funded or have authors with a stake in a tested product [1][6].

## How to read your own sleep stage data

- **Rank the numbers.** Time asleep and sleep timing rest on the strongest evidence. Time awake is probably undercounted. Stage minutes are the softest.
- **Watch weeks on one device.** The six-device authors conclude that the better-agreeing wearables could be used to follow large, sustained changes in sleep architecture; they do not claim night-level precision [2].
- **Expect noise.** Average deep sleep errors of up to about 45 minutes appear in these studies [1][2], so a swing of that size between two nights may be measurement, not physiology. That matters if you are wondering [why your deep sleep looks low after eight hours](/blog/why-is-my-deep-sleep-low-after-8-hours/).
- **Do not compare brands.** Different devices can err in opposite directions on the same stage [2].
- **Keep clinical questions clinical.** The American Academy of Sleep Medicine's 2018 position statement says that consumer sleep technology cannot be used to diagnose or treat sleep disorders, though it can support a conversation with a clinician [7]. Loud snoring, breathing pauses or persistent daytime sleepiness deserve a medical evaluation whatever your tracker shows.
- **Notice if tracking adds worry.** A case series of three patients described people so focused on perfecting their tracker data that their beliefs about their sleep were hard to shift in treatment; the authors named the pattern orthosomnia [8]. Three cases is a caution, not a prevalence estimate.

For what the stages themselves do, see [what happens during deep sleep](/blog/what-happens-during-deep-sleep/).

## Related questions

### Which sleep stage do wearables get wrong most often?

Wake during the night is missed most: in two studies, devices recognized only 18% to 54% of wake epochs [2][3]. Among the sleep stages, the 2021 study found deep and REM epochs were most often mislabeled as light sleep [3], and the size and direction of stage errors differ by device [2].

### Can a wearable diagnose sleep apnea or insomnia from my sleep stages?

No. The American Academy of Sleep Medicine's 2018 position statement says consumer sleep technology cannot be used to diagnose or treat sleep disorders [7]. Tracker data can be a useful starting point for a conversation with a clinician, who can order validated testing if needed.

### Is a smart ring more accurate than a watch for sleep stages?

The published evidence does not settle it. Only one ring model appears in the studies reviewed here, and its four-stage agreement with polysomnography was kappa 0.65 in healthy adults but 0.35 in a sample of adults with sleep complaints [1][6]. The two studies differ in participants and methods, so that gap cannot be attributed to the ring itself, and it says nothing about other rings.

## References

1. Robbins R, Weaver MD, Sullivan JP, Quan SF, Gilmore K, Shaw S, Benz A, Qadri S, Barger LK, Czeisler CA, Duffy JF. Accuracy of Three Commercial Wearable Devices for Sleep Tracking in Healthy Adults. *Sensors (Basel)*. 2024;24(20):6532. https://doi.org/10.3390/s24206532
2. Schyvens AM, Peters B, Van Oost NC, Aerts JM, Masci F, Neven A, Dirix H, Wets G, Ross V, Verbraecken J. A performance validation of six commercial wrist-worn wearable sleep-tracking devices for sleep stage scoring compared to polysomnography. *SLEEP Advances*. 2025;6(2):zpaf021. https://doi.org/10.1093/sleepadvances/zpaf021
3. Chinoy ED, Cuellar JA, Huwa KE, Jameson JT, Watson CH, Bessman SC, Hirsch DA, Cooper AD, Drummond SPA, Markwald RR. Performance of seven consumer sleep-tracking devices compared with polysomnography. *Sleep*. 2021;44(5):zsaa291. https://doi.org/10.1093/sleep/zsaa291
4. Birrer V, Elgendi M, Lambercy O, Menon C. Evaluating reliability in wearable devices for sleep staging. *npj Digital Medicine*. 2024;7:74. https://doi.org/10.1038/s41746-024-01016-9
5. Lee YJ, Lee JY, Cho JH, Choi JH. Interrater reliability of sleep stage scoring: a meta-analysis. *Journal of Clinical Sleep Medicine*. 2022;18(1):193-202. https://doi.org/10.5664/jcsm.9538
6. Lee T, Cho Y, Cha KS, Jung J, Cho J, Kim H, Kim D, Hong J, Lee D, Keum M, Kushida CA, Yoon IY, Kim JW. Accuracy of 11 Wearable, Nearable, and Airable Consumer Sleep Trackers: Prospective Multicenter Validation Study. *JMIR mHealth and uHealth*. 2023;11:e50983. https://doi.org/10.2196/50983
7. Khosla S, Deak MC, Gault D, Goldstein CA, Hwang D, Kwon Y, O'Hearn D, Schutte-Rodin S, Yurcheshen M, Rosen IM, Kirsch DB, Chervin RD, Carden KA, Ramar K, Aurora RN, Kristo DA, Malhotra RK, Martin JL, Olson EJ, Rosen CL, Rowley JA; American Academy of Sleep Medicine Board of Directors. Consumer Sleep Technology: An American Academy of Sleep Medicine Position Statement. *Journal of Clinical Sleep Medicine*. 2018;14(5):877-880. https://doi.org/10.5664/jcsm.7128
8. Baron KG, Abbott S, Jao N, Manalo N, Mullen R. Orthosomnia: Are Some Patients Taking the Quantified Self Too Far? *Journal of Clinical Sleep Medicine*. 2017;13(2):351-354. https://doi.org/10.5664/jcsm.6472

*This article is for general education and is not medical advice. Consumer wearables estimate signals such as sleep stages and HRV; they do not diagnose medical conditions. Talk to a qualified clinician about symptoms, and before changing any prescribed treatment.*
