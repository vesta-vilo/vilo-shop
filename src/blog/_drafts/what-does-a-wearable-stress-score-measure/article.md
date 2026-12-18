# What Does a Wearable Stress Score Actually Measure?

*It measures how activated your body is, worked out mostly from your pulse. It does not measure how stressed you feel, and the research shows the two often disagree.*

**Short answer:** a wearable stress score is an estimate of physiological arousal, meaning how strongly your nervous system is driving your heart and, on some devices, your skin. It is built mainly from heart rate and heart rate variability (HRV) during moments when you are still, sometimes with skin temperature or sweat added [1][2][3]. It is not a measure of worry, pressure or mood. In a lab, one such score rose during a stressful task but barely tracked how stressed people said they felt [4]. In daily life, wearable and self-reported stress did not overlap for most people in a large student study [5].

## What goes into the number

Manufacturers do not publish their formulas, but they do describe the inputs. These are company descriptions, not independent evidence.

- **Garmin** says its watches analyze HRV while you are inactive and report a level from 0 to 100, where 0 to 25 is a resting state and 76 to 100 is high stress. It adds that training, physical activity, sleep, nutrition and general life stress all affect the level [1].
- **Oura** says it uses heart rate, HRV, motion and body temperature, measured while you are awake and moderately stationary and compared with your personal baselines. It describes the result as physiological stress: the sum of physical stressors such as training, alcohol or sauna, internal ones, and psychological ones [2].
- **Google** says the alerts on Fitbit and Pixel Watch that it calls Body Responses mark a sudden, rapid rise in autonomic nervous system activity. Its help page states that they "don't track overall perceived stress levels" and that standing up quickly, a brief walk, eating, caffeine or the start of an illness can set them off [3].

Three things are common to all of them. The score comes from signals the autonomic nervous system controls (the automatic wiring that speeds up or slows down the heart). It is read only when you are fairly still, because movement raises heart rate for reasons the device cannot separate from stress. And it treats every cause of arousal alike.

## Why heart signals are used, and what they leave out

Psychological stress reaches the body by two main routes: the sympathetic nervous system, which acts within seconds, and the hypothalamic-pituitary-adrenal (HPA) axis, the hormone chain that ends in cortisol release [6]. A ring or watch reads only the first route, and only through its effect on the heartbeat and skin. It does not measure cortisol.

The first route does leave a mark. A review of 37 studies found that when people were put under psychological stress, HRV changed in most studies, and the most common change was a drop in parasympathetic ("rest and digest") activity. The same review reported that the changes were inconsistent across studies, that there is no universally recognized standard for evaluating stress, and that breathing, posture, age, physical activity, smoking, drinking and some medications also alter HRV [6]. For the signal itself, see [what heart rate variability actually measures](/blog/what-is-heart-rate-variability/).

## What validation studies found

**In the lab, the score moves with the stressor, and mostly with heart rate.** In a 2025 preregistered study, 60 healthy university students (40 women, aged 19 to 39) sat through 15 minutes of rest, 15 minutes of computerized mental arithmetic and 15 minutes of recovery, wearing a Garmin Vivosmart 4 and a Polar H10 chest strap, which records the heart's electrical signal. The Garmin stress score was about 10 points higher during the arithmetic than at baseline in the authors' model. It correlated strongly with heart rate (r = 0.84), which led the authors to suggest heart rate may weigh more than HRV in the algorithm; the formula is unpublished, so this could not be checked directly [4].

**It tracked the body better than the feeling.** In the same study, participants' own stress ratings correlated only weakly with the physiological measures and device scores (mean absolute r = 0.14). Heart rate was the only measure significantly associated with reported stress. The Garmin score showed a marginal effect that did not reach conventional significance (p = 0.053) [4].

**In daily life the link gets weaker still.** When 657 information workers wore a Garmin band for eight weeks and answered 14,695 short surveys, HRV features explained an average of 1% of the variance in perceived stress, and 2.2% in the best case [7]. That study analyzed HRV, not the manufacturer's stress score. A second study did test the score: 781 students wore a Garmin Vivosmart 4 for three months. Sleep measures from the device and from self-report showed robust associations, tiredness measures were more weakly related, and stress measures "did not overlap for most individuals" [5]. We could read only the abstract of that paper.

## Limits of this evidence

- The independent studies above all used Garmin wrist devices. In our search we did not find comparable independent validation of other brands' scores, so these findings should not be transferred to them as fact.
- The lab study used one kind of stressor (mental arithmetic) in young, healthy students sitting still [4]. A real workday involves movement, meals and conversation.
- A weak match with self-report does not prove the device is wrong. People may not notice or report arousal accurately, and the two may be measuring different things, which is the explanation the student study's authors offer [5].
- Positive excitement produces many of the same signals. Google notes that the physiological signs its feature detects also occur when "something positive or exciting is happening" [8].

