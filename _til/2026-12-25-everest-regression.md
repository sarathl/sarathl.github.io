---
title: "everest regression fallacy"
link: https://www.emilkirkegaard.com/p/mount-everest-is-not-cold-controlling
---
read about the Mount Everest regression fallacy which is basically saying the everest isn't cold if you control for the height. 

The author addresses the everest fallacy by regressing temperature on latitude, altitude and the interaction of latitude and altitude using data of highest towns with at least 10,000 population. 

They run multiple regressions with different combinations of predictor variables and altitude alone doesn't explain much of temperature while latitude explains a lot of variance in the temperature presumably because highest towns where humans settle are warmer (near to equator, hence the importance of latitude). 

The combination of latitude and altitude explains even more and when controlled for the altitude and latitude, turns out the everest is warm.

**<u>What's happening here?</u>** 
It's a known fact that latitude and altitude affect the temperature significantly, but when you control for the exact features which affect the dependent variable, you're removing out their effect and suddenly everest is not so cold when compared with all other things of similar altitude and latitude.

**<u>When do you control vs when you shouldn't?</u>**
Altitude (and latitude for that matter) isn't a confounder here (confounder is something which drives both the dependent and independent variables), i.e., by making altitude constant we're blocking the mechanism through which the temperature changes.

Now, when do you control for a variable? When it is a confounder. For example, you want to debunk a dubious claim that babies with bigger feet tend to read better. The confounder here is age. It has a causal relationship with the ability to read and also affects the size of feet (note that larger feet doesn't cause higher age i.e., confounder isn't in the causal path of large feet -> reading ability). Hence, you have to include the confounder (age) here to properly estimate the direct effect of feet on reading ability.