## How to use a stress score sensibly

Read it as "my body was working harder than usual while I sat still", then look for the reason. A large lunch, a glass of wine, a hard session earlier in the day, a short night or a coming cold can all produce it. We cover two common cases in [why a wearable shows stress after eating](/blog/why-does-my-wearable-show-stress-after-eating/) and [why HRV can be low when you don't feel stressed](/blog/why-is-my-hrv-low-when-i-dont-feel-stressed/).

Compare the score with your own usual pattern on the same device. A "high" on one brand is not a "high" on another, because inputs and scales differ [1][2].

Do not use the score to decide whether you have a stress or anxiety problem, in either direction. A calm graph does not cancel out how you feel. The National Institute of Mental Health advises talking to a professional if you are struggling to cope or if symptoms of stress or anxiety will not go away [9]. Chest pain, fainting, palpitations or shortness of breath need medical attention whatever the score says.

## Related questions

### Does a wearable stress score measure cortisol?

No. Consumer rings and watches estimate stress from heart rate, HRV and, on some models, skin temperature or sweat [1][2][3]. Cortisol is released through a separate hormone pathway, the HPA axis [6], which these sensors do not read.

### Why is my stress score high when I feel relaxed?

Because the score reflects body arousal from any cause. Manufacturers list exercise, alcohol, meals, caffeine and the start of an illness among the triggers [2][3]. In a three-month study of students, device stress and felt stress did not overlap for most people [5].

### Are stress scores from different brands comparable?

No. Each company uses its own inputs, scale and undisclosed formula. Garmin reports 0 to 100 from HRV at rest [1]; Oura combines heart rate, HRV, motion and temperature against a personal baseline [2]. Follow your own trend on one device.

### Can a stress score tell me if I have anxiety?

No. It is not a diagnostic tool, and the studies available show weak agreement with self-reported stress [4][5][7]. If stress or anxiety symptoms persist or interfere with daily life, talk to a clinician [9].

## References

1. Garmin. Heart Rate Variability and Stress Level. *Venu Sq 2 Owner's Manual* (manufacturer documentation). Accessed December 17, 2026. https://www8.garmin.com/manuals/webhelp/GUID-C3225F6F-DF15-4404-9E20-05C4FDCD1207/EN-US/GUID-9282196F-D969-404D-B678-F48A13D8D0CB.html
2. Lomas E. Inside the Ring: Daytime Stress. *Oura Blog* (manufacturer content). November 21, 2025. https://ouraring.com/blog/inside-the-ring-daytime-stress/
3. Google. Manage stress & mindfulness in Google Health. *Google Health Help Center* (manufacturer documentation). Accessed December 17, 2026. https://support.google.com/fitbit/answer/14237928
4. Rosenbach H, Itzkovitch A, Gidron Y, Schonberg T. Assessing Stress Level Scores Against Wearables-Driven Physiological Measurements. *Stress and Health*. 2025;41(6):e70125. https://doi.org/10.1002/smi.70125
5. Siepe BS, Tutunji R, Rieble CL, Proppert RKK, Fried EI. Associations between ecological momentary assessment and passive sensor data in a large student sample. *Journal of Psychopathology and Clinical Science*. 2025;134(8):912–925. https://doi.org/10.1037/abn0001013
6. Kim HG, Cheon EJ, Bai DS, Lee YH, Koo BH. Stress and Heart Rate Variability: A Meta-Analysis and Review of the Literature. *Psychiatry Investigation*. 2018;15(3):235–245. https://doi.org/10.30773/pi.2017.08.17
7. Martinez GJ, Grover T, Mattingly SM, Mark G, D'Mello S, Aledavood T, Akbar F, Robles-Granda P, Striegel A. Alignment Between Heart Rate Variability From Fitness Trackers and Perceived Stress: Perspectives From a Large-Scale In Situ Longitudinal Study of Information Workers. *JMIR Human Factors*. 2022;9(3):e33754. https://doi.org/10.2196/33754
8. Perez E, Abdel-Ghaffar S. How we trained Fitbit's Body Response feature to detect stress. *Google, The Keyword* (manufacturer content). June 2, 2023. https://blog.google/products/fitbit/how-we-trained-fitbits-body-response-feature-to-detect-stress/
9. National Institute of Mental Health. I'm So Stressed Out! Fact Sheet. NIH Publication No. 20-MH-8125. Accessed December 17, 2026. https://www.nimh.nih.gov/health/publications/so-stressed-out-fact-sheet

*This article is for general education and is not medical advice. Consumer wearables estimate signals such as sleep stages and HRV; they do not diagnose medical conditions. Talk to a qualified clinician about symptoms, and before changing any prescribed treatment.*
